// Scrapes OCR AS/A-Level assessment pages and keeps only the A-Level
// specification components. OCR publishes AS and A-Level on one page; the
// A-Level codes are the second half of the codes named in the URL.
import fs from "node:fs/promises";
import path from "node:path";

const OUT = path.join(process.cwd(), "scripts", ".cache", "ocr-alevel-raw.json");
const UA = "GradeExplorer/1.0 (+https://gradeboundaryexplorer.pages.dev)";
const BASE = "https://www.ocr.org.uk";

const MONTHS = {
  january: "January",
  june: "June",
  november: "November",
  march: "March",
  october: "October",
};

function decode(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function docKind(label) {
  if (/^question paper/i.test(label)) return "qp";
  if (/^mark scheme/i.test(label)) return "ms";
  if (/^examiners?'? report/i.test(label)) return "er";
  return null;
}

function subjectFromTitle(html, fallback) {
  const title = (html.match(/<title>([^<]+)<\/title>/i)?.[1] ?? "").trim();
  const cleaned = title
    .replace(/^AS and A Level\s*-?\s*/i, "")
    .replace(/^A Level\s*-?\s*/i, "")
    .replace(/^-+\s*/, "")
    .replace(/\s*\|.*$/, "")
    .trim();
  return cleaned.split(/\s+-\s+/)[0]?.trim() || fallback;
}

function parsePage(html, pageUrl) {
  const rows = [];
  const seriesRe =
    /<h4[^>]*id="([^"]*)-(\d{4})-(january|june|november|march|october)-series[^"]*"[^>]*>\s*<span>([^<]+)<\/span>/g;
  const starts = [];
  let m;
  while ((m = seriesRe.exec(html))) {
    // OCR renders AS and A-Level in separate accordions on the same page.
    if (!/a-level/i.test(m[1])) continue;
    starts.push({
      index: m.index,
      year: Number(m[2]),
      month: m[3].toLowerCase(),
      label: decode(m[4]),
    });
  }

  for (let i = 0; i < starts.length; i += 1) {
    const from = starts[i].index;
    const to = i + 1 < starts.length ? starts[i + 1].index : html.length;
    const chunk = html.slice(from, to);
    const linkRe =
      /<a href="(\/Images\/[^"]+\.pdf)"[^>]*>([^<]+)<\/a>\s*(?:<span class="unit-code">([^<]*)<\/span>)?/g;
    let a;
    while ((a = linkRe.exec(chunk))) {
      const label = decode(a[2]);
      const unit = a[3] ? decode(a[3]) : null;
      const spec = unit?.split("/")[0]?.toUpperCase() ?? null;
      if (!spec) continue;
      const kind = docKind(label);
      if (!kind) continue;
      if (/answer book|insert|modified|large print|braille/i.test(label)) continue;
      const rest =
        label
          .split(/\s+-\s+/)
          .slice(1)
          .join(" - ") || "Paper";
      rows.push({
        page: pageUrl,
        seriesId: `${starts[i].year}-${starts[i].month}`,
        seriesLabel: `${MONTHS[starts[i].month] ?? starts[i].month} ${starts[i].year}`,
        year: starts[i].year,
        month: starts[i].month.toUpperCase(),
        spec,
        paper: decode(rest),
        code: unit?.split("/")[1] ?? rest,
        kind,
        url: BASE + a[1],
      });
    }
  }
  return rows;
}

const sitemap = await (
  await fetch(`${BASE}/sitemap.xml`, { headers: { "user-agent": UA } })
).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1])
  .filter((u) => u.includes("/qualifications/as-and-a-level/") && u.endsWith("/assessment"));

console.log("assessment pages:", urls.length);
const raw = {};
let done = 0;

async function work(url) {
  const slug = url.match(/as-and-a-level\/([^/]+)\/assessment$/)?.[1] ?? url;
  try {
    const res = await fetch(url, { headers: { "user-agent": UA } });
    if (!res.ok) throw new Error(String(res.status));
    const html = await res.text();
    const rows = parsePage(html, url);
    raw[slug] = { page: url, subject: subjectFromTitle(html, slug), rows };
    done += 1;
    console.log("ok", slug, raw[slug].subject, rows.length, `(${done}/${urls.length})`);
  } catch (error) {
    console.log("fail", url, error.message);
  }
}

for (let i = 0; i < urls.length; i += 4) {
  await Promise.all(urls.slice(i, i + 4).map(work));
}

await fs.mkdir(path.dirname(OUT), { recursive: true });
await fs.writeFile(OUT, JSON.stringify(raw, null, 1));
console.log("wrote", OUT, Object.keys(raw).length, "qualifications");
