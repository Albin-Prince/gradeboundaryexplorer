import fs from "node:fs";

const BASE = (process.argv[2] || "https://gradeboundaryexplorer.pages.dev").replace(/\/$/, "");
fs.mkdirSync(".cache/live", { recursive: true });

const out = { base: BASE };
const started = performance.now();
const sitemapRes = await fetch(`${BASE}/sitemap.xml`, { headers: { "cache-control": "no-cache" } });
out.sitemapStatus = sitemapRes.status;
out.sitemapContentType = sitemapRes.headers.get("content-type");
out.sitemapBytes = Number(sitemapRes.headers.get("content-length") || 0);
const sitemapText = await sitemapRes.text();
out.sitemapFetchMs = Math.round(performance.now() - started);
const blocks = [...sitemapText.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
const locs = blocks.map((b) => (b.match(/<loc>([^<]+)<\/loc>/) || [])[1] || "");
const SITE = (() => {
  try {
    return new URL(locs[0]).origin;
  } catch {
    return BASE;
  }
})();
out.site = SITE;
out.sitemapBytes = Buffer.byteLength(sitemapText, "utf8");
const lastmods = blocks.map((b) => (b.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || "");
out.sitemapUrls = locs.length;
out.sitemapUniqueUrls = new Set(locs).size;
out.duplicates = locs.length - out.sitemapUniqueUrls;
out.missingLastmod = lastmods.filter((d) => !d).length;
out.invalidLastmod = lastmods.filter((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d)).length;
const today = new Date().toISOString().slice(0, 10);
out.futureLastmod = lastmods.filter((d) => d > today).length;
const dayCounts = {};
for (const day of lastmods) dayCounts[day] = (dayCounts[day] || 0) + 1;
out.lastmodDays = Object.entries(dayCounts).sort((a, b) => (a[0] < b[0] ? 1 : -1));
out.withoutTrailingSlash = locs.filter((u) => u !== `${SITE}/` && !u.endsWith("/")).length;
out.offsiteUrls = locs.filter((u) => !u.startsWith(`${SITE}/`)).length;

const robots = await fetch(`${BASE}/robots.txt`).then((r) => r.text());
out.robotsHasSitemap = robots.includes(`Sitemap: ${SITE}/sitemap.xml`);
out.robotsAllowsAll = /^Allow:\s*\/\s*$/m.test(robots);

const sample = [];
const step = Math.max(1, Math.floor(locs.length / 100));
for (let i = 0; i < locs.length && sample.length < 100; i += step) sample.push(locs[i]);
if (!sample.includes(locs[locs.length - 1])) sample[sample.length - 1] = locs[locs.length - 1];

const failures = [];
const times = [];
let index = 0;
async function worker() {
  while (index < sample.length) {
    const url = sample[index++];
    const t0 = performance.now();
    try {
      const res = await fetch(url, { redirect: "follow" });
      const ms = Math.round(performance.now() - t0);
      times.push(ms);
      if (res.status !== 200) failures.push({ url, status: res.status });
      else {
        const body = await res.text();
        if (!/<title[^>]*>[^<]+<\/title>/i.test(body))
          failures.push({ url, status: res.status, issue: "no title" });
      }
    } catch (error) {
      failures.push({ url, error: String(error).slice(0, 160) });
    }
  }
}
await Promise.all(Array.from({ length: 8 }, () => worker()));
times.sort((a, b) => a - b);
out.sampleCount = sample.length;
out.sampleFailures = failures;
out.sampleMs = {
  min: times[0],
  median: times[Math.floor(times.length / 2)],
  max: times[times.length - 1],
  total: times.reduce((a, b) => a + b, 0),
};
out.sampleByType = {
  home: sample.includes(`${SITE}/`),
  notePages: sample.filter((u) => /\/courses\/[^/]+\/study-notes\/[^/]+\/$/.test(u)).length,
  gcse: sample.filter((u) => /\/gcse\//.test(u)).length,
  courses: sample.filter((u) => /\/courses\//.test(u)).length,
};
fs.writeFileSync(".cache/live/sitemap-result.json", JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
if (
  out.sitemapStatus !== 200 ||
  out.duplicates > 0 ||
  out.sampleFailures.length > 0 ||
  !out.robotsHasSitemap
)
  process.exitCode = 1;
