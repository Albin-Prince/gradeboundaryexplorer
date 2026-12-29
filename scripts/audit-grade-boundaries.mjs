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
const WRITE_GAPS = process.argv.includes("--gaps-csv");
const gapRows = [];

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
          // Check every grade the tier is allowed to award, not just "some"
          // boundary. Foundation is 5-1; Higher starts at 9 and includes at
          // least 9-4 (some boards also award 3 and below); Overall is the
          // full ladder. Missing grades must fail rather than disappear.
          if (tier === "Foundation") {
            const missing = ladder.slice(-5).filter((grade) => boundaries[grade] == null);
            if (missing.length)
              errors.push(
                label + " " + year + ": missing Foundation grade(s) " + missing.join(", "),
              );
            const above = ladder
              .slice(0, Math.max(0, ladder.length - 5))
              .filter((grade) => boundaries[grade] != null);
            if (above.length)
              errors.push(
                label + " " + year + ": Foundation has grade(s) above 5: " + above.join(", "),
              );
          } else {
            const required = tier === "Higher" ? ["9", "8", "7", "6", "5", "4"] : ladder;
            const missing = required.filter((grade) => boundaries[grade] == null);
            if (missing.length)
              errors.push(
                label + " " + year + ": missing " + tier + " grade(s) " + missing.join(", "),
              );
            const expectedPresent = ladder.slice(0, present.length);
            if (present.some((grade, i) => grade !== expectedPresent[i]))
              errors.push(
                label + " " + year + ": grade ladder has a gap (" + present.join(", ") + ")",
              );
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
          const routePresent = ladder.filter((grade) => boundaries[grade] != null);
          if (routePresent.length === 0) {
            errors.push(routeLabel + " " + year + ": every grade is empty");
            continue;
          }
          if (option.tier === "Foundation") {
            const missing = ladder.slice(-5).filter((grade) => boundaries[grade] == null);
            if (missing.length)
              errors.push(
                routeLabel + " " + year + ": missing Foundation grade(s) " + missing.join(", "),
              );
          } else {
            const required = option.tier === "Higher" ? ["9", "8", "7", "6", "5", "4"] : ladder;
            const missing = required.filter((grade) => boundaries[grade] == null);
            if (missing.length)
              errors.push(
                routeLabel +
                  " " +
                  year +
                  ": missing " +
                  option.tier +
                  " grade(s) " +
                  missing.join(", "),
              );
            const expectedPresent = ladder.slice(0, routePresent.length);
            if (routePresent.some((grade, i) => grade !== expectedPresent[i]))
              errors.push(
                routeLabel +
                  " " +
                  year +
                  ": grade ladder has a gap (" +
                  routePresent.join(", ") +
                  ")",
              );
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

/* ------------------------------------------------ paper and coverage audit */

// Grade boundaries and past papers are separate datasets. This section joins
// them: every boundary subject/tier must have its papers (or a documented
// exception), every paper must have QP + MS + ER (or a documented exception),
// and every documented exception must be specific enough to fail closed when a
// new gap appears.
const EXCEPTIONS_PATH = path.join(ROOT, "src/data/paper-exceptions.json");
const MISSING_RESOURCES_PATH = path.join(ROOT, "src/data/missing-paper-resources.json");
const REASONS = new Set([
  "not published by the board",
  "outside bundled boundary dataset scope",
  "not a paper row",
  "component code changed",
  "option not offered",
]);
const GRADE_FIELDS = [
  ["qp", "question paper"],
  ["ms", "mark scheme"],
  ["er", "examiner report"],
];

function normName(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

// Boundary subject -> paper page subject where the names differ. A null target
// means the boundary subject has no paper page at all.
const PAPER_ALIAS = {
  "AL|AQA|D&T: Fashion and Textiles": "Design and Technology",
  "AL|AQA|D&T: Product Design": "Design and Technology",
  "AL|AQA|Drama and Theatre": "Drama",
  "AL|Edexcel|Biology A (Salters Nuffield)": "Biology",
  "AL|Edexcel|Biology B": "Biology",
  "AL|Edexcel|Economics A": "Economics",
  "AL|Edexcel|Design and Technology": "Product Design",
  "AL|Edexcel|English Language & Literature": "English Language and Literature",
  "AL|OCR|Law (H415)": "Law",
  "AL|OCR|Law (H418)": "Law",
};
for (const name of [
  "Art and Design (3D Design)",
  "Art and Design (Art, Craft and Design)",
  "Art and Design (Fine Art)",
  "Art and Design (Graphic Communication)",
  "Art and Design (Photography)",
  "Art and Design (Textile Design)",
]) {
  PAPER_ALIAS["AL|Edexcel|" + name] = "Art & Design";
}

function resolvePaperSubject(level, board, subject, paperNames) {
  const key = `${level}|${board}|${subject}`;
  if (Object.prototype.hasOwnProperty.call(PAPER_ALIAS, key)) return PAPER_ALIAS[key];
  if (paperNames.includes(subject)) return subject;
  const n = normName(subject);
  const match = paperNames.find((name) => normName(name) === n);
  if (!match) return undefined;
  const parentheticals = (value) =>
    (String(value).match(/\([^)]*\)/g) ?? []).map((part) => normName(part)).filter(Boolean);
  const subjectCodes = parentheticals(subject);
  const matchCodes = parentheticals(match);
  if (subjectCodes.length && matchCodes.length && subjectCodes.join("|") !== matchCodes.join("|")) {
    return undefined;
  }
  return match;
}

function loadPaperData() {
  const gcse = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/papers.json"), "utf8"));
  const al = { AQA: {}, Edexcel: {}, OCR: {} };
  const indexPath = path.join(ROOT, "src/data/a-level-papers-index.json");
  const index = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  for (const [board, boardIndex] of Object.entries(index.boards ?? {})) {
    for (const item of boardIndex.subjects ?? []) {
      const file = path.join(ROOT, "public/data/a-level", board.toLowerCase(), item.slug + ".json");
      if (!fs.existsSync(file)) {
        errors.push("coverage: missing A-Level paper page " + file);
        continue;
      }
      const page = JSON.parse(fs.readFileSync(file, "utf8"));
      al[board][page.subject] = {
        ...page,
        papers: (page.series ?? []).map((series) => ({
          id: series.id,
          label: series.label,
          year: series.year,
          month: series.month,
          papers: series.papers ?? [],
        })),
      };
    }
  }
  return { GCSE: gcse, AL: al };
}

if (!fs.existsSync(EXCEPTIONS_PATH)) {
  errors.push("exceptions: missing src/data/paper-exceptions.json");
} else if (!fs.existsSync(MISSING_RESOURCES_PATH)) {
  errors.push("exceptions: missing src/data/missing-paper-resources.json");
} else {
  const exceptions = JSON.parse(fs.readFileSync(EXCEPTIONS_PATH, "utf8"));
  const missingResources = JSON.parse(fs.readFileSync(MISSING_RESOURCES_PATH, "utf8"));
  const paperData = loadPaperData();
  const gcseBoundaries = JSON.parse(
    fs.readFileSync(path.join(ROOT, "src/data/gcse.json"), "utf8"),
  ).GCSE;
  const alBoundaries = JSON.parse(
    fs.readFileSync(path.join(ROOT, "src/data/a-level.json"), "utf8"),
  );

  const prepareRegex = (rule, field, kind) => {
    if (rule[field] == null) return null;
    if (typeof rule[field] !== "string")
      return { bad: `exceptions: ${kind} rule ${rule.id}: ${field} must be a string` };
    try {
      return new RegExp(rule[field]);
    } catch (error) {
      return { bad: `exceptions: ${kind} rule ${rule.id}: bad ${field} regex (${error.message})` };
    }
  };
  const prepareRule = (rule, kind) => {
    if (!rule.id || typeof rule.id !== "string") {
      errors.push(`exceptions: ${kind} rule without an id`);
      return null;
    }
    if (!REASONS.has(rule.reason)) {
      errors.push(`exceptions: ${rule.id}: unknown reason ${JSON.stringify(rule.reason)}`);
    }
    if (!rule.note || typeof rule.note !== "string") {
      errors.push(`exceptions: ${rule.id}: missing note`);
    }
    if (rule.docs != null) {
      if (
        !Array.isArray(rule.docs) ||
        rule.docs.length === 0 ||
        rule.docs.some((doc) => !["qp", "ms", "er"].includes(doc))
      )
        errors.push(`exceptions: ${rule.id}: invalid docs list`);
    }
    if (rule.level != null && rule.level !== "*" && !["GCSE", "AL"].includes(rule.level))
      errors.push(`exceptions: ${rule.id}: invalid level ${JSON.stringify(rule.level)}`);
    if (rule.board != null && rule.board !== "*" && !["AQA", "Edexcel", "OCR"].includes(rule.board))
      errors.push(`exceptions: ${rule.id}: invalid board ${JSON.stringify(rule.board)}`);
    const fields =
      kind === "coverage"
        ? ["boundarySubject", "paperSubject", "year", "tier"]
        : kind === "component"
          ? ["boundarySubject", "paperSubject", "year", "tier", "code"]
          : ["subject", "series", "year", "code", "label"];
    const compiled = {};
    for (const field of fields) {
      const value = prepareRegex(rule, field, kind);
      if (value?.bad) {
        errors.push(value.bad);
        return null;
      }
      if (value) compiled[field] = value;
    }
    return { rule, compiled };
  };
  const paperRules = (exceptions.paperRules ?? [])
    .map((rule) => prepareRule(rule, "paper"))
    .filter(Boolean);
  const coverageRules = (exceptions.coverageRules ?? [])
    .map((rule) => prepareRule(rule, "coverage"))
    .filter(Boolean);
  const componentRules = (exceptions.componentRules ?? [])
    .map((rule) => prepareRule(rule, "component"))
    .filter(Boolean);
  const seenIds = new Set();
  for (const { rule } of [...paperRules, ...coverageRules, ...componentRules]) {
    if (seenIds.has(rule.id)) errors.push(`exceptions: duplicate rule id ${rule.id}`);
    seenIds.add(rule.id);
  }

  const matchRule = (rule, compiled, ctx, fields) => {
    if (rule.level !== "*" && rule.level !== ctx.level) return false;
    if (rule.board !== "*" && rule.board !== ctx.board) return false;
    if (rule.docs && !rule.docs.includes(ctx.doc)) return false;
    for (const field of fields) {
      const regex = compiled[field];
      if (regex && !regex.test(ctx[field] ?? "")) return false;
    }
    return true;
  };
  const paperRuleMatch = (ctx) =>
    paperRules.find(({ rule, compiled }) =>
      matchRule(rule, compiled, ctx, ["subject", "series", "year", "code", "label"]),
    );
  const coverageRuleMatch = (ctx) =>
    coverageRules.find(
      ({ rule, compiled }) =>
        rule.kind === ctx.kind &&
        matchRule(rule, compiled, ctx, ["boundarySubject", "paperSubject", "year", "tier"]),
    );
  const componentRuleMatch = (ctx) =>
    componentRules.find(({ rule, compiled }) =>
      matchRule(rule, compiled, ctx, ["boundarySubject", "paperSubject", "year", "tier", "code"]),
    );

  const declaredMissing = new Map();
  for (const item of exceptions.missingSubjects ?? []) {
    const key = `${item.level}|${item.board}|${item.subject}`;
    if (declaredMissing.has(key)) errors.push("exceptions: duplicate missing subject " + key);
    if (!REASONS.has(item.reason))
      errors.push("exceptions: missing subject " + key + " has bad reason");
    if (!item.note) errors.push("exceptions: missing subject " + key + " has no note");
    declaredMissing.set(key, item);
    const resource = missingResources[item.board]?.[item.subject];
    if (!resource) {
      errors.push(
        "exceptions: missing subject " +
          item.level +
          " " +
          item.board +
          " " +
          item.subject +
          " has no missing-paper-resources.json entry",
      );
    } else if (!resource.note) {
      errors.push(
        "exceptions: missing-paper-resources entry without a note for " +
          item.board +
          " " +
          item.subject,
      );
    }
  }
  for (const [board, subjects] of Object.entries(missingResources)) {
    for (const subject of Object.keys(subjects)) {
      if (!declaredMissing.has(`GCSE|${board}|${subject}`)) {
        errors.push(
          "exceptions: missing-paper-resources.json has an undeclared entry " +
            board +
            " " +
            subject,
        );
      }
    }
  }
  const declaredPaperOnly = new Map();
  for (const item of exceptions.paperOnlySubjects ?? []) {
    const key = `${item.level}|${item.board}|${item.subject}`;
    if (declaredPaperOnly.has(key)) errors.push("exceptions: duplicate paper-only subject " + key);
    if (!item.note) errors.push("exceptions: paper-only subject " + key + " has no note");
    declaredPaperOnly.set(key, item);
  }

  // Join boundary subjects to paper pages.
  const mappedPairs = [];
  const mappedPaperKeys = new Set();
  for (const [level, boundaryData] of [
    ["GCSE", gcseBoundaries],
    ["AL", alBoundaries],
  ]) {
    for (const board of Object.keys(boundaryData)) {
      const paperNames = Object.keys(paperData[level][board] ?? {});
      for (const subject of Object.keys(boundaryData[board])) {
        if (declaredMissing.has(`${level}|${board}|${subject}`)) continue;
        const target = resolvePaperSubject(level, board, subject, paperNames);
        if (target === null) {
          if (!declaredMissing.has(`${level}|${board}|${subject}`))
            errors.push(
              `coverage: boundary subject without papers and no exception: ${level} ${board} ${subject}`,
            );
          continue;
        }
        if (target === undefined) {
          errors.push(
            `coverage: boundary subject has no matching paper page: ${level} ${board} ${subject}`,
          );
          continue;
        }
        mappedPairs.push({ level, board, boundary: subject, paper: target });
        mappedPaperKeys.add(`${level}|${board}|${target}`);
      }
    }
  }
  for (const [level, subjectsByBoard] of Object.entries(paperData)) {
    for (const [board, subjects] of Object.entries(subjectsByBoard)) {
      for (const subject of Object.keys(subjects)) {
        const key = `${level}|${board}|${subject}`;
        if (!mappedPaperKeys.has(key) && !declaredPaperOnly.has(key)) {
          errors.push(
            `coverage: paper subject has no boundary table and no exception: ${level} ${board} ${subject}`,
          );
        }
      }
    }
  }
  for (const [key, item] of declaredPaperOnly) {
    const [level, board, subject] = key.split("|");
    if (!paperData[level]?.[board]?.[subject]) {
      errors.push("exceptions: paper-only subject does not exist in papers: " + key);
    }
  }
  for (const [key] of declaredMissing) {
    const [level, board, subject] = key.split("|");
    if (!gcseBoundaries[board]?.[subject] && !alBoundaries[board]?.[subject]) {
      errors.push("exceptions: missing subject does not exist in boundaries: " + key);
    }
  }

  // Check every missing QP/MS/ER on every paper.
  const docCounts = { present: 0, missing: 0, exempt: 0, unmatched: 0 };
  const exemptReasons = new Map();
  const unmatchedGaps = [];
  const checkPaper = (level, board, subject, series, paper) => {
    for (const [field, fieldName] of GRADE_FIELDS) {
      if (paper[field]) {
        docCounts.present += 1;
        continue;
      }
      docCounts.missing += 1;
      const ctx = {
        level,
        board,
        subject,
        series: series.label,
        year: String(series.year ?? ""),
        code: String(paper.code ?? ""),
        label: String(paper.label ?? ""),
        doc: field,
      };
      const match = paperRuleMatch(ctx);
      if (match) {
        docCounts.exempt += 1;
        exemptReasons.set(match.rule.id, (exemptReasons.get(match.rule.id) ?? 0) + 1);
        gapRows.push({
          gap_type: "document",
          level,
          board,
          boundary_subject: "",
          paper_subject: subject,
          year: ctx.year,
          series: ctx.series,
          tier: "",
          paper_code: ctx.code,
          paper_label: ctx.label,
          document: field,
          rule_id: match.rule.id,
          reason: match.rule.reason,
          note: match.rule.note ?? "",
        });
      } else {
        docCounts.unmatched += 1;
        unmatchedGaps.push(
          `paper gap: ${level} ${board} ${subject} ${series.label} ${paper.code ?? ""} ${paper.label ?? ""} missing ${fieldName}`,
        );
      }
    }
  };
  for (const [board, subjects] of Object.entries(paperData.GCSE)) {
    for (const [subject, entry] of Object.entries(subjects)) {
      for (const series of entry.papers ?? []) {
        for (const paper of series.papers ?? []) checkPaper("GCSE", board, subject, series, paper);
      }
    }
  }
  for (const [board, subjects] of Object.entries(paperData.AL)) {
    for (const [subject, entry] of Object.entries(subjects)) {
      for (const series of entry.papers ?? []) {
        for (const paper of series.papers ?? []) checkPaper("AL", board, subject, series, paper);
      }
    }
  }
  for (const gap of unmatchedGaps.slice(0, 60)) errors.push(gap);
  if (unmatchedGaps.length > 60)
    errors.push(`paper gap: ... and ${unmatchedGaps.length - 60} more unmatched missing documents`);

  // Check boundary series/tiers against June paper series.
  const rowTier = (paper, boundaryTiers) => {
    if (boundaryTiers.length === 1) return boundaryTiers[0];
    const code = String(paper.code ?? "");
    const text = code + " " + String(paper.label ?? "");
    if (/\bfoundation\b/i.test(text)) return "Foundation";
    if (/\bhigher\b/i.test(text)) return "Higher";
    if (/f$/i.test(code)) return "Foundation";
    if (/h$/i.test(code)) return "Higher";
    if (boundaryTiers.includes("Overall")) return "Overall";
    return null;
  };
  const coverageCounts = { exempt: 0, unmatched: 0 };
  const coverageReasons = new Map();
  const checkCoverageIssue = (ctx) => {
    const match = coverageRuleMatch(ctx);
    if (match) {
      coverageCounts.exempt += 1;
      coverageReasons.set(match.rule.id, (coverageReasons.get(match.rule.id) ?? 0) + 1);
      gapRows.push({
        gap_type: "coverage",
        level: ctx.level,
        board: ctx.board,
        boundary_subject: ctx.boundarySubject,
        paper_subject: ctx.paperSubject,
        year: ctx.year,
        series: "",
        tier: ctx.tier ?? "",
        paper_code: "",
        paper_label: "",
        document: "",
        rule_id: match.rule.id,
        reason: match.rule.reason,
        note: match.rule.note ?? "",
      });
    } else {
      coverageCounts.unmatched += 1;
      errors.push("coverage: " + ctx.message);
    }
  };
  for (const { level, board, boundary, paper } of mappedPairs) {
    const boundaryEntry = boundaryDataFor(level, board, boundary);
    const paperEntry = paperData[level][board][paper];
    const boundaryTiers = boundaryEntry.tiers ?? [];
    const rows = [];
    for (const series of paperEntry.papers ?? []) {
      for (const paperRow of series.papers ?? []) {
        rows.push({ series, paper: paperRow, tier: rowTier(paperRow, boundaryTiers) });
      }
    }
    const juneByYear = new Map();
    for (const row of rows) {
      const text = String(row.series.month || row.series.label || "");
      if (!/^jun/i.test(text)) continue;
      const year = Number(row.series.year);
      if (!Number.isFinite(year)) continue;
      if (!juneByYear.has(year)) juneByYear.set(year, new Set());
      if (row.tier) juneByYear.get(year).add(row.tier);
    }
    const boundaryYears = new Set();
    for (const tier of boundaryTiers) {
      for (const year of Object.keys(boundaryEntry.years?.[tier] ?? {}))
        boundaryYears.add(Number(year));
    }
    for (const year of [...boundaryYears].sort((a, b) => a - b)) {
      const context = {
        level,
        board,
        boundarySubject: boundary,
        paperSubject: paper,
        year: String(year),
        tier: "",
      };
      if (!juneByYear.has(year)) {
        checkCoverageIssue({
          ...context,
          kind: "boundaryNoPapers",
          message: `${level} ${board} ${boundary} -> ${paper}: boundary ${year} has no June paper series`,
        });
        continue;
      }
      for (const tier of boundaryTiers) {
        if (!juneByYear.get(year).has(tier)) {
          checkCoverageIssue({
            ...context,
            tier,
            kind: "tierNoPapers",
            message: `${level} ${board} ${boundary} (${tier}) -> ${paper}: boundary ${year} has no ${tier} paper component`,
          });
        }
      }
    }
    for (const [year, tiers] of [...juneByYear].sort((a, b) => a[0] - b[0])) {
      if (year > 2025) continue; // 2026 covered by the board-publication rule
      for (const tier of tiers) {
        if (!boundaryTiers.includes(tier)) continue;
        if (!boundaryEntry.years?.[tier]?.[String(year)]) {
          checkCoverageIssue({
            level,
            board,
            boundarySubject: boundary,
            paperSubject: paper,
            year: String(year),
            tier,
            kind: "papersNoBoundary",
            message: `${level} ${board} ${boundary} (${tier}) -> ${paper}: June ${year} papers have no boundary`,
          });
        }
      }
    }
  }

  // Check core exam components. For each tier, take the components present in
  // the three most recent June series that have boundaries, then require those
  // same components in older boundary series. Non-paper rows and non-exam
  // components (NEA, speaking, endorsement, practical) are excluded. Any
  // missing component fails unless a narrow component rule explains it.
  const componentCounts = { exempt: 0, unmatched: 0 };
  const componentRuleUsage = new Map();
  const isNonPaperRow = (level, board, subject, series, paper) =>
    ["qp", "ms", "er"].some(
      (doc) =>
        paperRuleMatch({
          level,
          board,
          subject,
          series: series.label,
          year: String(series.year ?? ""),
          code: String(paper.code ?? ""),
          label: String(paper.label ?? ""),
          doc,
        })?.rule.reason === "not a paper row",
    );
  const isNonExamComponent = (level, board, subject, series, paper) =>
    !paper.qp &&
    ["qp", "ms"].some((doc) => {
      const match = paperRuleMatch({
        level,
        board,
        subject,
        series: series.label,
        year: String(series.year ?? ""),
        code: String(paper.code ?? ""),
        label: String(paper.label ?? ""),
        doc,
      });
      return (
        match &&
        /nea|speaking|endorsement|practical|spoken|portfolio|coursework|non-exam/i.test(
          match.rule.id + " " + match.rule.note,
        )
      );
    });
  for (const { level, board, boundary, paper } of mappedPairs) {
    const boundaryEntry = boundaryDataFor(level, board, boundary);
    const paperEntry = paperData[level][board][paper];
    const boundaryTiers = boundaryEntry.tiers ?? [];
    const boundaryYears = new Set();
    for (const tier of boundaryTiers) {
      for (const year of Object.keys(boundaryEntry.years?.[tier] ?? {}))
        boundaryYears.add(Number(year));
    }
    const byYear = new Map();
    for (const series of paperEntry.papers ?? []) {
      const text = String(series.month || series.label || "");
      if (!/^jun/i.test(text)) continue;
      const year = Number(series.year);
      if (!Number.isFinite(year) || year > 2025 || !boundaryYears.has(year)) continue;
      for (const paperRow of series.papers ?? []) {
        if (isNonPaperRow(level, board, paper, series, paperRow)) continue;
        if (isNonExamComponent(level, board, paper, series, paperRow)) continue;
        const tier = rowTier(paperRow, boundaryTiers);
        if (!tier || !boundaryTiers.includes(tier)) continue;
        if (!byYear.has(year)) byYear.set(year, new Map());
        if (!byYear.get(year).has(tier)) byYear.get(year).set(tier, new Set());
        byYear
          .get(year)
          .get(tier)
          .add(String(paperRow.code ?? ""));
      }
    }
    for (const tier of boundaryTiers) {
      const sets = [...byYear.entries()]
        .filter(([, tiers]) => tiers.has(tier))
        .sort((a, b) => b[0] - a[0]);
      if (sets.length < 3) continue;
      const recent = sets.slice(0, 3).map(([, tiers]) => tiers.get(tier));
      const expected = [...recent[0]].filter((code) => recent[1].has(code) && recent[2].has(code));
      for (const [year, tiers] of sets) {
        const codes = tiers.get(tier);
        for (const code of expected) {
          if (codes.has(code)) continue;
          const ctx = {
            level,
            board,
            boundarySubject: boundary,
            paperSubject: paper,
            year: String(year),
            tier,
            code,
          };
          const match = componentRuleMatch(ctx);
          if (match) {
            componentCounts.exempt += 1;
            componentRuleUsage.set(match.rule.id, (componentRuleUsage.get(match.rule.id) ?? 0) + 1);
            gapRows.push({
              gap_type: "component",
              level,
              board,
              boundary_subject: boundary,
              paper_subject: paper,
              year: String(year),
              series: "",
              tier,
              paper_code: code,
              paper_label: "",
              document: "",
              rule_id: match.rule.id,
              reason: match.rule.reason,
              note: match.rule.note ?? "",
            });
          } else {
            componentCounts.unmatched += 1;
            errors.push(
              `component gap: ${level} ${board} ${boundary} -> ${paper} (${tier}) June ${year} is missing component ${code}`,
            );
          }
        }
      }
    }
  }

  // Combined Science double awards publish paired grades (9-9 to 1-1), which
  // do not fit the single-grade GCSE schema. They live in their own dataset;
  // validate them here so missing tiers, years, grades or bad ladders fail.
  const DOUBLE_AWARD_YEARS = ["2018", "2019", "2022", "2023", "2024", "2025", "2026"];
  const doublePath = path.join(ROOT, "src/data/double-award-grades.json");
  let pairedCount = 0;
  let pairedTierSeries = 0;
  if (!fs.existsSync(doublePath)) {
    errors.push("double-award: missing src/data/double-award-grades.json");
  } else {
    const doubleAward = JSON.parse(fs.readFileSync(doublePath, "utf8"));
    const PAIR_GRADES = doubleAward.grade_order;
    if (!Array.isArray(PAIR_GRADES) || PAIR_GRADES.length !== 17) {
      errors.push("double-award: grade_order must list all 17 paired grades");
    }
    if (JSON.stringify(doubleAward.tiers) !== JSON.stringify(["Foundation", "Higher"])) {
      errors.push("double-award: tiers must be Foundation and Higher");
    }
    const pairGrades = Array.isArray(PAIR_GRADES) ? PAIR_GRADES : [];
    const paired = doubleAward.boards ?? {};
    const pairKeys = new Set(pairGrades);
    for (const entry of exceptions.paperOnlySubjects ?? []) {
      const subject = paired[entry.board]?.[entry.subject];
      if (!subject) {
        errors.push(`double-award: missing paired boundaries for ${entry.board} ${entry.subject}`);
        continue;
      }
      pairedCount += 1;
      for (const tierName of ["Foundation", "Higher"]) {
        const tier = subject.tiers?.[tierName];
        if (!tier) {
          errors.push(`double-award: ${entry.board} ${entry.subject} missing ${tierName} tier`);
          continue;
        }
        const max = Number(tier.max_mark);
        if (!Number.isFinite(max) || max <= 0) {
          errors.push(`double-award: ${entry.board} ${entry.subject} ${tierName} bad max mark`);
          continue;
        }
        const years = Object.keys(tier.years ?? {});
        for (const year of DOUBLE_AWARD_YEARS) {
          const ladder = tier.years?.[year];
          if (!ladder) {
            errors.push(
              `double-award: ${entry.board} ${entry.subject} ${tierName} missing ${year}`,
            );
            continue;
          }
          pairedTierSeries += 1;
          const keys = Object.keys(ladder);
          const badKey = keys.find((key) => !pairKeys.has(key));
          if (badKey) {
            errors.push(
              `double-award: ${entry.board} ${entry.subject} ${tierName} ${year} bad grade ${badKey}`,
            );
            continue;
          }
          const required =
            tierName === "Foundation"
              ? pairGrades.slice(8)
              : year === "2018"
                ? pairGrades.slice(0, 13)
                : pairGrades.slice(0, 12);
          const missingGrade = required.find((grade) => !keys.includes(grade));
          if (missingGrade) {
            errors.push(
              `double-award: ${entry.board} ${entry.subject} ${tierName} ${year} missing grade ${missingGrade}`,
            );
          }
          const extraGrade = keys.find((grade) => !required.includes(grade));
          if (extraGrade) {
            errors.push(
              `double-award: ${entry.board} ${entry.subject} ${tierName} ${year} grade ${extraGrade} outside tier ladder`,
            );
          }
          const ordered = pairGrades.filter((grade) => keys.includes(grade));
          let previous = Infinity;
          for (const grade of ordered) {
            const value = ladder[grade];
            if (!Number.isInteger(value) || value < 0 || value > max) {
              errors.push(
                `double-award: ${entry.board} ${entry.subject} ${tierName} ${year} ${grade}=${value} invalid`,
              );
            }
            if (value > previous) {
              errors.push(
                `double-award: ${entry.board} ${entry.subject} ${tierName} ${year} not descending at ${grade}`,
              );
            }
            previous = value;
          }
        }
        const extraYear = years.find((year) => !DOUBLE_AWARD_YEARS.includes(year));
        if (extraYear) {
          errors.push(
            `double-award: ${entry.board} ${entry.subject} ${tierName} unexpected year ${extraYear}`,
          );
        }
      }
    }
    for (const [board, subjects] of Object.entries(paired)) {
      for (const subject of Object.keys(subjects ?? {})) {
        if (
          !(exceptions.paperOnlySubjects ?? []).some(
            (e) => e.board === board && e.subject === subject,
          )
        ) {
          errors.push(`double-award: unexpected subject ${board} ${subject}`);
        }
      }
    }
  }

  console.log(
    `papers: ${docCounts.present.toLocaleString("en-GB")} documents present, ` +
      `${docCounts.missing} missing (${docCounts.exempt} covered by exceptions, ${docCounts.unmatched} unmatched)`,
  );
  console.log(
    `coverage: ${mappedPairs.length} boundary/paper subject pairs, ` +
      `${coverageCounts.exempt} documented exceptions, ${coverageCounts.unmatched} unmatched`,
  );
  console.log(
    `components: ${componentCounts.exempt} missing-component exceptions, ${componentCounts.unmatched} unmatched`,
  );
  console.log(
    `double-award: ${pairedCount} subjects, ${pairedTierSeries} tier-series paired-grade ladders validated`,
  );
  console.log(
    `exceptions: ${declaredMissing.size} missing subjects, ${declaredPaperOnly.size} paper-only subjects, ` +
      `${paperRules.length} paper rules, ${coverageRules.length} coverage rules, ${componentRules.length} component rules`,
  );
  // Language materials (audio, transcript, speaking packs, teacher scripts) are
  // separate link fields on language paper rows. Validate every URL is official
  // board HTTPS and open directly, and require the material exception files.
  const MATERIAL_FIELDS = [
    "audio",
    "audioExtra",
    "audioExtraAlt",
    "transcript",
    "speaking",
    "script",
  ];
  const MATERIAL_LEVEL_HOSTS = [
    /(^|\.)aqa\.org\.uk$/i,
    /(^|\.)ocr\.org\.uk$/i,
    /(^|\.)pearson\.com$/i,
  ];
  const officialMaterialUrl = (url) => {
    if (typeof url !== "string" || !url || url.length > 1000) return false;
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "https:" || parsed.username || parsed.password) return false;
      if (/\/secure\//i.test(parsed.pathname)) return false;
      if (!/\.(mp3|m4a|wav|pdf|zip)$/i.test(parsed.pathname)) return false;
      const host = parsed.hostname.toLowerCase();
      if (host === "cdn.sanity.io") return parsed.pathname.startsWith("/files/p28bar15/");
      return MATERIAL_LEVEL_HOSTS.some((pattern) => pattern.test(host));
    } catch {
      return false;
    }
  };
  const materialCounts = {
    audio: 0,
    audioExtra: 0,
    audioExtraAlt: 0,
    transcript: 0,
    speaking: 0,
    script: 0,
    series: 0,
  };
  const checkMaterials = (level, board, subject, papers) => {
    for (const series of papers ?? []) {
      for (const item of series.seriesMaterials ?? []) {
        if (!item || typeof item.label !== "string" || !item.label.trim()) {
          errors.push(
            `materials: ${level} ${board} ${subject} ${series.label ?? ""} has a series material without a label`,
          );
          continue;
        }
        if (!officialMaterialUrl(item.url)) {
          errors.push(
            `materials: ${level} ${board} ${subject} ${series.label ?? ""} has an invalid series material link (${item.label})`,
          );
          continue;
        }
        materialCounts.series += 1;
      }
      for (const row of series.papers ?? []) {
        for (const field of MATERIAL_FIELDS) {
          const value = row[field];
          if (!value) continue;
          if (!officialMaterialUrl(value)) {
            errors.push(
              `materials: ${level} ${board} ${subject} ${series.label ?? ""} ${row.code ?? ""} has an invalid ${field} link`,
            );
            continue;
          }
          materialCounts[field] += 1;
        }
      }
    }
  };
  for (const [board, subjects] of Object.entries(paperData.GCSE)) {
    for (const [subject, entry] of Object.entries(subjects)) {
      checkMaterials("GCSE", board, subject, entry.papers);
    }
  }
  for (const [board, subjects] of Object.entries(paperData.AL)) {
    for (const [subject, entry] of Object.entries(subjects)) {
      checkMaterials("AL", board, subject, entry.papers);
    }
  }
  let documentedMaterials = 0;
  for (const rel of [
    "src/data/materials-exceptions-gcse.json",
    "src/data/materials-exceptions-alevel.json",
  ]) {
    const file = path.join(ROOT, rel);
    if (!fs.existsSync(file)) {
      errors.push(`materials: missing ${rel}`);
      continue;
    }
    try {
      const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
      const list = Array.isArray(parsed) ? parsed : parsed.exceptions;
      if (!Array.isArray(list)) {
        errors.push(`materials: ${rel} must list exceptions`);
        continue;
      }
      for (const item of list) {
        documentedMaterials += 1;
        if (!item.reason || !item.note) {
          errors.push(`materials: ${rel} entry without reason or note`);
        }
        if (
          item.reason !== "not published by the board" &&
          item.reason !== "outside bundled paper series scope"
        ) {
          errors.push(`materials: ${rel} has bad reason: ${item.reason ?? ""}`);
        }
      }
    } catch {
      errors.push(`materials: ${rel} is not valid JSON`);
    }
  }
  console.log(
    `language materials: ${materialCounts.audio} audio, ${materialCounts.audioExtra} extra-time audio, ${materialCounts.audioExtraAlt} alternate extra-time audio, ${materialCounts.transcript} transcripts, ` +
      `${materialCounts.speaking} speaking packs, ${materialCounts.script} teacher scripts, ${materialCounts.series} series bundles; ` +
      `${documentedMaterials} documented exceptions`,
  );

  if (WRITE_GAPS) writeGapsCsv(gapRows, declaredMissing, declaredPaperOnly);
}

function boundaryDataFor(level, board, subject) {
  const file = level === "GCSE" ? "src/data/gcse.json" : "src/data/a-level.json";
  const cache = (boundaryDataFor.cache ??= new Map());
  let data = cache.get(file);
  if (!data) {
    data = JSON.parse(fs.readFileSync(path.join(ROOT, file), "utf8"));
    cache.set(file, data);
  }
  return level === "GCSE" ? data.GCSE[board][subject] : data[board][subject];
}

function writeGapsCsv(gapRows, declaredMissing, declaredPaperOnly) {
  for (const key of [...declaredMissing.keys()].sort()) {
    const [level, board, subject] = key.split("|");
    const item = declaredMissing.get(key);
    gapRows.push({
      gap_type: "missing_subject",
      level,
      board,
      boundary_subject: subject,
      paper_subject: "",
      year: "",
      series: "",
      tier: "",
      paper_code: "",
      paper_label: "",
      document: "",
      rule_id: "",
      reason: item.reason,
      note: item.note,
    });
  }
  for (const key of [...declaredPaperOnly.keys()].sort()) {
    const [level, board, subject] = key.split("|");
    const item = declaredPaperOnly.get(key);
    gapRows.push({
      gap_type: "paper_only_subject",
      level,
      board,
      boundary_subject: "",
      paper_subject: subject,
      year: "",
      series: "",
      tier: "",
      paper_code: "",
      paper_label: "",
      document: "",
      rule_id: "",
      reason: item.reason ?? "",
      note: item.note,
    });
  }
  const order = ["document", "coverage", "component", "missing_subject", "paper_only_subject"];
  gapRows.sort(
    (a, b) =>
      order.indexOf(a.gap_type) - order.indexOf(b.gap_type) ||
      [
        a.level,
        a.board,
        a.paper_subject || a.boundary_subject,
        a.year,
        a.series,
        a.tier,
        a.paper_code,
        a.document,
      ]
        .join("\u0000")
        .localeCompare(
          [
            b.level,
            b.board,
            b.paper_subject || b.boundary_subject,
            b.year,
            b.series,
            b.tier,
            b.paper_code,
            b.document,
          ].join("\u0000"),
        ),
  );
  const columns = [
    "gap_type",
    "level",
    "board",
    "boundary_subject",
    "paper_subject",
    "year",
    "series",
    "tier",
    "paper_code",
    "paper_label",
    "document",
    "rule_id",
    "reason",
    "note",
  ];
  const cell = (value) => {
    const text = String(value ?? "");
    return /[",\r\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
  };
  const lines = [columns.join(",")];
  for (const row of gapRows) lines.push(columns.map((column) => cell(row[column])).join(","));
  fs.writeFileSync(path.join(ROOT, "docs/remaining-gaps.csv"), lines.join("\n") + "\n");
  console.log(`wrote docs/remaining-gaps.csv (${gapRows.length} rows)`);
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
