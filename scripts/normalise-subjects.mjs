/** Tidies the CSV: drops notional component rows (codes containing "/") and
 *  paired-grade Combined Science rows, then renames rows whose subject name was
 *  corrupted by a past parse using the clean name recorded for the same code.
 *  Usage: node scripts/normalise-subjects.mjs [--write] */
import fs from "node:fs";
const WRITE = process.argv.includes("--write");

function parseCsv(text) { const rows=[];let row=[];let f="";let q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){f+='"';i++;}else q=false;}else f+=ch;}
    else if(ch==='"')q=true; else if(ch===","){row.push(f);f="";}
    else if(ch==="\n"){row.push(f);rows.push(row);row=[];f="";}else if(ch!=="\r")f+=ch;}
  if(f||row.length){row.push(f);rows.push(row);} return rows; }
const toCsv = (c) => c.map((v) => /[",]/.test(v) ? '"' + v.replace(/"/g,'""') + '"' : v).join(",");
const bad = (s) => !s || /\d{2,}/.test(s) || /^Paper\b/.test(s) || s.startsWith("&") || s.length < 2;

const path = "data/grade-boundaries-gcse.csv";
const rows = parseCsv(fs.readFileSync(path, "utf8"));
const header = rows[0];
let data = rows.slice(1).filter((r) => r.length > 5);

const clean = new Map();
for (const r of data) {
  const base = r[2].replace(/[A-Z]$/, "");
  if (!r[2].includes("/") && !bad(r[1])) clean.set(base, r[1]);
}

let droppedComponents = 0, droppedPair = 0, renamed = 0, unresolved = 0;
let kept = [];
for (const r of data) {
  if (r[2].includes("/")) { droppedComponents++; continue; }
  if (r[2] === "1SC0" || r[2] === "8464" || r[2] === "8465") { droppedPair++; continue; }
  if (r[1] === "Art & Design") { r[1] = "Art"; renamed++; }
  if (bad(r[1])) {
    const better = clean.get(r[2].replace(/[A-Z]$/, ""));
    if (!better) { unresolved++; kept.push(r); continue; }
    r[1] = better; renamed++;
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
  if (!option) { unique.push(r); continue; }
  const key = [r[0], r[5], r[2], r[4], option].join("|");
  const previous = byOption.get(key);
  if (!previous) { byOption.set(key, r); unique.push(r); continue; }
  droppedDuplicate += 1;
  if (r[3].length > previous[3].length) {
    unique[unique.indexOf(previous)] = r;
    byOption.set(key, r);
  }
}
kept = unique;

console.log("rows " + data.length + " -> " + kept.length + ": dropped " + droppedComponents + " component, " + droppedPair + " paired-grade, " + droppedDuplicate + " duplicate-option, renamed " + renamed + ", unresolved " + unresolved);
if (WRITE) {
  fs.writeFileSync(path, [toCsv(header), ...kept.map((r) => toCsv(r))].join("\n") + "\n");
  console.log("written");
}