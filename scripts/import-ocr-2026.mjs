/** Extracts OCR June 2026 GCSE tier-level grade boundaries from the official PDF. */
import fs from "node:fs";

const CSV = "data/grade-boundaries-gcse.csv";
const SERIES = "June 2026";
const ALIASES = {
  mathematics: "Maths",
  maths: "Maths",
  "design and technology": "DT",
  "physical education": "PE",
  "religious studies": "RE",
  "art and design": "Art",
};
const DRY = process.argv.includes("--dry");

const lines = fs.readFileSync(".cache/ocr-2026.txt", "utf8").split(/\r?\n/);
const csvSubjects = new Map();
for (const line of fs.readFileSync(CSV, "utf8").trimEnd().split("\n").slice(1)) {
  const c = line.split(",");
  if (c[0] === "OCR") csvSubjects.set(c[1].toLowerCase(), c[1]);
}

function splitRun(digits, count, max) {
  const memo = new Map();
  function walk(i, k, prev) {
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
  }
  return walk(0, count, max);
}

function parseFields(raw, max) {
  const parts = [];
  let i = 0;
  while (i < raw.length) {
    if (raw.startsWith("n/a", i)) {
      parts.push(null);
      i += 3;
      continue;
    }
    if (/\d/.test(raw[i])) {
      let d = "";
      while (i < raw.length && /\d/.test(raw[i])) d += raw[i++];
      parts.push({ digits: d });
      continue;
    }
    i += 1;
  }
  const optional = parts.filter((p) => p === null).length;
  const digits = parts
    .filter((p) => p && p.digits)
    .map((p) => p.digits)
    .join("");
  const needed = 10 - optional;
  if (needed < 1) return null;
  const values = splitRun(digits, needed, max);
  if (!values) return null;
  const out = [];
  let k = 0;
  for (const part of parts) {
    if (part === null) {
      out.push(null);
      continue;
    }
    let taken = 0;
    while (taken < part.digits.length && k < values.length) {
      out.push(values[k]);
      taken += String(values[k]).length;
      k += 1;
    }
  }
  return out.length === 10 ? out : null;
}

const records = [];
let subject = null;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i].trim();
  if (/^GCSE /.test(line)) {
    subject = line.replace(/^GCSE /, "").trim();
    continue;
  }
  const head = line.match(/^(J\d{3})([FH])?\s*$/);
  if (!head) continue;
  const [, base, tierSuffix] = head;
  let j = i + 1;
  while (
    j < lines.length &&
    !/^Overall/.test(lines[j].trim()) &&
    !/^(J\d{3}|GCSE )/.test(lines[j].trim())
  )
    j++;
  if (j >= lines.length || !/^Overall/.test(lines[j].trim())) continue;
  const overall = lines[j].trim().replace(/^Overall/, "");
  const maxMatch = overall.match(/^(\d{3})/);
  if (!maxMatch) continue;
  const max = Number(maxMatch[1]);
  let raw = overall.slice(maxMatch[0].length);
  j++;
  // Values can wrap mid-token ("...343n/" + "an/a0"), so keep joining until a
  // line starts with a capital letter, which is always the next heading.
  while (j < lines.length) {
    const next = lines[j].trim();
    if (next === "" || /^[A-Z]/.test(next)) break;
    raw += next;
    j++;
  }
  const fields = parseFields(raw.replace(/\s/g, ""), max);
  if (!fields || fields.length !== 10) {
    console.warn(
      "skip " + base + (tierSuffix ?? "") + " fields=" + (fields ? fields.length : "null"),
    );
    continue;
  }
  records.push({ base, tier: tierSuffix ?? "", subject, max, grades: fields.slice(0, 9) });
}

const lookup = (name) => {
  const base = name
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b(tier|a|b|foundation|higher)\b/g, " ")
    .replace(/[^a-z& ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (ALIASES[base]) return ALIASES[base];
  if (csvSubjects.has(base)) return csvSubjects.get(base);
  const first = base.replace(/\s+(a|b)$/, "");
  return csvSubjects.get(first) ?? null;
};

const existing = new Set(
  fs
    .readFileSync(CSV, "utf8")
    .trimEnd()
    .split("\n")
    .slice(1)
    .map((l) => {
      const c = l.split(",");
      return c[0] + "|" + c[1] + "|" + c[2] + "|" + c[4] + "|" + c[5];
    }),
);

const rows = [];
for (const r of records) {
  const name = lookup(r.subject);
  if (!name) continue;
  const tier = r.tier === "F" ? "Foundation" : r.tier === "H" ? "Higher" : "none";
  const key = "OCR|" + name + "|" + r.base + "|" + tier + "|" + SERIES;
  if (existing.has(key)) continue;
  const cells = r.grades.map((v) => (v === null ? "" : String(v)));
  const title = r.subject.toUpperCase();
  rows.push(["OCR", name, r.base, title, tier, SERIES, r.max, ...cells].join(","));
  existing.add(key);
}

console.log("records parsed:", records.length, "rows to add:", rows.length);
for (const row of rows.slice(0, 8)) console.log("  " + row);
if (rows.length && !DRY) {
  const all = fs.readFileSync(CSV, "utf8").trimEnd().split("\n");
  fs.writeFileSync(CSV, [...all, ...rows].join("\n") + "\n");
  console.log("written");
}
