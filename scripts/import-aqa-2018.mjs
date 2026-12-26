/** Imports AQA June 2018 (first full 9-1 series) from the "GCSE Reformed"
 *  filestore PDF. The PDF is laid out in columns: code at x<100, title at
 *  x 100-310, max mark at x~340 and one column per grade (9..1). Option codes
 *  such as "8145FA" or "8062AA" are read whole; only rows whose title says
 *  "TIER F"/"TIER H" are tiers, so an option ending in F or H can never be
 *  mistaken for a tier again. The component-boundary worksheet (pages with
 *  "8245/C"-style codes) is ignored. Usage: node scripts/import-aqa-2018.mjs [--write] */
import fs from "node:fs";
import { createRequire } from "node:module";
import { optionFromTitle } from "./lib/option.mjs";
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

const SERIES = "June 2018";
const cache = ".cache/aqa-gcse-June-2018-rf.pdf";
if (!fs.existsSync(cache)) {
  const r = await fetch(
    "https://filestore.aqa.org.uk/over/stat_pdf/AQA-GCSE-RF-GDE-BDY-JUN-2018.PDF",
  );
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.subarray(0, 5).toString() !== "%PDF-") throw new Error("not a PDF: " + r.status);
  fs.writeFileSync(cache, buf);
}

function headerFor(items) {
  const byY = [];
  for (const it of items) {
    let row = byY.find((r) => Math.abs(r.y - it.y) <= 2.5);
    if (!row) {
      row = { y: it.y, items: [] };
      byY.push(row);
    }
    row.items.push(it);
  }
  for (const row of byY) {
    const digits = row.items.filter((it) => /^[1-9]$/.test(it.str));
    if (new Set(digits.map((d) => d.str)).size < 9) continue;
    const map = {};
    for (const d of digits) map[d.str] = d.x;
    return map;
  }
  return null;
}

async function parsePdf(path) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(path)) }).promise;
  const rows = [];
  let lastHeader = null;
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent({ disableCombineTextItems: true });
    const items = content.items
      .map((it) => ({ str: it.str.trim(), x: it.transform[4], y: it.transform[5] }))
      .filter((it) => it.str);
    // Page 1 only mentions components in its introduction; the component
    // worksheet itself has a heading and codes with a slash ("8201/C").
    if (
      items.some((it) => /^\d{4}\/[A-Z0-9]+$/.test(it.str)) ||
      items.some((it) => /^Component grade boundaries\s*[–-]/i.test(it.str))
    )
      break;
    const header = headerFor(items) ?? lastHeader;
    if (!header) continue;
    lastHeader = header;
    const lines = [];
    for (const it of items) {
      let row = lines.find((r) => Math.abs(r.y - it.y) <= 2.5);
      if (!row) {
        row = { y: it.y, items: [] };
        lines.push(row);
      }
      row.items.push(it);
    }
    for (const row of lines) {
      row.items.sort((a, b) => a.x - b.x);
      const codeItem = row.items.find((it) => it.x < 100 && /^\d{4}[A-Z]{0,3}$/.test(it.str));
      if (!codeItem) continue;
      const raw = codeItem.str;
      if (/^846[45]/.test(raw)) continue; // paired-grade Combined Science
      const title = row.items
        .filter((it) => it !== codeItem && it.x >= 100 && it.x < 310)
        .map((it) => it.str)
        .join(" ")
        .trim();
      if (!title) continue;
      const numbers = row.items.filter((it) => it.x >= 310 && /^\d{1,3}$/.test(it.str));
      if (!numbers.length) continue; // "no candidates entered"
      let max = null;
      const cells = Array(9).fill("");
      for (const num of numbers) {
        if (num.x < header["9"] - 15) {
          max = Number(num.str);
          continue;
        }
        let best = null;
        for (const d of Object.keys(header)) {
          const delta = Math.abs(header[d] - num.x);
          if (best === null || delta < best.delta) best = { d: Number(d), delta };
        }
        if (best && best.delta <= 12) cells[9 - best.d] = num.str;
      }
      if (max === null) continue;
      const present = cells.filter((c) => c !== "").map(Number);
      if (!present.length) continue;
      if (present.some((v, i) => i > 0 && v > present[i - 1])) continue;
      if (present[0] > max) continue;
      const tierMatch = /\bTIER\s+([FH])\b/.exec(title);
      const tier = tierMatch ? tierMatch[1] : "none";
      const base = raw.replace(/[A-Z]+$/, "");
      const code = tier === "none" ? base : base + tier;
      rows.push({ code, title, tier, max, cells });
    }
  }
  return rows;
}

const parsed = await parsePdf(cache);
const csvPath = "data/grade-boundaries-gcse.csv";
const csv = parseCsv(fs.readFileSync(csvPath, "utf8"));
const subjectByCode = new Map();
for (const r of csv.slice(1)) {
  if (r.length > 5 && r[0] === "AQA" && r[2] && !/\d/.test(r[1]) && !/\d{2,}/.test(r[1])) {
    subjectByCode.set(r[2].replace(/[A-Z]+$/, ""), r[1]);
  }
}
const pretty = (t) =>
  t
    .replace(/\s*TIER\s+[FH]\s*$/, "")
    .trim()
    .toLowerCase()
    .replace(/\b([a-z])/g, (c) => c.toUpperCase())
    .replace(/\bAnd\b/g, "and")
    .replace(/\bOf\b/g, "of");
const out = parsed.map((r) => {
  const base = r.code.replace(/[A-Z]+$/, "");
  const subject =
    subjectByCode.get(base) ?? (/^ART & DESIGN/.test(r.title) ? "Art" : pretty(r.title));
  return { ...r, base, subject, option: optionFromTitle(r.title, { board: "AQA", subject }) };
});
const unique = new Map();
for (const r of out) unique.set(r.code + "|" + r.title + "|" + r.option, r);
const final = [...unique.values()];
const expected = new Set(parsed.map((r) => r.code + "|" + r.title + "|" + r.option));
if (final.length !== expected.size)
  throw new Error("duplicate 2018 rows: " + final.length + " vs " + expected.size);

console.log(
  "rows " +
    final.length +
    ", subjects " +
    new Set(final.map((r) => r.subject)).size +
    ", options " +
    final.filter((r) => r.option).length +
    ", tiered " +
    final.filter((r) => r.tier !== "none").length,
);
console.log(
  final
    .slice(0, 4)
    .map((r) =>
      [r.subject, r.code, r.title, r.tier, r.max, r.cells.join(","), r.option].join(" | "),
    )
    .join("\n"),
);

// 2019 mirrors most of these specifications; max marks should agree.
const y19 = new Map();
for (const r of csv.slice(1))
  if (r.length > 5 && r[0] === "AQA" && r[5] === "June 2019")
    y19.set(r[2] + "|" + (r[16] || ""), r);
let agree = 0;
const drift = [];
for (const r of final) {
  const twin = y19.get(r.code + "|" + r.option);
  if (!twin) continue;
  if (Number(twin[6]) === r.max) agree++;
  else drift.push(r.code + " " + r.option + " 2018 max " + r.max + " vs 2019 " + twin[6]);
}
console.log("codes shared with 2019: " + (agree + drift.length) + ", same max mark " + agree);
if (drift.length) console.log(drift.slice(0, 5).join("\n"));

if (WRITE) {
  const kept = csv.slice(1).filter((r) => r.length > 5 && !(r[0] === "AQA" && r[5] === SERIES));
  const added = final.map((r) =>
    toCsv(["AQA", r.subject, r.code, r.title, r.tier, SERIES, String(r.max), ...r.cells, r.option]),
  );
  fs.writeFileSync(
    csvPath,
    [toCsv(csv[0]), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n",
  );
  console.log("written " + added.length + " AQA June 2018 rows");
}
