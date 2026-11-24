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

const robots = read("robots.txt");
if (!robots.includes("Sitemap:")) failures.push("robots.txt does not point at the sitemap");

const sitemap = read("sitemap.xml");
const urls = (sitemap.match(/<loc>/g) ?? []).length;
if (urls < 150) failures.push(`sitemap has only ${urls} URLs`);
if (!sitemap.includes("/gcse/aqa/mathematics<")) failures.push("sitemap is missing the AQA maths hub");

if (failures.length > 0) {
  console.error("Build check failed:");
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log(`Build check passed: worker, client bundle, robots and ${urls} sitemap URLs.`);
