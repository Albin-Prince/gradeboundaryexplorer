/** Imports AQA subjects that are absent from the CSV, from the archive PDFs. */
import fs from "node:fs";
import { createRequire } from "node:module";
import { parseRecords } from "./lib/aqa-pdf.mjs";
const pdf = createRequire(import.meta.url)("pdf-parse");
const WRITE = process.argv.includes("--write");

const series = [
  { name: "June 2019", cache: ".cache/aqa-gcse-June-2019.pdf" },
  { name: "June 2022", cache: ".cache/aqa-gcse-June-2022.pdf" },
  { name: "June 2023", cache: ".cache/aqa-gcse-June-2023.pdf" },
  { name: "June 2024", cache: ".cache/aqa-gcse-June-2024.pdf" },
  { name: "June 2025", cache: ".cache/aqa-gcse-June-2025.pdf" },
  { name: "June 2026", cache: ".cache/a8c1634eeced8e0ef79b2d179398dfd2414ee291.pdf" },
];

const NAMES = {
  "ENGLISH LANGUAGE": "English Language",
  "ENGLISH LITERATURE": "English Literature",
  MATHEMATICS: "Maths",
  "DESIGN AND TECHNOLOGY": "DT",
  "PHYSICAL EDUCATION": "PE",
  "FOOD PREPARATION AND NUTRITION": "Food Prep",
  "CITIZENSHIP STUDIES": "Citizenship",
  "MEDIA STUDIES": "Media Studies",
  "RELIGIOUS STUDIES": "RE",
  SCIENCE: "Science",
  STATISTICS: "Statistics",
};
const titleCase = (s) => s.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());

const csvPath = "data/grade-boundaries-gcse.csv";
const lines = fs.readFileSync(csvPath, "utf8").trimEnd().split("\n");
const header = lines[0];
const existing = new Set(
  lines.slice(1).map((l) => {
    const c = l.split(",");
    return [c[0], c[2], c[4], c[5]].join("|");
  }),
);
const added = [];
const skipped = [];

for (const s of series) {
  if (!fs.existsSync(s.cache)) continue;
  let text = (await pdf(fs.readFileSync(s.cache))).text;
  const cut = text.search(/Component grade boundaries/);
  if (cut > 0) text = text.slice(0, cut);
  const recs = [...parseRecords(text).values()].flat();
  const seen = new Set();
  for (const r of recs) {
    const key = r.code + "|" + r.title + "|" + r.max;
    if (seen.has(key)) continue;
    seen.add(key);
    if (/^846[45]/.test(r.code)) continue; // combined science uses a paired-grade table
    if (r.cells.every((v) => v === "")) continue;
    let code = r.code;
    let title = r.title;
    let tier = "none";
    const tm = title.match(/TIER ([FH])$/);
    if (tm) tier = tm[1];
    // A tier letter glued to the code ("8461FBIOLOGY") leaks into the title.
    if (/^[FH][A-Z]/.test(title) && (tm || /TIER [FH]/.test(title))) title = title.slice(1);
    if (tier === "none" && /[FH]$/.test(code) && title.length < 3) continue;
    const base = title.replace(/ TIER [FH]$/, "").trim();
    if (!base) continue;
    let subject = NAMES[base] ?? titleCase(base);
    subject = subject
      .replace(/\s*\([^)]*\)\s*/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!subject || subject.length > 28) {
      skipped.push(r.code + " " + r.title);
      continue;
    }
    if (existing.has(["AQA", code, tier, s.name].join("|"))) continue;
    const row = [
      "AQA",
      subject,
      code,
      title,
      tier,
      s.name,
      String(r.max),
      ...r.cells.map((v) => v ?? ""),
    ].join(",");
    added.push(row);
    existing.add(["AQA", code, tier, s.name].join("|"));
  }
}

console.log("would add " + added.length + " rows");
console.log(added.slice(0, 10).join("\n"));
if (skipped.length)
  console.log("skipped " + skipped.length + ": " + skipped.slice(0, 6).join(" | "));
if (WRITE && added.length) {
  fs.writeFileSync(csvPath, [header, ...lines.slice(1), ...added].join("\n") + "\n");
  console.log("written");
}
