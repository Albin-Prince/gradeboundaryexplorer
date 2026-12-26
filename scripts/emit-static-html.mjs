/**
 * Emits a real HTML document for every public route, so Cloudflare Pages
 * serves those pages from the CDN and the Worker never runs for them.
 *
 * The app is client-rendered, so the captured shell has no content. We add
 * the page's title, description, canonical, structured data and a readable
 * HTML fallback inside #root. React replaces it on mount. Fails soft: a
 * deploy without the files still works because the Worker serves the shell.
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

// Keep the worker out of the way for pages that now exist as static files.
const routesFile = path.join(dist, "_routes.json");
if (fs.existsSync(routesFile)) {
  const config = JSON.parse(fs.readFileSync(routesFile, "utf8"));
  // Cloudflare Pages allows at most 100 include/exclude rules. Nitro writes one
  // rule per emitted asset, which goes over the limit once every subject has a
  // page. Replace that list with the handful of patterns that describe it.
  config.exclude = [
    "/",
    "/explorer",
    "/predictor",
    "/courses",
    "/courses/gcse",
    "/courses/gcse/*",
    "/courses/a-level",
    "/courses/a-level/*",
    "/gcse/*",
    "/mocks",
    "/planner",
    "/roadmap",
    "/assets/*",
    "/data/*",
    "/sitemap.xml",
    "/404.html",
    "/pages.json",
    "/og-default.png",
    "/favicon.svg",
    "/robots.txt",
  ];
  // Static note pages are served straight from the CDN so Google sees their
  // full HTML. Newer notes added after the build are not listed here, reach the
  // worker and load live from the manifest through the /api/notes route.
  try {
    const notesStatic = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), "scripts/.cache/notes-static.json"), "utf8"),
    );
    let skippedNotes = 0;
    for (const notePath of Object.keys(notesStatic?.pages ?? {})) {
      if (config.exclude.length >= 95) {
        skippedNotes += 1;
        continue;
      }
      if (!config.exclude.includes(notePath)) config.exclude.push(notePath);
    }
    if (skippedNotes > 0) {
      console.warn(
        `[static] warning: ${skippedNotes} static note path(s) could not be excluded in _routes.json (Cloudflare 100-rule limit); those pages will render through the worker shell.`,
      );
    }
  } catch {
    // No static notes in this build.
  }
  fs.writeFileSync(routesFile, JSON.stringify(config, null, 2));
}

console.log(
  "[static] wrote " + written + " pages (" + enriched + " with per-page content and metadata)",
);
