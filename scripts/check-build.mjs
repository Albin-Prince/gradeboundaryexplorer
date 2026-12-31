/**
 * Build smoke test: catches the failure mode where the deploy has no worker,
 * no client bundle, or an empty sitemap (the blank-page bug).
 *
 * The HTML assertions cover the static content layer: each public route needs
 * a real title, description, canonical and visible content, not just the SPA
 * shell. See scripts/static-content.mjs.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { SITE_URL, DATA_CHECKED } from "../site.config.js";
import { createSitemapLastmodMap, sitemapLastmodFor } from "./sitemap-lastmod.mjs";
import {
  COURSE_INCLUDES,
  FLAT_EXCLUDE_RULES,
  FLAT_INCLUDE_RULES,
  FLAT_RULE_LIMIT,
  NOTE_WILDCARD,
  createRouteMatcher,
} from "./route-rules.mjs";
import {
  ALL_BOARDS,
  ALEVEL_BOUNDARY_SUBJECT_COUNT,
  BOUNDARY_BOARDS,
  COURSE_BOARDS,
  COURSE_COUNT,
  GCSE_BOUNDARY_SUBJECT_COUNT,
  GCSE_SUBJECT_COUNT,
  SITE_STATS,
  TIMETABLE_BOARDS_TEXT,
  TIMETABLE_EXAM_COUNT,
  TIMETABLE_SERIES,
} from "./lib/site-stats.mjs";

const dist = path.resolve(process.cwd(), "dist");
const failures = [];
const notesMapRaw = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src/data/notes-course-map.json"), "utf8"),
);
const notesCourses = Array.isArray(notesMapRaw) ? notesMapRaw : notesMapRaw.courses;

function read(relative) {
  const file = path.join(dist, relative);
  if (!fs.existsSync(file)) {
    failures.push(`missing ${relative}`);
    return "";
  }
  return fs.readFileSync(file, "utf8");
}

const worker = path.join(dist, "_worker.js", "index.js");
if (!fs.existsSync(worker)) failures.push("missing worker bundle (dist/_worker.js/index.js)");

const assets = fs.existsSync(path.join(dist, "assets"))
  ? fs.readdirSync(path.join(dist, "assets"))
  : [];
const bundles = assets
  .filter((file) => file.startsWith("index-") && file.endsWith(".js"))
  .map((file) => ({ file, size: fs.statSync(path.join(dist, "assets", file)).size }))
  .sort((a, b) => b.size - a.size);
const bundle = bundles[0];
if (!bundle) failures.push("missing client bundle in dist/assets");
else if (bundle.size < 100000) failures.push(`client bundle ${bundle.file} looks truncated`);

// Phase 13 speed budget: the main JS entry (home and explorer use it) must
// stay under 200 kB gzip. Hashed route chunks are split out separately.
const MAIN_JS_BUDGET_BYTES = 200 * 1024;
let entryGzipBytes = 0;
if (bundle) {
  entryGzipBytes = zlib.gzipSync(fs.readFileSync(path.join(dist, "assets", bundle.file))).length;
  if (entryGzipBytes > MAIN_JS_BUDGET_BYTES) {
    failures.push(
      `main JS ${bundle.file} is ${(entryGzipBytes / 1024).toFixed(1)} kB gzip; budget is 200 kB`,
    );
  }
}

// Heavy features must be split into their own chunks, not bundled into the entry.
for (const [label, pattern] of [
  ["pdf.js", /^pdf-[A-Za-z0-9_-]+\.js$/],
  ["recharts", /^LineChart-[A-Za-z0-9_-]+\.js$/],
  ["revision planner", /^study-tools\.revision-planner-[A-Za-z0-9_-]+\.js$/],
  ["mock tracker", /^study-tools\.mock-tracker-[A-Za-z0-9_-]+\.js$/],
]) {
  const chunk = assets.find((file) => pattern.test(file));
  if (!chunk) failures.push(`${label} is not split into its own route chunk`);
}

const routes = read("_routes.json");
const routeConfig = JSON.parse(routes);
const includeRules = Array.isArray(routeConfig.include) ? routeConfig.include : [];
const excludeRules = Array.isArray(routeConfig.exclude) ? routeConfig.exclude : [];
const routeRules = includeRules.length + excludeRules.length;
if (routeRules > 100) failures.push(`_routes.json has ${routeRules} rules; Cloudflare allows 100`);
if (routeRules > FLAT_RULE_LIMIT) {
  failures.push(
    `_routes.json has ${routeRules} rules; flat routing must stay at ${FLAT_RULE_LIMIT} or fewer, with no per-course or per-note rules`,
  );
}
const expectedIncludes = new Set(FLAT_INCLUDE_RULES);
const expectedExcludes = new Set(FLAT_EXCLUDE_RULES);
for (const rule of FLAT_INCLUDE_RULES) {
  if (!includeRules.includes(rule)) failures.push(`_routes.json include is missing ${rule}`);
}
for (const rule of FLAT_EXCLUDE_RULES) {
  if (!excludeRules.includes(rule)) failures.push(`_routes.json exclude is missing ${rule}`);
}
const extraIncludes = includeRules.filter((rule) => !expectedIncludes.has(rule));
if (extraIncludes.length > 0) {
  failures.push(`_routes.json has unexpected include rules: ${extraIncludes.join(", ")}`);
}
const extraExcludes = excludeRules.filter((rule) => !expectedExcludes.has(rule));
if (extraExcludes.length > 0) {
  failures.push(`_routes.json has unexpected exclude rules: ${extraExcludes.join(", ")}`);
}
const courseIncludes = includeRules.filter((rule) => rule.startsWith("/courses"));
if (courseIncludes.length !== 1 || courseIncludes[0] !== COURSE_INCLUDES[0]) {
  failures.push("_routes.json must route all course pages with the single /courses/* wildcard");
}
const noteExcludes = excludeRules.filter((rule) => rule.includes("study-notes"));
if (noteExcludes.length !== 1 || noteExcludes[0] !== NOTE_WILDCARD) {
  failures.push(
    "_routes.json must keep every note page on the CDN with the single /courses/*/study-notes/* wildcard",
  );
}
const { matchesExclude, routesToWorker } = createRouteMatcher(includeRules, excludeRules);
if (!includeRules.includes("/api/*")) failures.push("_routes.json include is missing /api/*");
if (!includeRules.includes("/_serverFn/*")) {
  failures.push("_routes.json include is missing /_serverFn/*");
}
if (!routesToWorker("/courses/physics") || !routesToWorker("/courses/physics/")) {
  failures.push("_routes.json does not route dynamic course pages to the worker");
}
if (
  !routesToWorker("/courses/physics/past-papers") ||
  !routesToWorker("/courses/physics/past-papers/")
) {
  failures.push("_routes.json does not route dynamic paper sections to the worker");
}
for (const staticPath of [
  "/courses",
  "/courses/",
  "/courses/gcse",
  "/courses/gcse/",
  "/courses/gcse/aqa/",
  "/courses/a-level",
  "/courses/a-level/",
  "/courses/a-level/aqa/",
]) {
  if (routesToWorker(staticPath)) {
    failures.push(`_routes.json routes static course hub ${staticPath} to the worker`);
  }
}
if (routesToWorker("/gcse/aqa/mathematics/")) {
  failures.push("static GCSE pages must not be routed to the worker");
}
if (routesToWorker("/assets/app.js") || routesToWorker("/data/gcse.json")) {
  failures.push("static assets must not be routed to the worker");
}
for (const legacy of ["/mocks", "/mocks/", "/planner", "/planner/"]) {
  if (!routesToWorker(legacy)) {
    failures.push(`_routes.json must route legacy ${legacy} to the worker for its redirect`);
  }
}

const notFound = read("404.html");
if (notFound.length < 300 || !notFound.includes("<h1>Page not found</h1>")) {
  failures.push("dist/404.html is missing or has no visible not-found content");
}
if (!notFound.includes('name="robots" content="noindex"')) {
  failures.push("dist/404.html is not marked noindex");
}
if (!notFound.includes('href="/courses/"') || !notFound.includes('href="/study-tools/"')) {
  failures.push("dist/404.html must link to Courses and Study tools");
}
if (!notFound.includes("focus-visible")) {
  failures.push("dist/404.html must keep visible focus styles");
}
if (routesToWorker("/404.html")) {
  failures.push("_routes.json must not route /404.html to the worker");
}

const shell = read("index.html");
if (shell.length < 300) failures.push("static shell dist/index.html is missing or truncated");
if (!shell.includes('<div id="root">')) failures.push("static shell does not mount the app");

// Phase 13 PWA, reliability and copy checks.
const manifestText = read("manifest.webmanifest");
let manifest = null;
try {
  manifest = JSON.parse(manifestText);
} catch {
  failures.push("manifest.webmanifest is not valid JSON");
}
if (manifest) {
  if (!manifest.name || !manifest.short_name || !manifest.start_url) {
    failures.push("manifest.webmanifest is missing name, short_name or start_url");
  }
  const iconSizes = new Set((manifest.icons ?? []).map((icon) => icon.sizes));
  if (!iconSizes.has("192x192") || !iconSizes.has("512x512")) {
    failures.push("manifest.webmanifest must include 192x192 and 512x512 icons");
  }
  if (!(manifest.icons ?? []).some((icon) => String(icon.purpose ?? "").includes("maskable"))) {
    failures.push("manifest.webmanifest must include a maskable icon");
  }
  for (const icon of manifest.icons ?? []) {
    const iconPath = String(icon.src ?? "").replace(/^\//, "");
    if (!iconPath || !fs.existsSync(path.join(dist, iconPath))) {
      failures.push(`manifest icon ${icon.src} is missing from dist`);
    }
  }
}
for (const font of [
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "sw.js",
  "offline/index.html",
]) {
  if (!fs.existsSync(path.join(dist, font))) failures.push(`missing PWA asset dist/${font}`);
}
if (!shell.includes('rel="manifest" href="/manifest.webmanifest"')) {
  failures.push("home page is missing the web app manifest link");
}
if (!shell.includes('id="boot"')) failures.push("home page is missing the boot splash");
if (!shell.includes("scrollbar-gutter:stable")) {
  failures.push("home page is missing the scrollbar-gutter CLS fix");
}
if (!shell.includes(".static-fallback{display:none}")) {
  failures.push("static fallback must be hidden from JS-enabled browsers before first paint");
}
if (
  !shell.includes("<style data-app-css") ||
  /<link rel="stylesheet" crossorigin href="\/assets\//.test(shell)
) {
  failures.push("home page must inline the app stylesheet instead of a render-blocking link");
}
if (/@font-face|fonts\.(woff2|googleapis|gstatic)/.test(shell)) {
  failures.push("home page must not load web fonts on first paint");
}

const ctHeaders = read("_headers");
if (/fonts\.googleapis|fonts\.gstatic/.test(ctHeaders)) {
  failures.push("_headers still allows Google Fonts");
}
if (!/\/sw\.js[\s\S]*?Cache-Control: public, max-age=0, must-revalidate/.test(ctHeaders)) {
  failures.push("_headers must revalidate /sw.js");
}

const swText = read("sw.js");
for (const marker of ["MAX_NOTE_PAGES = 20", "CACHE_PAGE", "/offline/", "/api/paper", "\\.pdf"]) {
  if (!swText.includes(marker)) failures.push(`sw.js is missing ${marker}`);
}
if (!swText.includes("neverCache") || !swText.includes("NOTE_PAGE_PATTERN")) {
  failures.push("sw.js must define the note-page cache and never-cache rules");
}
if (/fonts\.googleapis|fonts\.gstatic/.test(swText)) {
  failures.push("sw.js still references Google Fonts");
}

const offlineHtml = read("offline/index.html");
if (!offlineHtml.includes("<h1>You are offline</h1>")) {
  failures.push("offline/index.html has no clear offline heading");
}
for (const href of ['href="/"', 'href="/courses/"', 'href="/study-tools/"']) {
  if (!offlineHtml.includes(href)) failures.push(`offline/index.html is missing a link to ${href}`);
}
if (!offlineHtml.includes('name="robots" content="noindex"')) {
  failures.push("offline/index.html must be noindex");
}
if (!offlineHtml.includes("focus-visible")) {
  failures.push("offline/index.html must keep visible focus styles");
}

// Copy consistency: every count and year shown on key pages must come from data.
for (const staticAsset of ["/sw.js", "/manifest.webmanifest", "/offline/", "/icons/icon-192.png"]) {
  if (routesToWorker(staticAsset)) {
    failures.push(`_routes.json must not route static asset ${staticAsset} to the worker`);
  }
}
if (shell.includes("3 exam boards")) {
  failures.push('home page still says "3 exam boards" instead of the data-derived board count');
}
if (!shell.includes(`${ALL_BOARDS.length} exam boards`)) {
  failures.push(`home page is missing the data-derived "${ALL_BOARDS.length} exam boards" count`);
}
if (!shell.includes(`${GCSE_BOUNDARY_SUBJECT_COUNT} GCSE boundary entries`)) {
  failures.push("home page is missing the data-derived GCSE boundary entry count");
}
if (!shell.includes(`${ALEVEL_BOUNDARY_SUBJECT_COUNT} A-Level boundary entries`)) {
  failures.push("home page is missing the data-derived A-Level boundary entry count");
}

const sourceGcse = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src/data/gcse.json"), "utf8"),
).GCSE;
const sourceCatalog = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src/data/gcse-catalog.json"), "utf8"),
);
const sourceCourses = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src/data/course-cards.json"), "utf8"),
).courses;
const timetableDir = path.join(process.cwd(), "src/data/timetables");
const sourceTimetables = fs
  .readdirSync(timetableDir)
  .filter((file) => file.endsWith(".json"))
  .map((file) => JSON.parse(fs.readFileSync(path.join(timetableDir, file), "utf8")));
const sourceTimetableExams = sourceTimetables.reduce(
  (total, board) => total + (Array.isArray(board.exams) ? board.exams.length : 0),
  0,
);
// Match scripts/build-catalog.mjs: a board is a boundary board only when it has
// at least one subject with published boundary years (WJEC, Eduqas and CCEA
// currently have course pages and paper links but no boundary data yet).
const sourceBoundaryBoards = Object.keys(sourceGcse)
  .filter((board) =>
    Object.values(sourceGcse[board] ?? {}).some(
      (subject) =>
        subject && typeof subject === "object" && Object.keys(subject.years ?? {}).length > 0,
    ),
  )
  .sort();
const sourceCourseBoards = [...new Set(sourceCourses.map((course) => course.board))].sort();
const sourceTimetableSeries = [...new Set(sourceTimetables.map((board) => board.series))];
if (JSON.stringify([...BOUNDARY_BOARDS].sort()) !== JSON.stringify(sourceBoundaryBoards)) {
  failures.push(
    "site-stats boundaryBoards disagree with src/data/gcse.json; run node scripts/build-catalog.mjs",
  );
}
if (JSON.stringify([...COURSE_BOARDS].sort()) !== JSON.stringify(sourceCourseBoards)) {
  failures.push(
    "site-stats courseBoards disagree with course-cards.json; run node scripts/build-catalog.mjs",
  );
}
if (
  GCSE_SUBJECT_COUNT !==
  sourceCatalog.boards.reduce((total, board) => total + board.subjects.length, 0)
) {
  failures.push(
    "site-stats gcseSubjects disagrees with gcse-catalog.json; run node scripts/build-catalog.mjs",
  );
}
if (COURSE_COUNT !== sourceCourses.length) {
  failures.push(
    "site-stats courses disagrees with course-cards.json; run node scripts/build-catalog.mjs",
  );
}
if (TIMETABLE_EXAM_COUNT !== sourceTimetableExams) {
  failures.push(
    "site-stats timetable exams disagree with src/data/timetables; run node scripts/build-catalog.mjs",
  );
}
if (sourceTimetableSeries.length !== 1 || sourceTimetableSeries[0] !== TIMETABLE_SERIES) {
  failures.push(
    "site-stats timetable series disagrees with src/data/timetables; run node scripts/build-catalog.mjs",
  );
}
if (JSON.stringify(SITE_STATS) === "{}") failures.push("site-stats.json is empty");
if (!shell.includes("<title data-static-head>")) failures.push("home page has no static title");
if (!shell.includes('name="description"')) failures.push("home page has no meta description");
if (!shell.includes(`rel="canonical" href="${SITE_URL}/"`)) {
  failures.push("home page has no canonical URL");
}
if (!shell.includes(`property="og:image" content="${SITE_URL}/og-default.png"`)) {
  failures.push("home page has no default social image");
}
if (!shell.includes("data-static-css")) failures.push("home page has no readable fallback styling");

const hubShell = read("gcse/aqa/mathematics/index.html");
if (hubShell.length < 300) failures.push("AQA maths hub was not emitted as static HTML");
if (!hubShell.includes("<h1>AQA GCSE Mathematics grade boundaries</h1>")) {
  failures.push("AQA maths hub has no visible H1");
}
if (!hubShell.includes(`rel="canonical" href="${SITE_URL}/gcse/aqa/mathematics/"`)) {
  failures.push("AQA maths hub has the wrong canonical URL");
}
if (!hubShell.includes("application/ld+json"))
  failures.push("AQA maths hub has no structured data");
if (!hubShell.includes("Boundaries by year")) failures.push("AQA maths hub has no boundary table");
if (!hubShell.includes(`Checked ${DATA_CHECKED}`))
  failures.push("AQA maths hub has no data check date");
if (!hubShell.includes("Report an error")) failures.push("AQA maths hub has no error report link");

const boardIndex = read("gcse/aqa/index.html");
if (boardIndex.length < 300) failures.push("AQA board index was not emitted as static HTML");
if (!boardIndex.includes("<h1>AQA GCSE grade boundaries</h1>")) {
  failures.push("AQA board index has no visible H1");
}
const gcseIndex = read("gcse/index.html");
if (gcseIndex.length < 300) failures.push("GCSE board index was not emitted as static HTML");
if (!gcseIndex.includes("<h1>GCSE grade boundaries</h1>")) {
  failures.push("GCSE board index has no visible H1");
}

const aLevel = read("courses/a-level/index.html");
if (!aLevel.includes("<h1>A-Level past papers</h1>"))
  failures.push("A-Level hub has no visible H1");
if (!aLevel.includes('href="/courses/a-level/aqa/"'))
  failures.push("A-Level hub has no board link");
const aLevelBoard = read("courses/a-level/aqa/index.html");
if (!aLevelBoard.includes("<h1>AQA A-Level past papers</h1>"))
  failures.push("AQA A-Level board page has no visible H1");
const aLevelSubject = read("courses/a-level/edexcel/mathematics/index.html");
if (!aLevelSubject.includes("<h1>Mathematics A-Level past papers</h1>"))
  failures.push("Edexcel maths A-Level page has no visible H1");
if (!aLevelSubject.includes("9MA0_01_que"))
  failures.push("Edexcel maths A-Level page has no official paper links");
const sampleCourse = notesCourses[0];
const sampleManifest = JSON.parse(
  fs.readFileSync(
    path.join(process.cwd(), "notes", sampleCourse.repoPath, "manifest.json"),
    "utf8",
  ),
);
const sampleFirst =
  sampleManifest.topics.find((t) => String(t.specCode).toUpperCase() !== "OVERVIEW") ??
  sampleManifest.topics[0];
const sampleBase = `/courses/${sampleCourse.courseSlug}/study-notes`;
const sampleNotePath = `${sampleBase}/${sampleFirst.slug}`;
const firstNote = read(
  `courses/${sampleCourse.courseSlug}/study-notes/${sampleFirst.slug}/index.html`,
);
if (!firstNote.includes("<title data-static-head>"))
  failures.push("Static note page does not have its own title");
if (!/name="description" content="[^"]+"/.test(firstNote))
  failures.push("Static note page does not have its own meta description");
if (!firstNote.includes(`rel="canonical" href="${SITE_URL}${sampleNotePath}/"`))
  failures.push("Static note page has the wrong canonical URL");
if (!firstNote.includes('"@type":"Article"'))
  failures.push("Static note page has no Article structured data");
if (!firstNote.includes("<h2"))
  failures.push("Static note page does not contain rendered note headings");
if (!firstNote.includes(`href="${sampleBase}/"`))
  failures.push("Static note page has no back-to-topics link");
if (!firstNote.includes('data-static-page="1"'))
  failures.push("Static note page is missing the static-page marker");
for (const staticPath of [sampleBase, `${sampleBase}/`, sampleNotePath, `${sampleNotePath}/`]) {
  if (routesToWorker(staticPath)) {
    failures.push(`_routes.json routes static notes page ${staticPath} to the worker`);
  }
  if (!matchesExclude(staticPath)) {
    failures.push(`_routes.json note wildcard does not cover ${staticPath}`);
  }
}
try {
  const notesStatic = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "scripts/.cache/notes-static.json"), "utf8"),
  );
  const notePages = notesStatic?.pages ?? {};
  const notePaths = Object.keys(notePages);
  if (notePaths.length === 0) failures.push("notes-static.json has no static note pages");
  let hydrated = 0;
  for (const notePath of notePaths) {
    if (routesToWorker(notePath) || routesToWorker(`${notePath}/`)) {
      failures.push(`_routes.json routes static note page ${notePath} to the worker`);
    }
    if (!matchesExclude(notePath) || !matchesExclude(`${notePath}/`)) {
      failures.push(`_routes.json note wildcard does not cover ${notePath}`);
    }
    const page = notePages[notePath];
    const htmlPath = path.join(dist, notePath, "index.html");
    if (!fs.existsSync(htmlPath)) {
      failures.push(`missing static note page ${notePath}/index.html`);
      continue;
    }
    const html = fs.readFileSync(htmlPath, "utf8");
    const match = html.match(
      /<script id="gbe-static-hydration" type="application\/json">([\s\S]*?)<\/script>/,
    );
    if (!match) {
      failures.push(`static note page ${notePath} has no embedded note hydration data`);
      continue;
    }
    let hydration;
    try {
      hydration = JSON.parse(match[1]);
    } catch {
      failures.push(`static note page ${notePath} has invalid embedded note hydration data`);
      continue;
    }
    const expected = page?.hydration;
    const kind = page?.kind;
    let valid =
      Boolean(expected) &&
      kind === expected.kind &&
      hydration.kind === kind &&
      hydration.courseSlug === expected.courseSlug &&
      hydration.sectionSlug === expected.sectionSlug &&
      hydration.repoPath === expected.repoPath &&
      hydration.courseTitle === expected.courseTitle &&
      hydration.sectionTitle === expected.sectionTitle &&
      Array.isArray(hydration.manifest?.topics) &&
      hydration.manifest.topics.length > 0;
    if (kind === "note") {
      valid =
        valid &&
        hydration.topicSlug === expected.topicSlug &&
        typeof hydration.markdown === "string" &&
        hydration.markdown.length > 0;
    }
    if (valid) hydrated += 1;
    else failures.push(`static note page ${notePath} has incomplete or mismatched hydration data`);
  }
  if (hydrated !== notePaths.length) {
    failures.push(
      `only ${hydrated} of ${notePaths.length} static note pages have valid embedded note data`,
    );
  }
} catch {
  failures.push("missing scripts/.cache/notes-static.json for static note routes check");
}
if (!includeRules.includes("/api/*")) {
  failures.push("_routes.json must leave the notes API routes to the worker");
}

for (const course of notesCourses) {
  const list = read(`courses/${course.courseSlug}/study-notes/index.html`);
  if (!list.includes("<h1>Courses</h1>"))
    failures.push(`${course.courseSlug} notes topic list has no visible H1`);
  if (!list.includes("static-note-chapters"))
    failures.push(`${course.courseSlug} notes topic list has no chapter structure`);
  if (
    !list.includes(`rel="canonical" href="${SITE_URL}/courses/${course.courseSlug}/study-notes/"`)
  )
    failures.push(`${course.courseSlug} notes topic list has the wrong canonical URL`);
  const manifest = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "notes", course.repoPath, "manifest.json"), "utf8"),
  );
  const first = manifest.topics[0];
  if (!first || !list.includes(`/courses/${course.courseSlug}/study-notes/${first.slug}/`))
    failures.push(`${course.courseSlug} notes topic list is missing its first note link`);
}

const aqaMathsALevel = read("courses/a-level/aqa/mathematics/index.html");
if (!aqaMathsALevel.includes("/courses/aqa-a-level-mathematics/study-notes/")) {
  failures.push("AQA A-Level Mathematics subject page does not link to its study notes");
}

const roadmap = read("roadmap/index.html");
if (!roadmap.includes("Roadmap — every change to Grade Explorer")) {
  failures.push("roadmap page has no static title");
}
if (!roadmap.includes("<h1>Roadmap</h1>")) failures.push("roadmap page has no visible H1");
if (!roadmap.includes('data-roadmap-filter="feature"')) {
  failures.push("roadmap page has no type filter buttons");
}
if (!roadmap.includes('data-roadmap-tag="notes"')) {
  failures.push("roadmap page is missing its notes entries");
}
if (!roadmap.includes("Project template created")) {
  failures.push("roadmap page is missing the first commit");
}
if (!roadmap.includes("Public roadmap page added")) {
  failures.push("roadmap page is missing its newest entry");
}
if (
  !roadmap.includes('data-roadmap-version="0.1"') ||
  !roadmap.includes('data-roadmap-version="0.15"')
) {
  failures.push("roadmap page is missing its numbered top-level stops");
}
for (const group of [
  "GCSE Core notes",
  "GCSE Languages notes",
  "GCSE Humanities notes",
  "GCSE Extras notes",
  "A-level notes",
]) {
  if (!roadmap.includes(group)) failures.push(`roadmap page is missing the ${group} stop`);
}
if (
  !roadmap.includes('data-roadmap-state="current"') ||
  !roadmap.includes("A-level Mathematics notes: AQA (7357)")
) {
  failures.push("roadmap page is missing its shipped A-level notes stop");
}
if (!roadmap.includes('id="v0.11.1"') || !roadmap.includes('href="#v0.11.1"')) {
  failures.push("roadmap page is missing subject anchor links");
}
if (!roadmap.includes('data-roadmap-part="0.11.1"') || !roadmap.includes("data-roadmap-timeline")) {
  failures.push("roadmap page is missing its grouped timeline markup");
}
for (const subject of [
  "Maths",
  "Statistics",
  "French",
  "Sociology",
  "Media Studies",
  "Drama",
  "Computer Science",
  "Psychology",
  "Citizenship Studies",
  "Latin",
  "Economics",
  "Dance",
  "Engineering",
  "Ancient History",
  "Classical Civilisation",
  "Classical Greek",
  "Astronomy",
  "Biblical Hebrew",
  "English Language 2.0",
  "Physics B (Twenty First Century Science)",
  "AQA Mathematics",
  "AQA Biology",
  "AQA Chemistry",
  "AQA Physics",
  "Edexcel Mathematics",
]) {
  if (!roadmap.includes(`>${subject}<`)) {
    failures.push(`roadmap page is missing the ${subject} subject set`);
  }
}
if (
  !roadmap.includes("data-roadmap-road") ||
  !roadmap.includes("static-roadmap-rail") ||
  !roadmap.includes("static-roadmap-stops")
) {
  failures.push("roadmap page is missing its road and stops");
}
if (
  !roadmap.includes("data-roadmap-search") ||
  !roadmap.includes("Expand all") ||
  !roadmap.includes("Collapse all")
) {
  failures.push("roadmap page is missing search or expand/collapse controls");
}
const roadmapSource = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), "src/data/roadmap.json"), "utf8"),
);
const sourcePartKeys = new Set(
  roadmapSource.entries.map((entry) => `${entry.version}.${entry.subNumber}`),
);
const staticReleaseCount = (roadmap.match(/data-roadmap-version="/g) ?? []).length;
const staticPartCount = (roadmap.match(/data-roadmap-part="/g) ?? []).length;
const staticEntryCount = (roadmap.match(/data-roadmap-tag="/g) ?? []).length;
const staticStopCount = (roadmap.match(/data-roadmap-stop="true"/g) ?? []).length;
const staticCurrentStops = (roadmap.match(/data-roadmap-state="current"/g) ?? []).length;
const staticDoneStops = (roadmap.match(/data-roadmap-state="done"/g) ?? []).length;
const staticPlannedStops = (roadmap.match(/data-roadmap-state="planned"/g) ?? []).length;
const staticRailSegments = (roadmap.match(/class="static-roadmap-rail-seg"/g) ?? []).length;
const shippedRoadReleases = roadmapSource.releases.filter(
  (release) => release.status !== "planned",
);
const plannedRoadReleases = roadmapSource.releases.filter(
  (release) => release.status === "planned",
);
const currentRoadRelease = shippedRoadReleases[shippedRoadReleases.length - 1];
if (staticReleaseCount !== roadmapSource.releases.length) {
  failures.push(
    `roadmap page has ${staticReleaseCount} releases but roadmap.json has ${roadmapSource.releases.length}`,
  );
}
if (staticPartCount !== sourcePartKeys.size) {
  failures.push(
    `roadmap page has ${staticPartCount} parts but roadmap.json has ${sourcePartKeys.size}`,
  );
}
if (staticEntryCount !== roadmapSource.entries.length) {
  failures.push(
    `roadmap page has ${staticEntryCount} updates but roadmap.json has ${roadmapSource.entries.length}`,
  );
}
if (staticStopCount !== roadmapSource.releases.length) {
  failures.push(
    `roadmap page has ${staticStopCount} road stops but roadmap.json has ${roadmapSource.releases.length} releases`,
  );
}
if (
  staticCurrentStops !== 1 ||
  staticDoneStops !== shippedRoadReleases.length - 1 ||
  staticPlannedStops !== plannedRoadReleases.length ||
  plannedRoadReleases.length !== 0
) {
  failures.push(
    `roadmap page has ${staticCurrentStops} current, ${staticDoneStops} done and ${staticPlannedStops} planned stops; expected 1 current, ${shippedRoadReleases.length - 1} done and 0 planned`,
  );
}
if (staticRailSegments !== staticDoneStops) {
  failures.push(
    `roadmap static rail has ${staticRailSegments} fill segments but there are ${staticDoneStops} done stops`,
  );
}
if (
  currentRoadRelease &&
  !roadmap.includes(`data-road-active-stop="v${currentRoadRelease.version}"`)
) {
  failures.push("roadmap page does not mark the current road stop as active");
}
if (!roadmap.includes(`rel="canonical" href="${SITE_URL}/roadmap/"`)) {
  failures.push("roadmap page has the wrong canonical URL");
}
if (!roadmap.includes("application/ld+json")) {
  failures.push("roadmap page has no structured data");
}
if (!roadmap.includes('data-static-page="1"')) {
  failures.push("roadmap page is missing the static-page marker");
}
if (!roadmap.includes('href="/roadmap/"')) {
  failures.push("roadmap page footer has no roadmap link");
}
if (routesToWorker("/roadmap") || routesToWorker("/roadmap/")) {
  failures.push("_routes.json routes the static roadmap page to the worker");
}

const calculator = read("predictor/index.html");
if (!calculator.includes("<h1>Grade calculator</h1>"))
  failures.push("calculator page has no visible H1");
for (const legacy of ["mocks", "planner"]) {
  if (fs.existsSync(path.join(dist, legacy, "index.html"))) {
    failures.push(
      `legacy page dist/${legacy}/index.html should be removed (redirect is in the worker)`,
    );
  }
}
if (!fs.existsSync(path.join(dist, "og-default.png")))
  failures.push("missing default social image dist/og-default.png");

const distFiles = fs
  .readdirSync(dist, { recursive: true })
  .map(String)
  .filter((entry) => {
    try {
      return fs.statSync(path.join(dist, entry)).isFile();
    } catch {
      return false;
    }
  });
const distFileCount = distFiles.length;
const staticPages = distFiles.filter(
  (entry) => entry.endsWith("index.html") && path.normalize(entry).split(path.sep)[0] !== "offline",
).length;
if (staticPages < 400) failures.push(`only ${staticPages} static pages were emitted`);
if (distFileCount > 20000) {
  failures.push(`dist has ${distFileCount} files; Cloudflare Pages allows 20,000`);
}

const robots = read("robots.txt");
const robotsSitemapLine = robots
  .split(/\r?\n/)
  .map((line) => line.trim())
  .find((line) => /^Sitemap:/i.test(line));
if (!robotsSitemapLine) {
  failures.push("robots.txt does not point at the sitemap");
} else if (robotsSitemapLine !== `Sitemap: ${SITE_URL}/sitemap.xml`) {
  failures.push(
    `robots.txt points at ${robotsSitemapLine}, expected Sitemap: ${SITE_URL}/sitemap.xml`,
  );
}
if (!/^Allow:\s*\/\r?$/m.test(robots)) failures.push("robots.txt does not allow public pages");

const sitemapFiles = fs.readdirSync(dist).filter((entry) => /^sitemap.*\.xml$/i.test(entry));
if (sitemapFiles.length !== 1 || sitemapFiles[0] !== "sitemap.xml") {
  failures.push(`expected one sitemap.xml, found: ${sitemapFiles.join(", ") || "none"}`);
}

const sitemap = read("sitemap.xml");
const urlBlocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
const locs = urlBlocks.map((block) => (block.match(/<loc>([^<]+)<\/loc>/) || [])[1] || "");
const urls = locs.length;
if (urls < 400) failures.push(`sitemap has only ${urls} URLs`);
if (urls !== staticPages) {
  failures.push(`sitemap has ${urls} URLs but ${staticPages} static pages were emitted`);
}
const duplicateLocs = [...new Set(locs.filter((loc, index) => locs.indexOf(loc) !== index))];
if (duplicateLocs.length > 0) {
  failures.push(
    `sitemap has ${duplicateLocs.length} duplicate URLs (e.g. ${duplicateLocs.slice(0, 3).join(", ")})`,
  );
}
const withoutSlash = locs.filter((loc) => loc !== `${SITE_URL}/` && !loc.endsWith("/"));
if (withoutSlash.length > 0) {
  failures.push(`sitemap has ${withoutSlash.length} non-root URLs without a trailing slash`);
}

const lastmodMap = createSitemapLastmodMap();
let missingLastmod = 0;
let invalidLastmod = 0;
let wrongLastmod = 0;
let wrongLastmodExample = "";
const todayIso = new Date().toISOString().slice(0, 10);
for (const block of urlBlocks) {
  const loc = (block.match(/<loc>([^<]+)<\/loc>/) || [])[1] || "";
  const lastmod = (block.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || "";
  if (!lastmod) {
    missingLastmod += 1;
    continue;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod) || Number.isNaN(Date.parse(`${lastmod}T00:00:00Z`))) {
    invalidLastmod += 1;
    continue;
  }
  let pathname = "/";
  try {
    pathname = new URL(loc).pathname;
  } catch {
    invalidLastmod += 1;
    continue;
  }
  const expected = sitemapLastmodFor(pathname, lastmodMap);
  if (expected > todayIso) {
    failures.push(`sitemap lastmod ${expected} for ${pathname} is in the future`);
  }
  if (lastmod !== expected) {
    wrongLastmod += 1;
    if (!wrongLastmodExample) {
      wrongLastmodExample = `${pathname} has ${lastmod}, source file date is ${expected}`;
    }
  }
}
if (missingLastmod > 0) failures.push(`sitemap has ${missingLastmod} URLs without lastmod`);
if (invalidLastmod > 0) failures.push(`sitemap has ${invalidLastmod} invalid lastmod values`);
if (wrongLastmod > 0) {
  failures.push(
    `sitemap has ${wrongLastmod} lastmod values that do not match source files (e.g. ${wrongLastmodExample})`,
  );
}
const missingStaticPages = locs.filter((loc) => {
  if (!loc.startsWith(`${SITE_URL}/`)) return true;
  const relative = loc.slice(SITE_URL.length + 1).replace(/\/$/, "");
  const target = relative
    ? path.join(dist, ...relative.split("/"), "index.html")
    : path.join(dist, "index.html");
  return !fs.existsSync(target);
});
if (missingStaticPages.length > 0) {
  failures.push(
    `sitemap has ${missingStaticPages.length} URLs without a static HTML page (e.g. ${missingStaticPages.slice(0, 3).join(", ")})`,
  );
}
if (!sitemap.includes("/courses/a-level/edexcel/mathematics/")) {
  failures.push("sitemap is missing an A-Level subject page");
}
if (!sitemap.includes("/gcse/aqa/mathematics/"))
  failures.push("sitemap is missing the AQA maths hub");
if (!sitemap.includes("/gcse/aqa/")) failures.push("sitemap is missing the AQA board index");
for (const course of notesCourses) {
  const base = `/courses/${course.courseSlug}/study-notes/`;
  if (!sitemap.includes(base))
    failures.push(`sitemap is missing the ${course.courseSlug} notes topic list`);
  const manifest = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "notes", course.repoPath, "manifest.json"), "utf8"),
  );
  for (const topic of manifest.topics) {
    const url = `${base}${topic.slug}/`;
    if (!sitemap.includes(url)) failures.push(`sitemap is missing note page ${url}`);
    if (
      !fs.existsSync(
        path.join(dist, `courses/${course.courseSlug}/study-notes/${topic.slug}/index.html`),
      )
    )
      failures.push(`dist is missing note page ${url}`);
  }
}
if (!sitemap.includes("/gcse/")) failures.push("sitemap is missing the GCSE board index");
if (!sitemap.includes("/roadmap/")) failures.push("sitemap is missing the roadmap page");

// Study notes index and Study Tools helpers are static pages with no worker call.
for (const [route, h1] of [
  ["study-notes", "Courses"],
  ["study-tools", "Study tools"],
  ["study-tools/boundary-lookup", "Grade boundary lookup"],
  ["study-tools/mark-needed", "What mark do I need for grade X?"],
  ["study-tools/grade-converter", "Old ↔ new grade converter"],
  ["study-tools/grade-converter-old-new", "Old to new GCSE grade converter"],
  ["study-tools/exam-timetable", `${TIMETABLE_SERIES} exam timetable`],
  ["study-tools/mock-tracker", "Mock exam tracker"],
  ["study-tools/revision-planner", "Revision planner"],
]) {
  const html = read(`${route}/index.html`);
  if (!html.includes("<title data-static-head>")) {
    failures.push(`static page ${route} has no static title`);
  }
  if (!html.includes(`<h1>${h1}</h1>`)) {
    failures.push(`static page ${route} is missing its static heading`);
  }
  if (!html.includes('data-static-page="1"')) {
    failures.push(`static page ${route} is missing the static-page marker`);
  }
  if (routesToWorker(`/${route}/`)) {
    failures.push(`_routes.json routes static page /${route}/ to the worker`);
  }
  if (!sitemap.includes(`${SITE_URL}/${route}/`)) {
    failures.push(`sitemap is missing /${route}/`);
  }
}

const timetableHtml = read("study-tools/exam-timetable/index.html");
if (/Summer 2026/.test(timetableHtml)) {
  failures.push("static exam timetable page still has stale Summer 2026 wording");
}
if (!timetableHtml.includes(TIMETABLE_BOARDS_TEXT)) {
  failures.push("static exam timetable page is missing its data-derived board list");
}
if (
  !timetableHtml.includes(
    `${TIMETABLE_EXAM_COUNT.toLocaleString("en-GB")} GCSE and A-Level exam rows`,
  )
) {
  failures.push("static exam timetable page is missing its data-derived exam row count");
}

if (failures.length > 0) {
  console.error("Build check failed:");
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log(
  `Build check passed: worker, client bundle, 404 page, robots, ${distFileCount} files (limit 20,000), ${urls} sitemap URLs, ${routeRules} _routes.json rules (limit 100).`,
);
