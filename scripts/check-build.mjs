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
import { SITE_URL, DATA_CHECKED } from "../site.config.js";
import {
  COURSE_INCLUDES,
  FLAT_EXCLUDE_RULES,
  FLAT_INCLUDE_RULES,
  FLAT_RULE_LIMIT,
  NOTE_WILDCARD,
  createRouteMatcher,
} from "./route-rules.mjs";

const dist = path.resolve(process.cwd(), "dist");
const failures = [];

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

const notFound = read("404.html");
if (notFound.length < 300 || !notFound.includes("<h1>Page not found</h1>")) {
  failures.push("dist/404.html is missing or has no visible not-found content");
}
if (!notFound.includes('name="robots" content="noindex"')) {
  failures.push("dist/404.html is not marked noindex");
}
if (routesToWorker("/404.html")) {
  failures.push("_routes.json must not route /404.html to the worker");
}

const shell = read("index.html");
if (shell.length < 300) failures.push("static shell dist/index.html is missing or truncated");
if (!shell.includes('<div id="root">')) failures.push("static shell does not mount the app");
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
const notesList = read("courses/physics/study-notes/index.html");
if (!notesList.includes("<title data-static-head>")) {
  failures.push("Physics notes topic list has no static title");
}
if (!notesList.includes("AQA GCSE Physics revision notes")) {
  failures.push("Physics notes topic list title/description is missing the subject");
}
if (!notesList.includes("<h1>Study Notes</h1>")) {
  failures.push("Physics notes topic list has no visible H1");
}
if (
  !notesList.includes('href="/courses/physics/study-notes/4.5.1-forces-and-their-interactions/"')
) {
  failures.push("Physics notes topic list does not link to the first topic");
}
if (!notesList.includes(`rel="canonical" href="${SITE_URL}/courses/physics/study-notes/"`)) {
  failures.push("Physics notes topic list has the wrong canonical URL");
}

const firstNote = read(
  "courses/physics/study-notes/4.5.1-forces-and-their-interactions/index.html",
);
if (
  !firstNote.includes(
    "<title data-static-head>4.5.1 Forces and Their Interactions — AQA GCSE Physics revision notes | Grade Explorer</title>",
  )
) {
  failures.push("Static note page does not have its own title");
}
if (!/name="description" content="[^"]*Forces and Their Interactions \(4\.5\.1\)/.test(firstNote)) {
  failures.push("Static note page does not have its own meta description");
}
if (
  !firstNote.includes(
    `rel="canonical" href="${SITE_URL}/courses/physics/study-notes/4.5.1-forces-and-their-interactions/"`,
  )
) {
  failures.push("Static note page has the wrong canonical URL");
}
if (!firstNote.includes('"@type":"Article"')) {
  failures.push("Static note page has no Article structured data");
}
if (
  !firstNote.includes("Scalar vs. Vector Quantities") ||
  !firstNote.includes('id="1-scalar-vs-vector-quantities"')
) {
  failures.push("Static note page does not contain rendered note headings");
}
if (
  !firstNote.includes('class="static-toc-title"') ||
  !firstNote.includes('href="#1-scalar-vs-vector-quantities"')
) {
  failures.push("Static note page has no table of contents");
}
if (!firstNote.includes("<math")) {
  failures.push("Static note page does not render KaTeX maths as MathML");
}
if (!firstNote.includes('href="/courses/physics/study-notes/"')) {
  failures.push("Static note page has no back-to-topics link");
}
if (
  !firstNote.includes('href="/courses/physics/study-notes/4.5.2-work-done-and-energy-transfer/"')
) {
  failures.push("Static note page has no next-topic link");
}
if (!firstNote.includes('data-static-page="1"')) {
  failures.push("Static note page is missing the static-page marker");
}
for (const staticPath of [
  "/courses/physics/study-notes",
  "/courses/physics/study-notes/",
  "/courses/physics/study-notes/4.5.1-forces-and-their-interactions",
  "/courses/physics/study-notes/4.5.1-forces-and-their-interactions/",
]) {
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

for (const [course, sampleNeedle] of [
  ["edexcel-physics", "Motion and Forces"],
  ["ocr-physics", "Global Challenges"],
  ["chemistry", "Atomic Structure and the Periodic Table"],
  ["edexcel-chemistry", "Formulae, Equations and Hazards"],
  ["ocr-chemistry", "Practical Skills"],
  ["ocr-b-chemistry", "Ideas about Science"],
  ["aqa-drama", "Theatre Roles and Terminology"],
  ["edexcel-drama", "Performance from Text"],
  ["ocr-drama", "Presenting and Performing Texts"],
  ["aqa-music", "Study Pieces"],
  ["edexcel-music", "Instrumental Music 1700–1820"],
  ["ocr-music", "Rhythms of the World"],
  ["aqa-sociology", "The Sociological Approach"],
  ["aqa-media-studies", "Close Study Products"],
  ["ocr-media-studies", "The Lego Movie"],
  ["eduqas-media-studies", "Set Products and Annual Changes"],
  ["wjec-media-studies", "Wales on Television"],
  ["aqa-statistics", "Planning and the Statistical Enquiry Cycle"],
  ["edexcel-statistics", "Statistical Enquiry Cycle and Planning"],
  ["ccea-statistics", "Statistical Enquiry Cycle, Planning and Data Collection"],
  ["aqa-engineering", "Engineering Materials and Their Properties"],
  ["ocr-classical-greek", "Tales from Herodotus"],
  ["edexcel-astronomy", "Exploring the Moon and Solar Astronomy"],
  ["edexcel-biblical-hebrew", "Naaman and Gehazi"],
  ["edexcel-english-language-2", "Spoken Language Endorsement"],
  ["ocr-b-physics", "Radiation and Waves"],
  ["aqa-a-level-mathematics", "Overarching themes"],
  ["aqa-a-level-biology", "Biological molecules"],
  ["aqa-a-level-chemistry", "Inorganic chemistry"],
  ["aqa-a-level-physics", "Particles and radiation"],
  ["edexcel-a-level-mathematics", "Algebra and functions"],
  ["ocr-a-level-computer-science", "Computer systems"],
  ["aqa-a-level-computer-science", "Fundamentals of algorithms"],
  ["aqa-a-level-economics", "Economic methodology"],
  ["edexcel-a-level-economics", "Theme 1"],
  ["aqa-a-level-geography", "Water and carbon cycles"],
  ["edexcel-a-level-geography", "Tectonic Processes and Hazards"],
  ["aqa-a-level-history", "The Tudors"],
  ["aqa-a-level-psychology", "Social influence"],
  ["aqa-a-level-english-literature", "Love through the ages"],
  ["aqa-a-level-further-mathematics", "Compulsory content"],
  ["ocr-a-level-mathematics", "1.01 Proof"],
]) {
  const list = read(`courses/${course}/study-notes/index.html`);
  if (!list.includes("<h1>Study Notes</h1>")) {
    failures.push(`${course} notes topic list has no visible H1`);
  }
  if (!list.includes(sampleNeedle)) {
    failures.push(`${course} notes topic list is missing ${sampleNeedle}`);
  }
  if (!list.includes(`rel="canonical" href="${SITE_URL}/courses/${course}/study-notes/"`)) {
    failures.push(`${course} notes topic list has the wrong canonical URL`);
  }
}

const alevelNotesList = read("courses/aqa-a-level-mathematics/study-notes/index.html");
for (const needle of [
  "static-note-chapters",
  "static-note-chapter-head",
  "static-note-chapter-count",
  "static-note-topic",
  "<details class=\"static-note-topic\">",
  "href=\"/courses/aqa-a-level-mathematics/study-notes/ot1-ot3-overarching-themes/\"",
]) {
  if (!alevelNotesList.includes(needle)) {
    failures.push(`A-level notes list is missing ${needle}`);
  }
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
for (const subject of ["Maths", "Statistics", "French", "Sociology", "Media Studies", "Drama", "Computer Science", "Psychology", "Citizenship Studies", "Latin", "Economics", "Dance", "Engineering", "Ancient History", "Classical Civilisation", "Classical Greek", "Astronomy", "Biblical Hebrew", "English Language 2.0", "Physics B (Twenty First Century Science)", "AQA Mathematics", "AQA Biology", "AQA Chemistry", "AQA Physics", "Edexcel Mathematics"]) {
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
if (staticEntryCount !== 213 || staticPartCount !== 87 || staticStopCount !== 15) {
  failures.push(
    `roadmap page counts changed: ${staticStopCount} stops, ${staticPartCount} parts, ${staticEntryCount} updates`,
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
const mocks = read("mocks/index.html");
if (!mocks.includes("Sample mocks")) failures.push("mocks page has no sample dashboard");
const planner = read("planner/index.html");
if (!planner.includes("Study planner and exam countdown"))
  failures.push("planner page is missing its static content");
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
const staticPages = distFiles.filter((entry) => entry.endsWith("index.html")).length;
if (staticPages < 400) failures.push(`only ${staticPages} static pages were emitted`);
if (distFileCount > 20000) {
  failures.push(`dist has ${distFileCount} files; Cloudflare Pages allows 20,000`);
}

const robots = read("robots.txt");
if (!robots.includes("Sitemap:")) failures.push("robots.txt does not point at the sitemap");

const sitemap = read("sitemap.xml");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const urls = locs.length;
if (urls < 400) failures.push(`sitemap has only ${urls} URLs`);
const withoutSlash = locs.filter((loc) => loc !== `${SITE_URL}/` && !loc.endsWith("/"));
if (withoutSlash.length > 0) {
  failures.push(`sitemap has ${withoutSlash.length} non-root URLs without a trailing slash`);
}
if (!sitemap.includes("/courses/a-level/edexcel/mathematics/")) {
  failures.push("sitemap is missing an A-Level subject page");
}
if (!sitemap.includes("/gcse/aqa/mathematics/"))
  failures.push("sitemap is missing the AQA maths hub");
if (!sitemap.includes("/gcse/aqa/")) failures.push("sitemap is missing the AQA board index");
if (!sitemap.includes("/courses/physics/study-notes/")) {
  failures.push("sitemap is missing the Physics notes topic list");
}
if (!sitemap.includes("/courses/physics/study-notes/4.5.1-forces-and-their-interactions/")) {
  failures.push("sitemap is missing a static note page");
}
if (!sitemap.includes("/courses/physics/study-notes/4.6.5-visible-light-and-lenses/")) {
  failures.push("sitemap is missing the last Physics Waves note");
}
if (!sitemap.includes("/gcse/")) failures.push("sitemap is missing the GCSE board index");
if (!sitemap.includes("/roadmap/")) failures.push("sitemap is missing the roadmap page");
if (!sitemap.includes("/courses/edexcel-physics/study-notes/")) {
  failures.push("sitemap is missing the Edexcel Physics notes topic list");
}
if (!sitemap.includes("/courses/ocr-physics/study-notes/")) {
  failures.push("sitemap is missing the OCR Physics notes topic list");
}
if (!sitemap.includes("/courses/chemistry/study-notes/")) {
  failures.push("sitemap is missing the AQA Chemistry notes topic list");
}
if (
  !sitemap.includes("/courses/chemistry/study-notes/4.1-atomic-structure-and-the-periodic-table/")
) {
  failures.push("sitemap is missing an AQA Chemistry note page");
}
if (!sitemap.includes("/courses/ocr-b-chemistry/study-notes/c8-practical-skills/")) {
  failures.push("sitemap is missing an OCR B Chemistry note page");
}
if (!sitemap.includes("/courses/aqa-engineering/study-notes/")) {
  failures.push("sitemap is missing the AQA Engineering notes topic list");
}
if (!sitemap.includes("/courses/aqa-engineering/study-notes/8852-course-overview/")) {
  failures.push("sitemap is missing an AQA Engineering note page");
}
for (const [course, topic] of [
  ["ocr-classical-greek", "J292-06-olympic-games"],
  ["edexcel-astronomy", "1AS0-topics-15-16-galaxy-and-cosmology"],
  ["edexcel-biblical-hebrew", "1BH0-kings-6-7-siege-and-deliverance"],
  ["edexcel-english-language-2", "1EN2-spoken-language-endorsement"],
  ["ocr-b-physics", "p8-practical-skills"],
  ["aqa-a-level-mathematics", "ot1-ot3-overarching-themes"],
  ["aqa-a-level-biology", "3-1-1-monomers-and-polymers"],
  ["aqa-a-level-chemistry", "3-1-1-atomic-structure"],
  ["aqa-a-level-physics", "3-1-1-use-of-si-units-and-their-prefixes"],
  ["edexcel-a-level-mathematics", "pure-1-1-proof"],
  ["ocr-a-level-computer-science", "1-1-1-structure-and-function-of-the-processor"],
  ["aqa-a-level-computer-science", "4-1-1-programming-data-types-constructs-and-subroutines"],
  ["aqa-a-level-economics", "3-1-1-1-economic-methodology"],
  ["edexcel-a-level-economics", "1-1-1-economics-as-a-social-science"],
  ["aqa-a-level-geography", "3-1-1-1-water-carbon-cycles-natural-systems"],
  ["edexcel-a-level-geography", "1-1-to-1-3-tectonic-hazards-and-plate-boundaries"],
  ["aqa-a-level-history", "paper-1-interpretations"],
  ["aqa-a-level-psychology", "4-1-1-conformity-asch-and-explanations"],
  ["aqa-a-level-english-literature", "love-through-the-ages-theme-map"],
  ["aqa-a-level-further-mathematics", "a1-proof-induction"],
  ["ocr-a-level-mathematics", "1-01a-proof-by-deduction-and-exhaustion"],
]) {
  if (!sitemap.includes(`/courses/${course}/study-notes/`)) {
    failures.push(`sitemap is missing the ${course} notes topic list`);
  }
  if (!sitemap.includes(`/courses/${course}/study-notes/${topic}/`)) {
    failures.push(`sitemap is missing a ${course} note page`);
  }
}

// Study notes index and Study Tools helpers are static pages with no worker call.
for (const [route, h1] of [
  ["study-notes", "Study Notes"],
  ["study-tools", "Study tools"],
  ["study-tools/boundary-lookup", "Grade boundary lookup"],
  ["study-tools/mark-needed", "What mark do I need for grade X?"],
  ["study-tools/grade-converter", "Old ↔ new grade converter"],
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

if (failures.length > 0) {
  console.error("Build check failed:");
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log(
  `Build check passed: worker, client bundle, 404 page, robots, ${distFileCount} files (limit 20,000), ${urls} sitemap URLs, ${routeRules} _routes.json rules (limit 100).`,
);
