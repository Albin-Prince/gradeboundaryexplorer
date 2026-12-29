/**
 * Checks the local gbe-notes snapshot against jsDelivr repo limits and
 * validates that every manifest entry points at an existing markdown file.
 */
import fs from "node:fs";
import path from "node:path";
import { loadNoteCourses, NOTES_ROOT } from "./notes-snapshot.mjs";

const MAX_FILES = 100_000;
const MAX_FILE_BYTES = 20 * 1024 * 1024;

if (!fs.existsSync(NOTES_ROOT)) {
  console.error("notes/ snapshot is missing.");
  process.exit(1);
}

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

const failures = [];
const files = walk(NOTES_ROOT);
let totalBytes = 0;
let largest = { file: "", bytes: 0 };
for (const file of files) {
  const bytes = fs.statSync(file).size;
  totalBytes += bytes;
  if (bytes > largest.bytes) largest = { file: path.relative(NOTES_ROOT, file), bytes };
  if (bytes >= MAX_FILE_BYTES) {
    failures.push(
      `${path.relative(NOTES_ROOT, file)} is ${(bytes / 1024 / 1024).toFixed(2)} MB (jsDelivr limit is 20 MB per file)`,
    );
  }
}
if (files.length > MAX_FILES) {
  failures.push(`notes/ has ${files.length} files (jsDelivr limit is ${MAX_FILES})`);
}

const courses = loadNoteCourses();
let topicCount = 0;
for (const course of courses) {
  const manifestPath = path.join(NOTES_ROOT, course.repoPath, "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    failures.push(`missing manifest ${path.relative(NOTES_ROOT, manifestPath)}`);
    continue;
  }
  const rawTopics = Array.isArray(course.manifest.topics) ? course.manifest.topics.length : 0;
  if (rawTopics !== course.topics.length) {
    failures.push(
      `${course.repoPath}/manifest.json lists ${rawTopics} topics but ${course.topics.length} valid markdown files were found`,
    );
  }
  const rawItems = Array.isArray(course.manifest.topics) ? course.manifest.topics : [];
  const hierarchyRequired =
    Number(course.manifest.version) >= 2 ||
    rawItems.some(
      (item) =>
        item &&
        typeof item === "object" &&
        ["chapterCode", "chapterTitle", "topicCode", "topicTitle"].some((key) => key in item),
    );
  const slugs = new Set();
  for (const [index, rawItem] of rawItems.entries()) {
    if (!rawItem || typeof rawItem !== "object") continue;
    const label = String(rawItem.file ?? rawItem.path ?? rawItem.title ?? "unnamed topic");
    if (typeof rawItem.slug === "string" && rawItem.slug.trim()) {
      if (slugs.has(rawItem.slug.trim())) {
        failures.push(`duplicate manifest slug ${rawItem.slug.trim()}: ${label}`);
      }
      slugs.add(rawItem.slug.trim());
    }
    if (hierarchyRequired) {
      for (const key of ["chapterCode", "chapterTitle", "topicCode", "topicTitle"]) {
        if (typeof rawItem[key] !== "string" || !rawItem[key].trim()) {
          failures.push(`manifest entry has no ${key}: ${label}`);
        }
      }
    }
    if (typeof rawItem.slug !== "string" || !rawItem.slug.trim()) {
      failures.push(`manifest entry has no slug: ${label}`);
    }
    if (rawItem.specCode == null || !String(rawItem.specCode).trim()) {
      failures.push(`manifest entry has no specCode: ${label}`);
    }
    if (typeof rawItem.tier !== "string" || !rawItem.tier.trim()) {
      failures.push(`manifest entry has no tier: ${label}`);
    }
    if (typeof rawItem.title !== "string" || !rawItem.title.trim()) {
      failures.push(`manifest entry has no title: ${label}`);
    }
    if (!Number.isInteger(rawItem.order) || rawItem.order < 1) {
      failures.push(`manifest entry has no valid order: ${label}`);
    } else if (rawItem.order !== index + 1) {
      failures.push(
        `manifest entry order should be ${index + 1} but is ${rawItem.order}: ${label}`,
      );
    }
    if (typeof rawItem.path !== "string" || !rawItem.path.trim()) {
      failures.push(`manifest entry has no path: ${label}`);
    } else if (rawItem.file && rawItem.path !== rawItem.file) {
      failures.push(`manifest entry path and file differ: ${label}`);
    }
  }
  if (hierarchyRequired) {
    const chapterCounts = new Map();
    const topicCounts = new Map();
    const specCodes = new Map();
    const isGcse = String(course.manifest.qualification ?? "").toUpperCase() === "GCSE";
    for (const item of rawItems) {
      if (!item || typeof item !== "object") continue;
      if (
        String(item.specCode ?? "").toUpperCase() === "OVERVIEW" ||
        String(item.chapterCode ?? "").toUpperCase() === "OVERVIEW"
      ) {
        continue;
      }
      const chapter = String(item.chapterCode ?? "");
      const topicKey = `${chapter}|${String(item.topicCode ?? "")}`;
      chapterCounts.set(chapter, (chapterCounts.get(chapter) ?? 0) + 1);
      topicCounts.set(topicKey, (topicCounts.get(topicKey) ?? 0) + 1);
      if (isGcse) {
        const code = String(item.specCode ?? "").trim();
        specCodes.set(code, (specCodes.get(code) ?? 0) + 1);
      }
    }
    if (isGcse) {
      for (const [code, count] of specCodes) {
        if (count > 1) {
          failures.push(
            `${course.repoPath}: specCode ${code} is shared by ${count} GCSE notes; each leaf needs a unique decimal sub-point code`,
          );
        }
      }
    }
    for (const [chapter, count] of chapterCounts) {
      if (count < 2) {
        failures.push(
          `${course.repoPath}: chapter ${chapter} holds ${count} note; every non-overview chapter needs at least 2 notes`,
        );
      }
    }
    for (const [topicKey, count] of topicCounts) {
      if (count < 2) {
        failures.push(
          `${course.repoPath}: topic ${topicKey} holds ${count} note; every non-overview topic needs at least 2 notes`,
        );
      }
    }
  }
  for (const topic of course.topics) {
    topicCount += 1;
    const file = path.join(NOTES_ROOT, topic.file);
    if (!fs.existsSync(file)) failures.push(`manifest entry missing file: ${topic.file}`);
    if (!/^[A-Za-z0-9][A-Za-z0-9._~/-]*\.md$/.test(topic.file)) {
      failures.push(`unsafe markdown path in manifest: ${topic.file}`);
    }
  }
  const markdownFiles = files.filter(
    (file) =>
      file.endsWith(".md") &&
      path.relative(NOTES_ROOT, file).startsWith(course.repoPath + path.sep),
  );
  for (const md of markdownFiles) {
    const rel = path.relative(NOTES_ROOT, md).split(path.sep).join("/");
    if (!course.topics.some((topic) => topic.file === rel)) {
      failures.push(`markdown file not listed in manifest: ${rel}`);
    }
  }
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`- ${failure}`);
  console.error(`Notes repo check failed with ${failures.length} problem(s).`);
  process.exit(1);
}

console.log(
  `Notes repo check passed: ${files.length} files (limit ${MAX_FILES}), ${(totalBytes / 1024).toFixed(1)} KB total, largest file ${largest.file || "none"} at ${(largest.bytes / 1024).toFixed(1)} KB (limit 20 MB), ${courses.length} manifest(s), ${topicCount} topics.`,
);
