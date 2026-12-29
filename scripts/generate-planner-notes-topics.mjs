/**
 * Builds src/data/planner-notes-topics.json from the checked-in notes map and
 * notes manifests. The revision planner uses these real topic titles and links
 * for week-by-week blocks when a student has no weak-topic mock data yet.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MAP_FILE = path.join(ROOT, "src/data/notes-course-map.json");
const OUT_FILE = path.join(ROOT, "src/data/planner-notes-topics.json");
const TOPICS_PER_COURSE = 8;

const map = JSON.parse(fs.readFileSync(MAP_FILE, "utf8"));
const courses = {};

function isOverview(topic) {
  return (
    String(topic.topicCode ?? "").toUpperCase() === "OVERVIEW" ||
    /course overview/i.test(String(topic.title ?? "")) ||
    /overview/i.test(String(topic.slug ?? ""))
  );
}

for (const course of map.courses ?? []) {
  if (!course?.courseSlug || !course?.repoPath) continue;
  const manifestFile = path.join(ROOT, "notes", course.repoPath, "manifest.json");
  if (!fs.existsSync(manifestFile)) continue;
  const manifest = JSON.parse(fs.readFileSync(manifestFile, "utf8"));
  const available = (manifest.topics ?? []).filter(
    (topic) =>
      topic && typeof topic.slug === "string" && topic.slug && typeof topic.title === "string",
  );
  const candidates = available.filter((topic) => !isOverview(topic));
  const pool = candidates.length >= 4 ? candidates : available;
  if (pool.length === 0) continue;

  const wanted = Math.min(TOPICS_PER_COURSE, pool.length);
  const picked = [];
  const used = new Set();
  for (let index = 0; index < wanted; index += 1) {
    let position = Math.floor((index * pool.length) / wanted);
    while (used.has(position) && position < pool.length - 1) position += 1;
    if (used.has(position)) {
      position = pool.findIndex((_, i) => !used.has(i));
      if (position < 0) break;
    }
    used.add(position);
    const topic = pool[position];
    picked.push({ title: topic.title.trim().slice(0, 120), slug: topic.slug.trim() });
  }
  courses[course.courseSlug] = {
    sectionSlug: course.sectionSlug,
    topics: picked,
  };
}

const output = { version: 1, topicsPerCourse: TOPICS_PER_COURSE, courses };
fs.writeFileSync(OUT_FILE, `${JSON.stringify(output)}\n`);
console.log(
  `[planner-topics] wrote ${Object.keys(courses).length} courses to ${path.relative(ROOT, OUT_FILE)}`,
);
