/**
 * Build-time content for the static HTML layer.
 *
 * The app is client-rendered, so the worker only returns a shell. This module
 * turns the same data the app uses into a real HTML document for each public
 * route: title, description, canonical, social tags, structured data, an H1 and
 * the boundary tables. The client replaces it as soon as React mounts.
 */
import fs from "node:fs";
import path from "node:path";
import { SITE_URL, DATA_CHECKED } from "../site.config.js";
import {
  HOME_TITLE,
  HOME_DESCRIPTION,
  TITLE_MAX,
  DESCRIPTION_MAX,
  clipSentence as clipDescription,
  gcseSubjectMeta,
  gcseCalculatorMeta,
  gcseBoardMeta,
  aLevelSubjectMeta,
  aLevelBoardMeta,
  courseBoardMeta,
  breadcrumbJsonLd,
  organizationJsonLd,
  websiteJsonLd,
  courseJsonLd,
  articleJsonLd,
} from "./lib/page-meta.mjs";

const SITE = SITE_URL;
let NOTES_STATIC_PAGES = {};
try {
  const notesStaticFile = path.join(process.cwd(), "scripts/.cache/notes-static.json");
  if (fs.existsSync(notesStaticFile)) {
    const parsed = JSON.parse(fs.readFileSync(notesStaticFile, "utf8"));
    NOTES_STATIC_PAGES = parsed?.pages ?? {};
    const sharedManifests = parsed?.manifests ?? {};
    for (const page of Object.values(NOTES_STATIC_PAGES)) {
      const hydration = page?.hydration;
      if (hydration && !hydration.manifest && sharedManifests[hydration.repoPath]) {
        hydration.manifest = sharedManifests[hydration.repoPath];
      }
    }
  }
} catch {
  NOTES_STATIC_PAGES = {};
}
let TIMETABLE_EXAM_COUNT = 0;
try {
  const timetableDir = path.join(process.cwd(), "src/data/timetables");
  for (const name of fs.readdirSync(timetableDir)) {
    if (!name.endsWith(".json")) continue;
    const board = JSON.parse(fs.readFileSync(path.join(timetableDir, name), "utf8"));
    if (Array.isArray(board?.exams)) TIMETABLE_EXAM_COUNT += board.exams.length;
  }
} catch {
  TIMETABLE_EXAM_COUNT = 0;
}
const formatCount = (value) => Number(value).toLocaleString("en-GB");

let ROADMAP = { updated: "", entries: [] };
try {
  ROADMAP = JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/data/roadmap.json"), "utf8"));
} catch {
  ROADMAP = { updated: "", entries: [] };
}
const REVIEWED = DATA_CHECKED;
const OG_IMAGE = SITE + "/og-default.png";

/** Cloudflare Pages serves every non-root page with a trailing slash. */
function withSlash(value) {
  const raw = String(value ?? "/");
  const match = raw.match(/^([^?#]*)(.*)$/);
  const base = match?.[1] || "/";
  const rest = match?.[2] || "";
  const clean = base.replace(/\/+$/, "") || "/";
  return clean === "/" ? "/" + rest : clean + "/" + rest;
}

function pageUrl(path) {
  return SITE + withSlash(path);
}

/** Make every same-origin page link match the canonical trailing-slash URL. */
function normaliseInternalLinks(html) {
  return html.replace(/href="(\/[^"#?]*)(\?[^"#]*)?"/g, (full, rawPath, query = "") => {
    if (rawPath === "/" || rawPath.endsWith("/")) return full;
    if (/\.[a-z0-9]+$/i.test(rawPath)) return full;
    return 'href="' + withSlash(rawPath + query) + '"';
  });
}

const root = process.cwd();
const GCSE = JSON.parse(fs.readFileSync(path.join(root, "src/data/gcse.json"), "utf8")).GCSE;
const GCSE_META = JSON.parse(fs.readFileSync(path.join(root, "src/data/gcse-meta.json"), "utf8"));
const ALEVEL_RAW = JSON.parse(fs.readFileSync(path.join(root, "src/data/a-level.json"), "utf8"));
const GCSE_YEARS = [...GCSE_META.years].sort((a, b) => a - b);
const GCSE_FIRST_YEAR = GCSE_YEARS[0];
const GCSE_LATEST_YEAR = GCSE_YEARS[GCSE_YEARS.length - 1];
const GCSE_RANGE = `${GCSE_FIRST_YEAR}–${GCSE_LATEST_YEAR}`;

function newestYear(dataset) {
  let latest = 0;
  for (const boards of Object.values(dataset)) {
    for (const subject of Object.values(boards)) {
      for (const years of Object.values(subject.years ?? {})) {
        for (const year of Object.keys(years)) {
          const value = Number(year);
          if (Number.isFinite(value) && value > latest) latest = value;
        }
      }
    }
  }
  return latest;
}

const PREDICTION_YEAR = Math.max(newestYear(GCSE), newestYear(ALEVEL_RAW)) + 1;
const PAPER_COUNTS = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/paper-counts.json"), "utf8"),
);
const PAPERS = JSON.parse(fs.readFileSync(path.join(root, "src/data/papers.json"), "utf8"));
const DOUBLE_AWARD = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/double-award-grades.json"), "utf8"),
);
const PAIR_GRADES = DOUBLE_AWARD.grade_order;
const CATALOG = JSON.parse(fs.readFileSync(path.join(root, "src/data/gcse-catalog.json"), "utf8"));
const SUBJECT_LABELS = new Map();
for (const board of CATALOG.boards ?? []) {
  for (const [subject, label] of Object.entries(board.labels ?? {})) {
    SUBJECT_LABELS.set(board.name + "|" + subject, label);
  }
}
function subjectLabel(board, subject) {
  return SUBJECT_LABELS.get(board + "|" + subject) ?? subject;
}
const ALEVEL_INDEX = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/a-level-papers-index.json"), "utf8"),
);
const ALEVEL_BOARDS = Object.values(ALEVEL_INDEX.boards).sort((a, b) =>
  a.name.localeCompare(b.name),
);
const ALEVEL_DIR = path.join(root, "public/data/a-level");
const SERIES_SOURCES = JSON.parse(
  fs.readFileSync(path.join(root, "src/data/gcse-sources.json"), "utf8"),
);

const BOARDS = Object.keys(GCSE).sort();
// The catalogue adds paper-only subjects (Combined Science) that are not in the
// boundary dataset but still have a public past-paper page.
const CATALOG_SUBJECTS = new Map();
for (const entry of CATALOG.boards ?? []) {
  CATALOG_SUBJECTS.set(entry.name, entry.subjects ?? []);
}
function listedSubjects(board) {
  const subjects = CATALOG_SUBJECTS.get(board) ?? Object.keys(GCSE[board] ?? {});
  return [...subjects].sort((a, b) => a.localeCompare(b));
}
const SUBJECTS = new Map();
for (const board of BOARDS) {
  for (const subject of listedSubjects(board)) {
    SUBJECTS.set(slugify(board) + "/" + slugify(subject), { board, subject });
  }
}

const SOURCES = {
  AQA: "https://www.aqa.org.uk/exams-administration/results-days/grade-boundaries",
  Edexcel:
    "https://qualifications.pearson.com/en/support/support-topics/results-certification/grade-boundaries.html",
  OCR: "https://www.ocr.org.uk/administration/grade-boundaries/",
};

const REPORT_EMAIL = "albinprinceashok@gmail.com";
const ALEVEL_SOURCES = {
  AQA: "https://www.aqa.org.uk/find-past-papers-and-mark-schemes",
  Edexcel: "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html",
  OCR: "https://www.ocr.org.uk/qualifications/past-paper-finder/",
};
const ALEVEL_STUDY_NOTES = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src/data/a-level-study-notes.json"), "utf8"),
);
const GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtNumber(value) {
  return value == null ? "—" : String(value);
}

const SEPARATE_SCIENCE_TIERS = ["Foundation", "Higher"];
const COMBINED_SCIENCE_TIERS = ["Foundation", "Double Higher", "Triple"];

function isScienceSubject(subject) {
  const lower = subject.toLowerCase();
  if (lower.includes("computer science")) return false;
  return /\b(biology|chemistry|physics|science)\b/.test(lower);
}

function isCombinedScience(subject) {
  return /combined\s+science/i.test(subject);
}

function scienceTiersFor(subject) {
  return isCombinedScience(subject) ? COMBINED_SCIENCE_TIERS : SEPARATE_SCIENCE_TIERS;
}

function scienceTierFor(label, subject) {
  const key = label.trim().toLowerCase();
  if (key === "foundation" || key === "double foundation" || key === "triple foundation") {
    return "Foundation";
  }
  if (isCombinedScience(subject)) {
    if (key === "double higher" || key === "higher") return "Double Higher";
    if (key === "triple" || key === "triple higher") return "Triple";
    return null;
  }
  if (key === "higher" || key === "double higher" || key === "triple" || key === "triple higher") {
    return "Higher";
  }
  return null;
}

function sciencePaperTier(subject, paper) {
  if (!isScienceSubject(subject)) return null;
  const lower = ((paper.label ?? "") + " " + (paper.code ?? "")).toLowerCase();
  const combined = isCombinedScience(subject);
  const higher = combined ? "Double Higher" : "Higher";
  if (lower.includes("foundation")) return "Foundation";
  if (lower.includes("higher")) return higher;
  if (/\b\d\s*f\b/.test(lower)) return "Foundation";
  if (/\b\d\s*h\b/.test(lower)) return higher;
  if (combined) return "Double Higher";
  if (/foundation/i.test(subject) || /\([A-Z0-9]*F\)\s*$/i.test(subject)) return "Foundation";
  return "Higher";
}

function scienceTierNote(tier, subject) {
  if (isCombinedScience(subject)) {
    if (tier === "Triple") {
      return "Combined Science is a double award and has no Triple tier. Triple Science papers and boundaries are on the separate Biology, Chemistry and Physics pages.";
    }
    return "Combined Science grade boundaries are paired grades (9-9 to 1-1), shown in the paired-grade tables on this page; the single-grade calculator does not apply.";
  }
  if (tier === "Double Higher" || tier === "Triple") {
    return "This is a separate science subject. Its tiers are Foundation and Higher.";
  }
  if (tier === "Higher" && /\([A-Z0-9]*F\)\s*$/i.test(subject)) {
    return "Higher is the separate science higher tier. This page holds the Foundation tier entry only.";
  }
  if (tier === "Foundation" && /\([A-Z0-9]*H\)\s*$/i.test(subject)) {
    return "Foundation is the separate science foundation tier. This page holds the Higher tier entry only.";
  }
  return "No " + tier + " data is recorded for this subject yet.";
}

/** One line per science tier, saying which series it holds or why it has none. */
function scienceTierSummary(subject, data) {
  const combined = isCombinedScience(subject);
  let tiers = COMBINED_SCIENCE_TIERS;
  if (!combined) {
    const found = new Set();
    for (const tier of data?.tiers ?? []) {
      const mapped = scienceTierFor(tier, subject);
      if (mapped) found.add(mapped);
    }
    const ordered = SEPARATE_SCIENCE_TIERS.filter((tier) => found.has(tier));
    tiers = ordered.length > 0 ? ordered : SEPARATE_SCIENCE_TIERS;
  }
  return (
    '<section class="static-card static-section"><h2>Science tiers</h2>' +
    tiers
      .map((tier) => {
        const dataTier = combined
          ? tier === "Foundation"
            ? "Foundation"
            : tier === "Double Higher"
              ? "Higher"
              : null
          : tier;
        const count = data && dataTier ? Object.keys(data.years?.[dataTier] ?? {}).length : 0;
        const status =
          count > 0
            ? count + " series recorded"
            : "No " + tier + " grade boundaries yet. " + scienceTierNote(tier, subject);
        return (
          '<p class="static-muted"><strong>' + esc(tier) + "</strong> · " + esc(status) + "</p>"
        );
      })
      .join("") +
    "</section>"
  );
}

function latestSeries(board, subject) {
  const data = GCSE[board]?.[subject];
  if (!data) return null;
  const tiers = Array.isArray(data.tiers) ? data.tiers : [];
  const dataTier = tiers.includes("Higher") ? "Higher" : tiers[0];
  const years = Object.keys(data.years?.[dataTier] ?? {})
    .map(Number)
    .filter(Number.isFinite)
    .sort((a, b) => b - a);
  const latest = years[0];
  if (!dataTier || latest == null) return null;
  const maxMark = data.year_max?.[dataTier]?.[String(latest)] ?? data.max_mark?.[dataTier] ?? 0;
  const tier = isScienceSubject(subject)
    ? (scienceTierFor(dataTier, subject) ?? dataTier)
    : dataTier;
  return {
    data,
    tier,
    dataTier,
    years,
    latest,
    maxMark,
    boundaries: data.years[dataTier][String(latest)] ?? {},
  };
}

function gradeForMark(mark, boundaries) {
  for (const grade of GRADES) {
    if (boundaries?.[grade] != null && Number(mark) >= boundaries[grade]) return grade;
  }
  return "U";
}

function availableGrades(boundaries) {
  return GRADES.filter((grade) => boundaries?.[grade] != null);
}

function breadcrumbs(items) {
  return (
    '<nav class="static-crumbs" aria-label="Breadcrumb">' +
    items
      .map((item, index) => {
        const label = esc(item.label);
        const node = item.href
          ? '<a href="' + esc(withSlash(item.href)) + '">' + label + "</a>"
          : "<span>" + label + "</span>";
        return index === 0 ? node : '<span aria-hidden="true">/</span>' + node;
      })
      .join("") +
    "</nav>"
  );
}

function badge(text) {
  return '<span class="static-badge">' + esc(text) + "</span>";
}

function latestTable(latest) {
  if (!latest) return '<p class="static-muted">No published boundary for this series yet.</p>';
  const grades = availableGrades(latest.boundaries);
  return (
    '<div class="static-scroll" tabindex="0" role="region" aria-label="Data table"><table class="static-table">' +
    '<thead><tr><th scope="col">Grade</th>' +
    grades.map((grade) => '<th scope="col">' + esc(grade) + "</th>").join("") +
    "</tr></thead>" +
    "<tbody><tr><td>Mark needed</td>" +
    grades
      .map((grade) => '<td class="static-num">' + fmtNumber(latest.boundaries[grade]) + "</td>")
      .join("") +
    "</tr></tbody>" +
    "</table></div>" +
    '<p class="static-muted">' +
    esc(latest.tier) +
    " tier · " +
    esc(latest.latest) +
    " series · out of " +
    esc(latest.maxMark) +
    "</p>"
  );
}

function seriesTable(data, tier, board) {
  const years = Object.keys(data.years?.[tier] ?? {})
    .map(Number)
    .filter(Number.isFinite)
    .sort((a, b) => b - a);
  const grades = GRADES.filter((grade) =>
    years.some((year) => data.years[tier]?.[String(year)]?.[grade] != null),
  );
  if (years.length === 0) return '<p class="static-muted">No series published yet.</p>';
  return (
    '<div class="static-scroll" tabindex="0" role="region" aria-label="Data table"><table class="static-table">' +
    '<thead><tr><th scope="col">Series</th>' +
    grades.map((grade) => '<th scope="col">' + esc(grade) + "</th>").join("") +
    "</tr></thead>" +
    "<tbody>" +
    years
      .map((year) => {
        const row = data.years[tier][String(year)] ?? {};
        return (
          '<tr><td class="static-num">' +
          year +
          "</td>" +
          grades
            .map((grade) => '<td class="static-num">' + fmtNumber(row[grade]) + "</td>")
            .join("") +
          "</tr>"
        );
      })
      .join("") +
    '</tbody><tfoot><tr><th scope="col">Official PDF</th>' +
    years
      .map((year) => {
        const url = SERIES_SOURCES[board]?.[String(year)];
        return url
          ? '<td><a href="' +
              esc(url) +
              '" rel="noreferrer" aria-label="' +
              esc(board + " June " + year + " grade boundaries PDF") +
              '">PDF ↗</a></td>'
          : '<td class="static-muted">—</td>';
      })
      .join("") +
    "</tr></tfoot></table></div>"
  );
}

function sourceNote(board, subject, latestYear) {
  const seriesUrl = SERIES_SOURCES[board]?.[String(latestYear)];
  const url = SOURCES[board] ?? SOURCES.AQA;
  const report =
    "mailto:" +
    REPORT_EMAIL +
    "?subject=" +
    encodeURIComponent("Boundary correction: " + board + " GCSE " + subject);
  const sourceHref = seriesUrl ?? url;
  const sourceLabel = seriesUrl
    ? board + " June " + latestYear + " grade boundaries (PDF)"
    : board + " official grade boundaries";
  return (
    '<p class="static-source">Source: <a href="' +
    esc(sourceHref) +
    '" rel="noreferrer">' +
    esc(sourceLabel) +
    " ↗</a> · Checked " +
    esc(REVIEWED) +
    ' · <a href="' +
    esc(report) +
    '">Report an error</a></p>'
  );
}

function header() {
  return (
    '<a class="static-skip" href="#main-content">Skip to content</a>' +
    '<div class="static-strip"><span><strong>June ' +
    GCSE_LATEST_YEAR +
    ' GCSE boundaries are in.</strong> Check what you needed for each grade. <a href="/gcse/">Check yours →</a></span></div>' +
    '<header class="static-header"><div class="static-header-inner">' +
    '<a class="static-brand" href="/"><span class="static-mark" aria-hidden="true">G</span>Grade Explorer</a>' +
    '<nav class="static-nav" aria-label="Main">' +
    '<a href="/gcse/">Grade boundaries</a><a href="/explorer/?qual=A-Level">A-Level boundaries</a><a href="/courses/">Past papers</a><a href="/explorer/">Compare</a><a href="/predictor/">Grade calculator</a>' +
    "</nav>" +
    '<details class="static-mobile-nav"><summary>Menu</summary>' +
    '<nav class="static-mobile-links" aria-label="Mobile">' +
    '<a href="/gcse/">Grade boundaries</a><a href="/explorer/?qual=A-Level">A-Level boundaries</a><a href="/courses/">Past papers</a><a href="/explorer/">Compare</a><a href="/predictor/">Grade calculator</a><a href="/study-notes/">Courses</a><a href="/study-tools/">Study tools</a>' +
    "</nav></details></div></header>"
  );
}

function footer() {
  return (
    '<footer class="static-footer"><div class="static-wrap"><div class="static-footer-grid">' +
    '<div class="static-footer-brand"><a class="static-brand" href="/"><span class="static-mark" aria-hidden="true">G</span>Grade Explorer</a>' +
    '<p class="static-muted">GCSE and A-Level grade boundaries from AQA, Edexcel and OCR, past papers, a mark-to-grade calculator and mock tracking. Built for students, free to use.</p>' +
    '<p class="static-muted">Independent study tool. Not endorsed by any exam board.</p></div>' +
    '<nav class="static-footer-col" aria-label="Study tools"><h2>Study tools</h2><ul>' +
    '<li><a href="/gcse/">GCSE grade boundaries</a></li>' +
    '<li><a href="/explorer/?qual=A-Level">A-Level grade boundaries</a></li>' +
    '<li><a href="/explorer/">Compare boundaries</a></li>' +
    '<li><a href="/predictor/">Grade calculator</a></li>' +
    '<li><a href="/courses/">Past papers &amp; notes</a></li>' +
    '<li><a href="/courses/a-level/">A-Level past papers</a></li>' +
    '<li><a href="/mocks/">My progress</a></li>' +
    '<li><a href="/roadmap/">Roadmap</a></li></ul></nav>' +
    '<nav class="static-footer-col" aria-label="Resources"><h2>Resources</h2><ul>' +
    '<li><a href="/gcse/">All GCSE boundaries</a></li>' +
    '<li><a href="/courses/gcse/">GCSE past papers</a></li>' +
    '<li><a href="/courses/a-level/">A-Level past papers</a></li>' +
    '<li><a href="/p/report-a-bug-feedback/">Report a bug or feedback</a></li>' +
    '<li><a href="/p/terms-and-privacy/">Terms &amp; privacy</a></li></ul></nav>' +
    '<nav class="static-footer-col" aria-label="Dashboard"><h2>Dashboard</h2><ul>' +
    '<li><a href="/mocks/">My progress</a></li>' +
    '<li><a href="/auth/">Log in</a></li>' +
    '<li><a href="/auth/?mode=signup">Sign up free</a></li>' +
    '<li><a href="/profile/">Profile</a></li></ul></nav>' +
    "</div>" +
    '<div class="static-footer-bottom"><span>© ' +
    new Date().getFullYear() +
    " Grade Explorer. Boundaries are facts, sourced from the boards.</span>" +
    "<span>Data for reference only — always check the official board document.</span></div>" +
    "</div></footer>"
  );
}

function pageHtml(options) {
  const crumbs = options.breadcrumbs?.length ? breadcrumbs(options.breadcrumbs) : "";
  const eyebrow = options.eyebrow
    ? '<p class="static-eyebrow">' + esc(options.eyebrow) + "</p>"
    : "";
  const lede = options.lede ? '<p class="static-lede">' + esc(options.lede) + "</p>" : "";
  const badges = options.badges?.length
    ? '<div class="static-badges">' + options.badges.map(badge).join("") + "</div>"
    : "";
  return (
    header() +
    '<main id="main-content" tabindex="-1"><section class="static-hero"><div class="static-wrap">' +
    crumbs +
    eyebrow +
    "<h1>" +
    esc(options.h1) +
    "</h1>" +
    lede +
    badges +
    '</div></section><div class="static-main">' +
    options.main +
    "</div></main>" +
    footer()
  );
}

function toolsCard(title) {
  return (
    '<aside class="static-card"><h2>' +
    esc(title ?? "Use the interactive tools") +
    "</h2>" +
    '<p class="static-muted">Change subject, tier or series and the app updates the table in place.</p>' +
    '<div class="static-actions"><a class="static-btn static-primary" href="/explorer/">Compare boundaries</a>' +
    '<a class="static-btn" href="/predictor/">Calculate my grade</a></div>' +
    '<ul class="static-list"><li><a href="/gcse/">Browse GCSE subjects</a></li><li><a href="/explorer/?qual=A-Level">Browse A-Level boundaries</a></li><li><a href="/courses/">Past papers and notes</a></li></ul></aside>'
  );
}

function boardCards(base = "/gcse") {
  return (
    '<div class="static-cards">' +
    BOARDS.map(
      (board) =>
        '<a class="static-card static-board" href="' +
        withSlash(base + "/" + slugify(board)) +
        '">' +
        '<span class="static-board-mark">' +
        esc(board[0]) +
        "</span><strong>" +
        esc(board) +
        "</strong>" +
        '<span class="static-muted">' +
        listedSubjects(board).length +
        " subjects</span>" +
        '<span class="static-link">Browse ' +
        esc(board) +
        " subjects →</span></a>",
    ).join("") +
    "</div>"
  );
}

function subjectCard(board, subject, latest) {
  const href = withSlash("/gcse/" + slugify(board) + "/" + slugify(subject));
  const papers = PAPER_COUNTS[board + "|" + subject] ?? 0;
  const detail = latest
    ? latest.latest + " · " + latest.tier
    : papers > 0
      ? papers + " official papers"
      : "No published series";
  return (
    '<li><a href="' +
    esc(href) +
    '"><strong>' +
    esc(subjectLabel(board, subject)) +
    "</strong><span>" +
    esc(detail) +
    "</span></a></li>"
  );
}

function homePage() {
  const subjectCount = BOARDS.reduce(
    (total, board) => total + Object.keys(GCSE[board] ?? {}).length,
    0,
  );
  const latest = latestSeries("AQA", "Mathematics");
  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonical: pageUrl("/"),
    jsonLd: [
      organizationJsonLd(),
      websiteJsonLd(),
      breadcrumbJsonLd([{ name: "Home", path: "/" }]),
    ],
    body: pageHtml({
      eyebrow: "Official board data · GCSE " + GCSE_RANGE + " · A-Level 2019–2026",
      h1: "Know the mark. Know the grade.",
      lede: "Real grade boundaries from AQA, Edexcel and OCR for GCSE and A-Level published series, the grade a mock mark would have earned, and a straight answer on what to aim for next.",
      badges: [
        BOARDS.length + " exam boards",
        subjectCount + " GCSE subject entries",
        "GCSE + A-Level",
      ],
      main:
        '<div class="static-grid"><section class="static-card"><p class="static-eyebrow">Popular subjects</p>' +
        '<h2>AQA GCSE Mathematics</h2><p class="static-muted">Higher tier · ' +
        esc(latest?.latest ?? "latest") +
        " · out of " +
        esc(latest?.maxMark ?? "") +
        "</p>" +
        latestTable(latest) +
        '<div class="static-actions"><a class="static-btn static-primary" href="/gcse/aqa/mathematics/">See every AQA Maths series</a></div>' +
        sourceNote("AQA", "Mathematics", latest?.latest) +
        "</section>" +
        '<aside class="static-card"><h2>More tools</h2>' +
        '<ul class="static-list"><li><a href="/explorer/">Compare boundaries</a></li>' +
        '<li><a href="/predictor/">Grade calculator</a></li>' +
        '<li><a href="/explorer/?qual=A-Level">A-Level grade boundaries</a></li>' +
        '<li><a href="/courses/">Past papers and notes</a></li>' +
        '<li><a href="/courses/a-level/">A-Level past papers</a></li></ul>' +
        '<p class="static-muted">Change subject, tier or series and the app updates the table in place.</p></aside>' +
        "</div>" +
        '<section class="static-section"><h2>Choose your board</h2><p class="static-muted">AQA, Edexcel and OCR GCSE subject entries in our dataset, with the published series we hold. Combined Science pages show paired 9-9 to 1-1 boundary tables alongside past papers.</p>' +
        boardCards() +
        "</section>" +
        '<section class="static-section"><h2>A-Level grade boundaries</h2><p class="static-muted">Compare AQA, Edexcel and OCR A-Level boundaries for June 2019 and 2022–2026, including published options and routes.</p>' +
        '<div class="static-actions"><a class="static-btn static-primary" href="/explorer/?qual=A-Level">Compare A-Level boundaries</a><a class="static-btn" href="/courses/a-level/">A-Level past papers</a></div></section>' +
        '<section class="static-section"><h2>Popular subjects</h2><ul class="static-links">' +
        '<li><a href="/gcse/aqa/mathematics/">AQA GCSE Mathematics</a></li>' +
        '<li><a href="/gcse/aqa/english-language/">AQA GCSE English Language</a></li>' +
        '<li><a href="/gcse/aqa/biology/">AQA GCSE Biology</a></li>' +
        '<li><a href="/gcse/ocr/computer-science-j277/">OCR GCSE Computer Science (J277)</a></li>' +
        "</ul></section>",
    }),
  };
}

function gcsePage() {
  const totalSubjects = BOARDS.reduce((n, board) => n + listedSubjects(board).length, 0);
  return {
    title: "GCSE grade boundaries by board and subject",
    description: clipDescription(
      "Browse AQA, Edexcel and OCR GCSE grade boundaries by board and subject, with every published series and a free mark-to-grade calculator.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/gcse"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "GCSE", path: "/gcse" },
    ]),
    body: pageHtml({
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "GCSE" }],
      eyebrow: "GCSE",
      h1: "GCSE grade boundaries",
      lede:
        "Published June series from " +
        GCSE_FIRST_YEAR +
        " to " +
        GCSE_LATEST_YEAR +
        ", taken from the boards’ own grade-boundary documents. Pick a board to see its subjects. Combined Science pages show paired 9-9 to 1-1 boundary tables and past papers.",
      badges: [
        BOARDS.length + " exam boards",
        totalSubjects + " subject entries",
        GCSE_RANGE + " series",
      ],
      main:
        '<p class="static-note">GCSE Combined Science is a double award. Each Combined Science page shows its official paired-grade boundaries (9-9 to 1-1) for Foundation and Higher alongside its past papers. A single-grade calculator does not apply to paired grades.</p>' +
        boardCards(),
    }),
  };
}

function boardPage(board) {
  const subjects = listedSubjects(board);
  const list = subjects
    .map((subject) => subjectCard(board, subject, latestSeries(board, subject)))
    .join("");
  return {
    ...gcseBoardMeta(board, subjects.length),
    canonical: pageUrl("/gcse/" + slugify(board)),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "GCSE", path: "/gcse" },
      { name: board, path: "/gcse/" + slugify(board) },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "GCSE", href: "/gcse" },
        { label: board },
      ],
      eyebrow: "GCSE · Exam board",
      h1: board + " GCSE grade boundaries",
      lede:
        subjects.length +
        " subject entries · boundaries for the series " +
        board +
        " has published in our dataset. Pick a subject to see the marks and the grade calculator.",
      badges: ["Official board data", "Checked " + REVIEWED],
      main:
        '<div class="static-card"><h2>All ' +
        esc(board) +
        ' subjects</h2><ul class="static-subjects">' +
        list +
        "</ul></div>",
    }),
  };
}

function subjectPage(board, subject) {
  const latest = latestSeries(board, subject);
  if (!latest) return paperOnlySubjectPage(board, subject);
  const path = "/gcse/" + slugify(board) + "/" + slugify(subject);
  const name = subjectLabel(board, subject);
  const faq = [
    {
      q:
        "What is the grade 7 boundary for " +
        board +
        " GCSE " +
        name +
        " in " +
        latest.latest +
        "?",
      a:
        latest.boundaries["7"] != null
          ? latest.boundaries["7"] +
            " out of " +
            latest.maxMark +
            " marks on the " +
            latest.tier +
            " tier."
          : "This subject does not award grade 7 on the " + latest.tier + " tier.",
    },
    {
      q: "What mark is a grade 4 in " + board + " GCSE " + name + "?",
      a:
        latest.boundaries["4"] != null
          ? latest.boundaries["4"] +
            " out of " +
            latest.maxMark +
            " marks in " +
            latest.latest +
            "."
          : "Grade 4 is not awarded on the " + latest.tier + " tier for this subject.",
    },
    {
      q: "Are these grade boundaries official?",
      a:
        "Yes. They are taken from " +
        board +
        "’s published grade-boundary documents and checked on " +
        REVIEWED +
        ". The official " +
        board +
        " document remains the authority.",
    },
  ];
  const faqHtml =
    '<section class="static-card static-section"><h2>Common questions</h2>' +
    faq
      .map(
        (item) =>
          "<details><summary>" +
          esc(item.q) +
          '</summary><p class="static-muted">' +
          esc(item.a) +
          "</p></details>",
      )
      .join("") +
    "</section>";
  return {
    ...gcseSubjectMeta({ board, name, latestYear: latest.latest }),
    canonical: pageUrl(path),
    jsonLd: [
      breadcrumbJson([
        { name: "Home", path: "/" },
        { name: "GCSE", path: "/gcse" },
        { name: board, path: "/gcse/" + slugify(board) },
        { name, path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "GCSE", href: "/gcse" },
        { label: board, href: "/gcse/" + slugify(board) },
        { label: name },
      ],
      eyebrow: "GCSE · " + board,
      h1: board + " GCSE " + name + " grade boundaries",
      lede:
        "Every published series from " +
        latest.years[latest.years.length - 1] +
        " to " +
        latest.latest +
        ", sourced from " +
        board +
        " and checked against the official documents.",
      badges: [latest.tier + " tier", "Latest: " + latest.latest, "Checked " + REVIEWED],
      main:
        '<div class="static-grid"><section class="static-card"><h2>' +
        esc(latest.tier) +
        ' tier boundaries</h2><p class="static-muted">Latest series: ' +
        esc(latest.latest) +
        " · out of " +
        esc(latest.maxMark) +
        "</p>" +
        latestTable(latest) +
        '<div class="static-actions"><a class="static-btn static-primary" href="' +
        esc(withSlash(path + "/calculator")) +
        '">Open the calculator</a><a class="static-btn" href="/explorer/">Compare boundaries</a></div>' +
        sourceNote(board, subject, latest.latest) +
        "</section>" +
        toolsCard() +
        "</div>" +
        '<section class="static-card static-section"><h2>Boundaries by year</h2><p class="static-muted">The lowest mark that earned each grade in each published series we hold. A dash means the grade was not awarded on that tier.</p>' +
        seriesTable(latest.data, latest.dataTier, board) +
        "</section>" +
        (isScienceSubject(subject) ? scienceTierSummary(subject, latest.data) : "") +
        faqHtml,
    }),
  };
}

/** Official paired 9-9 to 1-1 boundary tables for a Combined Science subject. */
function doubleAwardHtml(board, subject) {
  const entry = DOUBLE_AWARD.boards?.[board]?.[subject];
  if (!entry) return "";
  return DOUBLE_AWARD.tiers
    .map((tier) => {
      const data = entry.tiers?.[tier];
      if (!data) return "";
      const years = Object.keys(data.years ?? {})
        .map(Number)
        .filter(Number.isFinite)
        .sort((a, b) => b - a);
      if (years.length === 0) return "";
      const awarded = PAIR_GRADES.filter((grade) =>
        years.some((year) => data.years[String(year)]?.[grade] != null),
      );
      const head =
        '<tr><th scope="col">Grade</th>' +
        years
          .map(
            (year) =>
              '<th scope="col">' +
              year +
              (data.max_mark_by_year?.[String(year)] != null &&
              data.max_mark_by_year[String(year)] !== data.max_mark
                ? " /" + data.max_mark_by_year[String(year)]
                : "") +
              "</th>",
          )
          .join("") +
        "</tr>";
      const rows = awarded
        .map(
          (grade) =>
            '<tr><th scope="col">' +
            grade +
            "</th>" +
            years
              .map((year) => "<td>" + fmtNumber(data.years[String(year)]?.[grade]) + "</td>")
              .join("") +
            "</tr>",
        )
        .join("");
      const sources =
        '<p class="static-muted">Official source: <a href="' +
        esc(SOURCES[board] ?? SOURCES.AQA) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(board) +
        " grade boundaries</a>.</p>";
      return (
        '<section class="static-card static-section"><h2>' +
        esc(tier) +
        " tier · Double award · Max " +
        esc(data.max_mark) +
        ' marks</h2><div class="static-scroll" tabindex="0" role="region" aria-label="Data table"><table class="static-table"><thead>' +
        head +
        "</thead><tbody>" +
        rows +
        "</tbody></table></div>" +
        sources +
        "</section>"
      );
    })
    .join("");
}

/**
 * Static fallback for a subject with official papers and paired-grade boundary
 * tables (Combined Science). Mirrors the client page: it shows the paired
 * grades and lists every question paper, mark scheme and examiner report.
 */
function paperOnlySubjectPage(board, subject) {
  const entry = PAPERS?.[board]?.[subject];
  if (!entry || !Array.isArray(entry.papers) || entry.papers.length === 0) return null;
  const path = "/gcse/" + slugify(board) + "/" + slugify(subject);
  const name = subjectLabel(board, subject);
  const docLink = (url, label) =>
    url
      ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + label + "</a>"
      : "—";
  let documents = 0;
  const paperRow = (paper) => {
    documents += Number(Boolean(paper.qp)) + Number(Boolean(paper.ms)) + Number(Boolean(paper.er));
    return (
      "<tr><td>" +
      esc(paper.label) +
      "</td><td>" +
      docLink(paper.qp, "Question paper") +
      "</td><td>" +
      docLink(paper.ms, "Mark scheme") +
      "</td><td>" +
      docLink(paper.er, "Examiner report") +
      "</td></tr>"
    );
  };
  const seriesHtml = entry.papers
    .map((series, index) => {
      const rows = isScienceSubject(subject)
        ? scienceTiersFor(subject)
            .map((tier) => {
              const papers = series.papers.filter(
                (paper) => sciencePaperTier(subject, paper) === tier,
              );
              return (
                '<tr><th colspan="4">' +
                esc(tier) +
                "</th></tr>" +
                (papers.length > 0
                  ? papers.map(paperRow).join("")
                  : '<tr><td colspan="4">No ' +
                    esc(tier) +
                    " papers for this series yet.</td></tr>")
              );
            })
            .join("")
        : series.papers.map(paperRow).join("");
      return (
        "<details" +
        (index === 0 ? " open" : "") +
        "><summary>" +
        esc(series.label) +
        " · " +
        series.papers.length +
        " paper" +
        (series.papers.length === 1 ? "" : "s") +
        "</summary>" +
        '<div class="static-scroll" tabindex="0" role="region" aria-label="Data table"><table class="static-table"><thead><tr><th scope=\"col\">Paper</th><th scope=\"col\">Question paper</th><th scope=\"col\">Mark scheme</th><th scope=\"col\">Examiner report</th></tr></thead><tbody>' +
        rows +
        "</tbody></table></div></details>"
      );
    })
    .join("");
  return {
    ...gcseSubjectMeta({ board, name, paperOnly: true }),
    canonical: pageUrl(path),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "GCSE", path: "/gcse" },
      { name: board, path: "/gcse/" + slugify(board) },
      { name, path },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "GCSE", href: "/gcse" },
        { label: board, href: "/gcse/" + slugify(board) },
        { label: name },
      ],
      eyebrow: "GCSE · " + board + " · Past papers",
      h1: board + " GCSE " + name + " grade boundaries and past papers",
      lede:
        "Official " +
        board +
        " question papers, mark schemes and examiner reports for " +
        name +
        ", grouped by exam series and linked to " +
        board +
        "’s own PDFs.",
      badges: [
        board + " GCSE",
        "Double award",
        documents.toLocaleString("en-GB") + " official PDFs",
      ],
      main:
        '<div class="static-card static-section"><h2>About the boundaries for this subject</h2><p class="static-muted">' +
        esc(name) +
        " is a double award. " +
        esc(board) +
        " publishes its grade boundaries as paired grades (9-9 to 1-1) for Foundation and Higher, shown below. The single-grade calculator is not offered because one raw mark maps to a pair of grades. The official boundaries are on <a href=" +
        '"' +
        esc(SOURCES[board] ?? SOURCES.AQA) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(board) +
        "’s grade boundaries page</a>.</p></div>" +
        (isScienceSubject(subject) ? scienceTierSummary(subject, null) : "") +
        '<section class="static-section"><h2>Paired grade boundaries (9-9 to 1-1)</h2>' +
        doubleAwardHtml(board, subject) +
        "</section>" +
        '<section class="static-card static-section"><h2>Past papers, mark schemes and examiner reports</h2>' +
        seriesHtml +
        "</section>",
    }),
  };
}

function calculatorPage(board, subject) {
  const latest = latestSeries(board, subject);
  if (!latest) return null;
  const path = "/gcse/" + slugify(board) + "/" + slugify(subject) + "/calculator";
  const name = subjectLabel(board, subject);
  const exampleMark = Math.round(latest.maxMark * 0.62);
  const exampleGrade = gradeForMark(exampleMark, latest.boundaries);
  return {
    ...gcseCalculatorMeta({ board, name }),
    canonical: pageUrl(path),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "GCSE", path: "/gcse" },
      { name: board, path: "/gcse/" + slugify(board) },
      { name, path: "/gcse/" + slugify(board) + "/" + slugify(subject) },
      { name: "Calculator", path },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "GCSE", href: "/gcse" },
        { label: board, href: "/gcse/" + slugify(board) },
        { label: name, href: "/gcse/" + slugify(board) + "/" + slugify(subject) },
        { label: "Calculator" },
      ],
      eyebrow: "Mark to grade",
      h1: board + " GCSE " + name + " grade calculator",
      lede:
        "Put your raw mock mark in and see the grade it would have earned in each published " +
        board +
        " series we hold. Boundaries move each year, so the same mark can be two grades apart.",
      badges: [latest.tier + " tier", "No account needed"],
      main:
        '<div class="static-grid"><section class="static-card"><h2>Latest published boundaries</h2>' +
        latestTable(latest) +
        '<p class="static-muted">For example, ' +
        exampleMark +
        " out of " +
        latest.maxMark +
        " would have been grade " +
        exampleGrade +
        " in " +
        latest.latest +
        ".</p>" +
        '<div class="static-actions"><a class="static-btn static-primary" href="/predictor/">Open the interactive calculator</a><a class="static-btn" href="' +
        esc(withSlash("/gcse/" + slugify(board) + "/" + slugify(subject))) +
        '">See every series</a></div>' +
        sourceNote(board, subject, latest.latest) +
        "</section>" +
        toolsCard("Need the full table?") +
        "</div>",
    }),
  };
}

function explorerPage() {
  const aqa = latestSeries("AQA", "Mathematics");
  const ocr = latestSeries("OCR", "Mathematics (J560H)");
  const rows = [
    { board: "AQA", latest: aqa },
    { board: "OCR", latest: ocr },
  ].filter((row) => row.latest);
  return {
    title: "Compare GCSE and A-Level grade boundaries",
    description: clipDescription(
      "Compare verified AQA, Edexcel and OCR GCSE and A-Level grade boundaries side by side for the subjects, tiers, routes and published series in our dataset.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/explorer"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Compare boundaries", path: "/explorer" },
    ]),
    body: pageHtml({
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Compare boundaries" }],
      eyebrow: "Compare",
      h1: "Compare grade boundaries",
      lede: "AQA, Edexcel and OCR — subjects, tiers, published routes and published June series in our dataset, side by side.",
      badges: ["3 exam boards", "GCSE + A-Level"],
      main:
        '<div class="static-grid"><section class="static-card"><h2>Example: GCSE Mathematics</h2><p class="static-muted">The same qualification can need a different mark from one board to the next. Pick any subject in the interactive explorer for the full table.</p>' +
        '<div class="static-scroll" tabindex="0" role="region" aria-label="Data table"><table class="static-table"><thead><tr><th scope=\"col\">Board</th><th scope=\"col\">Series</th>' +
        GRADES.slice(0, 6)
          .map((grade) => '<th scope="col">' + grade + "</th>")
          .join("") +
        "</tr></thead><tbody>" +
        rows
          .map(
            (row) =>
              "<tr><td>" +
              esc(row.board) +
              '</td><td class="static-num">' +
              row.latest.latest +
              "</td>" +
              GRADES.slice(0, 6)
                .map(
                  (grade) =>
                    '<td class="static-num">' + fmtNumber(row.latest.boundaries[grade]) + "</td>",
                )
                .join("") +
              "</tr>",
          )
          .join("") +
        '</tbody></table></div><div class="static-actions"><a class="static-btn static-primary" href="/explorer/">Open the interactive compare tool</a><a class="static-btn" href="/gcse/">Browse GCSE subjects</a></div></section>' +
        toolsCard("Need a single subject?") +
        "</div>",
    }),
  };
}

function predictorPage() {
  const latest = latestSeries("AQA", "Mathematics");
  const mark = latest ? Math.round(latest.maxMark * 0.59) : 0;
  const grade = latest ? gradeForMark(mark, latest.boundaries) : "—";
  const years = latest
    ? Object.keys(latest.data.years?.[latest.dataTier] ?? {})
        .map(Number)
        .sort((a, b) => b - a)
    : [];
  return {
    title: "GCSE & A-Level grade calculator: mark to grade",
    description: clipDescription(
      "Enter your raw mock mark and see what grade it would have achieved in published AQA, Edexcel and OCR GCSE and A-Level series, plus a " +
        PREDICTION_YEAR +
        " projection.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/predictor"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Grade calculator", path: "/predictor" },
    ]),
    body: pageHtml({
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Grade calculator" }],
      eyebrow: "Mark to grade",
      h1: "Grade calculator",
      lede: "Put your raw mock mark in and see the grade it would have earned in each published series we hold. Boundaries move each year, so the same mark can be two grades apart.",
      badges: ["AQA · Edexcel · OCR", "No account needed"],
      main:
        '<div class="static-grid"><section class="static-card"><h2>Worked example</h2><p class="static-muted">AQA GCSE Mathematics · ' +
        esc(latest?.tier ?? "Higher") +
        " tier · " +
        esc(latest?.latest ?? "") +
        "</p>" +
        '<div class="static-result"><strong>' +
        mark +
        " / " +
        esc(latest?.maxMark ?? "") +
        '</strong><span>would have been grade</span><strong class="static-grade">' +
        esc(grade) +
        "</strong></div>" +
        '<p class="static-muted">The interactive calculator checks each published series we hold and shows the trend, not just the latest year.</p><div class="static-actions"><a class="static-btn static-primary" href="/predictor/">Open the interactive calculator</a><a class="static-btn" href="/explorer/">Compare boundaries</a></div></section>' +
        toolsCard("Check a subject") +
        "</div>" +
        '<section class="static-card static-section"><h2>Same mark, different year</h2><div class="static-scroll" tabindex="0" role="region" aria-label="Data table"><table class="static-table"><thead><tr><th scope=\"col\">Series</th><th scope=\"col\">Grade</th></tr></thead><tbody>' +
        years
          .map(
            (year) =>
              '<tr><td class="static-num">' +
              year +
              "</td><td>" +
              esc(
                gradeForMark(mark, latest?.data.years?.[latest?.dataTier]?.[String(year)] ?? {}),
              ) +
              "</td></tr>",
          )
          .join("") +
        "</tbody></table></div></section>",
    }),
  };
}

function coursesPage() {
  const subjects = ALEVEL_BOARDS.reduce((total, board) => total + board.subjects.length, 0);
  const documents = ALEVEL_BOARDS.reduce(
    (total, board) => total + board.subjects.reduce((sum, subject) => sum + subject.count, 0),
    0,
  );
  return {
    title: "Past papers and revision notes: GCSE & A-Level",
    description: clipDescription(
      "Official GCSE and A-Level past papers, mark schemes and examiner reports across AQA, Edexcel and OCR, plus grade boundaries, mark converters and revision notes.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/courses"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Past papers", path: "/courses" },
    ]),
    body: pageHtml({
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Past papers" }],
      eyebrow: "Revision library",
      h1: "Past papers and revision notes",
      lede: "GCSE and A-Level subjects across AQA, Edexcel and OCR, with official past papers, mark schemes and grade boundaries.",
      badges: ["GCSE", "A-Level", "Official paper links"],
      main:
        '<div class="static-cards"><a class="static-card static-board" href="/courses/gcse/"><span class="static-board-mark">G</span><strong>GCSE</strong><span class="static-muted">AQA, Edexcel and OCR · boundaries, papers and the mark converter</span><span class="static-link">Browse GCSE subjects →</span></a>' +
        '<a class="static-card static-board" href="/courses/a-level/"><span class="static-board-mark">A</span><strong>A-Level</strong><span class="static-muted">' +
        subjects +
        " subjects · " +
        documents.toLocaleString("en-GB") +
        ' official PDFs</span><span class="static-link">Browse A-Level subjects →</span></a></div>',
    }),
  };
}

function coursesGcsePage() {
  return {
    title: "GCSE past papers and revision notes",
    description: clipDescription(
      "GCSE subjects across AQA, Edexcel and OCR: grade boundaries, a mark-to-grade converter and official past papers, mark schemes and examiner reports.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/courses/gcse"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Past papers", path: "/courses" },
      { name: "GCSE", path: "/courses/gcse" },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Past papers", href: "/courses" },
        { label: "GCSE" },
      ],
      eyebrow: "Past papers",
      h1: "GCSE past papers",
      lede: "Pick a board, then your subject. Most subjects list boundaries and a mark converter; official papers and mark schemes are linked where we hold them. Combined Science pages show paired 9-9 to 1-1 boundaries alongside past papers.",
      badges: ["3 exam boards", "Official papers where published"],
      main: boardCards("/courses/gcse"),
    }),
  };
}

function coursesBoardPage(board) {
  const subjects = listedSubjects(board);
  const list = subjects
    .map((subject) => {
      const count = PAPER_COUNTS[board + "|" + subject] ?? 0;
      const hasBoundaries = Boolean(GCSE[board]?.[subject]);
      const detail = hasBoundaries
        ? count > 0
          ? count + " papers · boundaries · converter"
          : "Boundaries · converter"
        : count > 0
          ? count + " papers · paired-grade boundaries"
          : "No published papers yet";
      return (
        '<li><a href="' +
        withSlash("/gcse/" + slugify(board) + "/" + slugify(subject)) +
        '"><strong>' +
        esc(subjectLabel(board, subject)) +
        "</strong><span>" +
        detail +
        "</span></a></li>"
      );
    })
    .join("");
  return {
    ...courseBoardMeta(board, subjects.length),
    canonical: pageUrl("/courses/gcse/" + slugify(board)),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Past papers", path: "/courses" },
      { name: "GCSE", path: "/courses/gcse" },
      { name: board, path: "/courses/gcse/" + slugify(board) },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Past papers", href: "/courses" },
        { label: "GCSE", href: "/courses/gcse" },
        { label: board },
      ],
      eyebrow: "Past papers · GCSE",
      h1: board + " GCSE past papers",
      lede:
        subjects.length +
        " subject entries — grade boundaries and a mark converter for most, plus official past papers, mark schemes and examiner reports where the board publishes them publicly.",
      badges: [subjects.length + " subjects", "Official papers where published"],
      main:
        '<div class="static-card"><h2>All ' +
        esc(board) +
        ' subjects</h2><ul class="static-subjects">' +
        list +
        "</ul></div>",
    }),
  };
}

function aLevelData(board, slug) {
  try {
    return JSON.parse(
      fs.readFileSync(path.join(ALEVEL_DIR, slugify(board), slug + ".json"), "utf8"),
    );
  } catch {
    return null;
  }
}

function aLevelDoc(url, label, title) {
  if (!url) return '<span class="static-muted">—</span>';
  return (
    '<a href="' +
    esc(url) +
    '" target="_blank" rel="noopener noreferrer" title="' +
    esc(title) +
    '">' +
    esc(label) +
    "</a>"
  );
}

function aLevelSeriesTable(data, board, subject) {
  const showSpec = data.specs.length > 1;
  return data.series
    .map((series, index) => {
      const rows = series.papers
        .map((paper) => {
          const base = board + " A-Level " + subject + ", " + paper.label + ", " + series.label;
          return (
            '<tr><th scope="row">' +
            esc(paper.label) +
            (showSpec
              ? ' <span class="static-muted">' + esc(paper.spec.toUpperCase()) + "</span>"
              : "") +
            "</th><td>" +
            aLevelDoc(paper.qp, "Question paper", base + " question paper") +
            "</td>" +
            "<td>" +
            aLevelDoc(paper.ms, "Mark scheme", base + " mark scheme") +
            "</td>" +
            "<td>" +
            aLevelDoc(paper.er, "Examiner report", base + " examiner report") +
            "</td></tr>"
          );
        })
        .join("");
      return (
        "<details" +
        (index === 0 ? " open" : "") +
        "><summary>" +
        esc(series.label) +
        " · " +
        series.papers.length +
        " paper" +
        (series.papers.length === 1 ? "" : "s") +
        "</summary>" +
        '<div class="static-scroll" tabindex="0" role="region" aria-label="Data table"><table class="static-table"><thead><tr><th scope=\"col\">Paper</th><th scope=\"col\">Question paper</th><th scope=\"col\">Mark scheme</th><th scope=\"col\">Examiner report</th></tr></thead><tbody>' +
        rows +
        "</tbody></table></div></details>"
      );
    })
    .join("");
}

function aLevelPage() {
  const totalSubjects = ALEVEL_BOARDS.reduce((total, board) => total + board.subjects.length, 0);
  const totalDocuments = ALEVEL_BOARDS.reduce(
    (total, board) => total + board.subjects.reduce((sum, subject) => sum + subject.count, 0),
    0,
  );
  const cards = ALEVEL_BOARDS.map((board) => {
    const documents = board.subjects.reduce((sum, subject) => sum + subject.count, 0);
    const series = board.subjects.reduce((sum, subject) => sum + subject.series, 0);
    return (
      '<a class="static-card static-board" href="/courses/a-level/' +
      slugify(board.name) +
      '">' +
      '<span class="static-board-mark">' +
      esc(board.name[0]) +
      "</span><strong>" +
      esc(board.name) +
      "</strong>" +
      '<span class="static-muted">' +
      board.subjects.length +
      " subjects · " +
      documents.toLocaleString("en-GB") +
      " documents · " +
      series +
      " series</span>" +
      '<span class="static-link">Browse ' +
      esc(board.name) +
      " subjects →</span></a>"
    );
  }).join("");
  return {
    title: "A-Level past papers and revision notes",
    description: clipDescription(
      "Official A-Level past papers for AQA, Edexcel and OCR: question papers, mark schemes and examiner reports grouped by subject and exam series.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/courses/a-level"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Past papers", path: "/courses" },
      { name: "A-Level", path: "/courses/a-level" },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Past papers", href: "/courses" },
        { label: "A-Level" },
      ],
      eyebrow: "A-Level · Official paper links",
      h1: "A-Level past papers",
      lede: "Question papers, mark schemes and examiner reports for every A-Level subject we cover, linked to the exam board’s own PDFs. Pick a board, then your subject.",
      badges: [
        ALEVEL_BOARDS.length + " exam boards",
        totalSubjects + " subjects",
        totalDocuments.toLocaleString("en-GB") + " official PDFs",
        "Checked " + REVIEWED,
      ],
      main:
        '<section><h2 class="static-section">Choose your exam board</h2><p class="static-muted">AQA, Edexcel and OCR each publish their own papers. Links open the board’s PDF in a new tab; we do not host or copy the files.</p>' +
        '<div class="static-cards">' +
        cards +
        "</div></section>" +
        '<section class="static-card static-section"><h2>Question papers, mark schemes and reports</h2><p class="static-muted">Every subject page groups documents by exam series. Each row links the question paper, mark scheme and examiner report separately. Where a board has not published a document, the row says so rather than linking a substitute.</p>' +
        '<p class="static-source">Official sources: ' +
        ALEVEL_BOARDS.map(
          (board) =>
            '<a href="' +
            esc(ALEVEL_SOURCES[board.name]) +
            '" target="_blank" rel="noopener noreferrer">' +
            esc(board.name) +
            "</a>",
        ).join(" · ") +
        " · Checked " +
        esc(REVIEWED) +
        ' · <a href="mailto:' +
        REPORT_EMAIL +
        "?subject=" +
        encodeURIComponent("A-Level paper link correction") +
        '">Report a broken or missing link</a></p></section>',
    }),
  };
}

function aLevelBoardPage(board) {
  const subjects = board.subjects;
  const documents = subjects.reduce((sum, subject) => sum + subject.count, 0);
  const series = subjects.reduce((sum, subject) => sum + subject.series, 0);
  const list = subjects
    .map(
      (subject) =>
        '<li><a href="/courses/a-level/' +
        slugify(board.name) +
        "/" +
        subject.slug +
        '"><strong>' +
        esc(subject.name) +
        "</strong><span>" +
        subject.series +
        " series · " +
        subject.count.toLocaleString("en-GB") +
        " PDFs</span></a></li>",
    )
    .join("");
  return {
    ...aLevelBoardMeta(board.name, subjects.length),
    canonical: pageUrl("/courses/a-level/" + slugify(board.name)),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Past papers", path: "/courses" },
      { name: "A-Level", path: "/courses/a-level" },
      { name: board.name, path: "/courses/a-level/" + slugify(board.name) },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Past papers", href: "/courses" },
        { label: "A-Level", href: "/courses/a-level" },
        { label: board.name },
      ],
      eyebrow: "A-Level · " + board.name,
      h1: board.name + " A-Level past papers",
      lede:
        subjects.length +
        " subjects, " +
        documents.toLocaleString("en-GB") +
        " official documents and " +
        series +
        " exam series. Every paper links to " +
        board.name +
        "’s own PDF.",
      badges: [
        subjects.length + " subjects",
        documents.toLocaleString("en-GB") + " PDFs",
        "Checked " + REVIEWED,
      ],
      main:
        '<div class="static-card"><h2>All ' +
        esc(board.name) +
        ' A-Level subjects</h2><p class="static-muted">Pick a subject to see every series, question paper, mark scheme and examiner report.</p>' +
        '<ul class="static-subjects">' +
        list +
        "</ul>" +
        '<p class="static-source">Source: <a href="' +
        esc(ALEVEL_SOURCES[board.name]) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(board.name) +
        " past papers ↗</a> · Checked " +
        esc(REVIEWED) +
        ' · <a href="mailto:' +
        REPORT_EMAIL +
        "?subject=" +
        encodeURIComponent(board.name + " A-Level paper link correction") +
        '">Report a broken or missing link</a></p></div>',
    }),
  };
}

function aLevelSubjectPage(board, subject) {
  const data = aLevelData(board.name, subject.slug);
  if (!data) return null;
  const page = "/courses/a-level/" + slugify(board.name) + "/" + subject.slug;
  return {
    ...aLevelSubjectMeta({ board: board.name, name: subject.name, series: subject.series }),
    canonical: pageUrl(page),
    jsonLd: [
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
        { name: "A-Level", path: "/courses/a-level" },
        { name: board.name, path: "/courses/a-level/" + slugify(board.name) },
        { name: subject.name, path: page },
      ]),
      courseJsonLd({
        name: `${board.name} A-Level ${subject.name}`,
        description: `Official ${board.name} A-Level ${subject.name} past papers, mark schemes and examiner reports for ${subject.series} series.`,
        url: page,
        board: board.name,
      }),
    ],
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Past papers", href: "/courses" },
        { label: "A-Level", href: "/courses/a-level" },
        { label: board.name, href: "/courses/a-level/" + slugify(board.name) },
        { label: subject.name },
      ],
      eyebrow: "A-Level · " + board.name + " · " + subject.name,
      h1: subject.name + " A-Level past papers",
      lede:
        subject.series +
        " published " +
        board.name +
        " series in our paper library for " +
        subject.name +
        ", with the question paper, mark scheme and examiner report linked separately. Files open on " +
        board.name +
        "’s own site.",
      badges: [
        subject.series + " series",
        subject.papers + " papers",
        subject.count.toLocaleString("en-GB") + " PDFs",
        "Checked " + REVIEWED,
      ],
      main:
        (() => {
          const notesCourse = ALEVEL_STUDY_NOTES[board.name]?.[subject.slug];
          return notesCourse
            ? '<div class="static-card" style="margin-bottom:16px"><h2>Free revision courses</h2><p class="static-muted">Revise ' +
                esc(subject.name) +
                " with free " +
                esc(board.name) +
                ' A-Level spec-point notes, organised by chapter and topic.</p><div class="static-actions"><a class="static-btn static-primary" href="/courses/' +
                esc(notesCourse) +
                '/study-notes/">Open ' +
                esc(subject.name) +
                " course →</a></div></div>"
            : "";
        })() +
        '<div class="static-card">' +
        aLevelSeriesTable(data, board.name, subject.name) +
        '<p class="static-source">Source: <a href="' +
        esc(board.name === "Edexcel" ? ALEVEL_SOURCES.Edexcel : data.page) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(board.name) +
        " official past papers ↗</a> · Checked " +
        esc(REVIEWED) +
        ' · <a href="mailto:' +
        REPORT_EMAIL +
        "?subject=" +
        encodeURIComponent(board.name + " A-Level " + subject.name + " paper link correction") +
        '">Report a broken or missing link</a></p></div>',
    }),
  };
}

function mocksPage() {
  const latest = latestSeries("AQA", "Mathematics");
  const samples = [142, 166, 192].map((mark) => ({
    mark,
    grade: latest ? gradeForMark(mark, latest.boundaries) : "—",
  }));
  return {
    title: "My progress: mock exams, papers and tests",
    description: clipDescription(
      "See how progress tracking works before you sign in: log full mocks, individual papers and tests, then compare percentages and grades across the year.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/mocks"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "My progress", path: "/mocks" },
    ]),
    body: pageHtml({
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "My progress" }],
      eyebrow: "Your progress",
      h1: "My progress",
      lede: "Track full mocks, single papers and class tests by subject. See the grade your latest mock would have earned, then check what you need next.",
      badges: ["Sample data", "Free account to save"],
      main:
        '<div class="static-grid"><section class="static-card"><h2>AQA GCSE Mathematics · Higher</h2><p class="static-muted">Sample mocks · ' +
        GCSE_LATEST_YEAR +
        " series · out of " +
        esc(latest?.maxMark ?? 240) +
        "</p>" +
        '<div class="static-scroll" tabindex="0" role="region" aria-label="Data table"><table class="static-table"><thead><tr><th scope=\"col\">Mock</th><th scope=\"col\">Mark</th><th scope=\"col\">Grade</th></tr></thead><tbody>' +
        samples
          .map(
            (sample, index) =>
              "<tr><td>Mock " +
              (index + 1) +
              '</td><td class="static-num">' +
              sample.mark +
              " / " +
              esc(latest?.maxMark ?? 240) +
              '</td><td><span class="static-grade-pill">' +
              esc(sample.grade) +
              "</span></td></tr>",
          )
          .join("") +
        '</tbody></table></div><p class="static-muted">The live tracker keeps the subjects you pin, stores each result, and charts the trend across the year.</p><div class="static-actions"><a class="static-btn static-primary" href="/auth/">Sign in to save your progress</a><a class="static-btn" href="/predictor/">Calculate a grade first</a></div></section>' +
        toolsCard("Try it without an account") +
        "</div>",
    }),
  };
}

function plannerPage() {
  return {
    title: "Study planner and exam countdown",
    description: clipDescription(
      "Build a week-by-week study plan from your exam dates, subjects, weekly hours and weakest topics. Works without an account, then syncs when you sign in.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/planner"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Study planner", path: "/planner" },
    ]),
    body: pageHtml({
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Study planner" }],
      eyebrow: "Study planner",
      h1: "Study planner and exam countdown",
      lede: "Add your subjects, exam dates and weekly study hours. The planner turns your dates, hours and weakest topics into a week-by-week schedule, and the home page shows a countdown to each exam.",
      badges: ["Free", "Works without an account"],
      main:
        '<div class="static-grid"><section class="static-card"><h2>How the planner works</h2><ul class="static-list"><li>Choose each subject you are sitting.</li><li>Set the exam date and how many hours a week you can study.</li><li>Get a week-by-week plan that puts your weakest topics first as the exam gets closer.</li></ul><p class="static-muted">Your plan is saved in this browser straight away. Sign in to sync it with your account and keep it across devices.</p><div class="static-actions"><a class="static-btn static-primary" href="/mocks/">Log a mock result</a><a class="static-btn" href="/gcse/">Browse GCSE subjects</a></div></section>' +
        toolsCard("Plan from real boundaries") +
        "</div>",
    }),
  };
}

function breadcrumbJson(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

const ROADMAP_TAG_LABELS = {
  feature: "Feature",
  data: "Data",
  fix: "Fix",
  deploy: "Deploy",
  database: "Database",
  notes: "Notes",
};
const ROADMAP_TAG_ORDER = ["feature", "data", "fix", "deploy", "database", "notes"];
function roadmapDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
  if (!match) return String(value);
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
function roadmapVersionParts(value) {
  if (!/^\d+(?:\.\d+)*$/.test(String(value))) return null;
  return String(value).split(".").map(Number);
}
function compareRoadmapVersions(left, right) {
  const a = roadmapVersionParts(left) || [];
  const b = roadmapVersionParts(right) || [];
  const length = Math.max(a.length, b.length);
  for (let index = 0; index < length; index += 1) {
    const difference = (a[index] || 0) - (b[index] || 0);
    if (difference !== 0) return difference;
  }
  return 0;
}
function roadmapPage() {
  const rawEntries = Array.isArray(ROADMAP?.entries) ? ROADMAP.entries : [];
  const entries = rawEntries
    .map((entry, index) => ({ entry, index }))
    .filter(
      ({ entry }) =>
        entry &&
        ROADMAP_TAG_LABELS[entry.tag] &&
        entry.title &&
        entry.description &&
        typeof entry.date === "string" &&
        typeof entry.version === "string" &&
        Number.isInteger(entry.subNumber) &&
        entry.subNumber >= 1,
    )
    .map(({ entry, index }) => ({ ...entry, index }));
  const counts = { all: entries.length };
  for (const tag of ROADMAP_TAG_ORDER) counts[tag] = 0;
  for (const entry of entries) counts[entry.tag] += 1;

  const rawReleases = Array.isArray(ROADMAP?.releases) ? ROADMAP.releases : [];
  const releases = rawReleases
    .filter(
      (release) =>
        release &&
        typeof release.version === "string" &&
        typeof release.title === "string" &&
        typeof release.summary === "string" &&
        typeof release.date === "string",
    )
    .slice()
    .sort((a, b) => compareRoadmapVersions(a.version, b.version))
    .map((release) => {
      const releaseEntries = entries
        .filter((entry) => entry.version === release.version)
        .slice()
        .sort((a, b) =>
          a.date === b.date ? b.index - a.index : String(a.date).localeCompare(String(b.date)),
        );
      const partMap = new Map();
      for (const entry of releaseEntries) {
        if (!partMap.has(entry.subNumber)) partMap.set(entry.subNumber, []);
        partMap.get(entry.subNumber).push(entry);
      }
      const parts = [...partMap.entries()]
        .sort(([a], [b]) => a - b)
        .map(([subNumber, partEntries]) => {
          const titled = partEntries.find(
            (entry) => typeof entry.partTitle === "string" && entry.partTitle.trim(),
          );
          return {
            id: "v" + release.version + "." + subNumber,
            number: release.version + "." + subNumber,
            title: titled ? titled.partTitle.trim() : partEntries[0].title,
            entries: partEntries,
          };
        });
      return {
        id: "v" + release.version,
        version: release.version,
        title: release.title,
        summary: release.summary,
        date: release.date,
        status: release.status === "planned" ? "planned" : undefined,
        subjectGroups: release.subjectGroups === true,
        entryCount: parts.reduce((total, part) => total + part.entries.length, 0),
        partCount: parts.length,
        parts,
      };
    });
  const shippedReleases = releases.filter((release) => release.status !== "planned");
  const plannedReleases = releases.filter((release) => release.status === "planned");
  const currentRelease =
    shippedReleases.length > 0 ? shippedReleases[shippedReleases.length - 1] : null;

  const controls =
    '<div class="static-roadmap-controls">' +
    '<input type="search" class="static-roadmap-search" aria-label="Search roadmap stops, subjects, boards and fixes" placeholder="Search stops, subjects, boards and fixes" data-roadmap-search>' +
    '<div class="static-roadmap-actions">' +
    '<button type="button" class="static-roadmap-action" data-roadmap-action="expand-all">Expand all</button>' +
    '<button type="button" class="static-roadmap-action" data-roadmap-action="collapse-all">Collapse all</button>' +
    "</div></div>";
  const filters =
    '<div class="static-roadmap-filters" role="group" aria-label="Filter roadmap updates by type">' +
    '<button type="button" class="static-roadmap-filter" data-roadmap-filter="all" aria-pressed="true">All updates <span>' +
    counts.all +
    "</span></button>" +
    ROADMAP_TAG_ORDER.map(
      (tag) =>
        '<button type="button" class="static-roadmap-filter" data-roadmap-filter="' +
        tag +
        '" aria-pressed="false">' +
        ROADMAP_TAG_LABELS[tag] +
        " <span>" +
        counts[tag] +
        "</span></button>",
    ).join("") +
    "</div>";

  const releasesHtml = releases
    .map((release) => {
      const isPlanned = release.status === "planned";
      const isCurrent = !isPlanned && currentRelease !== null && release.id === currentRelease.id;
      const partsHtml = isPlanned
        ? '<div class="static-roadmap-planned"><strong>' +
          esc(release.title) +
          " are planned but not started yet.</strong><p>Subject sets, boards and notes will appear here when this stop starts.</p></div>"
        : release.parts
            .map((part) => {
              const entriesHtml = part.entries
                .map((entry) => {
                  const commits = Array.isArray(entry.commits)
                    ? entry.commits
                        .filter(Boolean)
                        .map(
                          (hash) =>
                            '<a href="https://github.com/Albin-Prince/gradeboundaryexplorer/commit/' +
                            encodeURIComponent(hash) +
                            '" rel="noreferrer">' +
                            esc(String(hash).slice(0, 7)) +
                            " ↗</a>",
                        )
                        .join(" ")
                    : "";
                  return (
                    '<li class="static-card static-roadmap-entry" data-roadmap-tag="' +
                    esc(entry.tag) +
                    '"><div class="static-roadmap-entry-meta"><span class="static-roadmap-tag static-roadmap-tag-' +
                    esc(entry.tag) +
                    '">' +
                    esc(ROADMAP_TAG_LABELS[entry.tag]) +
                    '</span><span class="static-roadmap-entry-date">' +
                    esc(roadmapDate(entry.date)) +
                    "</span></div><h4>" +
                    esc(entry.title) +
                    "</h4><p>" +
                    esc(entry.description) +
                    "</p>" +
                    (commits
                      ? '<p class="static-roadmap-commits">Commit ' + commits + "</p>"
                      : "") +
                    "</li>"
                  );
                })
                .join("");
              const updateWord = part.entries.length === 1 ? "update" : "updates";
              const partNoun = release.subjectGroups ? "subject" : "part";
              return (
                '<details class="static-roadmap-part" id="' +
                esc(part.id) +
                '" data-roadmap-part="' +
                esc(part.number) +
                '"><summary class="static-roadmap-part-summary"><span class="static-roadmap-part-number">' +
                esc(part.number) +
                '</span><span class="static-roadmap-part-title" role="heading" aria-level="3">' +
                esc(part.title) +
                '</span><span class="static-roadmap-part-meta">' +
                part.entries.length +
                " " +
                updateWord +
                '</span><span class="static-roadmap-anchor" aria-hidden="true">#</span></summary><div class="static-roadmap-part-body"><a class="static-roadmap-anchor" href="#' +
                esc(part.id) +
                '" aria-label="Link to ' +
                partNoun +
                " " +
                esc(part.number) +
                '">#</a><ol class="static-roadmap-list">' +
                entriesHtml +
                "</ol></div></details>"
              );
            })
            .join("");
      const partWord = release.subjectGroups
        ? release.partCount === 1
          ? "subject"
          : "subjects"
        : release.partCount === 1
          ? "part"
          : "parts";
      const entryWord = release.entryCount === 1 ? "update" : "updates";
      const state = isPlanned ? "planned" : isCurrent ? "current" : "done";
      const status = isCurrent
        ? '<span class="static-roadmap-status static-roadmap-status-current"><span aria-hidden="true">★</span> Current point</span>'
        : isPlanned
          ? '<span class="static-roadmap-status static-roadmap-status-planned"><span aria-hidden="true">◌</span> Not started yet</span>'
          : '<span class="static-roadmap-status static-roadmap-status-done"><span aria-hidden="true">✓</span> Done</span>';
      const metaHtml = isPlanned
        ? "Planned stop · Not started yet"
        : esc(roadmapDate(release.date)) +
          " · " +
          release.partCount +
          " " +
          partWord +
          " · " +
          release.entryCount +
          " " +
          entryWord;
      const nodeSymbol = isCurrent ? "★" : isPlanned ? "◌" : "✓";
      return (
        '<li class="static-roadmap-stop" data-roadmap-stop="true" data-roadmap-state="' +
        state +
        '">' +
        (state === "done"
          ? '<span class="static-roadmap-rail-seg" aria-hidden="true"></span>'
          : "") +
        '<span class="static-roadmap-node" aria-hidden="true">' +
        nodeSymbol +
        '</span><details class="static-roadmap-sign" id="' +
        esc(release.id) +
        '" data-roadmap-version="' +
        esc(release.version) +
        '"' +
        (isCurrent ? " open" : "") +
        '><summary class="static-roadmap-sign-head"><span class="static-roadmap-sign-copy"><span class="static-roadmap-sign-top"><span class="static-roadmap-version">' +
        esc(release.version) +
        "</span>" +
        status +
        '</span><span class="static-roadmap-release-title" role="heading" aria-level="2">' +
        esc(release.title) +
        '</span><span class="static-roadmap-release-meta">' +
        metaHtml +
        '</span><span class="static-roadmap-release-summary-text">' +
        esc(release.summary) +
        '</span></span><span class="static-roadmap-chevron" aria-hidden="true">▾</span></summary><div class="static-roadmap-parts"><a class="static-roadmap-anchor" href="#' +
        esc(release.id) +
        '" aria-label="Link to stop ' +
        esc(release.version) +
        '">#</a>' +
        partsHtml +
        "</div></details></li>"
      );
    })
    .join("");
  const totalParts = releases.reduce((total, release) => total + release.partCount, 0);
  const activeRelease =
    currentRelease || (releases.length > 0 ? releases[releases.length - 1] : null);
  const main =
    '<div class="static-roadmap-wrap">' +
    controls +
    filters +
    '<p class="static-muted static-roadmap-count">Showing <strong>' +
    releases.length +
    "</strong> stops (<strong>" +
    shippedReleases.length +
    "</strong> shipped" +
    (plannedReleases.length ? ", <strong>" + plannedReleases.length + "</strong> planned" : "") +
    "), <strong>" +
    totalParts +
    "</strong> subjects and parts, and <strong>" +
    entries.length +
    "</strong> updates on the road, oldest first. Open a notes stop to see its subjects, then open a subject to see its boards and notes.</p>" +
    '<div class="static-roadmap-road" data-roadmap-timeline data-roadmap-road' +
    (activeRelease ? ' data-road-active-stop="' + esc(activeRelease.id) + '"' : "") +
    '><div class="static-roadmap-rail" aria-hidden="true"></div>' +
    '<ol class="static-roadmap-stops" aria-label="Roadmap stops, oldest first">' +
    releasesHtml +
    "</ol></div></div>";
  return {
    title: "Roadmap: every change to Grade Explorer",
    description: clipDescription(
      "The public roadmap for Grade Explorer: milestones with grouped GCSE and A-level notes stops, and earlier releases from the first commit to now.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/roadmap"),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Roadmap — every change to Grade Explorer",
        description:
          "Release milestones and numbered parts covering features, grade boundary data, past-paper libraries, study tools and revision notes from the first commit to now.",
        url: pageUrl("/roadmap"),
        dateModified: ROADMAP?.updated || undefined,
      },
      breadcrumbJson([
        { name: "Home", path: "/" },
        { name: "Roadmap", path: "/roadmap" },
      ]),
    ],
    body: pageHtml({
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Roadmap" }],
      eyebrow: "Public roadmap",
      h1: "Roadmap",
      lede: "Follow the road through every milestone in Grade Explorer, from the first build at the top to the current point at the bottom. GCSE and A-level notes are grouped into stops: open a stop to see its subjects, then open a subject to see its boards and notes. A-level notes add chapters and expandable topics. The site stays free, with no paywall and no ads.",
      main,
    }),
  };
}

function studyToolsHubBody() {
  const tools = [
    [
      "Grade calculator",
      "/predictor/",
      "Turn a raw mock mark into a grade for every published series.",
    ],
    ["Compare boundaries", "/explorer/", "Line up boards, subjects and series side by side."],
    [
      "Grade boundary lookup",
      "/study-tools/boundary-lookup/",
      "Pick a board, subject and year to see every grade threshold.",
    ],
    [
      "What mark do I need?",
      "/study-tools/mark-needed/",
      "Reverse calculator: choose a grade and series to see the minimum mark.",
    ],
    [
      "Old ↔ new boundary converter",
      "/study-tools/grade-converter/",
      "Compare what a grade needed in an older series with the newest series.",
    ],
    [
      "Old to new GCSE grade converter",
      "/study-tools/grade-converter-old-new/",
      "Compare old A*–G GCSE grades with new 9–1 grades using Ofqual's official mapping.",
    ],
    [
      "Summer 2026 exam timetable",
      "/study-tools/exam-timetable/",
      "Filter official GCSE and A-Level exam dates by board, subject, tier and date.",
    ],
    [
      "Revision planner",
      "/study-tools/revision-planner/",
      "Set exam dates and get a week-by-week plan linked to matching revision notes.",
    ],
    [
      "Mock exam tracker",
      "/study-tools/mock-tracker/",
      "Log private mock results and see them against current grade boundaries.",
    ],
  ];
  return (
    '<div class="static-grid">' +
    tools
      .map(
        ([title, href, detail]) =>
          '<a class="static-card" href="' +
          href +
          '"><h2>' +
          esc(title) +
          '</h2><p class="static-muted">' +
          esc(detail) +
          '</p><span class="static-link">Open tool →</span></a>',
      )
      .join("") +
    "</div>" +
    '<section class="static-card static-section"><h2>New: Summer 2026 exam timetable</h2><p class="static-muted">Official dates from AQA, OCR, WJEC, Eduqas and CCEA. Edexcel is shown as not published because Pearson no longer has a live Summer 2026 timetable. <a href="/study-tools/exam-timetable/">Open the exam timetable</a>.</p></section>'
  );
}

function studyToolsPage() {
  return {
    title: "Free GCSE & A-Level study tools",
    description: clipDescription(
      "Free study tools: grade boundary lookup, what-mark-do-I-need reverse calculator, grade converters, Summer 2026 exam timetable, revision planner and private mock tracker.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/study-tools"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Study tools", path: "/study-tools" },
    ]),
    body: pageHtml({
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Study tools" }],
      eyebrow: "Study tools",
      h1: "Study tools",
      lede: "Small, fast helpers built on the same official grade boundaries as the rest of Grade Explorer. Everything is free, needs no account and shows no ads.",
      main: studyToolsHubBody(),
    }),
  };
}

function boundaryLookupPage() {
  return {
    title: "GCSE & A-Level grade boundary lookup",
    description: clipDescription(
      "Look up the minimum mark for every grade in any published GCSE or A-Level series. Choose qualification, board, subject, tier and year to see the official grade boundaries.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/study-tools/boundary-lookup"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Study tools", path: "/study-tools" },
      { name: "Boundary lookup", path: "/study-tools/boundary-lookup" },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Study tools", href: "/study-tools/" },
        { label: "Boundary lookup" },
      ],
      eyebrow: "Boundary lookup",
      h1: "Grade boundary lookup",
      lede: "Choose a board, subject and series to see the minimum mark for every grade, exactly as the official boundary table records it.",
      main: '<div class="static-card"><h2>What you can look up</h2><p class="static-muted">Every GCSE and A-Level subject in the archive, across AQA, Edexcel and OCR, with separate tier and route rows where boards publish them. Pick a series to see each grade, the minimum raw mark and the percentage of the total.</p><div class="static-actions"><a class="static-btn static-primary" href="/study-tools/boundary-lookup/">Open the boundary lookup</a><a class="static-btn" href="/study-tools/mark-needed/">What mark do I need?</a><a class="static-btn" href="/study-tools/">All study tools</a></div></div>',
    }),
  };
}

function markNeededPage() {
  return {
    title: "What mark do I need for grade X?",
    description: clipDescription(
      "Reverse grade calculator: choose your board, subject, tier, series and target grade to see the exact minimum mark you need, taken straight from the official grade boundaries.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/study-tools/mark-needed"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Study tools", path: "/study-tools" },
      { name: "What mark do I need?", path: "/study-tools/mark-needed" },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Study tools", href: "/study-tools/" },
        { label: "What mark do I need?" },
      ],
      eyebrow: "Reverse calculator",
      h1: "What mark do I need for grade X?",
      lede: "Pick the grade you are aiming for and the series you are sitting to see the exact minimum mark and percentage from the official grade boundaries.",
      main: '<div class="static-card"><h2>Grade to mark, in reverse</h2><p class="static-muted">Choose your qualification, board, subject, tier or route, series and target grade. The tool returns the lowest mark awarded that grade in that series, with the full boundary table for context. It uses the same boundary rows as the grade calculator, so the answer is exact, not an estimate.</p><div class="static-actions"><a class="static-btn static-primary" href="/study-tools/mark-needed/">Open the reverse calculator</a><a class="static-btn" href="/study-tools/boundary-lookup/">Boundary lookup</a><a class="static-btn" href="/study-tools/">All study tools</a></div></div>',
    }),
  };
}

function gradeConverterPage() {
  return {
    title: "Old and new grade boundary converter",
    description: clipDescription(
      "Convert a GCSE 9-1 or A-Level grade between an older series and the newest series. See the minimum mark each grade needed in both years and what an old mark would earn today.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/study-tools/grade-converter"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Study tools", path: "/study-tools" },
      { name: "Old and new grade converter", path: "/study-tools/grade-converter" },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Study tools", href: "/study-tools/" },
        { label: "Old ↔ new grade converter" },
      ],
      eyebrow: "Old ↔ new",
      h1: "Old ↔ new grade converter",
      lede: "Compare what each 9–1 grade (or A*–E grade at A-Level) needed in an older series with the newest series, using the site's published grade boundaries. You can also see what an old mark would earn in the new series.",
      main: '<div class="static-card"><h2>Compare any two series</h2><p class="static-muted">Choose a subject, tier or route, an old series and a new series. The converter shows the minimum mark for your chosen grade in both years, the grade your old mark would earn in the new series, and a full grade-by-grade comparison table. When a series used a different total, marks are scaled proportionally, just like the grade calculator.</p><div class="static-actions"><a class="static-btn static-primary" href="/study-tools/grade-converter/">Open the grade converter</a><a class="static-btn" href="/study-tools/boundary-lookup/">Boundary lookup</a><a class="static-btn" href="/study-tools/">All study tools</a></div></div>',
    }),
  };
}

/** Static, ordered course list for /study-notes/ so crawlers and no-JS readers see
 * the same level -> subject -> board -> tier order as the hydrated page. */
function courseCardsHtml() {
  let cards = [];
  try {
    const raw = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), "src/data/course-cards.json"), "utf8"),
    );
    cards = Array.isArray(raw?.courses) ? raw.courses : [];
  } catch {
    return "";
  }
  const boardRank = ["AQA", "Edexcel", "OCR", "WJEC", "Eduqas", "CCEA"];
  const tierRank = { Foundation: 0, Higher: 1 };
  const seen = new Set();
  let html =
    '<div class="static-cards">' +
    [
      ["core", "Core", "Maths, sciences, English and statistics"],
      ["languages", "Languages", "Modern, community and classical languages"],
      ["humanities", "Humanities", "History, geography, RS, business and more"],
      ["extras", "Extras", "Arts, technology, social sciences and others"],
    ]
      .map(
        ([id, label, blurb]) =>
          '<div class="static-card"><span id="group-' +
          id +
          '"></span><strong>' +
          label +
          '</strong><span class="static-muted">' +
          blurb +
          "</span></div>",
      )
      .join("") +
    "</div>";
  for (const level of ["GCSE", "A-Level"]) {
    const inLevel = cards.filter((card) => card.level === level);
    if (!inLevel.length) continue;
    const subjects = [...new Set(inLevel.map((card) => card.subject))];
    html +=
      '<section class="static-course-level" id="level-' +
      esc(slugify(level)) +
      '"><h2>' +
      esc(level) +
      " courses</h2>";
    for (const subject of subjects) {
      const list = inLevel
        .filter((card) => card.subject === subject)
        .sort(
          (a, b) =>
            boardRank.indexOf(a.board) - boardRank.indexOf(b.board) ||
            (tierRank[a.tier] ?? 9) - (tierRank[b.tier] ?? 9) ||
            String(a.title).localeCompare(String(b.title), "en"),
        );
      const slug = slugify(subject);
      const anchor = seen.has(slug) ? "" : ' id="subject-' + esc(slug) + '"';
      seen.add(slug);
      html +=
        '<section class="static-course-subject"' +
        anchor +
        "><h3>" +
        esc(subject) +
        '</h3><ul class="static-course-cards">';
      for (const card of list) {
        const chips = [
          card.board,
          card.tier,
          card.noteCount + (card.noteCount === 1 ? " note" : " notes"),
          card.newestYear ? "Newest exam " + card.newestYear : "",
        ]
          .filter(Boolean)
          .join(" · ");
        html +=
          '<li><a class="static-card" href="' +
          esc(card.href) +
          '"><strong>' +
          esc(card.title) +
          '</strong><span class="static-muted">' +
          esc(chips) +
          "</span></a></li>";
      }
      html += "</ul></section>";
    }
    html += "</section>";
  }
  return html;
}

function studyNotesPage() {
  return {
    title: "GCSE & A-Level revision courses by subject",
    description: clipDescription(
      "Free GCSE and A-level revision courses for Maths, Sciences, English, Languages and Humanities. Browse by subject, board and tier, with worked examples.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/study-notes"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Courses", path: "/study-notes" },
    ]),
    body: pageHtml({
      breadcrumbs: [{ label: "Home", href: "/" }, { label: "Courses" }],
      eyebrow: "Courses",
      h1: "Courses",
      lede: "Free GCSE and A-level revision courses, written topic by topic with clear explanations, worked examples and exam practice. Courses are ordered by level, then subject, board and tier. Search or filter to find yours. No paywall and no ads.",
      main:
        courseCardsHtml() +
        '<div class="static-actions"><a class="static-btn static-primary" href="/study-notes/">Open courses</a><a class="static-btn" href="/courses/">Past papers</a><a class="static-btn" href="/study-tools/">Study tools</a></div>',
    }),
  };
}

function examTimetablePage() {
  return {
    title: "Summer 2026 exam timetable: GCSE & A-Level",
    description: clipDescription(
      "Search official Summer 2026 GCSE and A-Level exam dates for AQA, OCR, WJEC, Eduqas and CCEA. Filter by board, subject, tier and date. Dates come only from each board's own timetable PDF.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/study-tools/exam-timetable"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Study tools", path: "/study-tools" },
      { name: "Exam timetable", path: "/study-tools/exam-timetable" },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Study tools", href: "/study-tools/" },
        { label: "Exam timetable" },
      ],
      eyebrow: "Exam timetable",
      h1: "Summer 2026 exam timetable",
      lede: "Find official GCSE and A-Level exam dates for AQA, OCR, WJEC, Eduqas and CCEA. Filter by board, subject, tier and date. Every date comes from the board's own timetable.",
      main:
        '<div class="static-card"><h2>Official dates only</h2><p class="static-muted">' +
        formatCount(TIMETABLE_EXAM_COUNT) +
        ' GCSE and A-Level exam rows are stored from the official Summer 2026 timetable PDFs of AQA, OCR, WJEC, Eduqas and CCEA. Edexcel is shown plainly as not published: Pearson&rsquo;s live timetable page lists Summer 2027 and Autumn 2026, and its Summer 2026 PDF links return 404. We do not invent dates. AQA and OCR rows cover GCSE and A-Level papers only (AS-only rows excluded); WJEC, Eduqas and CCEA include AS units inside the A-Level rows.</p><div class="static-actions"><a class="static-btn static-primary" href="/study-tools/exam-timetable/">Open the exam timetable</a><a class="static-btn" href="/study-tools/revision-planner/">Plan revision</a><a class="static-btn" href="/study-tools/">All study tools</a></div></div>',
    }),
  };
}

function oldNewGradeConverterPage() {
  return {
    title: "Old to new GCSE grade converter: A*–G to 9–1",
    description: clipDescription(
      "Compare old GCSE A*–G grades with the new 9–1 grades using Ofqual's official comparable points and broad grade groups. Includes both directions and named official sources.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/study-tools/grade-converter-old-new"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Study tools", path: "/study-tools" },
      { name: "Old to new grade converter", path: "/study-tools/grade-converter-old-new" },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Study tools", href: "/study-tools/" },
        { label: "Old to new grade converter" },
      ],
      eyebrow: "Old GCSE grades → 9–1",
      h1: "Old to new GCSE grade converter",
      lede: "Compare an old A*–G GCSE grade with the 9–1 grades used in England since 2017. The scales are not directly interchangeable, so this tool shows Ofqual's official comparable points separately from the broad grade groups.",
      main: '<div class="static-card"><h2>Official comparable points</h2><p class="static-muted">Ofqual sets three comparable points: the bottom of grade 7 is aligned with the bottom of grade A, the bottom of grade 4 is aligned with the bottom of grade C, and the bottom of grade 1 is aligned with the bottom of grade G. The other grades are described as broad groups. The page names and links the official Ofqual and board sources.</p><div class="static-actions"><a class="static-btn static-primary" href="/study-tools/grade-converter-old-new/">Open the old to new converter</a><a class="static-btn" href="/study-tools/grade-converter/">Compare series boundaries</a><a class="static-btn" href="/study-tools/">All study tools</a></div></div>',
    }),
  };
}

function mockTrackerPage() {
  return {
    title: "Mock exam tracker: private mock results",
    description: clipDescription(
      "Record mock exam results per subject and see them against current grade boundaries. Sign in to keep results private in your account with Supabase row-level security.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/study-tools/mock-tracker"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Study tools", path: "/study-tools" },
      { name: "Mock exam tracker", path: "/study-tools/mock-tracker" },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Study tools", href: "/study-tools/" },
        { label: "Mock exam tracker" },
      ],
      eyebrow: "Study tools",
      h1: "Mock exam tracker",
      lede: "Record mock results by subject, compare each paper with the current grade boundaries, and see the grade your latest mock would earn. Free, with no ads.",
      main: '<div class="static-card"><h2>Private by default</h2><p class="static-muted">When you are signed in, mock results and subjects are saved to your own account and protected by Supabase row-level security: only you can read, add, edit or delete your rows. Signed-out visitors can try the tracker, but those results stay only in this browser on this device.</p><div class="static-actions"><a class="static-btn static-primary" href="/study-tools/mock-tracker/">Open the mock tracker</a><a class="static-btn" href="/study-tools/revision-planner/">Revision planner</a><a class="static-btn" href="/study-tools/">All study tools</a></div></div>',
    }),
  };
}

function revisionPlannerPage() {
  return {
    title: "Revision planner: exam dates to weekly plan",
    description: clipDescription(
      "Set your exam dates and weekly study hours to get a week-by-week revision plan. Each block links to a matching revision topic note, or to subject notes when only the course index is known. Free, and syncs when you sign in.",
      DESCRIPTION_MAX,
    ),
    canonical: pageUrl("/study-tools/revision-planner"),
    jsonLd: breadcrumbJson([
      { name: "Home", path: "/" },
      { name: "Study tools", path: "/study-tools" },
      { name: "Revision planner", path: "/study-tools/revision-planner" },
    ]),
    body: pageHtml({
      breadcrumbs: [
        { label: "Home", href: "/" },
        { label: "Study tools", href: "/study-tools/" },
        { label: "Revision planner" },
      ],
      eyebrow: "Study tools",
      h1: "Revision planner",
      lede: "Set your exam dates and weekly study hours to get a week-by-week revision plan. Each block links to a matching revision topic note, or to subject notes when only the course index is known — free, and it works without an account.",
      main: '<div class="static-card"><h2>Exam dates to weekly plan</h2><p class="static-muted">Add each subject and its exam date. The planner counts down to the next exam and builds a week-by-week plan that links each study block to a matching revision topic note from the notes for that course, or to subject notes when only the course index is known (for example on a weak-topic paper link). Tiered subjects with separate Foundation and Higher notes ask you to choose a tier. It works on this device without an account and syncs when you sign in.</p><div class="static-actions"><a class="static-btn static-primary" href="/study-tools/revision-planner/">Open the revision planner</a><a class="static-btn" href="/study-notes/">Browse courses</a><a class="static-btn" href="/study-tools/">All study tools</a></div></div>',
    }),
  };
}

function pageFor(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") return homePage();
  if (path === "/study-notes") return studyNotesPage();
  if (path === "/study-tools") return studyToolsPage();
  if (path === "/study-tools/boundary-lookup") return boundaryLookupPage();
  if (path === "/study-tools/mark-needed") return markNeededPage();
  if (path === "/study-tools/grade-converter") return gradeConverterPage();
  if (path === "/study-tools/grade-converter-old-new") return oldNewGradeConverterPage();
  if (path === "/study-tools/exam-timetable") return examTimetablePage();
  if (path === "/study-tools/mock-tracker") return mockTrackerPage();
  if (path === "/study-tools/revision-planner") return revisionPlannerPage();
  if (path === "/roadmap") return roadmapPage();
  if (path === "/gcse") return gcsePage();
  if (path === "/courses") return coursesPage();
  if (path === "/courses/gcse") return coursesGcsePage();
  if (path === "/courses/a-level") return aLevelPage();
  if (path === "/explorer") return explorerPage();
  if (path === "/predictor") return predictorPage();
  if (path === "/mocks") return mocksPage();
  if (path === "/planner") return plannerPage();
  let match = path.match(/^\/gcse\/([^/]+)\/([^/]+)\/calculator$/);
  if (match) {
    const found = SUBJECTS.get(match[1] + "/" + match[2]);
    return found ? calculatorPage(found.board, found.subject) : null;
  }
  match = path.match(/^\/gcse\/([^/]+)\/([^/]+)$/);
  if (match) {
    const found = SUBJECTS.get(match[1] + "/" + match[2]);
    return found ? subjectPage(found.board, found.subject) : null;
  }
  match = path.match(/^\/gcse\/([^/]+)$/);
  if (match) {
    const board = BOARDS.find((name) => slugify(name) === match[1]);
    return board ? boardPage(board) : null;
  }
  match = path.match(/^\/courses\/gcse\/([^/]+)$/);
  if (match) {
    const board = BOARDS.find((name) => slugify(name) === match[1]);
    return board ? coursesBoardPage(board) : null;
  }
  match = path.match(/^\/courses\/a-level\/([^/]+)\/([^/]+)$/);
  if (match) {
    const board = ALEVEL_BOARDS.find((name) => slugify(name.name) === match[1]);
    const subject = board?.subjects.find((item) => item.slug === match[2]);
    return board && subject ? aLevelSubjectPage(board, subject) : null;
  }
  match = path.match(/^\/courses\/a-level\/([^/]+)$/);
  if (match) {
    const board = ALEVEL_BOARDS.find((name) => slugify(name.name) === match[1]);
    return board ? aLevelBoardPage(board) : null;
  }
  if (Object.prototype.hasOwnProperty.call(NOTES_STATIC_PAGES, path)) {
    const notePage = NOTES_STATIC_PAGES[path];
    const crumbs = notePage.crumbs ?? [{ name: "Home", path: "/" }];
    const jsonLd = [breadcrumbJsonLd(crumbs)];
    if (notePage.kind === "note") {
      jsonLd.push(
        articleJsonLd({
          headline: notePage.h1,
          description: notePage.description,
          url: path,
          dateModified: notePage.dateModified,
        }),
      );
    } else {
      jsonLd.push(
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: notePage.h1,
          description: notePage.description,
          url: pageUrl(path),
        },
        courseJsonLd({
          name: notePage.courseName || notePage.h1,
          description: notePage.description,
          url: path,
          board: notePage.board,
        }),
      );
    }
    return {
      title: notePage.title,
      description: notePage.description,
      canonical: pageUrl(path),
      jsonLd,
      hydration: notePage.hydration,
      body: pageHtml({
        breadcrumbs: notePage.breadcrumbs,
        eyebrow: notePage.eyebrow,
        h1: notePage.h1,
        lede: notePage.lede,
        main: notePage.main,
      }),
    };
  }
  if (path.startsWith("/courses/")) {
    return {
      title: "Revision notes and past papers",
      description: clipDescription(
        "Browse revision notes and past-paper sets in the Grade Explorer library.",
        DESCRIPTION_MAX,
      ),
      canonical: pageUrl(path),
      jsonLd: breadcrumbJson([
        { name: "Home", path: "/" },
        { name: "Past papers", path: "/courses" },
        { name: "Revision notes", path },
      ]),
      body: pageHtml({
        breadcrumbs: [
          { label: "Home", href: "/" },
          { label: "Past papers", href: "/courses" },
          { label: "Revision notes" },
        ],
        h1: "Revision notes",
        lede: "Notes and paper sets stored in the Grade Explorer revision library.",
        main: '<div class="static-card"><p class="static-muted">This page is part of the revision library. Browse GCSE subjects for boundaries, the mark converter and official papers.</p><div class="static-actions"><a class="static-btn static-primary" href="/courses/gcse/">Browse GCSE</a></div></div>',
      }),
    };
  }
  return null;
}

export const STATIC_CSS = [
  ":root{--navy:#0f172a;--blue:#1e40af;--sky:#7dd3fc;--ink:#0f172a;--muted:#475569;--line:#e2e8f0;--soft:#f8fafc}",
  "*{box-sizing:border-box}html{scroll-behavior:smooth}",
  "body{margin:0;background:#f8fafc;color:var(--ink);font-family:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit}",
  ".static-skip{position:absolute;left:-9999px;top:0;z-index:100;background:#0f172a;color:#fff;padding:10px 14px;border-radius:0 0 6px 0;font-weight:600;text-decoration:none}.static-skip:focus,.static-skip:focus-visible{left:0;outline:3px solid #93c5fd;outline-offset:2px}",
  "a:focus-visible,button:focus-visible,summary:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,[tabindex]:focus-visible{outline:2px solid #1e40af;outline-offset:2px}.static-strip a:focus-visible{outline-color:#93c5fd}#main-content:focus{outline:none}",
  ".static-strip{background:var(--navy);color:#cbd5e1;text-align:center;padding:7px 16px;font-size:12px}.static-strip strong{color:#fff}.static-strip a{color:var(--sky);font-weight:600;text-decoration:none}.static-strip a:hover{text-decoration:underline}",
  ".static-header{position:sticky;top:0;z-index:20;background:#fff;border-bottom:1px solid var(--line)}",
  ".static-header-inner{max-width:1120px;margin:0 auto;padding:0 20px;height:64px;display:flex;align-items:center;gap:24px}",
  ".static-mobile-nav{display:none;position:relative;margin-left:auto}.static-mobile-nav summary{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:8px 12px;border:1px solid var(--line);border-radius:8px;background:#fff;color:var(--ink);font-size:13.5px;font-weight:700;cursor:pointer;list-style:none}.static-mobile-nav summary::-webkit-details-marker{display:none}.static-mobile-nav summary::after{content:'▾';font-size:11px;line-height:1}.static-mobile-nav[open] summary::after{content:'▴'}.static-mobile-links{position:absolute;right:0;top:calc(100% + 8px);z-index:40;display:grid;gap:2px;min-width:220px;padding:8px;border:1px solid var(--line);border-radius:10px;background:#fff;box-shadow:0 12px 30px -12px rgba(15,23,42,.35)}.static-mobile-links a{display:flex;align-items:center;min-height:44px;padding:8px 10px;border-radius:6px;text-decoration:none;color:var(--ink);font-size:14px;font-weight:600}.static-mobile-links a:hover{background:#f1f5f9}",
  ".static-brand{display:flex;align-items:center;gap:10px;font-family:'Newsreader',Georgia,serif;font-weight:600;letter-spacing:-.02em;text-decoration:none;font-size:19px}",
  ".static-mark,.static-board-mark{display:grid;place-items:center;background:var(--navy);color:#fff;border-radius:6px;font-weight:700}",
  ".static-mark{width:32px;height:32px;font-size:16px}.static-nav{display:flex;gap:4px;margin-left:auto;flex-wrap:wrap}",
  ".static-nav a{display:inline-flex;align-items:center;min-height:40px;padding:7px 10px;border-radius:6px;text-decoration:none;color:#334155;font-size:14px;font-weight:500}",
  ".static-nav a:hover{background:#f1f5f9;color:#0f172a}.static-hero{background:linear-gradient(180deg,#fff 0%,#f8fafc 100%);border-bottom:1px solid var(--line)}",
  ".static-wrap{max-width:1120px;margin:0 auto;padding:0 20px}.static-hero .static-wrap{padding-top:38px;padding-bottom:38px}",
  ".static-crumbs{display:flex;align-items:center;gap:7px;flex-wrap:wrap;color:var(--muted);font-size:12px}",
  ".static-crumbs a{text-decoration:none}.static-crumbs a:hover{color:var(--blue)}",
  ".static-eyebrow{color:#1e3a8a;background:#eff6ff;border:1px solid #bfdbfe;display:inline-block;padding:3px 9px;border-radius:4px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:16px 0 0}",
  "h1{font-family:'Newsreader',Georgia,serif;font-size:clamp(30px,4.5vw,42px);line-height:1.12;letter-spacing:-.025em;font-weight:600;margin:12px 0 0;max-width:900px}",
  ".static-lede{max-width:740px;color:#475569;font-size:15.5px;line-height:1.65;margin:14px 0 0}",
  ".static-badges{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}",
  ".static-badge{display:inline-flex;align-items:center;border:1px solid var(--line);background:#fff;color:#334155;border-radius:6px;padding:4px 10px;font-size:12px;font-weight:500}",
  ".static-main{max-width:1120px;margin:0 auto;padding:32px 20px 64px;width:100%}",
  ".static-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:18px;align-items:start}",
  ".static-card{border:1px solid var(--line);border-radius:8px;background:#fff;padding:20px;box-shadow:0 1px 2px rgba(15,23,42,.04)}",
  ".static-card h2{font-family:'Newsreader',Georgia,serif;font-size:20px;letter-spacing:-.02em;margin:0 0 6px}",
  ".static-muted{color:var(--muted);font-size:13px;line-height:1.6;margin:8px 0 0}",
  ".static-section{margin-top:28px}.static-section h2{font-family:'Newsreader',Georgia,serif;font-size:22px;letter-spacing:-.02em;margin:0 0 4px}",
  ".static-table{width:100%;border-collapse:collapse;margin-top:14px;font-size:13.5px}",
  ".static-table th,.static-table td{padding:9px 12px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap}",
  ".static-table th{background:#f1f5f9;color:var(--muted);font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700}",
  ".static-table td.static-num{font-variant-numeric:tabular-nums;font-weight:600}.static-scroll{overflow-x:auto;margin-top:4px}.static-scroll:focus-visible,.note-table-scroll:focus-visible{outline:2px solid #2563eb;outline-offset:2px}.note-table-scroll{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;margin:1.25em 0;border-radius:.375rem}.note-table-scroll table{margin:0}",
  ".static-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}",
  ".static-btn{display:inline-flex;align-items:center;justify-content:center;border:1px solid #cbd5e1;border-radius:6px;padding:9px 14px;font-size:13.5px;font-weight:600;text-decoration:none;background:#fff;color:#0f172a}",
  ".static-btn.static-primary{background:var(--blue);border-color:var(--blue);color:#fff}",
  ".static-list{list-style:none;padding:0;margin:14px 0 0;display:grid;gap:7px;font-size:13.5px}",
  ".static-list a,.static-links a{text-decoration:none;color:var(--blue);font-weight:600}",
  ".static-source{border-top:1px solid var(--line);margin:18px 0 0;padding-top:12px;color:var(--muted);font-size:12px;line-height:1.6}.static-source a{color:var(--blue)}",
  ".static-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:16px}",
  ".static-course-level{margin-top:26px}.static-course-level>h2{margin:0;font-family:'Newsreader',Georgia,serif;font-size:22px;color:var(--ink)}",
  ".static-course-subject{margin-top:18px;scroll-margin-top:84px}.static-course-subject>h3{margin:0;font-size:17px;color:var(--ink)}",
  ".static-course-cards{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}",
  ".static-course-cards li{min-width:0}.static-course-cards .static-card{display:flex;flex-direction:column;gap:4px;text-decoration:none;padding:14px;min-width:0;overflow-wrap:anywhere}.static-course-cards .static-card strong{font-size:14px;line-height:1.35}.static-course-cards .static-muted{font-size:12px;margin:0}",
  ".static-board{display:flex;flex-direction:column;gap:5px;text-decoration:none}.static-board-mark{width:38px;height:38px;font-size:15px;margin-bottom:8px}",
  ".static-board strong{font-size:18px}.static-link{color:var(--blue);font-size:13.5px;font-weight:600;margin-top:10px}",
  ".static-subjects{list-style:none;padding:0;margin:14px 0 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}",
  ".static-subjects a{display:flex;justify-content:space-between;gap:12px;align-items:center;border:1px solid var(--line);border-radius:8px;padding:11px 13px;text-decoration:none;font-size:13.5px;background:#fff}",
  ".static-subjects a:hover{border-color:#94a3b8;background:#f8fafc}.static-subjects span{color:var(--muted);font-size:11.5px;white-space:nowrap}",
  ".static-links{columns:2;margin:14px 0 0;padding-left:18px;line-height:2}.static-note{border:1px solid #fde68a;background:#fffbeb;color:#854d0e;border-radius:8px;padding:14px 16px;font-size:13.5px;line-height:1.6;margin-bottom:18px}",
  ".static-result{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:20px;padding:16px;border-radius:8px;background:var(--soft);border:1px solid var(--line)}",
  ".static-result strong{font-size:24px;letter-spacing:-.02em}.static-result span{color:var(--muted);font-size:13px}",
  ".static-result .static-grade{display:grid;place-items:center;width:48px;height:48px;border-radius:6px;background:var(--blue);color:#fff;font-size:22px}",
  ".static-grade-pill{display:inline-grid;place-items:center;width:32px;height:32px;border-radius:6px;background:var(--blue);color:#fff;font-weight:700}",
  "details{border-top:1px solid var(--line);padding:12px 0}details:first-of-type{border-top:0}summary{cursor:pointer;font-weight:600;font-size:14px}",
  ".static-footer{border-top:1px solid var(--line);background:#fff;color:var(--muted);font-size:12px}",
  ".static-footer .static-wrap{padding:0 20px}.static-footer a{color:var(--blue);text-decoration:none}.static-footer a:hover{text-decoration:underline}",
  ".static-footer-grid{display:grid;grid-template-columns:1.35fr repeat(3,minmax(0,1fr));gap:28px;padding:36px 0 26px}.static-footer-brand .static-brand{color:var(--ink)}",
  ".static-footer-col h2{font-size:13px;letter-spacing:-.01em;margin:0;color:var(--ink)}",
  ".static-footer-col ul{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:8px}",
  ".static-footer-bottom{border-top:1px solid var(--line);padding:18px 0;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}",
  ".static-not-found{min-height:46vh;display:flex;flex-direction:column;justify-content:center;max-width:760px}",
  "@media(max-width:860px){.static-grid{grid-template-columns:1fr}.static-nav{display:none}.static-mobile-nav{display:block}.static-hero .static-wrap{padding-top:30px;padding-bottom:32px}.static-main{padding-top:26px}.static-subjects{grid-template-columns:1fr}.static-links{columns:1}.static-footer-grid{grid-template-columns:1fr 1fr;gap:22px}}",
  "@media(max-width:639px){.static-cards{grid-template-columns:1fr}.static-course-cards{grid-template-columns:1fr}}",
  "@media(max-width:520px){h1{font-size:30px}.static-header-inner{gap:12px}.static-card{padding:18px}.static-table th,.static-table td{padding:9px 8px;font-size:12.5px}.static-footer-grid{grid-template-columns:1fr}}",
  ".static-note-back{margin-bottom:14px}",
  ".static-note-layout{display:grid;grid-template-columns:220px minmax(0,1fr);gap:20px;align-items:start}",
  ".static-note-toc{position:sticky;top:84px;padding:16px}",
  ".static-toc-title{margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}",
  ".static-note-toc ul{list-style:none;margin:0;padding:0;display:grid;gap:2px}",
  ".static-note-toc a{display:block;padding:5px 6px;border-radius:4px;text-decoration:none;font-size:13px;line-height:1.35;color:var(--muted)}",
  ".static-note-toc a:hover{background:#f1f5f9;color:var(--ink)}",
  ".static-toc-l3{padding-left:12px}.static-toc-l4{padding-left:24px}",
  ".static-note-list{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}",
  ".static-note-chapters{display:grid;gap:18px;margin-top:18px}",
  ".static-note-chapter{border:1px solid var(--line);border-radius:10px;background:#f8fafc;overflow:hidden}",
  ".static-note-chapter-head{display:flex;align-items:flex-start;gap:12px;padding:16px 18px;background:#eff6ff;border-bottom:1px solid var(--line)}",
  ".static-note-chapter-code{font:700 12px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;color:#1e3a8a;background:#dbeafe;border:1px solid #bfdbfe;border-radius:5px;padding:5px 8px;white-space:nowrap;flex:0 0 auto}",
  ".static-note-chapter-head h2{font-family:'Newsreader',Georgia,serif;font-size:19px;letter-spacing:-.02em;margin:0;color:var(--ink)}",
  ".static-note-chapter-count{margin:3px 0 0;color:var(--muted);font-size:12.5px;font-weight:600}",
  ".static-note-topics{padding:4px 12px 8px;background:#fff}",
  ".static-note-topic{border-top:1px solid var(--line);padding:0}",
  ".static-note-topic:first-child{border-top:0}",
  ".static-note-topic summary{display:flex;align-items:center;gap:10px;padding:12px 6px;cursor:pointer;list-style:none;font-weight:600;font-size:14px;color:var(--ink)}",
  ".static-note-topic summary::-webkit-details-marker{display:none}",
  ".static-note-topic summary:hover{color:var(--blue)}",
  ".static-note-topic summary::after{content:'+';margin-left:auto;color:var(--muted);font-size:18px;line-height:1;font-weight:600}",
  ".static-note-topic[open] summary::after{content:'−'}",
  ".static-note-topic-code{font:600 11.5px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;color:#1e3a8a;background:#eff6ff;border:1px solid #bfdbfe;border-radius:4px;padding:4px 7px;white-space:normal;overflow-wrap:anywhere;max-width:38%;flex:0 0 auto}",
  ".static-note-topic-title{min-width:0;flex:1;overflow-wrap:anywhere}",
  ".static-note-topic-count{color:var(--muted);font-size:11.5px;font-weight:600;white-space:nowrap;margin-left:auto}",
  ".static-note-sublist{margin:0 0 12px;padding:0 0 0 6px;gap:8px}",
  ".static-note-sublist a{padding:10px 12px;background:#f8fafc}",
  ".static-note-list a{display:flex;align-items:center;gap:12px;padding:13px 15px;border:1px solid var(--line);border-radius:8px;background:#fff;text-decoration:none;color:var(--ink);font-weight:600;min-width:0}",
  ".static-note-list a:hover{border-color:#94a3b8;background:#f8fafc}",
  ".static-note-title{min-width:0;flex:1;overflow-wrap:anywhere}",
  ".static-note-code{font:600 12px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;color:#1e3a8a;background:#eff6ff;border:1px solid #bfdbfe;border-radius:4px;padding:5px 7px;white-space:normal;overflow-wrap:anywhere;max-width:42%;flex:0 0 auto;text-align:left}",
  "@media (min-width:640px){.static-note-code{max-width:260px}}",
  ".static-note-article{min-width:0;padding:24px 26px}",
  ".notes-markdown{font-size:15px;line-height:1.7;overflow-wrap:anywhere}",
  ".notes-markdown h2{font-family:'Newsreader',Georgia,serif;font-size:23px;line-height:1.2;margin:26px 0 10px;padding-bottom:6px;border-bottom:1px solid var(--line);scroll-margin-top:84px}",
  ".notes-markdown h3{font-family:'Newsreader',Georgia,serif;font-size:19px;line-height:1.3;margin:20px 0 8px;scroll-margin-top:84px}",
  ".notes-markdown h4{font-size:16px;margin:16px 0 6px;scroll-margin-top:84px}",
  ".notes-markdown>:first-child{margin-top:0}",
  ".notes-markdown p{margin:11px 0}",
  ".notes-markdown ul,.notes-markdown ol{margin:11px 0;padding-left:22px}",
  ".notes-markdown li{margin:5px 0}",
  ".notes-markdown th,.notes-markdown td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top;min-width:110px}",
  ".notes-markdown th{background:#f1f5f9;font-weight:600}",
  ".notes-markdown tr:nth-child(even){background:#f8fafc}",
  ".notes-markdown table{display:block;width:100%;max-width:100%;overflow-x:auto;border-collapse:collapse;margin:16px 0;font-size:14px}",
  ".notes-markdown img{max-width:100%;height:auto;border-radius:6px}",
  ".notes-markdown a{color:var(--blue)}",
  ".notes-markdown code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;background:#f1f5f9;border-radius:4px;padding:1px 5px;font-size:.9em}",
  ".notes-markdown .note-math-block,.notes-markdown .katex-display{max-width:100%;overflow-x:auto;overflow-y:hidden;margin:14px 0}",
  ".notes-markdown math{overflow-x:auto;max-width:100%}",
  ".static-note-pager{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:18px}",
  ".static-note-pager a{display:grid;gap:2px;flex:1 1 220px;max-width:360px;padding:12px 15px;border:1px solid var(--line);border-radius:8px;background:#fff;text-decoration:none;color:var(--ink)}",
  ".static-note-pager a:hover{border-color:#94a3b8}",
  ".static-note-pager span{font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}",
  ".static-note-pager strong{font-size:14px}",
  ".static-note-pager .static-note-pager-next{text-align:right;margin-left:auto}",
  "@media(max-width:860px){.static-note-layout{grid-template-columns:1fr}.static-note-toc{position:static;order:-1}}",
  "@media(max-width:520px){.static-note-article{padding:18px 16px}.static-note-pager a{max-width:none}}",
  ".static-note-tier{display:block;margin-top:3px;font-size:10.5px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}",
  ".static-roadmap-controls{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 12px}",
  ".static-roadmap-search{flex:1 1 260px;min-height:38px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--ink);font:inherit;font-size:13.5px;padding:7px 14px}",
  ".static-roadmap-search:focus{outline:2px solid #1e40af;outline-offset:2px}",
  ".static-roadmap-actions{display:flex;flex-wrap:wrap;gap:8px}",
  ".static-roadmap-action{min-height:36px;padding:6px 13px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--muted);font:inherit;font-size:13px;font-weight:600;cursor:pointer}",
  ".static-roadmap-filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}",
  ".static-roadmap-filter{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:6px 13px;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--muted);font:inherit;font-size:13px;font-weight:600;cursor:pointer}",
  ".static-roadmap-filter span{font-size:11px;color:#334155}",
  ".static-roadmap-filter[aria-pressed=true]{background:#6d28d9;border-color:#5b21b6;color:#fff}",
  ".static-roadmap-count{margin:0 0 14px}",
  ".static-roadmap-road{--sroad-rail-w:40px;--sroad-rail-left:12px;--sroad-center:32px;--sroad-gutter:78px;position:relative;padding:2px 0 4px}",
  ".static-roadmap-rail{position:absolute;left:var(--sroad-rail-left);top:38px;bottom:38px;width:var(--sroad-rail-w);border:2px solid #c4b5fd;border-radius:999px;background-color:#ede9fe;background-image:repeating-linear-gradient(to bottom,transparent 0 9px,rgba(91,33,182,.28) 9px 17px);background-position:center;background-repeat:no-repeat;background-size:3px 100%;box-shadow:inset 0 1px 4px rgba(76,29,149,.12)}",
  ".static-roadmap-rail-seg{position:absolute;left:calc(var(--sroad-rail-left) + 2px);top:38px;width:calc(var(--sroad-rail-w) - 4px);height:100%;border-radius:999px;background-image:repeating-linear-gradient(to bottom,transparent 0 9px,rgba(255,255,255,.78) 9px 17px),linear-gradient(180deg,#a78bfa 0%,#7c3aed 52%,#5b21b6 100%);background-position:center;background-repeat:no-repeat;background-size:3px 100%,100% 100%;pointer-events:none;z-index:1}",
  ".static-roadmap-stops{list-style:none;margin:0;padding:0}",
  ".static-roadmap-stop{position:relative;padding:0 0 18px var(--sroad-gutter)}",
  ".static-roadmap-stop:last-child{padding-bottom:0}",
  ".static-roadmap-stop:last-child::after{content:'';position:absolute;left:var(--sroad-rail-left);top:calc(38px + 18px);width:var(--sroad-rail-w);bottom:-4px;background:#f8fafc;pointer-events:none}",
  ".static-roadmap-stop::before{content:'';position:absolute;left:var(--sroad-center);top:38px;width:calc(var(--sroad-gutter) - var(--sroad-center));height:2px;transform:translateY(-50%);background:#c4b5fd}",
  ".static-roadmap-node{position:absolute;left:var(--sroad-center);top:calc(38px - 14px);display:grid;place-items:center;width:28px;height:28px;transform:translateX(-50%);border:2px solid #fff;border-radius:999px;background:linear-gradient(135deg,#7c3aed,#5b21b6);color:#fff;font-size:12px;font-weight:700;box-shadow:0 0 0 2px #c4b5fd;z-index:2}",
  ".static-roadmap-stop[data-roadmap-state=current] .static-roadmap-node{top:calc(38px - 18px);width:36px;height:36px;border:3px solid #7c3aed;background:#fff;color:#6d28d9;font-size:15px;box-shadow:0 0 0 4px #ede9fe,0 0 0 6px rgba(124,58,237,.22)}",
  ".static-roadmap-stop[data-roadmap-state=planned] .static-roadmap-node{top:calc(38px - 14px);width:28px;height:28px;border:2px dashed #94a3b8;background:#fff;color:#64748b;font-size:12px;box-shadow:0 0 0 2px #e2e8f0}",
  ".static-roadmap-stop[data-roadmap-state=planned] .static-roadmap-sign{border-style:dashed;border-color:#cbd5e1;background:#f8fafc}",
  ".static-roadmap-stop[data-roadmap-state=planned] .static-roadmap-version{border-color:#cbd5e1;background:#f1f5f9;color:#475569}",
  ".static-roadmap-status-planned{border:1px dashed #cbd5e1;background:#f1f5f9;color:#475569}",
  ".static-roadmap-planned{padding:14px 15px;border:1px dashed #cbd5e1;border-radius:10px;background:#fff}",
  ".static-roadmap-planned strong{display:block;color:var(--ink);font-size:14px}",
  ".static-roadmap-planned p{margin:4px 0 0;color:var(--muted);font-size:13.5px;line-height:1.6}",
  ".static-roadmap-sign{position:relative;z-index:1;border:1px solid #dbe3ee;border-radius:16px;background:#fff;box-shadow:0 2px 10px -4px rgba(15,23,42,.1);overflow:hidden;scroll-margin-top:84px}",
  ".static-roadmap-stop[data-roadmap-state=current] .static-roadmap-sign{border-color:#c4b5fd;background:linear-gradient(180deg,#faf8ff 0%,#fff 34%)}",
  ".static-roadmap-sign-head,.static-roadmap-part-summary{display:flex;align-items:flex-start;gap:10px;cursor:pointer;list-style:none}",
  ".static-roadmap-sign-head{padding:16px 12px 16px 18px}",
  ".static-roadmap-sign-head::-webkit-details-marker,.static-roadmap-part-summary::-webkit-details-marker{display:none}",
  ".static-roadmap-sign-copy{min-width:0;flex:1;display:grid;gap:4px}",
  ".static-roadmap-sign-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px}",
  ".static-roadmap-version{display:inline-flex;align-items:center;min-height:32px;padding:3px 10px;border:1px solid #c4b5fd;border-radius:8px;background:#ede9fe;color:#4c1d95;font:600 13px/1 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:nowrap}",
  ".static-roadmap-stop[data-roadmap-state=current] .static-roadmap-version{border-color:#6d28d9;background:linear-gradient(135deg,#7c3aed,#5b21b6);color:#fff}",
  ".static-roadmap-status{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;font-size:10.5px;font-weight:700;letter-spacing:.05em;line-height:1.35;text-transform:uppercase;white-space:nowrap}",
  ".static-roadmap-status-current{border:1px solid #5b21b6;background:#6d28d9;color:#fff}",
  ".static-roadmap-status-done{border:1px solid #ddd6fe;background:#f5f3ff;color:#5b21b6}",
  ".static-roadmap-release-title{font-family:'Newsreader',Georgia,serif;font-size:19px;font-weight:600;line-height:1.25;color:var(--ink);margin-top:2px}",
  ".static-roadmap-release-meta,.static-roadmap-part-meta{font-size:12px;color:var(--muted)}",
  ".static-roadmap-release-summary-text{font-size:13.5px;line-height:1.55;color:var(--muted)}",
  ".static-roadmap-chevron{color:#7c3aed;font-size:14px;line-height:1;margin-top:5px;transition:transform .2s ease}",
  ".static-roadmap-sign[open] .static-roadmap-chevron{transform:rotate(180deg)}",
  ".static-roadmap-anchor{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;flex:0 0 auto;border:1px solid var(--line);border-radius:999px;background:#fff;color:var(--muted);font:600 13px/1 ui-monospace,SFMono-Regular,Menlo,monospace;text-decoration:none}",
  ".static-roadmap-anchor:hover{border-color:#a78bfa;color:#6d28d9}",
  ".static-roadmap-parts{display:grid;gap:10px;padding:14px;border-top:1px solid #e9e5ff;background:#faf9ff}",
  ".static-roadmap-part{border:1px solid var(--line);border-radius:10px;background:#fff;overflow:hidden;scroll-margin-top:84px}",
  ".static-roadmap-part-summary{padding:12px 14px}",
  ".static-roadmap-part-number{flex:0 0 auto;padding:2px 7px;border:1px solid #ddd6fe;border-radius:5px;background:#f5f3ff;color:#4c1d95;font:600 11.5px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace}",
  ".static-roadmap-part-title{flex:1;min-width:0;font-size:14px;font-weight:600;line-height:1.4;color:var(--ink)}",
  ".static-roadmap-part-body{border-top:1px solid var(--line);padding:12px 14px}",
  ".static-roadmap-list{list-style:none;margin:0;padding:0;display:grid;gap:10px}",
  ".static-roadmap-entry{padding:14px 15px;border-radius:8px;background:#f8fafc;box-shadow:none}",
  ".static-roadmap-entry-meta{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px}",
  ".static-roadmap-entry-date{font-size:11.5px;color:var(--muted)}",
  ".static-roadmap-entry h4{margin:4px 0;font-size:15px;line-height:1.4}",
  ".static-roadmap-entry p{margin:0;color:var(--muted);line-height:1.6;font-size:13.5px}",
  ".static-roadmap-tag{display:inline-block;padding:3px 9px;border:1px solid #bfdbfe;border-radius:999px;background:#eff6ff;color:#1e40af;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}",
  ".static-roadmap-tag-data{background:#f0fdfa;border-color:#99f6e4;color:#115e59}",
  ".static-roadmap-tag-fix{background:#fffbeb;border-color:#fde68a;color:#92400e}",
  ".static-roadmap-tag-deploy{background:#eef2ff;border-color:#c7d2fe;color:#3730a3}",
  ".static-roadmap-tag-database{background:#f5f3ff;border-color:#ddd6fe;color:#5b21b6}",
  ".static-roadmap-tag-notes{background:#ecfdf5;border-color:#a7f3d0;color:#065f46}",
  ".static-roadmap-entry p.static-roadmap-commits{margin-top:8px;font-size:12px}",
  ".static-roadmap-commits a{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--blue);text-decoration:none}",
  "@media(max-width:639px){.static-roadmap-road{--sroad-rail-w:28px;--sroad-rail-left:8px;--sroad-center:22px;--sroad-gutter:50px}.static-roadmap-stop{padding-bottom:16px}.static-roadmap-stop:last-child::after{top:calc(34px + 15px)}.static-roadmap-stop::before{top:34px}.static-roadmap-node{top:calc(34px - 12px);width:24px;height:24px;font-size:11px}.static-roadmap-stop[data-roadmap-state=planned] .static-roadmap-node{top:calc(34px - 12px);width:24px;height:24px;font-size:11px}.static-roadmap-stop[data-roadmap-state=current] .static-roadmap-node{top:calc(34px - 15px);width:30px;height:30px;font-size:13px}.static-roadmap-rail{top:34px;bottom:34px}.static-roadmap-rail-seg{top:34px}.static-roadmap-sign{border-radius:14px}.static-roadmap-sign-head{padding:13px 8px 13px 13px;gap:6px}.static-roadmap-release-title{font-size:17px}.static-roadmap-version{min-height:28px;padding:3px 8px;font-size:12px}.static-roadmap-status{padding:2px 7px;font-size:9.5px}.static-roadmap-anchor{width:28px;height:28px}.static-roadmap-parts{padding:10px}.static-roadmap-part-summary{padding:11px 12px}}",
  "@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important;scroll-behavior:auto !important}.static-roadmap-chevron{transition:none}}",
].join("");

/** Static 404 document used by Cloudflare Pages for missing assets. */
export function notFoundPageHtml() {
  const body =
    header() +
    '<main id="main-content" tabindex="-1" class="static-main static-not-found">' +
    '<p class="static-eyebrow">404</p>' +
    "<h1>Page not found</h1>" +
    '<p class="static-lede">The page you are looking for does not exist or has been moved. Try one of the links below.</p>' +
    '<div class="static-actions"><a class="static-btn static-primary" href="/">Go home</a>' +
    '<a class="static-btn" href="/gcse/">GCSE boundaries</a>' +
    '<a class="static-btn" href="/explorer/?qual=A-Level">A-Level boundaries</a>' +
    '<a class="static-btn" href="/courses/">Past papers</a></div>' +
    "</main>" +
    footer();
  return normaliseInternalLinks(
    '<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8" />\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1" />\n' +
      '<meta name="robots" content="noindex" />\n' +
      "<title>Page not found — Grade Explorer</title>\n" +
      '<meta name="description" content="The page you are looking for does not exist or has been moved." />\n' +
      '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />\n' +
      "<style>" +
      STATIC_CSS +
      "</style>\n  </head>\n  <body>\n    " +
      body +
      "\n  </body>\n</html>\n",
  );
}

export function buildStaticHtml(shell, pathname) {
  const page = pageFor(pathname);
  if (!page) return null;
  let html = shell;
  const titleTag = "<title data-static-head>" + esc(page.title) + "</title>";
  if (html.includes("<title>Grade Explorer</title>")) {
    html = html.replace("<title>Grade Explorer</title>", () => titleTag);
  } else {
    html = html.replace("</head>", () => titleTag + "\n</head>");
  }
  const jsonLd = Array.isArray(page.jsonLd) ? page.jsonLd : page.jsonLd ? [page.jsonLd] : [];
  const head = [
    '<meta data-static-head name="description" content="' + esc(page.description) + '">',
    '<link data-static-head rel="canonical" href="' + esc(page.canonical) + '">',
    '<meta data-static-head property="og:site_name" content="Grade Explorer">',
    '<meta data-static-head property="og:title" content="' + esc(page.title) + '">',
    '<meta data-static-head property="og:description" content="' + esc(page.description) + '">',
    '<meta data-static-head property="og:type" content="website">',
    '<meta data-static-head property="og:url" content="' + esc(page.canonical) + '">',
    '<meta data-static-head property="og:image" content="' + esc(OG_IMAGE) + '">',
    '<meta data-static-head property="og:image:width" content="1200">',
    '<meta data-static-head property="og:image:height" content="630">',
    '<meta data-static-head property="og:image:alt" content="Grade Explorer — know the mark, know the grade">',
    '<meta data-static-head name="twitter:card" content="summary_large_image">',
    '<meta data-static-head name="twitter:title" content="' + esc(page.title) + '">',
    '<meta data-static-head name="twitter:description" content="' + esc(page.description) + '">',
    '<meta data-static-head name="twitter:image" content="' + esc(OG_IMAGE) + '">',
    ...jsonLd.map(
      (item) =>
        '<script data-static-head type="application/ld+json">' + JSON.stringify(item) + "</script>",
    ),
    "<style data-static-css>" + STATIC_CSS + "</style>",
  ].join("\n");
  html = html.replace("</head>", () => head + "\n</head>");
  if (!html.includes('<div id="root"></div>')) {
    throw new Error("could not find #root in the shell for " + pathname);
  }
  html = html.replace('<div id="root"></div>', () => '<div id="root">' + page.body + "</div>");
  // Mark the document so the client shell knows it is already static and does
  // not call worker functions for the footer page list or visit tracking.
  html = html.replace(/<html\b([^>]*)>/, '<html$1 data-static-page="1">');
  html = normaliseInternalLinks(html);
  if (page.hydration) {
    // Note list and note pages carry their manifest and Markdown so the
    // hydrated client needs no worker request for the page content.
    const payload = JSON.stringify(page.hydration)
      .replace(/</g, "\\u003c")
      .replace(/\u2028/g, "\\u2028")
      .replace(/\u2029/g, "\\u2029");
    html = html.replace(
      "</body>",
      () =>
        '<script id="gbe-static-hydration" type="application/json">' +
        payload +
        "</script>\n</body>",
    );
  }
  return { html, page };
}

export { REVIEWED };
