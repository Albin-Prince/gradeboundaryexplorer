/** Imports OCR GCSE boundaries using PDF text coordinates, so column-aligned
 *  tables are read correctly. Usage: node scripts/import-ocr.mjs [--write] [--series="June 2025"] */
import fs from "node:fs";
import { createRequire } from "node:module";
const req = createRequire(import.meta.url);
const pdfjs = req("pdf-parse/lib/pdf.js/v1.10.100/build/pdf.js");
const pdfParse = req("pdf-parse");
const WRITE = process.argv.includes("--write");
const ONLY = process.argv.find((a) => a.startsWith("--series="))?.split("=")[1] ?? null;

const manifest = JSON.parse(fs.readFileSync("scripts/ocr-archive.json", "utf8"));
const SUBJECT_MAP = { Mathematics: "Maths", "Physical Education": "PE", "Design and Technology": "DT", "Religious Studies": "RE", "Art and Design": "Art" };

function parseCsv(text) { const rows=[];let row=[];let field="";let q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){field+='"';i++;}else q=false;}else field+=ch;}
    else if(ch==='"')q=true; else if(ch===","){row.push(field);field="";}
    else if(ch==="\n"){row.push(field);rows.push(row);row=[];field="";}
    else if(ch!=="\r")field+=ch;}
  if(field||row.length){row.push(field);rows.push(row);} return rows; }
const toCsv = (c) => c.map((v) => /[",]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v).join(",");
const norm = (s) => s.replace(/\s+/g, " ").trim();

function rowsOf(items) {
  const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const rows = [];
  for (const it of sorted) {
    let row = rows.find((r) => Math.abs(r.y - it.y) <= 2.5);
    if (!row) { row = { y: it.y, cells: [] }; rows.push(row); }
    row.cells.push({ str: it.str, x: it.x });
  }
  for (const r of rows) {
    r.cells.sort((a, b) => a.x - b.x);
    const merged = [];
    for (const c of r.cells) {
      const prev = merged[merged.length - 1];
      if (prev && c.x - (prev.x + prev.w) < 4 && /^[0-9]+$/.test(c.str) && /^[0-9]+$/.test(prev.str)) { prev.str += c.str; prev.w = c.x + 6 - prev.x; }
      else merged.push({ str: c.str, x: c.x, w: c.str.length * 5 });
    }
    for (let i = 0; i < merged.length - 1; i++) {
      if (merged[i].str === "n/" && merged[i + 1].str === "a") { merged[i].str = "n/a"; merged.splice(i + 1, 1); }
    }
    r.cells = merged;
  }
  return rows.sort((a, b) => b.y - a.y);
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
    if (!r.ok) { console.log(series + ": HTTP " + r.status); continue; }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.subarray(0, 5).toString() !== "%PDF-") { console.log(series + ": not a PDF"); continue; }
    fs.writeFileSync(cache, buf);
  }
  const raw = fs.readFileSync(cache);
  const doc = await pdfjs.getDocument({ data: new Uint8Array(raw) }).promise;
  // Plain-text extraction reads the running subject headings cleanly; the
  // coordinate pass is used only for the table values.
  const headingNames = (await pdfParse(raw)).text.split(/\r?\n/).map((l) => l.trim())
    .map((l) => l.match(/^GCSE\s+([A-Z][^\n]{2,70})$/)?.[1])
    .filter((n) => n && !/qualification|notional|component|boundar/i.test(n));
  let hidx = 0;
  let subject = null;
  const seen = new Set();
  let count = 0;
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    const items = content.items.map((it) => ({ str: norm(it.str), x: it.transform[4], y: it.transform[5] }));
    for (const row of rowsOf(items)) {
      const raw = row.cells.map((c) => c.str).join("");
      if (raw.startsWith("GCSE") && row.cells[0]?.x < 40) {
        const name = raw.slice(4).replace(/([a-z])([A-Z])/g, "$1 $2").replace(/\(/g, " (")
          .replace(/\s+\)/g, ")").replace(/\s+/g, " ").trim();
        if (/^[A-Z][A-Za-z0-9 &'(),\/.:-]{2,70}$/.test(name) && !/qualification|notional|boundar/i.test(name)) { subject = name; continue; }
      }
      const label = row.cells.find((c) => /^J\d{3}$/.test(c.str));
      if (!label || !subject) continue;
      if (!row.cells.some((c) => c.str === "Overall")) continue;
      const tierCell = row.cells.find((c) => c.x < 60 && /^[FH]$/.test(c.str));
      // Values sit right of the label column: max mark then grades 9..1 then u.
      const values = row.cells.filter((c) => c.x > 320).sort((a, b) => a.x - b.x);
      if (values.length !== 11) continue;
      const num = (v) => (/^\d{1,3}$/.test(v) ? Number(v) : null);
      const max = num(values[0].str);
      if (max === null) continue;
      const grades = values.slice(1, 10).map((v) => v.str === "n/a" ? "" : v.str);
      if (grades.some((g) => g !== "" && Number(g) > max)) continue;
      const seq = grades.filter((g) => g !== "").map(Number);
      if (seq.some((v, i) => i > 0 && v > seq[i - 1])) continue;
      const code = label.str + (tierCell?.str ?? "");
      const key = code + "|" + subject;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ subject, code, title: subject.toUpperCase(), max, cells: grades, series, tier: tierCell?.str ?? "none" });
      count++;
    }
  }
  console.log(series + ": " + count + " rows, subjects " + new Set(out.filter((o) => o.series === series).map((o) => o.subject)).size);
}

console.log("total rows " + out.length + ", subjects " + new Set(out.map((o) => o.subject)).size);
console.log(out.slice(0, 3).map((r) => [r.subject, r.code, r.title, r.series, r.max, ...r.cells].join(" , ")).join("\n"));
if (process.argv.includes("--dump")) fs.writeFileSync(".cache/ocr-parsed.json", JSON.stringify(out));

if (WRITE) {
  const csvPath = "data/grade-boundaries-gcse.csv";
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const counts = {};
  for (const r of out) counts[r.series] = (counts[r.series] ?? 0) + 1;
  out = out.filter((r) => counts[r.series] >= 10);
  const seriesSet = new Set(out.map((r) => r.series));
  console.log("series kept: " + [...seriesSet].map((s) => s + " (" + counts[s] + ")").join(", "));
  const kept = rows.slice(1).filter((r) => r.length > 5 && !(r[0] === "OCR" && seriesSet.has(r[5])));
  const added = out.map((r) => toCsv(["OCR", SUBJECT_MAP[r.subject] ?? r.subject, r.code, r.title, r.tier, r.series, String(r.max), ...r.cells]));
  fs.writeFileSync(csvPath, [toCsv(rows[0]), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n");
  console.log("written " + added.length + " OCR rows over " + seriesSet.size + " series");
}