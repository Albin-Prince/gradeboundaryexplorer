/**
 * Reads the local H: snapshot of gbe-notes (notes/) and the site's course map
 * so the build can create static topic-list and note pages with real metadata.
 * Runtime pages still read the live manifest and Markdown via the worker.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
export const NOTES_ROOT = path.join(ROOT, "notes");

function topicSlug(file) {
  const base = String(file).split("/").pop() ?? "";
  return base
    .replace(/\.md$/i, "")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function safeRepoPath(value) {
  const s = String(value ?? "")
    .trim()
    .replace(/^\.\//, "")
    .replace(/^\/+/, "");
  if (!s || s.includes("..") || s.includes("\\") || /[?#\s]/.test(s)) return null;
  const parts = s.split("/");
  if (!parts.every((p) => /^[A-Za-z0-9][A-Za-z0-9._~-]*$/.test(p))) return null;
  return parts.join("/");
}

export function loadNoteCourses() {
  let map;
  try {
    map = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/notes-course-map.json"), "utf8"));
  } catch {
    return [];
  }
  const courses = [];
  for (const entry of map?.courses ?? []) {
    const repoPath = safeRepoPath(entry.repoPath);
    const courseSlug = String(entry.courseSlug ?? "");
    const sectionSlug = String(entry.sectionSlug ?? "");
    if (!repoPath || !/^[a-z0-9-]+$/.test(courseSlug) || !/^[a-z0-9-]+$/.test(sectionSlug))
      continue;
    const manifestPath = path.join(NOTES_ROOT, repoPath, "manifest.json");
    if (!fs.existsSync(manifestPath)) continue;
    let manifest;
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    } catch {
      continue;
    }
    const seen = new Set();
    const topics = [];
    for (const item of manifest?.topics ?? []) {
      const rawPath = item?.file ?? item?.path ?? "";
      const file = safeRepoPath(String(rawPath).replace(/^\.\//, ""));
      if (!file || !file.endsWith(".md") || !file.startsWith(`${repoPath}/`)) continue;
      const title = typeof item.title === "string" ? item.title.trim() : "";
      if (!title) continue;
      let slug =
        typeof item.slug === "string" && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(item.slug)
          ? item.slug
          : topicSlug(file);
      if (!slug) continue;
      if (seen.has(slug)) {
        let n = 2;
        while (seen.has(`${slug}-${n}`)) n += 1;
        slug = `${slug}-${n}`;
      }
      seen.add(slug);
      const markdownPath = path.join(NOTES_ROOT, file);
      if (!fs.existsSync(markdownPath)) continue;
      topics.push({
        specCode: item.specCode == null ? "" : String(item.specCode).trim(),
        title,
        file,
        slug,
        description: typeof item.description === "string" ? item.description.trim() : "",
        tier: typeof item.tier === "string" ? item.tier.trim() : "",
        chapterCode: typeof item.chapterCode === "string" ? item.chapterCode.trim() : "",
        chapterTitle: typeof item.chapterTitle === "string" ? item.chapterTitle.trim() : "",
        topicCode: typeof item.topicCode === "string" ? item.topicCode.trim() : "",
        topicTitle: typeof item.topicTitle === "string" ? item.topicTitle.trim() : "",
        markdownPath,
      });
    }
    courses.push({
      courseSlug,
      sectionSlug,
      courseTitle: entry.courseTitle || courseSlug,
      // The owner calls the notes part of the site "Courses"; keep the URL
      // (/study-notes/) and the database record unchanged, show the new label.
      sectionTitle: /^study\s+notes$/i.test(String(entry.sectionTitle || "").trim())
        ? "Courses"
        : entry.sectionTitle || sectionSlug,
      repoPath,
      manifest,
      topics,
    });
  }
  return courses;
}

/** Page paths (no trailing slash) to add to the sitemap and static HTML build. */
export function noteStaticPagePaths() {
  const paths = [];
  for (const course of loadNoteCourses()) {
    const base = `/courses/${course.courseSlug}/${course.sectionSlug}`;
    paths.push(base);
    for (const topic of course.topics) paths.push(`${base}/${topic.slug}`);
  }
  return paths;
}
