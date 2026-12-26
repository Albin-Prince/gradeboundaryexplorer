/** Repairs combined-science rows: dedupes the CSV and rewrites AQA 8464 2026
 *  boundaries from the official 17-column (paired grade) table. */
import fs from "node:fs";
import { createRequire } from "node:module";
const pdf = createRequire(import.meta.url)("pdf-parse");

const CSV = "data/grade-boundaries-gcse.csv";
const header = fs.readFileSync(CSV, "utf8").split("\n")[0].split(",");
const lines = fs.readFileSync(CSV, "utf8").trimEnd().split("\n");
const data = lines.slice(1);
const seen = new Set();
const deduped = [];
let dupes = 0;
for (const line of data) {
  if (seen.has(line)) {
    dupes++;
    continue;
  }
  seen.add(line);
  deduped.push(line);
}

const out = await pdf(fs.readFileSync(".cache/a8c1634eeced8e0ef79b2d179398dfd2414ee291.pdf"));
const text = out.text;
const headerLine = text.match(/^(9{2,}[0-9]{2,})$/m);
if (!headerLine) throw new Error("no paired-grade header found");
const cols = headerLine[1].match(/\d{2}/g);
console.log("columns:", cols.length, cols.join(" "));

function parsePair(line) {
  const m = line.match(/^(\d{4}[FH])(.*?)(\d{3})([-0-9]+)$/);
  if (!m) return null;
  const run = m[4];
  const tokens = [...run.matchAll(/-|\d+/g)].map((t) => t[0]);
  return { code: m[1], tokens };
}

function toGrades(tokens, max) {
  // Tokens are one per column: "-" = not awarded.
  let i = 0;
  const cells = {};
  while (i < tokens.length) {
    if (tokens[i] === "-") {
      i++;
      continue;
    }
    let digits = tokens[i];
    while (i + 1 < tokens.length && tokens[i + 1] !== "-") {
      digits += tokens[i + 1];
      i++;
    }
    i++;
    // split digit run into values matching remaining columns
    break;
  }
  return cells;
}

const rows = [];
for (const line of text.split(/\r?\n/)) {
  const rec = parsePair(line.trim());
  if (!rec || !/^8464[FH]$/.test(rec.code)) continue;
  const max = 420;
  const tokens = rec.tokens;
  // walk the 17 columns, assigning either '-' or numbers; numbers may be merged
  const values = [];
  let k = 0;
  for (const t of tokens) {
    if (t === "-") {
      values.push(null);
      continue;
    }
    values.push(t === null ? null : t);
  }
  // rebuild: token stream alternates '-' and merged digit strings; resolve by
  // splitting the concatenated digits into the exact number of remaining slots
  const flat = [];
  let buffer = "";
  const flush = () => {
    if (buffer) {
      flat.push({ merged: buffer });
      buffer = "";
    }
  };
  for (const t of tokens) {
    if (t === "-") {
      flush();
      flat.push(null);
    } else buffer += t;
  }
  flush();
  const naCount = flat.filter((f) => f === null).length;
  const digits = flat
    .filter((f) => f)
    .map((f) => f.merged)
    .join("");
  const need = cols.length - naCount;
  const memo = new Map();
  const walk = (idx, left, prev) => {
    if (left === 0) return idx === digits.length ? [] : null;
    if (idx >= digits.length) return null;
    const key = idx + "|" + left + "|" + prev;
    if (memo.has(key)) return memo.get(key);
    for (const len of [3, 2, 1]) {
      if (idx + len > digits.length) continue;
      const v = Number(digits.slice(idx, idx + len));
      if (v > prev || v > max) continue;
      const rest = walk(idx + len, left - 1, v);
      if (rest) {
        const res = [v, ...rest];
        memo.set(key, res);
        return res;
      }
    }
    memo.set(key, null);
    return null;
  };
  const nums = walk(0, need, max);
  if (!nums) {
    console.warn("could not split", rec.code, line.slice(0, 60));
    continue;
  }
  let n = 0;
  const cells = [];
  for (const f of flat) {
    if (f === null) {
      cells.push(null);
      continue;
    }
    let taken = 0;
    while (taken < f.merged.length && n < nums.length) {
      cells.push(nums[n]);
      taken += String(nums[n]).length;
      n += 1;
    }
  }
  // Map paired columns to the top grade of the pair, keeping the highest mark.
  const best = {};
  cells.forEach((v, idx) => {
    if (v === null || !cols[idx]) return;
    const top = Number(cols[idx][0]);
    if (best[top] === undefined || v > best[top]) best[top] = v;
  });
  const tier = rec.code.endsWith("F") ? "F" : "H";
  const row = [
    "AQA",
    "Combined Science",
    rec.code,
    "COMBINED SCI: TRILOGY TIER " + tier,
    tier,
    "June 2026",
    max,
  ];
  for (let g = 9; g >= 1; g--) row.push(best[g] ?? "");
  rows.push(row.join(","));
}

const kept = deduped.filter((line) => {
  const c = line.split(",");
  return !(
    c[0] === "AQA" &&
    c[1] === "Combined Science" &&
    c[2] &&
    /^8464/.test(c[2]) &&
    c[5] === "June 2026"
  );
});
console.log(
  "removed duplicates:",
  dupes,
  "replaced AQA 8464 2026 rows:",
  deduped.length - kept.length,
  "new rows:",
  rows.length,
);
for (const r of rows) console.log("  " + r);
if (process.argv.includes("--write")) {
  fs.writeFileSync(CSV, [lines[0], ...kept, ...rows].join("\n") + "\n");
  console.log("written");
}
