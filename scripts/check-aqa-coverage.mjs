/** Reverse coverage check: every subject-level row in the AQA PDF must have a CSV row. */
import fs from "node:fs";
import { createRequire } from "node:module";
import { parseRecords } from "./lib/aqa-pdf.mjs";
const pdf = createRequire(import.meta.url)("pdf-parse");

const manifest = [
  ...JSON.parse(fs.readFileSync("scripts/aqa-archive-june.json", "utf8")),
  {
    series: "June 2026 exams",
    href: null,
    cache: ".cache/a8c1634eeced8e0ef79b2d179398dfd2414ee291.pdf",
  },
];
const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const csv = fs
  .readFileSync("data/grade-boundaries-gcse.csv", "utf8")
  .trimEnd()
  .split("\n")
  .slice(1)
  .map((l) => l.split(","));

for (const entry of manifest) {
  const series = entry.series.replace(/ exams$/, "");
  const cache = entry.cache ?? ".cache/aqa-gcse-" + series.replace(/\s+/g, "-") + ".pdf";
  if (!fs.existsSync(cache)) continue;
  let text = (await pdf(fs.readFileSync(cache))).text;
  const cut = text.search(/Component grade boundaries/);
  if (cut > 0) text = text.slice(0, cut);
  const records = [...parseRecords(text).values()].flat();
  const rows = csv.filter((c) => c[0] === "AQA" && c[5] === series);
  const rowTitles = new Set(rows.map((c) => norm(c[3])));
  const rowCodes = new Set(rows.map((c) => c[2]));
  const missing = [];
  const seen = new Set();
  for (const r of records) {
    const key = r.code + "|" + r.title + "|" + r.max;
    if (seen.has(key)) continue;
    seen.add(key);
    const t = norm(r.title);
    const t2 = norm(r.title.replace(/^[A-Z]{1,3}/, ""));
    const covered =
      rowTitles.has(t) ||
      rowTitles.has(t2) ||
      rowCodes.has(r.code) ||
      rows.some((c) => norm(c[3]).includes(t) || t.includes(norm(c[3])));
    if (!covered) missing.push(r.code + " " + r.title + " (max " + r.max + ")");
  }
  console.log(
    series +
      " — pdf subject rows: " +
      seen.size +
      ", csv rows: " +
      rows.length +
      ", missing from csv: " +
      missing.length,
  );
  if (missing.length) console.log("  " + missing.slice(0, 12).join("\n  "));
}
