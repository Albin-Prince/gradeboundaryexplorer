/**
 * Build smoke test: catches the failure mode where the deploy has no worker,
 * no client bundle, or an empty sitemap (the blank-page bug).
 *
 * HTML-level assertions are added once server rendering lands; see
 * docs/implementation-plan.md (Phase 0.2).
 */
import fs from "node:fs";
import path from "node:path";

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

const assets = fs.existsSync(path.join(dist, "assets")) ? fs.readdirSync(path.join(dist, "assets")) : [];
const bundles = assets
  .filter((file) => file.startsWith("index-") && file.endsWith(".js"))
  .map((file) => ({ file, size: fs.statSync(path.join(dist, "assets", file)).size }))
  .sort((a, b) => b.size - a.size);
const bundle = bundles[0];
if (!bundle) failures.push("missing client bundle in dist/assets");
else if (bundle.size < 100000) failures.push(`client bundle ${bundle.file} looks truncated`);

const routes = read("_routes.json");
if (!routes.includes("/")) failures.push("_routes.json does not include the site root");

const shell = read("index.html");
if (shell.length < 300) failures.push("static shell dist/index.html is missing or truncated");
if (!shell.includes('<div id="root">')) failures.push("static shell does not mount the app");

const hubShell = read("gcse/aqa/mathematics/index.html");
if (hubShell.length < 300) failures.push("AQA maths hub was not emitted as static HTML");

const boardIndex = read("gcse/aqa/index.html");
if (boardIndex.length < 300) failures.push("AQA board index was not emitted as static HTML");
const gcseIndex = read("gcse/index.html");
if (gcseIndex.length < 300) failures.push("GCSE board index was not emitted as static HTML");

const staticPages = fs
  .readdirSync(dist, { recursive: true })
  .filter((entry) => String(entry).endsWith("index.html")).length;
if (staticPages < 150) failures.push(`only ${staticPages} static pages were emitted`);
if (!routes.includes('"/gcse/*"')) failures.push("_routes.json does not exclude /gcse/* from the worker");

const robots = read("robots.txt");
if (!robots.includes("Sitemap:")) failures.push("robots.txt does not point at the sitemap");

const sitemap = read("sitemap.xml");
const urls = (sitemap.match(/<loc>/g) ?? []).length;
if (urls < 150) failures.push(`sitemap has only ${urls} URLs`);
if (!sitemap.includes("/gcse/aqa/mathematics<")) failures.push("sitemap is missing the AQA maths hub");
if (!sitemap.includes("/gcse/aqa<")) failures.push("sitemap is missing the AQA board index");
if (!sitemap.includes("/gcse<")) failures.push("sitemap is missing the GCSE board index");

if (failures.length > 0) {
  console.error("Build check failed:");
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log(`Build check passed: worker, client bundle, robots and ${urls} sitemap URLs.`);
