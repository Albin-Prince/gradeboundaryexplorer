/**
 * Emits the SPA document as a real file for every public route, so Cloudflare
 * Pages serves those pages from the CDN and the Worker never runs for them.
 *
 * Runtime SSR would add CPU per request and use the same free quota, which is
 * why this build-time approach is preferred. Fails soft: a deploy without the
 * files still works (the Worker serves the document as before).
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve(process.cwd(), "dist");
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
    .map((entry) => (typeof entry === "string" ? entry : entry?.path ?? entry?.loc ?? ""))
    .filter((value) => typeof value === "string" && value.startsWith("/"));
} catch (error) {
  console.warn(`[static] could not read ${pagesFile}: ${error.message}`);
}
if (routes.length === 0) {
  console.warn("[static] no routes to emit");
  process.exit(0);
}

const { default: worker } = await import(pathToFileURL(workerPath).href);
const ctx = { waitUntil() {}, context: { waitUntil() {} } };
const shell = await worker.fetch(new Request("http://localhost/"), {}, ctx);
const html = await shell.text();
if (!html.includes("<div id=\"root\">")) {
  console.warn("[static] captured document does not look like the app shell; skipping");
  process.exit(0);
}

let written = 0;
for (const route of new Set(routes)) {
  const clean = route.split("?")[0].replace(/\/$/, "");
  const target = path.join(dist, clean, "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
  written += 1;
}

// Keep the worker out of the way for pages that now exist as static files.
const routesFile = path.join(dist, "_routes.json");
if (fs.existsSync(routesFile)) {
  const config = JSON.parse(fs.readFileSync(routesFile, "utf8"));
  // Files written directly to dist/ (sitemap, page manifest) must not be
  // swallowed by the Worker's catch-all route.
  const extra = ["/", "/explorer", "/predictor", "/courses", "/gcse/*", "/sitemap.xml", "/pages.json"];
  const exclude = new Set([...(config.exclude ?? []), ...extra]);
  config.exclude = [...exclude];
  fs.writeFileSync(routesFile, JSON.stringify(config, null, 2));
}

console.log(`[static] wrote ${written} static pages and excluded them from the worker`);
