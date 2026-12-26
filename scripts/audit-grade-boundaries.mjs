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
  {
    qual: "GCSE",
    file: "src/data/gcse.json",
    ladder: ["9", "8", "7", "6", "5", "4", "3", "2", "1"],
  },
  { qual: "A-Level", file: "src/data/a-level.json", ladder: ["A*", "A", "B", "C", "D", "E"] },
];
const MIN_SERIES = 3;

const errors = [];
const warnings = [];
const report = [];

// The CSV is the source of truth for the bundled datasets, so the option column
// is checked here as well: a row without a stable option label would silently
// collapse two published routes into one boundary ladder.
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
        errors.push(
          "CSV: row has " +
            cells.length +
            " fields, expected " +
            header.length +
            " — " +
            cells.slice(0, 3).join(" "),
        );
        continue;
      }
      const seriesLabel = (cells[seriesCol] || "").trim();
      if (!/^(June|November) \d{4}$/.test(seriesLabel)) {
        errors.push(
          "CSV: bad series " + JSON.stringify(seriesLabel) + " in " + cells[0] + " " + cells[2],
        );
      }
      const tierLabel = (cells[tierCol] || "").trim();
      if (!TIER_LABELS.has(tierLabel)) {
        errors.push(
          "CSV: bad tier " + JSON.stringify(tierLabel) + " in " + cells[0] + " " + cells[2],
        );
      }
      const option = (cells[optionCol] || "").trim().toUpperCase();
      if (option) {
        labelled += 1;
        if (!/^[A-Z0-9][A-Z0-9 &,()]{0,19}$/.test(option))
          errors.push("CSV: odd option label " + option + " in " + cells[0] + " " + cells[2]);
      }
      // The bundled dataset is June-only: the builder skips November rows, so
      // their complementary option-component rows are not boundary conflicts.
      if (seriesLabel.startsWith("June ")) {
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
    }
    if (labelled === 0) warnings.push("CSV: Option column is empty");
    if (unlabelledDuplicates > 0) {
      warnings.push(
        "CSV: " +
          unlabelledDuplicates +
          " rows share a code without an option label (legacy series)",
      );
    }
    console.log("CSV rows with an option label: " + labelled);
  }
}

// A-Level rows are also checked from the CSV source of truth: exact header,
// June series, descending numeric ladders within the max mark, a real source
// URL, and no two different ladders sharing one code/option in a series.
const aLevelCsvPath = path.join(ROOT, "data", "grade-boundaries-alevel.csv");
if (!fs.existsSync(aLevelCsvPath)) {
  errors.push("CSV: missing data/grade-boundaries-alevel.csv");
} else {
  const table = parseCsv(fs.readFileSync(aLevelCsvPath, "utf8"));
  const header = table[0].map((h) => h.trim());
  const expected = [
    "Board",
    "Subject",
    "Code",
    "Title",
    "Series",
    "Max Mark",
    "Grade A*",
    "Grade A",
    "Grade B",
    "Grade C",
    "Grade D",
    "Grade E",
    "Option",
    "Source",
  ];
  if (header.length !== expected.length || header.some((h, i) => h !== expected[i])) {
    errors.push("CSV: unexpected A-Level header: " + header.join(","));
  } else {
    const seen = new Map();
    const codeOwner = new Map();
    let labelled = 0;
    for (const cells of table.slice(1)) {
      if (cells.length < 6 || !cells[0].trim()) continue;
      if (cells.length !== header.length) {
        errors.push(
          "CSV: A-Level row has " +
            cells.length +
            " fields, expected " +
            header.length +
            " — " +
            cells.slice(0, 3).join(" "),
        );
        continue;
      }
      const [board, subject, code, , series, maxText] = cells;
      const option = (cells[12] || "").trim();
      const source = (cells[13] || "").trim();
      // One subject + option key cannot come from two specifications (OCR Law
      // H415 2019 vs H418 2022+ must be separate subjects).
      const ownerKey = [board, subject, option].join("|");
      const owner = codeOwner.get(ownerKey);
      if (owner !== undefined && owner !== code) {
        errors.push(
          "CSV: " +
            board +
            " " +
            subject +
            " mixes specification codes " +
            owner +
            " and " +
            code +
            " for one option",
        );
      }
      codeOwner.set(ownerKey, code);
      if (!/^June \d{4}$/.test(series))
        errors.push(
          "CSV: bad A-Level series " + JSON.stringify(series) + " in " + board + " " + code,
        );
      const max = Number(maxText);
      if (!Number.isFinite(max) || max <= 0) {
        errors.push("CSV: bad A-Level max mark in " + board + " " + code + " " + series);
        continue;
      }
      const values = cells.slice(6, 12).map((v) => (v.trim() === "" ? null : Number(v)));
      if (values.every((v) => v == null)) {
        errors.push("CSV: A-Level row has no boundaries: " + board + " " + code + " " + series);
        continue;
      }
      if (values.some((v) => v != null && (!Number.isFinite(v) || v < 0 || v > max))) {
        errors.push(
          "CSV: A-Level boundary outside max mark in " + board + " " + code + " " + series,
        );
      }
      const present = values.filter((v) => v != null);
      if (present.some((v, i) => i > 0 && v > present[i - 1])) {
        errors.push(
          "CSV: A-Level boundaries not descending in " + board + " " + code + " " + series,
        );
      }
      if (option) {
        labelled += 1;
        if (cells[12] !== option || option.length > 120) {
          errors.push(
            "CSV: odd A-Level option label " +
              JSON.stringify(cells[12]) +
              " in " +
              board +
              " " +
              code,
          );
        }
      }
      if (!/^https:\/\//.test(source))
        errors.push("CSV: missing A-Level source URL in " + board + " " + code + " " + series);
      const key = [board, series, code, option].join("|");
      const signature = values.join(",");
      const previous = seen.get(key);
      if (previous !== undefined && previous !== signature) {
        errors.push("CSV: two A-Level boundaries for " + key.replace(/\|/g, " "));
      }
      seen.set(key, signature);
    }
    if (labelled === 0) warnings.push("CSV: A-Level Option column is empty");
    console.log("A-Level CSV rows with an option label: " + labelled);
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
  // Specs that rolled over to a new code keep the same base name ("French"
  // for 1FR0/1FR1, "Computer Science" for 8520/8525). Their short individual
  // coverage is by design, not a gap in the data.
  const baseName = (subject) => subject.replace(/\s*\([^()]*\)\s*$/, "").trim();
  const familyCounts = new Map();
  for (const board of boardNames) {
    for (const subject of Object.keys(boards[board])) {
      const key = board + "::" + baseName(subject);
      familyCounts.set(key, (familyCounts.get(key) ?? 0) + 1);
    }
  }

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
        const tierYearMax = entry.year_max?.[tier] ?? {};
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
          const seriesMax = tierYearMax[year] ?? maxMark;
          if (typeof seriesMax !== "number" || !Number.isFinite(seriesMax) || seriesMax <= 0) {
            errors.push(label + " " + year + ": invalid year max mark " + String(seriesMax));
          }
          let previous = Infinity;
          for (const grade of ladder) {
            const value = boundaries[grade];
            if (value == null) continue;
            if (typeof value !== "number" || value < 0) {
              errors.push(
                label + " " + year + " grade " + grade + ": invalid value " + String(value),
              );
              continue;
            }
            if (typeof seriesMax === "number" && value > seriesMax) {
              errors.push(
                label +
                  " " +
                  year +
                  " grade " +
                  grade +
                  ": " +
                  value +
                  " exceeds max mark " +
                  seriesMax,
              );
            }
            if (value > previous) {
              errors.push(
                label +
                  " " +
                  year +
                  " grade " +
                  grade +
                  ": " +
                  value +
                  " is above the grade before it (" +
                  previous +
                  ")",
              );
            }
            previous = value;
          }
        }
        const rolledOver = (familyCounts.get(board + "::" + baseName(subject)) ?? 0) > 1;
        if (gradedSeries < MIN_SERIES && !rolledOver) {
          warnings.push(
            label + ": only " + gradedSeries + " series (needs " + MIN_SERIES + " to project)",
          );
        }
      }
      // Published routes (options) carry their own max mark and must obey the
      // same descending-ladder rules as the subject ladder.
      for (const [route, option] of Object.entries(entry.options ?? {})) {
        const routeLabel = qual + " " + board + " " + subject + " route " + route;
        const routeMax = option?.max_mark;
        const routeYearMax = option?.year_max ?? {};
        if (typeof routeMax !== "number" || !Number.isFinite(routeMax) || routeMax <= 0) {
          errors.push(routeLabel + ": invalid max mark " + String(routeMax));
        }
        if (
          !option?.years ||
          typeof option.years !== "object" ||
          Object.keys(option.years).length === 0
        ) {
          errors.push(routeLabel + ": no series");
          continue;
        }
        for (const [year, boundaries] of Object.entries(option.years)) {
          if (!boundaries || typeof boundaries !== "object") {
            errors.push(routeLabel + " " + year + ": missing boundaries");
            continue;
          }
          const seriesMax = routeYearMax[year] ?? routeMax;
          if (typeof seriesMax !== "number" || !Number.isFinite(seriesMax) || seriesMax <= 0) {
            errors.push(routeLabel + " " + year + ": invalid year max mark " + String(seriesMax));
          }
          let previous = Infinity;
          for (const grade of ladder) {
            const value = boundaries[grade];
            if (value == null) continue;
            if (typeof value !== "number" || value < 0) {
              errors.push(
                routeLabel + " " + year + " grade " + grade + ": invalid value " + String(value),
              );
              continue;
            }
            if (typeof seriesMax === "number" && value > seriesMax) {
              errors.push(
                routeLabel +
                  " " +
                  year +
                  " grade " +
                  grade +
                  ": " +
                  value +
                  " exceeds max mark " +
                  seriesMax,
              );
            }
            if (value > previous) {
              errors.push(
                routeLabel +
                  " " +
                  year +
                  " grade " +
                  grade +
                  ": " +
                  value +
                  " is above the grade before it (" +
                  previous +
                  ")",
              );
            }
            previous = value;
          }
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
      "boards " +
      String(item.boards).padStart(2) +
      "  subjects " +
      String(item.subjects).padStart(3) +
      "  series " +
      String(item.series).padStart(4) +
      "  years " +
      item.years.join(", "),
  );
}

const metaPath = path.join(ROOT, "src/data/gcse-meta.json");
if (fs.existsSync(metaPath)) {
  const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
  if (meta.errors?.length) {
    for (const error of meta.errors) errors.push("gcse-meta: " + error);
  }
  console.log(
    "gcse-meta: " +
      meta.boards.join("/") +
      ", option-varying subjects " +
      (meta.optionAggregateSubjects?.length ?? 0),
  );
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
