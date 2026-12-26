/** Adds the explicit Option column to data/grade-boundaries-gcse.csv.
 *  Options used to live only inside the row title, which forced the builder to
 *  re-parse them and made two options of one specification look like duplicate
 *  rows. The column is appended so every positional importer keeps working.
 *  Usage: node scripts/add-option-column.mjs [--write] */
import fs from "node:fs";
import { optionFromTitle } from "./lib/option.mjs";

const WRITE = process.argv.includes("--write");
const CSV = "data/grade-boundaries-gcse.csv";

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
const toCsv = (cells) =>
  cells.map((v) => (/[",]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v)).join(",");

const table = parseCsv(fs.readFileSync(CSV, "utf8"));
const header = table[0].map((h) => h.trim());
const hasColumn = header.includes("Option");
if (!hasColumn) header.push("Option");
const optionIndex = header.indexOf("Option");
const rows = table.slice(1).filter((r) => r.length > 5 && r.some((c) => c.trim() !== ""));

const seen = new Set();
const out = [];
let filled = 0,
  duplicates = 0;
for (const row of rows) {
  // Everything before the option column is data. Slicing to optionIndex keeps
  // this idempotent: an earlier run (or an importer that appended its own
  // extra field) can never add a second trailing column.
  const cells = row.slice(0, optionIndex);
  while (cells.length < optionIndex) cells.push("");
  const existing = hasColumn ? (row[optionIndex] || "").trim().toUpperCase() : "";
  const option =
    existing || optionFromTitle(cells[3] ?? "", { board: cells[0] ?? "", subject: cells[1] ?? "" });
  if (option) filled += 1;
  const full = [...cells, option];
  const key = full.join("|");
  if (seen.has(key)) {
    duplicates += 1;
    continue;
  }
  seen.add(key);
  out.push(full);
}
console.log("rows " + rows.length + " -> " + out.length + " (deduped " + duplicates + ")");
console.log("option labels " + filled + " / " + out.length);
const counts = new Map();
for (const r of out)
  if (r[optionIndex]) counts.set(r[optionIndex], (counts.get(r[optionIndex]) || 0) + 1);
console.log("distinct labels " + counts.size);

if (WRITE) {
  fs.writeFileSync(CSV, [toCsv(header), ...out.map(toCsv)].join("\n") + "\n");
  console.log("written " + CSV);
}
