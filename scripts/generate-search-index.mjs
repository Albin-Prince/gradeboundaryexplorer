/**
 * Builds the client-side site search index: every notes course page and every
 * note in the local notes snapshot. The browser loads this file only when a
 * visitor uses search, so first paint does not pay for it.
 */
import fs from "node:fs";
import path from "node:path";
import { loadNoteCourses } from "./notes-snapshot.mjs";

const ROOT = process.cwd();
const OUT_FILE = path.join(ROOT, "public/search-index.json");
const courses = loadNoteCourses();

function clean(value, max = 240) {
  const text = String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

const compact = {
  version: 1,
  courses: courses.map((course) => {
    const manifest = course.manifest ?? {};
    return [
      clean(course.courseTitle, 100),
      course.courseSlug,
      course.sectionSlug,
      clean(manifest.board, 20),
      clean(manifest.qualification, 20),
      clean(manifest.subject, 80),
      clean(manifest.spec, 40),
    ];
  }),
  notes: [],
};

for (let c = 0; c < courses.length; c++) {
  const course = courses[c];
  for (const topic of course.topics) {
    compact.notes.push([
      c,
      clean(topic.title, 140),
      topic.slug,
      clean(topic.specCode, 24),
      clean(topic.chapterTitle, 80),
      clean(topic.topicTitle, 80),
      clean(topic.description, 120),
    ]);
  }
}

fs.writeFileSync(OUT_FILE, JSON.stringify(compact));
console.log(
  `[search] wrote ${compact.courses.length} courses and ${compact.notes.length} notes to public/search-index.json (${(fs.statSync(OUT_FILE).size / 1024).toFixed(0)} KB)`,
);
