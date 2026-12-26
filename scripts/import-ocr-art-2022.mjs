/** Adds OCR Art and Design June 2022 overall boundaries.
 *
 *  In summer 2022 OCR removed Component 02 (Externally set task) - "Students
 *  taking GCSE (9-1) Art & Design in summer 2022 ... We have removed Component
 *  (02): Externally set task for summer 2022" - so the qualification was
 *  assessed on the Portfolio (01) alone. The June 2022 grade boundaries
 *  document therefore prints one row per title, "J170 01 ... Portfolio Raw
 *  120", and no "Overall" row: with a single 120-mark component the portfolio
 *  boundary is the qualification boundary.
 *
 *  Usage: node scripts/import-ocr-art-2022.mjs [--write]
 */
import fs from "node:fs";
import { createRequire } from "node:module";

const req = createRequire(import.meta.url);
const pdfjs = req("pdf-parse/lib/pdf.js/v1.10.100/build/pdf.js");
const WRITE = process.argv.includes("--write");
const PDF = ".cache/ocr-june-2022.pdf";
const SERIES = "June 2022";

function linesOf(items) {
  const list = items
    .map((it) => ({ str: it.str, x: it.transform[4], y: it.transform[5], w: it.width || 0 }))
    .filter((it) => it.str.trim());
  const rows = [];
  for (const it of list) {
    let row = rows.find((r) => Math.abs(r.y - it.y) <= 2.5);
    if (!row) {
      row = { y: it.y, items: [] };
      rows.push(row);
    }
    row.items.push(it);
  }
  rows.sort((a, b) => b.y - a.y);
  return rows.map((r) => {
    r.items.sort((a, b) => a.x - b.x);
    let line = "";
    let prev = null;
    for (const it of r.items) {
      if (prev && it.x - (prev.x + prev.w) > 1.2) line += " ";
      line += it.str;
      prev = it;
    }
    return line.replace(/\s+/g, " ").trim();
  });
}

const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(PDF)) }).promise;
const rows = [];
for (let p = 1; p <= doc.numPages; p += 1) {
  const lines = linesOf(
    (await (await doc.getPage(p)).getTextContent({ disableCombineTextItems: true })).items,
  );
  const start = lines.findIndex((line) => /^GCSE Art and Design$/.test(line));
  if (start < 0) continue;
  let max = null;
  for (const line of lines.slice(start, start + 20)) {
    const header = line.match(/^Max Mark 9 8 7 6 5 4 3 2 1 u$/);
    if (header) continue;
    const m = line.match(/^(J17\d) 01 (.+): Portfolio Raw (\d{1,3})((?: \d{1,3}){10})$/);
    if (!m) {
      if (/^GCSE /.test(line) && !/Art/.test(line)) break;
      continue;
    }
    max = Number(m[3]);
    const values = m[4].trim().split(/\s+/).map(Number);
    const grades = values.slice(0, 9); // 9..1, the tenth value is the U boundary
    if (values.length !== 10) throw new Error("unexpected column count: " + line);
    if (new Set([max, ...grades]).size !== 10) throw new Error("duplicate value: " + line);
    for (let i = 1; i < grades.length; i += 1) {
      if (grades[i] > grades[i - 1]) throw new Error("grade ladder not descending: " + line);
    }
    rows.push({ code: m[1], title: m[2].toUpperCase(), max, grades });
  }
}
if (rows.length !== 7) throw new Error("expected 7 Art titles, got " + rows.length);
if (new Set(rows.map((r) => r.max)).size !== 1) throw new Error("art titles disagree on max mark");

const csvPath = "data/grade-boundaries-gcse.csv";
const csv = fs.readFileSync(csvPath, "utf8");
const header = csv.slice(0, csv.indexOf("\n") + 1);
const lines = csv.slice(header.length).split(/\r?\n/).filter(Boolean);
const codes = new Set(rows.map((r) => r.code));
const kept = lines.filter((line) => {
  const cells = line.split(",");
  return !(cells[0] === "OCR" && codes.has(cells[2]) && cells[5] === SERIES);
});
const added = rows.map((r) =>
  ["OCR", "Art", r.code, "ART AND DESIGN", "none", SERIES, r.max, ...r.grades, ""].join(","),
);
const out = header + [...kept, ...added].join("\n") + "\n";

console.log(SERIES + " Art rows: " + rows.length + " (max " + rows[0].max + ")");
for (const r of rows)
  console.log("  " + r.code + " " + r.title + " -> " + [r.max, ...r.grades].join(" "));
console.log("replaced " + (lines.length - kept.length) + ", added " + added.length);
if (WRITE) {
  fs.writeFileSync(csvPath, out);
  console.log("written");
} else {
  console.log("dry run (pass --write to save)");
}
