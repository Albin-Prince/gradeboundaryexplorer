// Pearson publishes past-paper metadata through the Algolia index behind their
// "Past papers" search. We read that index directly (public search key from the
// page) and keep question papers, mark schemes and examiner reports for GCSE.
import fs from "node:fs/promises";
import path from "node:path";

const APP_ID = "L639T95U5A";
const API_KEY = "f79c7a8352e9ffbdaec387bf43612ee6";
const INDEX = "qualifications-uk_LIVE_master-content";
const ENDPOINT = `https://${APP_ID}-dsn.algolia.net/1/indexes/${INDEX}/query`;
const OUT = path.join(process.cwd(), "scripts", ".cache", "pearson-papers-raw.json");

const headers = {
  "X-Algolia-Application-Id": APP_ID,
  "X-Algolia-API-Key": API_KEY,
  "Content-Type": "application/json",
};

async function query(body) {
  const res = await fetch(ENDPOINT, { method: "POST", headers, body: JSON.stringify(body) });
  if (!res.ok) throw new Error(`algolia ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.json();
}

const base = {
  query: "",
  hitsPerPage: 1000,
  attributesToRetrieve: ["url", "title", "category", "extension"],
};
const FILTERS = [
  ["category:Pearson-UK:Category/Exam-materials"],
  ["category:Pearson-UK:Qualification-Family/GCSE"],
];

// The index only returns the first 10,000 hits of one query. That limit used to
// drop the newest series (including June 2025) from the export, so ask for one
// exam series at a time; each series is well under the cap.
const facet = await query({
  ...base,
  hitsPerPage: 0,
  facetFilters: FILTERS,
  facets: ["category"],
  maxValuesPerFacet: 2000,
});
const SERIES_PREFIX = "Pearson-UK:Exam-Series/";
const seriesList = Object.keys(facet.facets?.category ?? {})
  .filter((category) => category.startsWith(SERIES_PREFIX))
  .sort();
console.log("gcse exam materials:", facet.nbHits, "series:", seriesList.length);

const hits = [];
for (const series of seriesList) {
  let page = 0;
  let pages = 1;
  while (page < pages) {
    const json = await query({
      ...base,
      page,
      facetFilters: [...FILTERS, [`category:${series}`]],
    });
    pages = json.nbPages;
    hits.push(...(json.hits ?? []));
    page += 1;
  }
  console.log("ok", series.slice(SERIES_PREFIX.length), hits.length);
}

// A record can carry more than one series facet, so keep each URL once.
// Public PDFs are the normal past papers. Pearson also publishes GCSE modern
// language speaking materials as public ZIP files (teacher/candidate booklets
// and cards) under /content/dam/pdf/; keep those too. Signed-in /secure/
// copies are excluded, as are unrelated ZIPs.
const rowsByUrl = new Map();
for (const hit of hits) {
  if (!hit.url) continue;
  const isPdf = hit.extension === "PDF" || /\.pdf$/i.test(hit.url);
  const isSpeakingZip =
    /\.zip$/i.test(hit.url) &&
    /^\/content\/dam\/pdf\//i.test(hit.url) &&
    /speaking|booklet|exam materials/i.test(`${hit.title ?? ""} ${hit.url}`);
  if (!isPdf && !isSpeakingZip) continue;
  rowsByUrl.set(hit.url, {
    url: hit.url.startsWith("http") ? hit.url : "https://qualifications.pearson.com" + hit.url,
    title: hit.title,
    categories: hit.category ?? [],
  });
}
const rows = [...rowsByUrl.values()];

await fs.mkdir(path.dirname(OUT), { recursive: true });
await fs.writeFile(OUT, JSON.stringify(rows, null, 1));
console.log("pdf rows:", rows.length, "bytes:", (await fs.stat(OUT)).size);
