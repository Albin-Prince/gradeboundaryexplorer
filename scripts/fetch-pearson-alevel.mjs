// Fetches every A-Level exam-material record from Pearson's public Algolia
// index. The index caps a single query at 10,000 hits, so it is queried one
// subject at a time and then deduplicated by URL.
import fs from "node:fs/promises";
import path from "node:path";

const APP_ID = "L639T95U5A";
const API_KEY = "f79c7a8352e9ffbdaec387bf43612ee6";
const INDEX = "qualifications-uk_LIVE_master-content";
const ENDPOINT = `https://${APP_ID}-dsn.algolia.net/1/indexes/${INDEX}/query`;
const OUT = path.join(process.cwd(), "scripts", ".cache", "pearson-alevel-all.json");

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

const FAMILY = ["category:Pearson-UK:Qualification-Family/A-Level"];
const MATERIALS = ["category:Pearson-UK:Category/Exam-materials"];
const base = {
  query: "",
  hitsPerPage: 1000,
  attributesToRetrieve: ["url", "title", "category", "objectID"],
};

const seed = JSON.parse(
  await fs.readFile(
    path.join(process.cwd(), "scripts", ".cache", "pearson-alevel-raw.json"),
    "utf8",
  ),
);
const subjects = [
  ...new Set(
    seed.flatMap((hit) =>
      (hit.category ?? [])
        .filter((c) => c.startsWith("Pearson-UK:Qualification-Subject/"))
        .map((c) => c.split("/")[1]),
    ),
  ),
].sort();

console.log("subjects:", subjects.length);
const byUrl = new Map();

for (const subject of subjects) {
  let page = 0;
  let pages = 1;
  while (page < pages) {
    const body = {
      ...base,
      page,
      facetFilters: [MATERIALS, FAMILY, [`category:Pearson-UK:Qualification-Subject/${subject}`]],
    };
    const json = await query(body);
    pages = json.nbPages;
    for (const hit of json.hits ?? []) byUrl.set(hit.url, hit);
    page += 1;
  }
  console.log("ok", subject, byUrl.size);
}

const rows = [...byUrl.values()];
await fs.writeFile(OUT, JSON.stringify(rows, null, 1));
console.log("wrote", OUT, rows.length, "documents");
