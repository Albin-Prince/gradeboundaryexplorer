/**
 * Builds src/data/course-cards.json: one small card record per revision-notes
 * course (the "Courses" library), so the /study-notes/ index page can sort,
 * filter and search without loading the whole boundary datasets in the browser.
 *
 * Run: node scripts/generate-course-cards.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { loadNoteCourses } from "./notes-snapshot.mjs";

const ROOT = process.cwd();
const OUT_FILE = path.join(ROOT, "src/data/course-cards.json");
const GCSE_FILE = path.join(ROOT, "src/data/gcse.json");
const ALEVEL_FILE = path.join(ROOT, "src/data/a-level.json");

const BOARDS = ["AQA", "Edexcel", "OCR", "WJEC", "Eduqas", "CCEA"];
const BOARD_PREFIX = /^(AQA|Edexcel|OCR|WJEC|Eduqas|CCEA)\s+(?:GCSE|A-Level)\s+/i;

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
}

/** Lowercase subject name without bracketed qualifiers or punctuation. */
function normaliseSubject(name) {
  return String(name ?? "")
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\b(?:gcse|a level|alevel|aqa|edexcel|ocr|wjec|eduqas|ccea)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Newest published series year for each subject key in a boundary dataset. */
function yearsBySubject(dataset) {
  const out = new Map();
  for (const [board, subjects] of Object.entries(dataset ?? {})) {
    const boardMap = new Map();
    for (const [subject, data] of Object.entries(subjects ?? {})) {
      let latest = 0;
      for (const tiers of Object.values(data?.years ?? {})) {
        for (const year of Object.keys(tiers ?? {})) {
          const value = Number(year);
          if (Number.isFinite(value) && value > latest) latest = value;
        }
      }
      if (latest > 0) boardMap.set(subject, latest);
    }
    out.set(String(board).toLowerCase(), boardMap);
  }
  return out;
}

const GCSE_DATA = JSON.parse(fs.readFileSync(GCSE_FILE, "utf8"))?.GCSE ?? {};
const ALEVEL_DATA = JSON.parse(fs.readFileSync(ALEVEL_FILE, "utf8")) ?? {};
const GCSE_YEARS = yearsBySubject(GCSE_DATA);
const ALEVEL_YEARS = yearsBySubject(ALEVEL_DATA);

function newestYear(level, board, subject) {
  const byBoard = level === "A-Level" ? ALEVEL_YEARS : GCSE_YEARS;
  const boardMap = byBoard.get(board.toLowerCase());
  if (!boardMap) return null;
  const wanted = normaliseSubject(subject);
  if (!wanted) return null;
  let best = 0;
  for (const [key, year] of boardMap) {
    const base = normaliseSubject(key);
    if (!base) continue;
    // "mathematics" matches "mathematics (foundation) (8300f)"; "art and design"
    // matches every endorsement; "chinese" matches "chinese (spoken mandarin)".
    if (base === wanted || base.startsWith(`${wanted} `) || wanted.startsWith(`${base} `)) {
      if (year > best) best = year;
    }
  }
  return best > 0 ? best : null;
}

function parseCourse(entry) {
  const title = String(entry.courseTitle ?? entry.courseSlug ?? "").trim();
  const level = /\bA-Level\b/i.test(title) ? "A-Level" : "GCSE";
  const boardMatch = /^(AQA|Edexcel|OCR|WJEC|Eduqas|CCEA)\s+/i.exec(title);
  const boardRaw = boardMatch ? boardMatch[1] : "";
  const board = BOARDS.find((name) => name.toLowerCase() === boardRaw.toLowerCase()) ?? boardRaw;
  let rest = title.replace(BOARD_PREFIX, "").trim();
  let tier = "";
  const tierMatch = /\s*\((Foundation|Higher)\)\s*$/i.exec(rest);
  if (tierMatch) {
    tier = titleCase(tierMatch[1]);
    rest = rest.slice(0, tierMatch.index).trim();
  }
  // A few legacy slugs carry the tier only in the repo path.
  if (!tier) {
    const pathMatch = /\b(foundation|higher)\b/i.exec(entry.courseSlug ?? "");
    if (pathMatch) tier = titleCase(pathMatch[1]);
  }
  const subject = rest || title;
  return { level, board, tier, subject };
}

const courses = loadNoteCourses();
const cards = courses.map((course) => {
  const parsed = parseCourse({
    courseSlug: course.courseSlug,
    courseTitle: course.courseTitle,
  });
  const manifest = course.manifest ?? {};
  const noteCount = course.topics.length;
  return {
    courseSlug: course.courseSlug,
    sectionSlug: course.sectionSlug,
    title: course.courseTitle,
    href: `/courses/${course.courseSlug}/${course.sectionSlug}/`,
    repoPath: course.repoPath,
    level: parsed.level,
    board: parsed.board,
    subject: parsed.subject,
    tier: parsed.tier,
    noteCount,
    spec: typeof manifest.spec === "string" ? manifest.spec : "",
    newestYear: newestYear(parsed.level, parsed.board, parsed.subject),
  };
});

cards.sort(
  (a, b) =>
    (a.level === b.level ? 0 : a.level === "GCSE" ? -1 : 1) ||
    a.subject.localeCompare(b.subject, "en") ||
    BOARDS.indexOf(a.board) - BOARDS.indexOf(b.board) ||
    (a.tier === "" ? 9 : a.tier === "Foundation" ? 0 : 1) -
      (b.tier === "" ? 9 : b.tier === "Foundation" ? 0 : 1) ||
    a.title.localeCompare(b.title, "en"),
);

const missingSubject = cards.filter((card) => !card.subject);
const missingBoard = cards.filter((card) => !card.board);
const noYear = cards.filter((card) => card.newestYear == null);

const payload = {
  generatedAt: new Date().toISOString().slice(0, 10),
  total: cards.length,
  courses: cards,
};
fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 1) + "\n");
console.log(
  `[course-cards] wrote ${cards.length} courses (${cards.filter((c) => c.level === "GCSE").length} GCSE, ${
    cards.filter((c) => c.level === "A-Level").length
  } A-Level); boards: ${[...new Set(cards.map((c) => c.board))].join(", ")}; no newest year: ${
    noYear.length
  } (${noYear.map((c) => c.courseSlug).join(", ")})`,
);
if (missingSubject.length || missingBoard.length) {
  console.error("[course-cards] courses without subject or board", missingSubject, missingBoard);
  process.exit(1);
}
