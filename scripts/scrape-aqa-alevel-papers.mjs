// Scrapes AQA A-Level assessment-resources pages for question papers, mark
// schemes and examiner reports. Output is raw; import-a-level-papers.mjs turns
// it into per-subject JSON files the site reads.
import fs from "node:fs/promises";
import path from "node:path";

const OUT = path.join(process.cwd(), "scripts", ".cache", "aqa-alevel-raw.json");
const SITEMAP = "https://www.aqa.org.uk/sitemap.xml";
const UA = "GradeExplorer/1.0 (+https://gradeboundaryexplorer.pages.dev)";

async function get(url) {
  const res = await fetch(url, { headers: { "user-agent": UA } });
  if (!res.ok) throw new Error(url + " -> " + res.status);
  return res.text();
}

function parseAssets(html) {
  const text = html.split('\\"').join('"').split("\\/").join("/");
  const assets = [];
  const re =
    /"originalFilename":"([^"]+?\.pdf)"[\s\S]{0,400}?"url":"(https:\/\/cdn\.sanity\.io\/files\/[^"]+)"/gi;
  let m;
  while ((m = re.exec(text))) assets.push({ filename: m[1], url: m[2] });
  return assets;
}

function parseFilename(filename) {
  const m =
    /^AQA-(\d{4})([A-Z0-9]*)-(QP|MS|ER|INS|EXS?|WRE|CAND)-([A-Z]{3})(\d{2})(?:-([A-Z0-9]+))?\.pdf$/i.exec(
      filename,
    );
  if (!m) return null;
  const [, code, paperCode, docType, month, yy, variant] = m;
  return {
    code,
    paper: paperCode || "overall",
    docType: docType.toUpperCase(),
    series: `${yy}${month.toUpperCase()}`,
    variant: variant ?? null,
  };
}

function titleFromPage(html, fallback) {
  const m = html.match(/<title>([^<]+)<\/title>/i);
  if (!m) return fallback;
  return m[1]
    .replace(/\s*\|\s*Assessment Resources.*$/i, "")
    .replace(/^A-level\s+/i, "")
    .replace(/\s+\d{4}$/, "")
    .trim();
}

const sitemap = await get(SITEMAP);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => u.includes("/a-level/") && u.endsWith("/assessment-resources"));

console.log("assessment pages:", urls.length);

const specs = {};
let done = 0;

async function work(url) {
  try {
    const html = await get(url);
    const assets = parseAssets(html);
    const spec = url.match(/-(\d{4})\/assessment-resources$/);
    if (!spec) throw new Error("no spec code in URL");
    const key = spec[1];
    const slug = url.match(/\/subjects\/([^/]+)\/a-level\//)?.[1] ?? key;
    const rows = [];
    for (const asset of assets) {
      const parsed = parseFilename(asset.filename);
      if (parsed && parsed.docType === "WRE") parsed.docType = "ER";
      if (!parsed || !["QP", "MS", "ER"].includes(parsed.docType)) continue;
      rows.push({ ...parsed, url: asset.url, filename: asset.filename });
    }
    specs[key] = { page: url, slug, subject: titleFromPage(html, slug), papers: rows };
    done += 1;
    console.log("ok", key, slug, rows.length, `(${done}/${urls.length})`);
  } catch (error) {
    console.log("fail", url, error.message);
  }
}

for (let i = 0; i < urls.length; i += 4) {
  await Promise.all(urls.slice(i, i + 4).map(work));
}

await fs.mkdir(path.dirname(OUT), { recursive: true });
await fs.writeFile(OUT, JSON.stringify(specs, null, 1));
console.log("wrote", OUT, Object.keys(specs).length, "specs");
