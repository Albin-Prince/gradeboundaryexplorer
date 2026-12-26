/** Imports OCR History A (J410) route boundaries from the archive PDFs.
 *
 *  From June 2023 OCR prints the routes below the component rows as
 *  "Option AA: 01+08+11 Overall 210 168 152 ..." - one row per published
 *  route, with no specification code on the line. The generic importer only
 *  accepts "J### ... Overall" lines, so those routes were never imported and
 *  the site stopped at 2022. This script adds them back, one CSV row per
 *  route, with the route in the Option column so the site can offer its route
 *  picker.
 *
 *  Usage: node scripts/import-ocr-history-options.mjs [--write] [--dump]
 */
import fs from "node:fs";
import { createRequire } from "node:module";
const req = createRequire(import.meta.url);
const pdfjs = req("pdf-parse/lib/pdf.js/v1.10.100/build/pdf.js");
const WRITE = process.argv.includes("--write");

const SERIES = ["June 2023", "June 2024", "June 2025", "June 2026"];
const SUBJECT = "History A (Explaining the Modern World)";
const TITLE = "HISTORY A (EXPLAINING THE MODERN WORLD)";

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

const out = [];
for (const series of SERIES) {
  const cache = ".cache/ocr-" + series.replace(/\s+/g, "-").toLowerCase() + ".pdf";
  if (!fs.existsSync(cache)) {
    console.log(series + ": missing " + cache);
    continue;
  }
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(cache)) }).promise;
  let subject = null;
  let count = 0;
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent({ disableCombineTextItems: true });
    for (const line of linesOf(content.items)) {
      const heading = line.match(/^GCSE\s+(.+)$/);
      if (heading) {
        subject = heading[1].trim();
        continue;
      }
      if (subject !== SUBJECT) continue;
      const route = line.match(/^Option\s+([A-Z]{1,3})\b/);
      if (!route) continue;
      const at = line.lastIndexOf("Overall");
      if (at < 0) continue;
      const tail = line
        .slice(at + "Overall".length)
        .trim()
        .split(/\s+/);
      // max mark + nine grades + unclassified
      if (tail.length !== 11) continue;
      if (!tail.every((t) => /^\d{1,3}$/.test(t))) continue;
      const max = Number(tail[0]);
      const cells = tail.slice(1, 10).map(String);
      const values = cells.map(Number);
      if (values.some((v) => v > max)) continue;
      if (values.some((v, i) => i > 0 && v > values[i - 1])) continue;
      out.push({
        subject: SUBJECT,
        code: "J410",
        title: TITLE + " OPTION " + route[1].toUpperCase(),
        tier: "none",
        series,
        max,
        cells,
        option: route[1].toUpperCase(),
      });
      count++;
    }
  }
  console.log(series + ": " + count + " routes");
}

const counts = {};
for (const r of out) counts[r.series] = (counts[r.series] ?? 0) + 1;
console.log("total routes " + out.length + " over " + Object.keys(counts).length + " series");
if (process.argv.includes("--dump"))
  fs.writeFileSync(".cache/ocr-history-routes.json", JSON.stringify(out, null, 1));

if (WRITE) {
  const csvPath = "data/grade-boundaries-gcse.csv";
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const seriesSet = new Set(out.map((r) => r.series));
  const kept = rows
    .slice(1)
    .filter((r) => r.length > 5 && !(r[0] === "OCR" && r[2] === "J410" && seriesSet.has(r[5])));
  const added = out.map((r) =>
    toCsv([
      "OCR",
      r.subject,
      r.code,
      r.title,
      r.tier,
      r.series,
      String(r.max),
      ...r.cells,
      r.option,
    ]),
  );
  fs.writeFileSync(
    csvPath,
    [toCsv(rows[0]), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n",
  );
  console.log("written " + added.length + " OCR History A route rows");
}
