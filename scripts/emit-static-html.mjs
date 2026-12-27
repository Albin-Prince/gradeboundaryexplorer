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

// Flat Cloudflare Pages routing, independent of course and note counts.
//
// `/courses/*` sends dynamic course overviews and paper sections to the worker,
// so new courses need no new rule. `exclude` takes priority over `include`:
// one wildcard exclusion keeps every notes list and note page on the CDN, and
// two more keep the pre-rendered GCSE and A-Level course hubs on the CDN.
const COURSE_INCLUDES = ["/courses/*"];
const COURSE_EXCLUDES = [
  "/courses/*/study-notes/*",
  "/courses/gcse/*",
  "/courses/a-level/*",
  "/courses",
  "/courses/",
];

const routesFile = path.join(dist, "_routes.json");
if (fs.existsSync(routesFile)) {
  const config = JSON.parse(fs.readFileSync(routesFile, "utf8"));
  const include = [...new Set([...BASE_INCLUDES, ...COURSE_INCLUDES])];
  const exclude = [...new Set(COURSE_EXCLUDES)];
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
