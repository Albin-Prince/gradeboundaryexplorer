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
  facetFilters: [["category:Pearson-UK:Category/Exam-materials"], ["category:Pearson-UK:Qualification-Family/GCSE"]],
  attributesToRetrieve: ["url", "title", "category", "extension"],
};

const first = await query({ ...base, page: 0 });
const pages = first.nbPages;
const hits = [...first.hits];
console.log("gcse exam materials:", first.nbHits, "pages:", pages);

for (let page = 1; page < pages; page += 1) {
  const next = await query({ ...base, page });
  hits.push(...next.hits);
  process.stdout.write(`\rpage ${page + 1}/${pages}`);
}
console.log("");

const rows = hits
  .filter((hit) => hit.extension === "PDF" || /\.pdf$/i.test(hit.url ?? ""))
  .map((hit) => ({
    url: hit.url.startsWith("http") ? hit.url : "https://qualifications.pearson.com" + hit.url,
    title: hit.title,
    categories: hit.category ?? [],
  }));

await fs.mkdir(path.dirname(OUT), { recursive: true });
await fs.writeFile(OUT, JSON.stringify(rows, null, 1));
console.log("pdf rows:", rows.length, "bytes:", (await fs.stat(OUT)).size);
