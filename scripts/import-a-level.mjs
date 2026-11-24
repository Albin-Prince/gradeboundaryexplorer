#!/usr/bin/env node
/**
 * Build src/data/a-level.json from the legacy curated files.
 *
 * A-Level has no official-PDF pipeline yet: data/legacy/explorer.json holds AQA
 * A-Level (2019, 2022-2025) and data/legacy/board-2019.json holds the 2019
 * Edexcel / OCR series.
 * This script merges them into one A-Level-only file and drops the unused
 * GCSE halves, which are now covered by the verified GCSE pipeline.
 *
 * Usage: node scripts/import-a-level.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const EXPLORER = path.join(ROOT, "data", "legacy", "explorer.json");
const BOARD_2019 = path.join(ROOT, "data", "legacy", "board-2019.json");
const OUT = path.join(ROOT, "src", "data", "a-level.json");

const dataset = {};
const warnings = [];

function mergeInto(target, source) {
  for (const [board, subjects] of Object.entries(source)) {
    target[board] = target[board] || {};
    for (const [subject, data] of Object.entries(subjects)) {
      const existing = target[board][subject];
      if (!existing) {
        target[board][subject] = data;
        continue;
      }
      existing.tiers = [...new Set([...existing.tiers, ...data.tiers])];
      for (const [tier, years] of Object.entries(data.years)) {
        existing.years[tier] = existing.years[tier] || {};
        for (const [year, boundaries] of Object.entries(years)) {
          if (existing.years[tier][year]) warnings.push("duplicate " + board + " " + subject + " " + tier + " " + year + " (kept existing)");
          else existing.years[tier][year] = boundaries;
        }
      }
      existing.max_mark = { ...data.max_mark, ...existing.max_mark };
    }
  }
}

mergeInto(dataset, JSON.parse(fs.readFileSync(EXPLORER, "utf8"))["A-Level"] || {});
mergeInto(dataset, JSON.parse(fs.readFileSync(BOARD_2019, "utf8"))["A-Level"] || {});

const boards = Object.keys(dataset).sort();
const years = new Set();
let subjects = 0;
let rows = 0;
for (const board of boards) {
  for (const entry of Object.values(dataset[board])) {
    subjects += 1;
    for (const [tier, byYear] of Object.entries(entry.years)) {
      rows += Object.keys(byYear).length;
      for (const year of Object.keys(byYear)) years.add(Number(year));
    }
  }
}

fs.writeFileSync(OUT, JSON.stringify(dataset, null, 0) + "\n");
console.log("boards:", boards.join(", "));
console.log("subjects:", subjects, "subject-years:", rows);
console.log("years:", [...years].sort((a, b) => a - b).join(", "));
if (warnings.length) console.log("warnings:", warnings.length, warnings.slice(0, 5).join(" | "));
console.log("ok ->", path.relative(ROOT, OUT));
