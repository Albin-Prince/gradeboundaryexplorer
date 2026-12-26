/** Tidies the CSV: drops notional component rows (codes containing "/") and
 *  paired-grade Combined Science rows, then renames rows whose subject name was
 *  corrupted by a past parse using the clean name recorded for the same code.
 *  Usage: node scripts/normalise-subjects.mjs [--write] */
import fs from "node:fs";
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
const bad = (s) =>
  !s || /\d{2,}/.test(s) || /^Paper\b/.test(s) || s.startsWith("&") || s.length < 2;

const path = "data/grade-boundaries-gcse.csv";
const rows = parseCsv(fs.readFileSync(path, "utf8"));
const header = rows[0];
let data = rows.slice(1).filter((r) => r.length > 5);

const clean = new Map();
for (const r of data) {
  const base = r[2].replace(/[A-Z]$/, "");
  if (!r[2].includes("/") && !bad(r[1])) clean.set(base, r[1]);
}

// One display name per specification: the same code must not split into two
// subjects ("Geography" / "Geography A", "History" / "History A (Continued)").
// Continuation pages and stray prefixes are cleaned first.
for (const r of data) {
  r[1] = r[1].replace(/\s*\(Continued\)$/i, "").trim();
  // A past parse ate the F of "FOOD ..." when the tier letter was glued to the code.
  if (/^(Ood|Food) Preparation (and|&) Nutrition$/i.test(r[1]))
    r[1] = "Food Preparation & Nutrition";
  const stray = /^Ahistory\s+([A-Z]{1,3})$/i.exec(r[1]);
  if (stray && /^8145[FH]?$/.test(r[2])) {
    r[1] = "History";
    r[2] = "8145";
    const option = stray[1].toUpperCase();
    r[16] = option;
    r[3] = "HISTORY " + option;
  }
}
const groups = new Map();
for (const r of data) {
  const key = r[0] + "|" + r[2];
  if (!groups.has(key)) groups.set(key, new Map());
  const names = groups.get(key);
  names.set(r[1], (names.get(r[1]) || 0) + 1);
}
const canonical = new Map();
for (const [key, names] of groups) {
  if (names.size < 2) continue;
  canonical.set(
    key,
    [...names.entries()].sort((a, b) => b[0].length - a[0].length || b[1] - a[1])[0][0],
  );
}

let droppedComponents = 0,
  droppedPair = 0,
  renamed = 0,
  unresolved = 0;
let kept = [];
for (const r of data) {
  if (r[2].includes("/")) {
    droppedComponents++;
    continue;
  }
  if (/^(1SC0|846[45])[FH]?$/.test(r[2])) {
    droppedPair++;
    continue;
  }
  if (r[1] === "Art & Design") {
    r[1] = "Art";
    renamed++;
  }
  // Edexcel prints Art endorsements with the qualification prefix; they are the
  // same specification (1TD0 etc.) as the "Art" rows from other series.
  if (/^Art & Design:/.test(r[1])) {
    r[1] = "Art";
    renamed++;
  }
  // AQA sometimes prints a stray leading "A" before a HISTORY route
  // ("AHISTORY FA"); it is really History route FA of specification 8145.
  const target = canonical.get(r[0] + "|" + r[2]);
  if (target && target !== r[1]) {
    r[1] = target;
    renamed++;
  }
  if (bad(r[1])) {
    const better = clean.get(r[2].replace(/[A-Z]$/, ""));
    if (!better) {
      unresolved++;
      kept.push(r);
      continue;
    }
    r[1] = better;
    renamed++;
  }
  kept.push(r);
}
// A specification can be published twice for the same option (AQA June 2019
// prints RS Short Course once as "SHORT COURSE" and once as "SC", with a one-mark
// difference). Keep the fuller title so the row is stable and auditable.
const byOption = new Map();
let droppedDuplicate = 0;
const unique = [];
for (const r of kept) {
  const option = (r[16] || "").trim().toUpperCase();
  if (!option) {
    unique.push(r);
    continue;
  }
  const key = [r[0], r[5], r[2], r[4], option].join("|");
  const previous = byOption.get(key);
  if (!previous) {
    byOption.set(key, r);
    unique.push(r);
    continue;
  }
  droppedDuplicate += 1;
  if (r[3].length > previous[3].length) {
    unique[unique.indexOf(previous)] = r;
    byOption.set(key, r);
  }
}
kept = unique;

console.log(
  "rows " +
    data.length +
    " -> " +
    kept.length +
    ": dropped " +
    droppedComponents +
    " component, " +
    droppedPair +
    " paired-grade, " +
    droppedDuplicate +
    " duplicate-option, renamed " +
    renamed +
    ", unresolved " +
    unresolved,
);
if (WRITE) {
  fs.writeFileSync(path, [toCsv(header), ...kept.map((r) => toCsv(r))].join("\n") + "\n");
  console.log("written");
}
