/** Imports OCR GCSE boundaries from the archive PDFs.
 *  OCR's PDFs are drawn as per-glyph runs, so text is rebuilt by walking each
 *  page's items left to right in y order and inserting spaces only at real gaps.
 *  Usage: node scripts/import-ocr.mjs [--write] [--series="June 2025"] */
import fs from "node:fs";
import { createRequire } from "node:module";
import { optionFromTitle } from "./lib/option.mjs";
const req = createRequire(import.meta.url);
const pdfjs = req("pdf-parse/lib/pdf.js/v1.10.100/build/pdf.js");
const WRITE = process.argv.includes("--write");
const ONLY = process.argv.find((a) => a.startsWith("--series="))?.split("=")[1] ?? null;

const manifest = JSON.parse(fs.readFileSync("scripts/ocr-archive.json", "utf8"));
const SUBJECT_MAP = {
  Mathematics: "Maths",
  "Physical Education": "PE",
  "Design and Technology": "DT",
  "Religious Studies": "RE",
  "Art and Design": "Art",
};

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

let out = [];
for (const entry of manifest) {
  if (/legacy/i.test(entry.t)) continue;
  const sm = entry.t.match(/(June|November)\s+(\d{4})/);
  if (!sm) continue;
  const series = sm[1] + " " + sm[2];
  if (ONLY && series !== ONLY) continue;
  const cache = ".cache/ocr-" + series.replace(/\s+/g, "-").toLowerCase() + ".pdf";
  if (!fs.existsSync(cache)) {
    const r = await fetch(entry.h);
    if (!r.ok) {
      console.log(series + ": HTTP " + r.status);
      continue;
    }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.subarray(0, 5).toString() !== "%PDF-") {
      console.log(series + ": not a PDF");
      continue;
    }
    fs.writeFileSync(cache, buf);
  }
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(cache)) }).promise;
  let subject = null;
  const seen = new Set();
  let count = 0;
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent({ disableCombineTextItems: true });
    for (const line of linesOf(content.items)) {
      const h = line.match(/^GCSE ([A-Z][A-Za-z0-9 &'(),\/.:-]{2,70})$/);
      if (h && !/qualification|notional|boundar/i.test(h[1])) {
        subject = h[1].trim();
        continue;
      }
      if (!subject) continue;
      if (!line.endsWith("Overall") && !line.includes(" Overall ")) continue;
      const tokens = line.split(" ");
      const code = tokens[0];
      if (!/^J\d{3}$/.test(code)) continue;
      const tier = /^[FH]$/.test(tokens[1] ?? "") ? tokens[1] : null;
      const oi = tokens.lastIndexOf("Overall");
      const tail = tokens.slice(oi + 1);
      if (tail.length !== 11) continue; // max + 9 grades + u
      if (!tail.every((t) => /^\d{1,3}$/.test(t) || t === "n/a")) continue;
      const max = Number(tail[0]);
      const grades = tail.slice(1, 10).map((t) => (t === "n/a" ? "" : t));
      if (grades.some((g) => g !== "" && Number(g) > max)) continue;
      const seq = grades.filter((g) => g !== "").map(Number);
      if (seq.some((v, i) => i > 0 && v > seq[i - 1])) continue;
      const full = code + (tier ?? "");
      if (seen.has(full)) continue;
      seen.add(full);
      out.push({
        subject,
        code: full,
        title: subject.toUpperCase(),
        max,
        cells: grades,
        series,
        tier: tier ?? "none",
      });
      count++;
    }
  }
  console.log(series + ": " + count + " rows");
}

const counts = {};
for (const r of out) counts[r.series] = (counts[r.series] ?? 0) + 1;
// Guard against half-parsed layouts: a series is only replaced when the parse
// reaches ten rows or at least the coverage the CSV already has.
const existing = {};
try {
  const cur = parseCsv(fs.readFileSync("data/grade-boundaries-gcse.csv", "utf8"))
    .slice(1)
    .filter((r) => r.length > 5 && r[0] === "OCR");
  for (const r of cur) existing[r[5]] = (existing[r[5]] ?? 0) + 1;
} catch {
  /* first run */
}
out = out.filter(
  (r) => counts[r.series] >= 10 || counts[r.series] >= (existing[r.series] ?? Infinity) - 3,
);
const seriesSet = new Set(out.map((r) => r.series));
console.log("series kept: " + [...seriesSet].map((s) => s + " (" + counts[s] + ")").join(", "));
console.log("total rows " + out.length + ", subjects " + new Set(out.map((r) => r.subject)).size);
if (process.argv.includes("--dump"))
  fs.writeFileSync(".cache/ocr-parsed.json", JSON.stringify(out));

if (WRITE) {
  const csvPath = "data/grade-boundaries-gcse.csv";
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const kept = rows
    .slice(1)
    .filter((r) => r.length > 5 && !(r[0] === "OCR" && seriesSet.has(r[5])));
  const added = out.map((r) =>
    toCsv([
      "OCR",
      SUBJECT_MAP[r.subject] ?? r.subject,
      r.code,
      r.title,
      r.tier,
      r.series,
      String(r.max),
      ...r.cells,
      optionFromTitle(r.title, { board: "OCR", subject: SUBJECT_MAP[r.subject] ?? r.subject }),
    ]),
  );
  fs.writeFileSync(
    csvPath,
    [toCsv(rows[0]), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n",
  );
  console.log("written " + added.length + " OCR rows over " + seriesSet.size + " series");
}
