/** Verifies Edexcel (Pearson) CSV rows against the official boundaries PDF.
 *  Edexcel omits not-awarded grades entirely, so values are aligned by tier. */
import fs from "node:fs";
import { createRequire } from "node:module";
const pdf = createRequire(import.meta.url)("pdf-parse");

const pdfPath = process.argv[2];
const series = process.argv[3] ?? "June 2026";
if (!pdfPath) {
  console.error("usage: node scripts/verify-edexcel.mjs <pdf> [series]");
  process.exit(2);
}
const text = (await pdf(fs.readFileSync(pdfPath))).text;

const rows = [];
for (const raw of text.split(/\r?\n/)) {
  const line = raw.trim();
  const m = line.match(/^([0-9][A-Z0-9]{3})([A-Za-z][A-Za-z0-9 &'(),.\/-]*?)Subject(\d{3})(\d+)$/);
  if (!m) continue;
  const [, code, title, maxStr, run] = m;
  const max = Number(maxStr);
  const tier = /\(Foundation\)/i.test(title) ? "F" : /\(Higher\)/i.test(title) ? "H" : "none";
  // Split the run into 1-3 digit values, non-increasing, each <= max.
  const memo = new Map();
  const walk = (i, prev) => {
    if (i === run.length) return [];
    const key = i + "|" + prev;
    if (memo.has(key)) return memo.get(key);
    for (const len of [3, 2, 1]) {
      if (i + len > run.length) continue;
      const v = Number(run.slice(i, i + len));
      if (v > prev || v > max) continue;
      const rest = walk(i + len, v);
      if (rest) {
        const out = [v, ...rest];
        memo.set(key, out);
        return out;
      }
    }
    memo.set(key, null);
    return null;
  };
  const vals = walk(0, max);
  if (!vals || vals.length < 2) continue;
  // Last value is the U boundary.
  const grades = vals.slice(0, -1);
  const start = tier === "F" ? 5 : tier === "H" ? 9 : 9;
  const cells = Array(9).fill("");
  grades.forEach((v, idx) => {
    const grade = start - idx;
    if (grade >= 1 && grade <= 9) cells[9 - grade] = String(v);
  });
  rows.push({ code, title, max, tier, cells });
}

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const csv = fs
  .readFileSync("data/grade-boundaries-gcse.csv", "utf8")
  .trimEnd()
  .split("\n")
  .slice(1);
const res = { checked: 0, exact: 0, mismatched: [], unmatched: [] };
for (const line of csv) {
  const c = line.split(",");
  if (c[0] !== "Edexcel" || c[5] !== series) continue;
  res.checked++;
  const want = norm(c[3]);
  const tier = c[4];
  const cands = rows.filter((r) => r.code === c[2] && r.max === Number(c[6]) && r.tier === tier);
  let best = null,
    bestScore = 99;
  for (const r of cands) {
    const t = norm(r.title).replace(/ (foundation|higher)$/, "");
    const score = t === want ? 0 : t.includes(want) || want.includes(t) ? 1 : 3;
    if (score < bestScore) {
      best = r;
      bestScore = score;
    }
  }
  if (!best || bestScore > 1) {
    res.unmatched.push(c[2] + " " + c[3] + " max " + c[6] + " tier " + tier);
    continue;
  }
  const values = c.slice(7, 16).map((v) => v.trim());
  const diff = values.some((v, i) => (v === "" ? best.cells[i] !== "" : v !== best.cells[i]));
  if (diff)
    res.mismatched.push(
      c[2] + " " + c[3] + "\n  csv: " + values.join(",") + "\n  pdf: " + best.cells.join(","),
    );
  else res.exact++;
}
console.log(
  "Edexcel " +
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
if (res.mismatched.length) console.log("\n" + res.mismatched.slice(0, 15).join("\n"));
if (res.unmatched.length) console.log("\nUNMATCHED\n" + res.unmatched.slice(0, 10).join("\n"));
