/** Imports AQA June 2022. That PDF prints one column per grade, so rows are
 *  rebuilt from text-item coordinates rather than from concatenated lines.
 *  Usage: node scripts/import-aqa-2022.mjs [--write] */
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

const doc = await pdfjs.getDocument({
  data: new Uint8Array(fs.readFileSync(".cache/aqa-gcse-June-2022.pdf")),
}).promise;
const pages = [];
for (let p = 1; p <= doc.numPages; p++) {
  const page = await doc.getPage(p);
  const content = await page.getTextContent();
  pages.push(
    content.items
      .map((it) => ({ str: it.str.trim(), x: it.transform[4], y: it.transform[5] }))
      .filter((it) => it.str),
  );
}

// Grade columns come from the header row that carries 9..1 together; each page
// repeats it, and using the page's own header keeps small offsets harmless.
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

const out = [];
let lastHeader = null;
for (const items of pages) {
  const header = headerFor(items) ?? lastHeader;
  if (!header) continue;
  lastHeader = header;
  const gradeX = header;
  const x9 = gradeX["9"];
  const rows = [];
  for (const it of items) {
    let row = rows.find((r) => Math.abs(r.y - it.y) <= 2.5);
    if (!row) {
      row = { y: it.y, items: [] };
      rows.push(row);
    }
    row.items.push(it);
  }
  for (const row of rows) {
    row.items.sort((a, b) => a.x - b.x);
    // History routes print as "814A01" (specification 8145, option A01).
    const codeItem = row.items.find((it) => it.x < 100 && /^(\d{4}|\d{3}A\d{2})/.test(it.str));
    if (!codeItem) continue;
    const code = codeItem.str;
    if (code.includes("/")) continue; // notional component rows
    if (!/^\d{4}[A-Z]{0,3}$/.test(code) && !/^\d{3}A\d{2}$/.test(code)) continue;
    if (/^\d{4}\//.test(row.items.find((it) => it.x >= 100 && it.x < 310)?.str ?? "")) continue;
    const title = row.items
      .filter((it) => it.x >= 100 && it.x < 310)
      .map((it) => it.str)
      .join(" ")
      .trim();
    if (!title || /^\d{4}\//.test(title)) continue;
    const resolvedCode = /^\d{3}A\d{2}$/.test(code) && /^HISTORY/i.test(title) ? "8145" : code;
    if (/\d{2,}/.test(title) && !/^HISTORY A\d{2}$/.test(title)) continue; // title column caught boundary digits
    if (/^846[45]/.test(code)) continue; // paired-grade Combined Science
    const numbers = row.items.filter((it) => it.x >= 310 && /^\d{1,3}$/.test(it.str));
    if (!numbers.length) continue;
    let max = null;
    const cells = Array(9).fill("");
    for (const num of numbers) {
      if (num.x < x9 - 15) {
        max = Number(num.str);
        continue;
      } // "Maximum Mark" column
      let best = null;
      for (const d of Object.keys(gradeX)) {
        const delta = Math.abs(gradeX[d] - num.x);
        if (best === null || delta < best.delta) best = { d: Number(d), delta };
      }
      if (best && best.delta <= 12) cells[9 - best.d] = num.str;
    }
    if (max === null) continue;
    const present = cells.filter((c) => c !== "").map(Number);
    if (!present.length) continue;
    if (present.some((v, i) => i > 0 && v > present[i - 1])) continue;
    if (present[0] > max) continue;
    const tier = /\bTIER H\b/.test(title) ? "H" : /\bTIER F\b/.test(title) ? "F" : "none";
    out.push({ code: resolvedCode, tier, title, max, cells });
  }
}
// One row per code; option rows that repeat the same numbers collapse.
const seen = new Set();
const rows = [];
for (const r of out) {
  const key = r.code + "|" + r.cells.join(",");
  if (seen.has(key)) continue;
  seen.add(key);
  rows.push(r);
}

const csvPath = "data/grade-boundaries-gcse.csv";
const csv = parseCsv(fs.readFileSync(csvPath, "utf8"));
const subjectByCode = new Map();
for (const r of csv.slice(1)) {
  if (r.length > 5 && r[0] === "AQA" && r[2] && !/\d{2,}/.test(r[1]))
    subjectByCode.set(r[2].replace(/[A-Z]$/, ""), r[1]);
}
const pretty = (t) =>
  t
    .replace(/\s*TIER\s+[FH]\s*$/, "")
    .trim()
    .toLowerCase()
    .replace(/\b([a-z])/g, (c) => c.toUpperCase())
    .replace(/\bAnd\b/g, "and")
    .replace(/\bOf\b/g, "of");
const final = rows.map((r) => {
  const base = r.code.replace(/[A-Z]+$/, "");
  const code = r.tier === "none" ? base : base + r.tier;
  const mapped = subjectByCode.get(base);
  const subject = mapped ?? (/^ART & DESIGN/.test(r.title) ? "Art" : pretty(r.title));
  return { ...r, code, subject };
});

console.log(
  "parsed " + final.length + " rows, " + new Set(final.map((r) => r.subject)).size + " subjects",
);
if (process.argv.includes("--dump"))
  fs.writeFileSync(".cache/aqa-2022.json", JSON.stringify(final));
console.log("subjects: " + [...new Set(final.map((r) => r.subject))].sort().join(", "));
console.log(
  final
    .slice(0, 4)
    .map((r) => [r.subject, r.code, r.title, r.tier, r.max, r.cells.join(",")].join(" | "))
    .join("\n"),
);

const old = csv.slice(1).filter((r) => r.length > 5 && r[0] === "AQA" && r[5] === "June 2022");
let same = 0;
const diff = [];
for (const r of final) {
  const twin =
    old.find((o) => o[2] === r.code && o[3] === r.title) ?? old.find((o) => o[2] === r.code);
  if (!twin) continue;
  const vals = twin.slice(7, 16).map((v) => v.trim());
  if (vals.every((v, i) => v === r.cells[i])) same++;
  else diff.push(r.code + " " + r.title + " csv " + vals.join(",") + " | new " + r.cells.join(","));
}
console.log("existing " + old.length + " rows: " + same + " exact, " + diff.length + " differ");
console.log(diff.slice(0, 6).join("\n"));

if (WRITE) {
  const kept = csv
    .slice(1)
    .filter((r) => r.length > 5 && !(r[0] === "AQA" && r[5] === "June 2022"));
  const added = final.map((r) =>
    toCsv([
      "AQA",
      r.subject,
      r.code,
      r.title,
      r.tier,
      "June 2022",
      String(r.max),
      ...r.cells,
      optionFromTitle(r.title, { board: "AQA", subject: r.subject }),
    ]),
  );
  fs.writeFileSync(
    csvPath,
    [toCsv(csv[0]), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n",
  );
  console.log("written " + added.length + " AQA June 2022 rows");
}
