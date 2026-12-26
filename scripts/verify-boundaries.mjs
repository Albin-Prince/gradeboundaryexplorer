/** Verifies CSV boundaries against an official board boundaries PDF.
 *  Usage: node scripts/verify-boundaries.mjs <board> <series> <pdf> */
import fs from "node:fs";
import { createRequire } from "node:module";
const pdf = createRequire(import.meta.url)("pdf-parse");

const [board, series, pdfPath] = process.argv.slice(2);
if (!board || !series || !pdfPath) {
  console.error("usage: node scripts/verify-boundaries.mjs <board> <series> <pdf>");
  process.exit(2);
}

function splitRun(digits, count, max) {
  const memo = new Map();
  const walk = (i, k, prev) => {
    if (k === 0) return i === digits.length ? [] : null;
    if (i >= digits.length) return null;
    const key = i + "|" + k + "|" + prev;
    if (memo.has(key)) return memo.get(key);
    for (const len of [3, 2, 1]) {
      if (i + len > digits.length) continue;
      const v = Number(digits.slice(i, i + len));
      if (v > prev || v > max) continue;
      const rest = walk(i + len, k - 1, v);
      if (rest) {
        const out = [v, ...rest];
        memo.set(key, out);
        return out;
      }
    }
    memo.set(key, null);
    return null;
  };
  return walk(0, count, max);
}

/** Splits "CODE TITLE MAX RUN" where RUN is dashes and digits, allowing digits
 *  inside the title (e.g. "ART & DESIGN (3D DESIGN)480403..."). */
function parseLine(line) {
  const code = line.match(/^[0-9]{4}(?:\/[A-Z0-9]+)*[FH]?/);
  if (!code) return null;
  const rest = line.slice(code[0].length);
  for (let i = 3; i < rest.length - 3; i++) {
    if (!/^\d{3}$/.test(rest.slice(i, i + 3))) continue;
    if (!/^[-0-9\s]+$/.test(rest.slice(i + 3))) continue;
    const run = rest.slice(i + 3).replace(/\s/g, "");
    const max = Number(rest.slice(i, i + 3));
    const dashes = (run.match(/-/g) ?? []).length;
    const count = 9 - dashes;
    const digits = run.replace(/[^0-9]/g, "");
    if (count < 1 || digits.length < count) continue;
    const vals = splitRun(digits, count, max);
    if (!vals) continue;
    const trailing = dashes > 0 && run.lastIndexOf("-") > run.search(/[0-9]/);
    return {
      code: code[0],
      title: rest.slice(0, i).trim(),
      max,
      cells: trailing
        ? [...vals.map(String), ...Array(9 - vals.length).fill("")]
        : [...Array(9 - vals.length).fill(""), ...vals.map(String)],
    };
  }
  return null;
}

const text = (await pdf(fs.readFileSync(pdfPath))).text;
// Records wrap: a line holding only digits/dashes continues the one above it.
const logical = [];
for (const raw of text.split(/\r?\n/)) {
  const line = raw.trim();
  if (!line) continue;
  if (/^[-0-9\s]+$/.test(line) && logical.length) logical[logical.length - 1] += line;
  else logical.push(line);
}
const records = new Map();
for (const line of logical) {
  const rec = parseLine(line);
  if (!rec) continue;
  if (!records.has(rec.code)) records.set(rec.code, []);
  records.get(rec.code).push(rec);
}

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const rows = fs
  .readFileSync("data/grade-boundaries-gcse.csv", "utf8")
  .trimEnd()
  .split("\n")
  .slice(1);
const res = { checked: 0, exact: 0, mismatched: [], unmatched: [] };
for (const line of rows) {
  const c = line.split(",");
  if (c[0] !== board || c[5] !== series) continue;
  res.checked++;
  const want = norm(c[3]);
  const base = c[2].replace(/[FH]$/, "");
  // Option-bearing subjects publish one record per option (8062BA, 8145AG),
  // so accept any code that starts with the qualification code.
  const pool = [...records.values()]
    .flat()
    .filter((r) => r.max === Number(c[6]) && (r.code === c[2] || r.code.startsWith(base)));
  const cands = pool;
  let best = null,
    bestScore = 99;
  for (const r of cands) {
    const t = norm(r.title);
    const score = t === want ? 0 : t.includes(want) || want.includes(t) ? 1 : 3;
    if (score < bestScore) {
      best = r;
      bestScore = score;
    }
  }
  const csv = c.slice(7, 16).map((v) => v.trim());
  if (!best || bestScore > 1) {
    res.unmatched.push(c[2] + " " + c[3] + " (max " + c[6] + ")");
    continue;
  }
  const diff = csv.some((v, i) => (v === "" ? best.cells[i] !== "" : v !== best.cells[i]));
  if (diff)
    res.mismatched.push(
      c[2] +
        " " +
        c[3] +
        " [pdf: " +
        best.title +
        "]\n  csv: " +
        csv.join(",") +
        "\n  pdf: " +
        best.cells.join(","),
    );
  else res.exact++;
}
console.log(
  board +
    " " +
    series +
    " — checked: " +
    res.checked +
    ", exact: " +
    res.exact +
    ", mismatched: " +
    res.mismatched.length +
    ", unmatched: " +
    res.unmatched.length,
);
if (res.mismatched.length) console.log("\nMISMATCHES\n" + res.mismatched.slice(0, 20).join("\n"));
if (res.unmatched.length) console.log("\nUNMATCHED\n" + res.unmatched.slice(0, 10).join("\n"));
process.exit(res.mismatched.length ? 1 : 0);
