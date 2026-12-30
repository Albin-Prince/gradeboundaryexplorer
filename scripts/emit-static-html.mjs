/**
 * Emits a real HTML document for every public route, so Cloudflare Pages
 * serves those pages from the CDN and the Worker never runs for them.
 *
 * The app is client-rendered, so the captured shell has no content. We add
 * the page's title, description, canonical, structured data and a readable
 * HTML fallback inside #root. React replaces it on mount. Fails soft: a
 * deploy without the files still works because the Worker serves the shell.
 *
 * `_routes.json` uses a flat rule set: dynamic APIs plus one `/courses/*`
 * wildcard, with wildcard exclusions for notes pages and the static course
 * hubs. The rule count stays the same however many notes or courses exist.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { buildStaticHtml, notFoundPageHtml } from "./static-content.mjs";
import { FLAT_EXCLUDE_RULES, FLAT_INCLUDE_RULES } from "./route-rules.mjs";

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
  const raw = fs.readFileSync(pagesFile, "utf8");
  const parsed = JSON.parse(raw);
  // Build emits pages as an array of { path, sitemap } objects. Older
  // builds may emit { urls: string[] } or { pages: { path, sitemap }[] };
  // handle every shape so the static shell keeps up with the route tree.
  let pagesArray = [];
  if (Array.isArray(parsed)) {
    pagesArray = parsed;
  } else if (Array.isArray(parsed?.urls)) {
    pagesArray = parsed.urls;
  } else if (Array.isArray(parsed?.pages)) {
    pagesArray = parsed.pages;
  }
  routes = pagesArray
    .map((entry) => (typeof entry === "string" ? entry : (entry?.path ?? entry?.loc ?? "")))
    .filter((value) => typeof value === "string" && value.startsWith("/"));
  // Add child routes that Nitro's pages emitter does not list because they
  // are nested under a parent route (getParentRoute set in the route tree).
  // Keep this list tied to the current route tree; it is small and explicit.
  const knownChildRoutes = [
    "/study-tools/exam-timetable/calendar",
    "/study-tools/exam-timetable/list",
  ];
  for (const child of knownChildRoutes) {
    if (!routes.includes(child)) routes.push(child);
  }
  if (routes.length === 0) {
    console.warn("[static] no routes to emit");
    process.exit(0);
  }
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

// Flat Cloudflare Pages routing lives in scripts/route-rules.mjs so the
// build step and check:build share one configuration, independent of course
// and note counts.

const routesFile = path.join(dist, "_routes.json");
if (fs.existsSync(routesFile)) {
  const config = JSON.parse(fs.readFileSync(routesFile, "utf8"));
  const include = [...FLAT_INCLUDE_RULES];
  const exclude = [...FLAT_EXCLUDE_RULES];
  const total = include.length + exclude.length;
  if (total > 100) {
    throw new Error(`_routes.json needs ${total} rules, above Cloudflare's 100-rule limit.`);
  }
  config.include = include;
  config.exclude = exclude;
  fs.writeFileSync(routesFile, JSON.stringify(config, null, 2));
  console.log(
    `[static] _routes.json has ${total} rules (${include.length} include, ${exclude.length} exclude; limit 100); static note pages stay on CDN`,
  );
}

console.log(
  "[static] wrote " + written + " pages (" + enriched + " with per-page content and metadata)",
);
