import fs from "node:fs";
import { createRequire } from "node:module";
const pdf = createRequire(import.meta.url)("pdf-parse");
const text = (await pdf(fs.readFileSync(".cache/a8c1634eeced8e0ef79b2d179398dfd2414ee291.pdf"))).text;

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
      if (rest) { const out = [v, ...rest]; memo.set(key, out); return out; }
    }
    memo.set(key, null);
    return null;
  };
  return walk(0, count, max);
}

function candidates(code) {
  const out = [];
  let idx = text.indexOf(code);
  while (idx >= 0) {
    const before = text[idx - 1];
    const tail = text.slice(idx + code.length);
    const head = tail.match(/^([A-Z][^0-9]{2,}?)(\d{3})/);
    if (head && (!before || /[\s0-9]/.test(before))) {
      const after = tail.slice(head[0].length);
      const next = after.search(/[0-9]{4}[FH]?[A-Z]/);
      const segment = next >= 0 ? after.slice(0, next) : after.slice(0, 80);
      const dashes = (segment.match(/-/g) ?? []).length;
      const digits = segment.replace(/[^0-9]/g, "");
      const count = 9 - dashes;
      if (count > 0 && digits.length >= count) {
        const vals = splitRun(digits, count, Number(head[2]));
        if (vals) {
          const trailing = dashes > 0 && segment.lastIndexOf("-") > segment.search(/[0-9]/);
          out.push({
            title: head[1].trim(),
            max: Number(head[2]),
            cells: trailing ? [...vals.map(String), ...Array(9 - vals.length).fill("")] : [...Array(9 - vals.length).fill(""), ...vals.map(String)],
          });
        }
      }
    }
    idx = text.indexOf(code, idx + 1);
  }
  return out;
}

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const rows = fs.readFileSync("data/grade-boundaries-gcse.csv", "utf8").trimEnd().split("\n").slice(1);
const res = { checked: 0, exact: 0, mismatched: [], unmatched: [] };
for (const line of rows) {
  const c = line.split(",");
  if (c[0] !== "AQA" || c[5] !== "June 2026") continue;
  res.checked++;
  const want = norm(c[3]);
  const cands = [c[2], c[2].replace(/[FH]$/, "")]
    .flatMap((code) => candidates(code))
    .filter((r) => Number(r.max) === Number(c[6]));
  let best = null, bestScore = 99;
  for (const r of cands) {
    const t = norm(r.title);
    const score = t === want ? 0 : t.includes(want) ? 1 : want.includes(t) ? 2 : 3;
    if (score < bestScore) { best = r; bestScore = score; }
  }
  const csv = c.slice(7, 16).map((v) => v.trim());
  if (!best || bestScore > 2) { res.unmatched.push(c[2] + " " + c[3] + " (max " + c[6] + ")"); continue; }
  const diff = csv.some((v, i) => (v === "" ? best.cells[i] !== "" : v !== best.cells[i]));
  if (diff) res.mismatched.push(c[2] + " " + c[3] + " [pdf: " + best.title + "]\n  csv: " + csv.join(",") + "\n  pdf: " + best.cells.join(","));
  else res.exact++;
}
console.log("checked:", res.checked, "exact:", res.exact, "mismatched:", res.mismatched.length, "unmatched:", res.unmatched.length);
console.log("\n" + res.mismatched.slice(0, 20).join("\n"));
console.log("\nUNMATCHED " + res.unmatched.slice(0, 10).join(" | "));