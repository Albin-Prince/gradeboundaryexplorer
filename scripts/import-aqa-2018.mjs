/** Imports AQA June 2018 (first full 9-1 series) from the "GCSE Reformed"
 *  filestore PDF. Usage: node scripts/import-aqa-2018.mjs [--write] */
import fs from "node:fs";
import { createRequire } from "node:module";
import { parseRecords } from "./lib/aqa-pdf.mjs";
import { optionFromTitle } from "./lib/option.mjs";
const req = createRequire(import.meta.url);
const pdf = req("pdf-parse");
const WRITE = process.argv.includes("--write");

function parseCsv(text) { const rows=[];let row=[];let f="";let q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){f+='"';i++;}else q=false;}else f+=ch;}
    else if(ch==='"')q=true; else if(ch===","){row.push(f);f="";}
    else if(ch==="\n"){row.push(f);rows.push(row);row=[];f="";}else if(ch!=="\r")f+=ch;}
  if(f||row.length){row.push(f);rows.push(row);} return rows; }
const toCsv = (c) => c.map((v) => /[",]/.test(v) ? '"' + v.replace(/"/g,'""') + '"' : v).join(",");

let buf;
const cache = ".cache/aqa-gcse-June-2018-rf.pdf";
if (fs.existsSync(cache)) buf = fs.readFileSync(cache);
else {
  const r = await fetch("https://filestore.aqa.org.uk/over/stat_pdf/AQA-GCSE-RF-GDE-BDY-JUN-2018.PDF");
  buf = Buffer.from(await r.arrayBuffer());
  if (buf.subarray(0,5).toString() !== "%PDF-") throw new Error("not a PDF: " + r.status);
  fs.writeFileSync(cache, buf);
}
const text = (await pdf(buf)).text;
const records = parseRecords(text);

const rows = [];
for (const [code, list] of records) {
  if (code.includes("/")) continue;                 // notional components
  if (/^846[45]/.test(code)) continue;              // paired-grade Combined Science
  for (const rec of list) {
    if (/\/|\bPAPER\b|\bUNIT\b/i.test(rec.title)) continue;   // notional components
    const vals = rec.cells.map((c) => c.trim());
    const present = vals.filter(Boolean).map(Number);
    if (present.length < 4) continue;
    if (present.some((v, i) => i > 0 && v > present[i - 1])) continue;
    if (present[0] > rec.max) continue;
    const tier = /H$/.test(code) || /\bTIER H\b/.test(rec.title) ? "H"
      : /F$/.test(code) || /\bTIER F\b/.test(rec.title) ? "F" : "none";
    rows.push({ code, title: rec.title, tier, max: rec.max, cells: vals });
  }
}
const dedup = new Map();
for (const r of rows) if (!dedup.has(r.code)) dedup.set(r.code, r);
const final = [...dedup.values()];

const csvPath = "data/grade-boundaries-gcse.csv";
const csv = parseCsv(fs.readFileSync(csvPath, "utf8"));
const subjectByCode = new Map();
for (const r of csv.slice(1)) {
  if (r.length > 5 && r[0] === "AQA" && r[2] && !/\d{2,}/.test(r[1])) subjectByCode.set(r[2].replace(/[A-Z]$/, ""), r[1]);
}
const pretty = (t) => t.replace(/\s*TIER\s+[FH]\s*$/, "").trim().toLowerCase()
  .replace(/\b([a-z])/g, (c) => c.toUpperCase()).replace(/\bAnd\b/g, "and").replace(/\bOf\b/g, "of");
const out = final.map((r) => {
  const base = r.code.replace(/[A-Z]+$/, "");
  const code = r.tier === "none" ? base : base + r.tier;
  const mapped = subjectByCode.get(base);
  return { ...r, code, subject: mapped ?? (/^ART & DESIGN/.test(r.title) ? "Art" : pretty(r.title)) };
});

console.log("rows " + out.length + ", subjects " + new Set(out.map((r) => r.subject)).size);
console.log("debug:", out.filter((r) => /^846[123]/.test(r.code)).map((r) => r.code + " max" + r.max + " " + r.cells.join(",")).join(" | "));
console.log(out.slice(0, 5).map((r) => [r.subject, r.code, r.title, r.tier, r.max, r.cells.join(",")].join(" | ")).join("\n"));

// 2019 mirrors most of these specifications; max marks should agree.
const y19 = new Map();
for (const r of csv.slice(1)) if (r.length > 5 && r[0] === "AQA" && r[5] === "June 2019") y19.set(r[2], r);
let agree = 0; const drift = [];
for (const r of out) {
  const twin = y19.get(r.code);
  if (!twin) continue;
  if (Number(twin[6]) === r.max) agree++; else drift.push(r.code + " 2018 max " + r.max + " vs 2019 " + twin[6]);
}
console.log("codes shared with 2019: " + (agree + drift.length) + ", same max mark " + agree);
console.log(drift.slice(0, 5).join("\n"));

if (WRITE) {
  const kept = csv.slice(1).filter((r) => r.length > 5 && !(r[0] === "AQA" && r[5] === "June 2018"));
  const added = out.map((r) => toCsv(["AQA", r.subject, r.code, r.title, r.tier, "June 2018", String(r.max), ...r.cells, optionFromTitle(r.title, { board: "AQA", subject: r.subject })]));
  fs.writeFileSync(csvPath, [toCsv(csv[0]), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n");
  console.log("written " + added.length + " AQA June 2018 rows");
}
