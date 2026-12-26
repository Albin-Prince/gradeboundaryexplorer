/** Imports AQA June 2017, the first 9-1 series (English Language, English
 *  Literature and Mathematics only). In that PDF each value sits on its own line.
 *  Usage: node scripts/import-aqa-2017.mjs [--write] */
import fs from "node:fs";
import { createRequire } from "node:module";
import { splitRun } from "./lib/aqa-pdf.mjs";
import { optionFromTitle } from "./lib/option.mjs";
const req = createRequire(import.meta.url);
const pdf = req("pdf-parse");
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

const cache = ".cache/aqa-gcse-June-2017-rf.pdf";
if (!fs.existsSync(cache)) {
  const r = await fetch(
    "https://filestore.aqa.org.uk/over/stat_pdf/AQA-GCSE-RF-GDE-BDY-JUN-2017.PDF",
  );
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.subarray(0, 5).toString() !== "%PDF-") throw new Error("not a PDF");
  fs.writeFileSync(cache, buf);
}
const lines = (await pdf(fs.readFileSync(cache))).text
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter(Boolean);
const isCode = (l) => /^[0-9]{4}[FH]?$/.test(l);

const rows = [];
for (let i = 0; i < lines.length; i++) {
  if (!isCode(lines[i])) continue;
  const code = lines[i];
  const title = lines[i + 1] ?? "";
  if (!/^[A-Z]/.test(title)) continue;
  let j = i + 2;
  let blob = "";
  while (j < lines.length && /^[-0-9]+$/.test(lines[j]) && !/^[0-9]{4}$/.test(lines[j]))
    blob += lines[j++];
  blob = blob.replace(/\s/g, "");
  const max = Number(blob.slice(0, 3));
  const run = blob.slice(3);
  if (!Number.isFinite(max) || !/^[-0-9]+$/.test(run)) continue;
  const dashes = (run.match(/-/g) ?? []).length;
  const count = 9 - dashes;
  const digits = run.replace(/[^0-9]/g, "");
  const vals = splitRun(digits, count, max);
  if (!vals) {
    console.log("skip " + code + " (could not split " + run + ")");
    continue;
  }
  const trailing = dashes > 0 && run.lastIndexOf("-") > run.search(/[0-9]/);
  const cells = Array(9).fill("");
  if (trailing)
    vals.forEach((v, idx) => {
      cells[idx] = String(v);
    });
  else
    vals.forEach((v, idx) => {
      cells[9 - count + idx] = String(v);
    });
  const tier = /F$/.test(code) ? "F" : /H$/.test(code) ? "H" : "none";
  rows.push({ code, title, tier, max, cells });
  i = j - 1;
}

const csvPath = "data/grade-boundaries-gcse.csv";
const csv = parseCsv(fs.readFileSync(csvPath, "utf8"));
const clean = new Map();
for (const r of csv.slice(1))
  if (r.length > 5 && r[0] === "AQA" && !/\d{2,}/.test(r[1]))
    clean.set(r[2].replace(/[A-Z]$/, ""), r[1]);
const pretty = (t) =>
  t
    .toLowerCase()
    .replace(/\b([a-z])/g, (c) => c.toUpperCase())
    .replace(/\bAnd\b/g, "and")
    .replace(/\bOf\b/g, "of");
const final = rows.map((r) => ({
  ...r,
  subject: clean.get(r.code.replace(/[A-Z]$/, "")) ?? pretty(r.title),
}));

console.log("rows " + final.length);
console.log(
  final
    .map((r) => [r.subject, r.code, r.title, r.tier, r.max, r.cells.join(",")].join(" | "))
    .join("\n"),
);

if (WRITE) {
  const kept = csv
    .slice(1)
    .filter((r) => r.length > 5 && !(r[0] === "AQA" && r[5] === "June 2017"));
  const added = final.map((r) =>
    toCsv([
      "AQA",
      r.subject,
      r.code,
      r.title,
      r.tier,
      "June 2017",
      String(r.max),
      ...r.cells,
      optionFromTitle(r.title, { board: "AQA", subject: r.subject }),
    ]),
  );
  fs.writeFileSync(
    csvPath,
    [toCsv(csv[0]), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n",
  );
  console.log("written " + added.length + " AQA June 2017 rows");
}
