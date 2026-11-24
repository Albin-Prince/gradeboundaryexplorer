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
