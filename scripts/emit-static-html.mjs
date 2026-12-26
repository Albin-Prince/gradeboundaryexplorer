/**
 * Emits a real HTML document for every public route, so Cloudflare Pages
 * serves those pages from the CDN and the Worker never runs for them.
 *
 * The app is client-rendered, so the captured shell has no content. We add
 * the page's title, description, canonical, structured data and a readable
 * HTML fallback inside #root. React replaces it on mount. Fails soft: a
 * deploy without the files still works because the Worker serves the shell.
 *
 * `_routes.json` uses a narrow include list (dynamic APIs and pages only), so
 * static note pages and every other pre-rendered page stay on the CDN without
 * needing one rule per page.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { buildStaticHtml, notFoundPageHtml } from "./static-content.mjs";

const dist = path.resolve(process.cwd(), "dist");
// Cloudflare Pages serves 404.html with a real 404 status for unknown paths
// that are not handled by the worker (including excluded /gcse/* trees).
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, "404.html"), notFoundPageHtml());

const workerPath = path.join(dist, "_worker.js", "index.js");
if (!fs.existsSync(workerPath)) {
  console.warn("[static] no worker bundle; skipping static HTML");
  process.exit(0);
}

const pagesFile = path.join(dist, "pages.json");
let routes = [];
try {
  const pages = JSON.parse(fs.readFileSync(pagesFile, "utf8"));
  const urls = pages?.urls ?? pages?.pages ?? [];
  routes = urls
    .map((entry) => (typeof entry === "string" ? entry : (entry?.path ?? entry?.loc ?? "")))
    .filter((value) => typeof value === "string" && value.startsWith("/"));
} catch (error) {
  console.warn("[static] could not read " + pagesFile + ": " + error.message);
}
if (routes.length === 0) {
  console.warn("[static] no routes to emit");
  process.exit(0);
}

const { default: worker } = await import(pathToFileURL(workerPath).href);
const ctx = { waitUntil() {}, context: { waitUntil() {} } };
const shell = await worker.fetch(new Request("http://localhost/"), {}, ctx);
const shellHtml = await shell.text();
if (!shellHtml.includes('<div id="root">')) {
  console.warn("[static] captured document does not look like the app shell; skipping");
  process.exit(0);
}

const skip = new Set(["/auth", "/viewer", "/profile", "/admin"]);
let written = 0;
let enriched = 0;
for (const route of new Set(routes)) {
  const clean = route.split("?")[0].replace(/\/$/, "");
  if (skip.has(clean) || clean.startsWith("/admin/")) continue;
  const built = buildStaticHtml(shellHtml, clean);
  const html = built ? built.html : shellHtml;
  if (built) enriched += 1;
  const target = path.join(dist, clean, "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
  written += 1;
}

// ---------------------------------------------------------------------------
// Cloudflare Pages routing: narrow include list, no per-page exclude rules.
// ---------------------------------------------------------------------------

/** Routes that always need server-side code (APIs, auth, admin, CMS pages). */
const BASE_INCLUDES = [
  "/api/*",
  "/_serverFn/*",
  "/p/*",
  "/auth",
  "/auth/*",
  "/viewer",
  "/viewer/*",
  "/profile",
  "/profile/*",
  "/admin",
  "/admin/*",
];

function readLocalEnv() {
  const values = {};
  try {
    const text = fs.readFileSync(path.join(process.cwd(), ".env"), "utf8");
    for (const line of text.split(/\r?\n/)) {
      const match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
      if (!match) continue;
      let value = match[2].trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      values[match[1]] = value;
    }
  } catch {
    // No .env file; process env is used below.
  }
  return values;
}

function readStaticNoteBases() {
  try {
    const notesStatic = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), "scripts/.cache/notes-static.json"), "utf8"),
    );
    return new Set(Object.keys(notesStatic?.pages ?? {}));
  } catch {
    return new Set();
  }
}

function fallbackCourseRows(staticNoteBases) {
  const courses = new Map();
  try {
    const map = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), "src/data/notes-course-map.json"), "utf8"),
    );
    for (const entry of map?.courses ?? []) {
      const slug = String(entry?.courseSlug ?? "");
      if (!/^[a-z0-9-]+$/.test(slug)) continue;
      if (!courses.has(slug)) courses.set(slug, new Set());
      courses.get(slug).add(String(entry?.sectionSlug ?? ""));
    }
  } catch {
    // No checked-in notes map.
  }
  // Dynamic paper sections exist even when Supabase env is not available.
  for (const [slug, section] of [
    ["gcse-further-maths", "past-papers"],
    ["physics", "past-papers"],
  ]) {
    if (!staticNoteBases.has(`/courses/${slug}/${section}`)) {
      if (!courses.has(slug)) courses.set(slug, new Set());
      courses.get(slug).add(section);
    }
  }
  return [...courses.entries()].map(([slug, sections]) => ({
    slug,
    course_sections: [...sections].filter(Boolean).map((section) => ({ slug: section })),
  }));
}

async function loadCourseRows(staticNoteBases) {
  const fileEnv = readLocalEnv();
  const env = (name) => process.env[name] || fileEnv[name] || "";
  const supabaseUrl = (env("SUPABASE_URL") || env("VITE_SUPABASE_URL")).replace(/\/+$/, "");
  const supabaseKey =
    env("SUPABASE_SERVICE_ROLE_KEY") ||
    env("SUPABASE_PUBLISHABLE_KEY") ||
    env("VITE_SUPABASE_PUBLISHABLE_KEY");
  if (supabaseUrl && supabaseKey) {
    try {
      const response = await fetch(
        `${supabaseUrl}/rest/v1/courses?select=slug,course_sections(slug,kind)&order=sort_order.asc`,
        {
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
            Accept: "application/json",
          },
          signal: AbortSignal.timeout(8000),
        },
      );
      if (response.ok) {
        const rows = await response.json();
        if (Array.isArray(rows)) return rows;
      }
      console.warn(
        `[static] course route query failed (${response.status}); using fallback routes`,
      );
    } catch (error) {
      console.warn(`[static] course route query failed (${error.message}); using fallback routes`);
    }
  } else {
    console.warn("[static] Supabase env not configured; using fallback dynamic course routes");
  }
  return fallbackCourseRows(staticNoteBases);
}

function normaliseSlug(value) {
  const slug = String(value ?? "");
  return /^[a-z0-9-]+$/.test(slug) ? slug : "";
}

const routesFile = path.join(dist, "_routes.json");
if (fs.existsSync(routesFile)) {
  const config = JSON.parse(fs.readFileSync(routesFile, "utf8"));
  const staticNoteBases = readStaticNoteBases();
  const courseRows = await loadCourseRows(staticNoteBases);
  const dynamicPaths = new Set();
  for (const course of courseRows) {
    const slug = normaliseSlug(course?.slug);
    if (!slug) continue;
    // Course overview pages load their data from the worker.
    dynamicPaths.add(`/courses/${slug}`);
    const sections = Array.isArray(course.course_sections) ? course.course_sections : [];
    for (const section of sections) {
      const sectionSlug = normaliseSlug(section?.slug);
      if (!sectionSlug) continue;
      const base = `/courses/${slug}/${sectionSlug}`;
      // Notes topic lists are static HTML when their manifest was in the build;
      // paper sections and unbuilt notes lists stay with the worker.
      if (!staticNoteBases.has(base)) dynamicPaths.add(base);
    }
  }
  const dynamicRoutes = [...dynamicPaths]
    .sort()
    .flatMap((routePath) => [routePath, `${routePath}/`]);
  const include = [...new Set([...BASE_INCLUDES, ...dynamicRoutes])];
  if (include.length > 100) {
    throw new Error(
      `_routes.json needs ${include.length} rules, above Cloudflare's 100-rule limit. ` +
        "Add a catch-all strategy for course pages instead of one rule per page.",
    );
  }
  // Static HTML pages need no exclude entry: any path that is not in include is
  // served straight from the CDN. That removes the per-note-page rule list.
  config.include = include;
  config.exclude = [];
  fs.writeFileSync(routesFile, JSON.stringify(config, null, 2));
  console.log(
    `[static] _routes.json has ${include.length} rules (limit 100); static note pages stay on CDN`,
  );
}

console.log(
  "[static] wrote " + written + " pages (" + enriched + " with per-page content and metadata)",
);
