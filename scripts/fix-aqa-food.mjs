/** Repairs AQA Food Preparation & Nutrition (8585) in the CSV and adds the
 *  June 2019 series that an older parser skipped.
 *
 *  The June 2019 PDF prints "8585FOOD PREPARATION AND NUTRITION200173..." with
 *  the tier letter glued to the code, so the line parser read the code as
 *  "8585F" and the title as "OOD PREPARATION ...". The June 2018 import carries
 *  that damage in the CSV; this script restores the code/title and inserts the
 *  missing 2019 row from the cached PDF.
 *
 *  Usage: node scripts/fix-aqa-food.mjs [--write]
 */
import fs from "node:fs";
import { createRequire } from "node:module";
const req = createRequire(import.meta.url);
const pdfjs = req("pdf-parse/lib/pdf.js/v1.10.100/build/pdf.js");
const WRITE = process.argv.includes("--write");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let f = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          f += '"';
          i++;
        } else q = false;
      } else f += ch;
    } else if (ch === '"') q = true;
    else if (ch === ",") {
      row.push(f);
      f = "";
    } else if (ch === "\n") {
      row.push(f);
      rows.push(row);
      row = [];
      f = "";
    } else if (ch !== "\r") f += ch;
  }
  if (f || row.length) {
    row.push(f);
    rows.push(row);
  }
  return rows;
}
const toCsv = (c) =>
  c.map((v) => (/[",]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v)).join(",");

const cache = ".cache/aqa-gcse-June-2019.pdf";
const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(cache)) }).promise;
let found = null;
for (let p = 1; p <= doc.numPages && !found; p++) {
  const page = await doc.getPage(p);
  const byY = [];
  for (const it of (await page.getTextContent()).items) {
    if (!it.str.trim()) continue;
    let row = byY.find((r) => Math.abs(r.y - it.transform[5]) <= 2.5);
    if (!row) {
      row = { y: it.transform[5], items: [] };
      byY.push(row);
    }
    row.items.push({ s: it.str.trim(), x: it.transform[4] });
  }
  for (const row of byY) {
    const line = row.items
      .sort((a, b) => a.x - b.x)
      .map((i) => i.s)
      .join(" ");
    const m = line.match(/^8585 FOOD PREPARATION AND NUTRITION (\d{3})((?: \d{1,3}){9})$/);
    if (m) found = { line, max: Number(m[1]), values: m[2].trim().split(/ +/).map(Number) };
  }
}
if (!found) throw new Error("8585 June 2019 overall row not found in " + cache);
const grades = found.values.slice(0, 9).map(String);
if (grades.some((g) => Number(g) > found.max)) throw new Error("boundary above max: " + found.line);
console.log("June 2019 8585: max " + found.max + " -> " + grades.join("/"));

const csvPath = "data/grade-boundaries-gcse.csv";
const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
let repaired = 0;
for (const r of rows.slice(1)) {
  if (r.length < 10) continue;
  if (r[0] === "AQA" && /^8585[FH]$/.test(r[2])) {
    console.log(
      "repair " + r[2] + ' "' + r[3] + '" -> 8585 / FOOD PREPARATION AND NUTRITION (' + r[5] + ")",
    );
    r[2] = "8585";
    r[3] = "FOOD PREPARATION AND NUTRITION";
    r[4] = "none";
    repaired++;
  }
}
const exists = rows.slice(1).some((r) => r[0] === "AQA" && r[2] === "8585" && r[5] === "June 2019");
console.log("June 2019 row present: " + exists);

if (WRITE) {
  let data = rows;
  if (!exists) {
    data = [
      ...rows,
      [
        "AQA",
        "Food Preparation & Nutrition",
        "8585",
        "FOOD PREPARATION AND NUTRITION",
        "none",
        "June 2019",
        String(found.max),
        ...grades,
        "",
      ],
    ];
  }
  fs.writeFileSync(csvPath, data.map(toCsv).join("\n") + "\n");
  console.log("written: repaired " + repaired + ", added 2019 " + (exists ? 0 : 1));
}
