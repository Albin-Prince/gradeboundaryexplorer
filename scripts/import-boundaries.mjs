#!/usr/bin/env node
/**
 * Build src/data/gcse.json from the verified GCSE grade-boundary CSV.
 *
 * Source: data/grade-boundaries-gcse.csv - every row extracted from official
 * AQA / Edexcel / OCR grade-boundary PDFs (June series only).
 *
 * Usage: node scripts/import-boundaries.mjs
 *
 * Rules encoded here (each of these fixed a real, shipped data bug):
 *  - boundaries are aligned to the tier: Foundation rows only carry 5..1;
 *  - rows are grouped per specification code, never per display name, so two
 *    specs that share a name (Geography A / B) cannot overwrite each other;
 *  - OCR "Option components" rows are complementary (one covers 9-3, another
 *    5-1) and are merged per grade, not treated as competing rows;
 *  - exam boards publish many rows per subject when options exist (History,
 *    RE, Edexcel RS/DT). Every labelled route is kept under the subject in
 *    the options map; the subject ladder is a published route near the middle
 *    of the range and the set is flagged in meta; Edexcel History's 2022
 *    History A/B routes belong to 1HI0 and stay under History;
 *  - every written row is validated (descending, within max mark).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "data", "grade-boundaries-gcse.csv");
const OUT = path.join(ROOT, "src", "data", "gcse.json");
const META = path.join(ROOT, "src", "data", "gcse-meta.json");

const BOARDS = { AQA: "AQA", Edexcel: "Edexcel", OCR: "OCR" };
const GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];
const TIER_NAMES = { F: "Foundation", H: "Higher" };
const MAX_VARIANTS = 6;

const SUBJECT_NAMES = {
  Maths: "Mathematics",
  PE: "Physical Education",
  RE: "Religious Studies",
  DT: "Design & Technology",
  Art: "Art & Design",
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch !== "\r") {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => r.length > 1 && r.some((c) => c.trim() !== ""));
}

function titleCase(value) {
  const small = new Set(["and", "of", "the", "in", "to", "for", "with"]);
  let index = 0;
  return value
    .toLowerCase()
    .replace(/[a-z][a-z'#.&/-]*/g, (word) => {
      const position = index;
      index += 1;
      if (position > 0 && small.has(word)) return word;
      return word.replace(/^[a-z]/, (ch) => ch.toUpperCase());
    })
    .replace(/\s+/g, " ")
    .trim();
}

function cleanTitle(title, board = "") {
  let value = title.trim();
  value = value.replace(/^GCSE\s+/i, "");
  // A past parse ate the F that was glued to the code ("8585FOOD ...").
  value = value.replace(/^OOD\s+/i, "FOOD ");
  value = value.replace(/\s*-\s*J\d{3}\b.*$/i, "");
  value = value.replace(/\s*-\s*All options?\s*$/i, "");
  value = value.replace(/\s*-\s*Option components?.*$/i, "");
  value = value.replace(/\s*-\s*(Foundation|Higher)(\s+Tier)?:?.*$/i, "");
  value = value.replace(/\s*-\s*[FH]\b.*$/, "");
  value = value.replace(/\s+TIER\s+[FH]\b/gi, "");
  value = value.replace(/\s*\((Foundation|Higher)\)\s*$/i, "");
  value = value.replace(/\s+(OPTION|OPT)\s+[A-Z0-9]{1,3}\b(\s*\([^)]*\))?$/i, "");
  // AQA numbers its History routes ("HISTORY AA"); Edexcel lettered specs
  // ("History A") are real specification names and must keep the letter.
  if (board === "AQA") value = value.replace(/^HISTORY\s+[A-Z0-9]{1,3}$/i, "History");
  value = value.replace(/\s+/g, " ").trim();
  if (value.length === 0) return titleCase(title);
  return titleCase(value)
    .replace(/\band\b/g, "&")
    .replace(/Design & Technology/i, "Design & Technology")
    .replace(/\s+/g, " ")
    .trim();
}

function optionLabel(title) {
  const option = title.match(/OPTION\s+([A-Z0-9]{1,3})\b/);
  if (option) return option[1];
  const opt = title.match(/\bOPT\s+([A-Z0-9]{1,3})\b/);
  if (opt) return opt[1];
  const history = title.match(/^HISTORY\s+([A-Z0-9]{1,3})\b/);
  if (history) return history[1];
  return null;
}

function mode(values) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) || 0) + 1);
  let best = null;
  let bestCount = -1;
  for (const [value, count] of counts) {
    if (count > bestCount || (count === bestCount && value > best)) {
      best = value;
      bestCount = count;
    }
  }
  return best;
}

// Pick an actual published option row rather than mixing per-grade modes:
// a per-grade mode can easily produce a non-monotonic ladder because the modal
// option differs between grades. Sorting by the top boundary and taking the
// median keeps the numbers exactly as the board published them.
function representativeBoundaries(rows) {
  const sorted = [...rows].sort((a, b) => {
    for (const grade of GRADES) {
      const av = a.boundaries[grade];
      const bv = b.boundaries[grade];
      if (av === bv) continue;
      if (av === null) return 1;
      if (bv === null) return -1;
      return bv - av;
    }
    return 0;
  });
  const chosen = sorted[Math.floor(sorted.length / 2)];
  const boundaries = { ...chosen.boundaries };
  return boundaries;
}

function enforceDescending(boundaries, label) {
  let previous = Infinity;
  for (const grade of GRADES) {
    const value = boundaries[grade];
    if (value === null || value === undefined) continue;
    if (value > previous) {
      warnings.push(
        "clamped non-monotonic aggregate: " +
          label +
          " grade " +
          grade +
          " " +
          value +
          " -> " +
          previous,
      );
      boundaries[grade] = previous;
    }
    previous = boundaries[grade];
  }
  return boundaries;
}

function inferTier(cells, row, board) {
  const fromColumn = TIER_NAMES[cells.tier] || null;
  if (fromColumn) return fromColumn;
  const title = row.title;
  if (/foundation/i.test(title)) return "Foundation";
  if (/higher/i.test(title)) return "Higher";
  if (/\s-\sF$/.test(title) || /\s-\sF\s/.test(title)) return "Foundation";
  if (/\s-\sH$/.test(title) || /\s-\sH\s/.test(title)) return "Higher";
  if (board === "OCR") {
    const hasTop = row.boundaries["9"] !== null || row.boundaries["8"] !== null;
    const hasBottom = row.boundaries["1"] !== null;
    if (hasTop) return "Higher";
    if (hasBottom) return "Foundation";
  }
  return "Overall";
}

const raw = parseCsv(fs.readFileSync(SRC, "utf8"));
const header = raw[0].map((h) => h.trim());
const index = (name) => header.indexOf(name);
const col = {
  board: index("Board"),
  subject: index("Subject"),
  code: index("Code"),
  title: index("Title"),
  tier: index("Tier"),
  series: index("Series"),
  maxMark: index("Max Mark"),
  option: index("Option"),
};
const gradeCols = GRADES.map((g) => index("Grade " + g));

const warnings = [];
const retotalled = [];
const rows = [];
let skippedNovember = 0;
let skippedOther = 0;

for (const cells of raw.slice(1)) {
  const series = cells[col.series] || "";
  const match = series.match(/^June\s+(\d{4})$/);
  if (!match) {
    if (series.startsWith("November")) skippedNovember += 1;
    else skippedOther += 1;
    continue;
  }
  const board = BOARDS[cells[col.board]];
  const maxMark = Number(cells[col.maxMark]);
  const code = (cells[col.code] || "").trim();
  const title = (cells[col.title] || "").trim();
  if (!board || !code || !Number.isFinite(maxMark) || maxMark <= 0) {
    warnings.push("skipped malformed row: " + cells.join("|"));
    continue;
  }
  const boundaries = {};
  gradeCols.forEach((gradeCol, position) => {
    const cell = (cells[gradeCol] || "").trim();
    const label = GRADES[position];
    if (cell === "") {
      boundaries[label] = null;
    } else {
      const value = Number(cell);
      if (Number.isFinite(value)) boundaries[label] = value;
      else {
        warnings.push("non-numeric boundary: " + code + " " + label + "=" + cell);
        boundaries[label] = null;
      }
    }
  });
  const isHistory2022Route = board === "Edexcel" && (code === "1HIA" || code === "1HIB");
  rows.push({
    board,
    code,
    family: isHistory2022Route ? "1HI0" : code.replace(/^(\d{4})[FH]$/, "$1"),
    subject: isHistory2022Route
      ? "History"
      : SUBJECT_NAMES[cells[col.subject]] || titleCase(cells[col.subject] || ""),
    title: isHistory2022Route ? "History" : title,
    year: match[1],
    maxMark,
    tier: inferTier({ tier: cells[col.tier] }, { title, boundaries }, board),
    // The explicit column wins; older CSVs that predate it fall back to the title.
    option: col.option >= 0 ? (cells[col.option] || "").trim().toUpperCase() : "",
    boundaries,
  });
}

// Tier comes from the column when present, otherwise from the title, otherwise
// (OCR only) from the shape of the row. It is resolved while reading the row so
// nothing can drift out of sync with the CSV.
// Every series keeps the total its own document printed. Rescaling one series
// onto another total would publish numbers the board never printed, and the
// boards re-total qualifications for real reasons (reduced summer 2022 papers,
// OCR History A moving from 160 to 210 marks in 2023, the 120-mark Art
// portfolio in 2022). The per-series totals are recorded in yearMax below and
// labelled in the table ("2022 out of 124").

// Display name per specification family (consistent across years).
const OCR_ART_NAMES = {
  J170: "Art, Craft & Design",
  J171: "Fine Art",
  J172: "Graphic Communication",
  J173: "Photography",
  J174: "Textile Design",
  J175: "3D Design",
  J176: "Critical & Contextual Studies",
};

const names = new Map();
for (const row of rows) {
  const key = row.board + "::" + row.family;
  if (names.has(key)) continue;
  // Edexcel History titles end with the route ("History (10, 2A & 30)") and the
  // MFL titles carry the tier plus papers ("French (Foundation) (1F 2F 3F 4F)");
  // the display name must not inherit whichever row happened to come first.
  const routeyTitle =
    Boolean(row.option) ||
    /history/i.test(row.subject) ||
    (row.board === "Edexcel" && /^(French|German|Spanish)$/.test(row.subject));
  // Strip only the final bracketed group (the route or paper combination):
  // Edexcel prints "Religious Studies A (Short Course) (1A & 2C)" and the
  // qualification name "(Short Course)" must survive.
  const title = routeyTitle ? row.title.replace(/\s*\([^()]+\)\s*$/, "").trim() : row.title;
  names.set(key, { subject: row.subject, title: title || row.title, code: row.family });
}
// Two specifications can share a display title (OCR Art, for example). Suffix
// the specification code so neither one silently overwrites the other.
const titleUse = new Map();
for (const [key, value] of names) {
  const board = key.split("::")[0];
  value.base = cleanTitle(value.title, value.board || key.split("::")[0]);
  const unique = board + "::" + value.base;
  titleUse.set(unique, (titleUse.get(unique) || 0) + 1);
}
for (const [key, value] of names) {
  const board = key.split("::")[0];
  value.board = board;
  if (titleUse.get(board + "::" + value.base) > 1) {
    if (value.base === "Art & Design" && OCR_ART_NAMES[value.code])
      value.base = "Art & Design: " + OCR_ART_NAMES[value.code];
    else value.base = value.base + " (" + value.code + ")";
  }
}

const datasets = new Map();
const aggregated = [];
const maxMarks = new Map();

function addEntry(board, subject, tier, year, maxMark, boundaries) {
  const subjectKey = board + "::" + subject;
  if (!datasets.has(subjectKey)) {
    datasets.set(subjectKey, { board, subject, tiers: [], max_mark: {}, years: {} });
  }
  const entry = datasets.get(subjectKey);
  if (!entry.tiers.includes(tier)) entry.tiers.push(tier);
  const markKey = subjectKey + "::" + tier;
  const previous = maxMarks.get(markKey);
  // A change of total is a published fact for this series, not a parse error:
  // the year keeps its own total and the table labels it.
  if (previous !== undefined && previous !== maxMark) {
    retotalled.push(
      board + " " + subject + " " + tier + ": " + previous + " -> " + maxMark + " (" + year + ")",
    );
  }
  maxMarks.set(markKey, Math.max(previous || 0, maxMark));
  entry.max_mark[tier] = maxMarks.get(markKey);
  entry.years[tier] = entry.years[tier] || {};
  entry.years[tier][year] = boundaries;
  // A few specifications were re-totalled between series (OCR History A moved
  // from 160 to 210 marks in 2023). Record each series' own total so the site
  // can label the year instead of quietly pretending one total covers all.
  entry.yearMax = entry.yearMax || {};
  entry.yearMax[tier] = entry.yearMax[tier] || {};
  entry.yearMax[tier][year] = maxMark;
}

// Large option sets (History and RE) keep one published route as the subject
// ladder and park every other published route here, so the site can offer a
// route picker instead of pretending the subject has a single boundary set.
function addOption(board, subject, label, tier, year, maxMark, boundaries) {
  const entry = datasets.get(board + "::" + subject);
  if (!entry) return;
  entry.options = entry.options || {};
  const option =
    entry.options[label] || (entry.options[label] = { tier, max_mark: maxMark, years: {} });
  option.tier = tier;
  option.max_mark = Math.max(option.max_mark || 0, maxMark);
  option.years[year] = boundaries;
}

const groups = new Map();
for (const row of rows) {
  const key = [row.board, row.family, row.tier, row.year].join("::");
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(row);
}

for (const [key, group] of groups) {
  const [board, family, tier, year] = key.split("::");
  const baseName =
    names.get(board + "::" + family).base || names.get(board + "::" + family).subject;

  // Dedupe identical rows. Route-heavy subjects (more labels than the variant
  // limit) and fully labelled groups keep every route even when two routes
  // share a boundary ladder - OCR prints BA and AA with the same numbers in
  // some series, and AQA RS prints two identical routes in 2019. Unlabelled
  // repeats collapse to one ladder.
  const groupLabelled = group.map((row) => ({
    row,
    label: row.option || optionLabel(row.title) || "",
  }));
  const groupLabels = new Set(groupLabelled.map((item) => item.label).filter(Boolean));
  const allLabelled = groupLabelled.every((item) => item.label);
  const keepEveryRoute = allLabelled || groupLabels.size > MAX_VARIANTS;
  const unique = new Map();
  for (const item of groupLabelled) {
    const signature = JSON.stringify(
      keepEveryRoute ? [item.label, item.row.boundaries] : item.row.boundaries,
    );
    if (!unique.has(signature)) unique.set(signature, item.row);
  }
  const deduped = [...unique.values()];
  const labelled = deduped.map((row) => ({ row, label: row.option || optionLabel(row.title) }));
  const labels = new Set(labelled.map((item) => item.label).filter(Boolean));
  const boundaries = enforceDescending(
    representativeBoundaries(deduped),
    board + " " + baseName + " " + tier + " " + year,
  );
  addEntry(board, baseName, tier, year, deduped[0].maxMark, boundaries);
  // Every labelled route is published under the subject, not split into thin
  // one-series variants: a route set can change between series (AQA RS B,
  // English Literature 2022, Edexcel History 2022) and the subject must keep
  // one continuous year list.
  if (deduped.length > 1 && allLabelled && labels.size > 1) {
    for (const item of labelled) {
      addOption(board, baseName, item.label, tier, year, item.row.maxMark, item.row.boundaries);
    }
    aggregated.push({ board, subject: baseName, year, tier, options: labels.size });
  } else if (deduped.length > 1) {
    aggregated.push({ board, subject: baseName, year, tier, rows: deduped.length });
  }
}

const dataset = { GCSE: {} };
const subjects = [...datasets.values()].sort((a, b) => a.subject.localeCompare(b.subject));
const nameUse = new Map();
for (const entry of subjects) {
  const key = entry.board + "::" + entry.subject;
  nameUse.set(key, (nameUse.get(key) || 0) + 1);
}

// Only publish per-year totals when a specification actually changed total;
// otherwise the tier's max_mark already answers the question.
function mixedTotals(yearMax) {
  for (const tier of Object.keys(yearMax ?? {})) {
    const values = new Set(Object.values(yearMax[tier]));
    if (values.size > 1) return true;
  }
  return false;
}

for (const entry of subjects) {
  dataset.GCSE[entry.board] = dataset.GCSE[entry.board] || {};
  dataset.GCSE[entry.board][entry.subject] = {
    tiers: entry.tiers,
    max_mark: entry.max_mark,
    years: entry.years,
    ...(mixedTotals(entry.yearMax) ? { year_max: entry.yearMax } : {}),
    ...(entry.options ? { options: entry.options } : {}),
  };
}

const errors = [];
let subjectYears = 0;
for (const [board, subjectMap] of Object.entries(dataset.GCSE)) {
  for (const [subject, entry] of Object.entries(subjectMap)) {
    for (const tier of entry.tiers) {
      for (const [year, boundaries] of Object.entries(entry.years[tier])) {
        subjectYears += 1;
        let previous = Infinity;
        for (const grade of GRADES) {
          const value = boundaries[grade];
          if (value === null || value === undefined) continue;
          if (value > entry.max_mark[tier]) {
            errors.push(
              "above max: " +
                board +
                " " +
                subject +
                " " +
                tier +
                " " +
                year +
                " " +
                grade +
                "=" +
                value +
                " > " +
                entry.max_mark[tier],
            );
          }
          if (value > previous) {
            errors.push(
              "not descending: " +
                board +
                " " +
                subject +
                " " +
                tier +
                " " +
                year +
                " grade " +
                grade,
            );
          }
          previous = value;
        }
      }
    }
  }
}

fs.writeFileSync(OUT, JSON.stringify(dataset, null, 0) + "\n");
const boards = Object.keys(dataset.GCSE).sort();
const allYears = new Set();
for (const board of boards) {
  for (const entry of Object.values(dataset.GCSE[board])) {
    for (const tier of entry.tiers)
      Object.keys(entry.years[tier]).forEach((y) => allYears.add(Number(y)));
  }
}
const meta = {
  source: "data/grade-boundaries-gcse.csv",
  provenance:
    "Official AQA, Edexcel and OCR grade-boundary PDFs (June series only). Rebuild with: npm run data:build",
  boards,
  years: [...allYears].sort((a, b) => a - b),
  subjects: Object.values(dataset.GCSE).reduce((n, m) => n + Object.keys(m).length, 0),
  subjectYears,
  optionAggregates: aggregated.slice(0, 40),
  optionAggregateSubjects: [
    ...new Set(aggregated.map((item) => item.board + "::" + item.subject)),
  ].sort(),
  skipped: { novemberSeries: skippedNovember, otherSeries: skippedOther },
  retotalled: retotalled.slice(0, 60),
  warnings: warnings.slice(0, 40),
  errors,
};
fs.writeFileSync(META, JSON.stringify(meta, null, 2) + "\n");

console.log("boards:", boards.join(", "));
console.log("subjects:", meta.subjects, "subject-years:", subjectYears);
console.log("years:", meta.years.join(", "));
if (retotalled.length)
  console.log("re-totalled series:", retotalled.length, "-", retotalled.slice(0, 3).join(" | "));
if (warnings.length)
  console.log("warnings:", warnings.length, "-", warnings.slice(0, 4).join(" | "));
if (errors.length) {
  console.error("VALIDATION ERRORS:", errors.length);
  errors.slice(0, 10).forEach((e) => console.error("  " + e));
  process.exit(1);
}
console.log("ok ->", path.relative(ROOT, OUT));
