/**
 * Real source-file modification dates for every public sitemap URL.
 *
 * TanStack Start writes `<lastmod>` from `page.sitemap.lastmod`. Using the
 * build clock makes every URL look changed on every deploy, so we resolve each
 * page type to the file that actually owns its content instead.
 */
import fs from "node:fs";
import path from "node:path";
import { loadNoteCourses } from "./notes-snapshot.mjs";

const ROOT = process.cwd();

function toDay(mtime) {
  return new Date(mtime).toISOString().slice(0, 10);
}

function fileMtime(relativePath) {
  const mtime = fs.statSync(path.join(ROOT, relativePath)).mtime;
  return toDay(mtime);
}

function latestMtime(...relativePaths) {
  let newest = null;
  for (const relativePath of relativePaths) {
    try {
      const mtime = fs.statSync(path.join(ROOT, relativePath)).mtimeMs;
      if (newest === null || mtime > newest) newest = mtime;
    } catch {
      // Optional dependency files are skipped; at least one source must exist.
    }
  }
  if (newest === null) {
    throw new Error(`No source file found for sitemap lastmod: ${relativePaths.join(", ")}`);
  }
  return toDay(newest);
}

function cleanPath(pathname) {
  const clean = String(pathname || "/")
    .split(/[?#]/)[0]
    .replace(/\/+$/, "");
  return clean || "/";
}

function slug(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function add(map, pathname, day) {
  const key = cleanPath(pathname);
  if (!map.has(key)) map.set(key, day);
}

function addNotePages(map) {
  for (const course of loadNoteCourses()) {
    const base = `/courses/${course.courseSlug}/${course.sectionSlug}`;
    const manifestPath = path.join(ROOT, "notes", course.repoPath, "manifest.json");
    const manifestDay = toDay(fs.statSync(manifestPath).mtime);
    add(map, base, manifestDay);
    for (const topic of course.topics) {
      add(map, `${base}/${topic.slug}`, toDay(fs.statSync(topic.markdownPath).mtime));
    }
  }
}

function addALevelPages(map) {
  const indexFile = "src/data/a-level-papers-index.json";
  const indexPath = path.join(ROOT, indexFile);
  let raw;
  try {
    raw = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  } catch {
    return;
  }
  const indexDay = toDay(fs.statSync(indexPath).mtime);
  add(map, "/courses/a-level", latestMtime(indexFile, "src/data/a-level.json"));
  for (const board of Object.values(raw.boards ?? {})) {
    const boardSlug = slug(board.name);
    const boardBase = `/courses/a-level/${boardSlug}`;
    add(map, boardBase, indexDay);
    for (const subject of board.subjects ?? []) {
      const page = `${boardBase}/${subject.slug}`;
      const dataFile = `public/data/a-level/${board.name.toLowerCase()}/${subject.slug}.json`;
      let day = indexDay;
      try {
        day = toDay(fs.statSync(path.join(ROOT, dataFile)).mtime);
      } catch {
        // Subject data missing: the page still changes with the index.
      }
      add(map, page, day);
    }
  }
}

/** Build the exact path -> YYYY-MM-DD map used by the sitemap and checks. */
export function createSitemapLastmodMap() {
  const map = new Map();

  add(map, "/", latestMtime("src/routes/index.tsx", "src/data/home-highlights.json"));
  add(
    map,
    "/gcse",
    latestMtime("src/data/gcse.json", "src/data/gcse-meta.json", "src/data/gcse-catalog.json"),
  );
  add(map, "/explorer", latestMtime("src/routes/explorer.tsx", "src/data/gcse.json"));
  add(map, "/predictor", latestMtime("src/routes/predictor.tsx", "src/data/gcse.json"));
  add(map, "/courses", latestMtime("src/data/papers.json", "src/routes/courses.index.tsx"));
  add(
    map,
    "/courses/gcse",
    latestMtime(
      "src/routes/courses.gcse.index.tsx",
      "src/data/papers.json",
      "src/data/gcse-catalog.json",
    ),
  );
  add(
    map,
    "/courses/a-level",
    latestMtime("src/data/a-level-papers-index.json", "src/data/a-level.json"),
  );
  add(map, "/roadmap", latestMtime("src/routes/roadmap.tsx", "src/lib/roadmap.ts"));
  add(
    map,
    "/study-notes",
    latestMtime("src/routes/study-notes.index.tsx", "src/data/notes-course-map.json"),
  );
  add(
    map,
    "/study-tools",
    latestMtime(
      "src/routes/study-tools.index.tsx",
      "src/lib/nav-data.ts",
      "src/components/study-tools/ToolShell.tsx",
    ),
  );
  add(
    map,
    "/study-tools/boundary-lookup",
    latestMtime("src/routes/study-tools.boundary-lookup.tsx", "src/lib/subjects.ts"),
  );
  add(
    map,
    "/study-tools/mark-needed",
    latestMtime("src/routes/study-tools.mark-needed.tsx", "src/lib/subjects.ts"),
  );
  add(
    map,
    "/study-tools/grade-converter",
    latestMtime("src/routes/study-tools.grade-converter.tsx", "src/lib/subjects.ts"),
  );
  add(
    map,
    "/study-tools/grade-converter-old-new",
    latestMtime(
      "src/routes/study-tools.grade-converter-old-new.tsx",
      "src/lib/grade-converter-old-new.ts",
    ),
  );
  add(
    map,
    "/study-tools/exam-timetable",
    latestMtime(
      "src/routes/study-tools.exam-timetable.tsx",
      ...fs
        .readdirSync(path.join(ROOT, "src/data/timetables"))
        .filter((name) => name.endsWith(".json"))
        .map((name) => `src/data/timetables/${name}`),
    ),
  );
  add(
    map,
    "/study-tools/exam-timetable/calendar",
    latestMtime(
      "src/routes/study-tools.exam-timetable.calendar.tsx",
      "src/lib/ics-timetable.ts",
      "src/lib/exam-timetable.ts",
    ),
  );
  add(
    map,
    "/study-tools/exam-timetable/list",
    latestMtime("src/routes/study-tools.exam-timetable.list.tsx", "src/lib/exam-timetable.ts"),
  );
  add(
    map,
    "/study-tools/mock-tracker",
    latestMtime(
      "src/routes/study-tools.mock-tracker.tsx",
      "src/components/mocks/MockTrackerPage.tsx",
      "src/components/mocks/tracker.tsx",
    ),
  );
  add(
    map,
    "/study-tools/revision-planner",
    latestMtime(
      "src/routes/study-tools.revision-planner.tsx",
      "src/components/planner/PlannerScreen.tsx",
      "src/lib/planner.ts",
    ),
  );

  for (const board of ["AQA", "Edexcel", "OCR"]) {
    const boardSlug = slug(board);
    add(
      map,
      `/courses/gcse/${boardSlug}`,
      latestMtime("src/data/papers.json", "src/data/gcse-catalog.json", "src/data/gcse-meta.json"),
    );
    add(
      map,
      `/gcse/${boardSlug}`,
      latestMtime("src/data/gcse.json", "src/data/gcse-meta.json", "src/data/gcse-catalog.json"),
    );
  }

  addALevelPages(map);
  addNotePages(map);

  return map;
}

const GCSE_SOURCE = ["src/data/gcse.json", "src/data/gcse-meta.json"];
const GCSE_PAGE_SOURCE = [
  "src/data/gcse.json",
  "src/data/gcse-meta.json",
  "src/data/gcse-catalog.json",
  "src/data/papers.json",
];

/** Resolve one pathname (with or without trailing slash) to its real lastmod date. */
export function sitemapLastmodFor(pathname, map = createSitemapLastmodMap()) {
  const key = cleanPath(pathname);
  const exact = map.get(key);
  if (exact) return exact;
  if (/^\/gcse\/[^/]+\/[^/]+\/calculator$/.test(key)) return latestMtime(...GCSE_SOURCE);
  if (/^\/gcse\/[^/]+\/[^/]+$/.test(key)) return latestMtime(...GCSE_PAGE_SOURCE);
  // Any remaining static page is rendered by the shared static content layer.
  return fileMtime("scripts/static-content.mjs");
}
