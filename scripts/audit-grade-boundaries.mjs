#!/usr/bin/env node
/**
 * Validate the bundled grade-boundary datasets.
 *
 *   node scripts/audit-grade-boundaries.mjs
 *
 * Checks, per qualification / board / subject / tier:
 *  - max mark is a positive number;
 *  - every series carries at least one boundary;
 *  - boundaries are non-negative, never above the max mark, and strictly
 *    aligned with the published grade ladder (9..1 for GCSE, A*..E for A-Level);
 *  - the grade ladder itself descends (top grade first).
 *
 * Warnings (not failures) are reported for thin coverage, because a subject
 * with fewer than three series simply cannot be projected.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATASETS = [
  { qual: "GCSE", file: "src/data/gcse.json", ladder: ["9", "8", "7", "6", "5", "4", "3", "2", "1"] },
  { qual: "A-Level", file: "src/data/a-level.json", ladder: ["A*", "A", "B", "C", "D", "E"] },
];
const MIN_SERIES = 3;

const errors = [];
const warnings = [];
const report = [];

// The CSV is the source of truth for the bundled datasets, so the option column
// is checked here as well: a row without a stable option label would silently
// collapse two published routes into one boundary ladder.
function parseCsv(text) { const rows=[];let row=[];let f="";let q=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(q){if(ch==='"'){if(text[i+1]==='"'){f+='"';i++;}else q=false;}else f+=ch;}
    else if(ch==='"')q=true; else if(ch===","){row.push(f);f="";}
    else if(ch==="\n"){row.push(f);rows.push(row);row=[];f="";}else if(ch!=="\r")f+=ch;}
  if(f||row.length){row.push(f);rows.push(row);} return rows; }

const csvPath = path.join(ROOT, "data", "grade-boundaries-gcse.csv");
if (!fs.existsSync(csvPath)) {
  errors.push("CSV: missing data/grade-boundaries-gcse.csv");
} else {
  const table = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const header = table[0].map((h) => h.trim());
  const optionCol = header.indexOf("Option");
  const seriesCol = header.indexOf("Series");
  const tierCol = header.indexOf("Tier");
  // A title containing a comma without quotes shifts every later column: the
  // tier becomes part of the title and the series becomes "none", so the row is
  // silently dropped and the subject loses a series. Check the shape up front.
  const TIER_LABELS = new Set(["none", "F", "H", "Foundation", "Higher"]);
  if (optionCol < 0) errors.push("CSV: missing Option column");
  else {
    const seen = new Map();
    let labelled = 0;
    let unlabelledDuplicates = 0;
    for (const cells of table.slice(1)) {
      if (cells.length < 6 || !cells[0].trim()) continue;
      if (cells.length !== header.length) {
        errors.push("CSV: row has " + cells.length + " fields, expected " + header.length + " — " + cells.slice(0, 3).join(" "));
        continue;
      }
      const seriesLabel = (cells[seriesCol] || "").trim();
      if (!/^(June|November) \d{4}$/.test(seriesLabel)) {
        errors.push("CSV: bad series " + JSON.stringify(seriesLabel) + " in " + cells[0] + " " + cells[2]);
      }
      const tierLabel = (cells[tierCol] || "").trim();
      if (!TIER_LABELS.has(tierLabel)) {
        errors.push("CSV: bad tier " + JSON.stringify(tierLabel) + " in " + cells[0] + " " + cells[2]);
      }
      const option = (cells[optionCol] || "").trim().toUpperCase();
      if (option) {
        labelled += 1;
        if (!/^[A-Z0-9][A-Z0-9 &,()]{0,19}$/.test(option)) errors.push("CSV: odd option label " + option + " in " + cells[0] + " " + cells[2]);
      }
      const key = [cells[0], cells[5], cells[2], cells[4], option].join("|");
      const signature = cells.slice(7, 16).join(",");
      const previous = seen.get(key);
      if (previous !== undefined && previous !== signature) {
        // With an option label this is a real contradiction; without one the
        // rows are routes we cannot name (legacy Edexcel June 2018), which the
        // builder has to aggregate.
        if (option) errors.push("CSV: two boundaries for " + key.replace(/\|/g, " "));
        else unlabelledDuplicates += 1;
      }
      seen.set(key, signature);
    }
    if (labelled === 0) warnings.push("CSV: Option column is empty");
    if (unlabelledDuplicates > 0) {
      warnings.push("CSV: " + unlabelledDuplicates + " rows share a code without an option label (legacy series)");
    }
    console.log("CSV rows with an option label: " + labelled);
  }
}

for (const { qual, file, ladder } of DATASETS) {
  const fullPath = path.join(ROOT, file);
  if (!fs.existsSync(fullPath)) {
    errors.push(qual + ": missing " + file);
    continue;
  }
  const raw = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  const boards = raw[qual] ?? raw;
  const boardNames = Object.keys(boards).sort();
  let subjects = 0;
  let series = 0;
  const years = new Set();

  for (const board of boardNames) {
    const subjectMap = boards[board];
    for (const subject of Object.keys(subjectMap).sort()) {
      subjects += 1;
      const entry = subjectMap[subject];
      const tiers = entry?.tiers;
      if (!Array.isArray(tiers) || tiers.length === 0) {
        errors.push(qual + " " + board + " " + subject + ": no tiers");
        continue;
      }
      if (new Set(tiers).size !== tiers.length) {
        errors.push(qual + " " + board + " " + subject + ": duplicate tier names");
      }
      for (const tier of tiers) {
        const maxMark = entry.max_mark?.[tier];
        const byYear = entry.years?.[tier];
        const label = qual + " " + board + " " + subject + " (" + tier + ")";
        if (typeof maxMark !== "number" || !Number.isFinite(maxMark) || maxMark <= 0) {
          errors.push(label + ": invalid max mark " + String(maxMark));
        }
        if (!byYear || typeof byYear !== "object" || Object.keys(byYear).length === 0) {
          errors.push(label + ": no series");
          continue;
        }
        let gradedSeries = 0;
        for (const [year, boundaries] of Object.entries(byYear)) {
          series += 1;
          years.add(year);
          if (!/^\d{4}$/.test(year)) errors.push(label + ": bad series key " + year);
          if (!boundaries || typeof boundaries !== "object") {
            errors.push(label + " " + year + ": missing boundaries");
            continue;
          }
          const present = ladder.filter((grade) => boundaries[grade] != null);
          if (present.length === 0) {
            errors.push(label + " " + year + ": every grade is empty");
            continue;
          }
          gradedSeries += 1;
          let previous = Infinity;
          for (const grade of ladder) {
            const value = boundaries[grade];
            if (value == null) continue;
            if (typeof value !== "number" || value < 0) {
              errors.push(label + " " + year + " grade " + grade + ": invalid value " + String(value));
              continue;
            }
            if (maxMark && value > maxMark) {
              errors.push(label + " " + year + " grade " + grade + ": " + value + " exceeds max mark " + maxMark);
            }
            if (value > previous) {
              errors.push(label + " " + year + " grade " + grade + ": " + value + " is above the grade before it (" + previous + ")");
            }
            previous = value;
          }
        }
        if (gradedSeries < MIN_SERIES) {
          warnings.push(label + ": only " + gradedSeries + " series (needs " + MIN_SERIES + " to project)");
        }
      }
    }
  }

  report.push({
    qual,
    boards: boardNames.length,
    subjects,
    series,
    years: [...years].map(Number).sort((a, b) => a - b),
  });
}

for (const item of report) {
  console.log(
    item.qual.padEnd(8) +
      "boards " + String(item.boards).padStart(2) +
      "  subjects " + String(item.subjects).padStart(3) +
      "  series " + String(item.series).padStart(4) +
      "  years " + item.years.join(", "),
  );
}

const metaPath = path.join(ROOT, "src/data/gcse-meta.json");
if (fs.existsSync(metaPath)) {
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  if (meta.errors?.length) {
    for (const error of meta.errors) errors.push("gcse-meta: " + error);
  }
  console.log("gcse-meta: " + meta.boards.join("/") + ", option-varying subjects " + (meta.optionAggregateSubjects?.length ?? 0));
}

if (warnings.length > 0) {
  console.log("\nWARNINGS (" + warnings.length + ")");
  for (const warning of warnings.slice(0, 20)) console.log("  - " + warning);
  if (warnings.length > 20) console.log("  ... " + (warnings.length - 20) + " more");
}

if (errors.length > 0) {
  console.error("\nERRORS (" + errors.length + ")");
  for (const error of errors.slice(0, 40)) console.error("  - " + error);
  if (errors.length > 40) console.error("  ... " + (errors.length - 40) + " more");
  process.exit(1);
}

console.log("\nAll boundary datasets valid.");
