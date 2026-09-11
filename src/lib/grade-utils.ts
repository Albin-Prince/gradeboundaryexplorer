import DATA_RAW from "@/data/explorer.json";
import DATA_2019 from "@/data/board-2019.json";
import IMPORTED_2026 from "../../deepseek_json_20260911_c39860.json";

export type Boundaries = { [grade: string]: number | null };
export type SubjectData = {
  tiers: string[];
  max_mark: { [tier: string]: number };
  years: { [tier: string]: { [year: string]: Boundaries } };
};
export type Dataset = {
  [qual: string]: { [board: string]: { [subject: string]: SubjectData } };
};

function mergeDataset(base: Dataset, ...overlays: Dataset[]): Dataset {
  const result = structuredClone(base) as Dataset;
  for (const overlay of overlays) {
    for (const [qual, boards] of Object.entries(overlay)) {
      result[qual] ??= {};
      for (const [board, subjects] of Object.entries(boards)) {
        result[qual][board] ??= {};
        for (const [subject, incoming] of Object.entries(subjects)) {
          const existing = result[qual][board][subject];
          if (!existing) {
            result[qual][board][subject] = incoming;
            continue;
          }
          existing.tiers = Array.from(new Set([...existing.tiers, ...incoming.tiers]));
          existing.max_mark = { ...existing.max_mark, ...incoming.max_mark };
          for (const [tier, years] of Object.entries(incoming.years)) {
            existing.years[tier] ??= {};
            existing.years[tier] = { ...existing.years[tier], ...years };
          }
        }
      }
    }
  }
  return result;
}

type ImportedRow = (string | number | null)[];

function cleanTitle(title: string, prefix?: string) {
  let value = title.trim();
  if (prefix) value = value.replace(new RegExp(`^${prefix}\\s+`, "i"), "");
  value = value.replace(/\\s+ADV$/i, "");
  value = value.replace(/\\s+(?:TIER\\s+[FH])$/i, "");
  return value
    .replace(/\\s+\\(C#\\)$/i, "")
    .replace(/\\s+\\(JAVA\\)$/i, "")
    .replace(/\\s+\\(PYTHON\\)$/i, "")
    .replace(/\\s+\\(VB\\.NET\\)$/i, "")
    .trim()
    .toLowerCase()
    .replace(/(^|\\s)\\S/g, (c) => c.toUpperCase());
}

function tierFromTitle(title: string, fallback = "Overall") {
  if (/\\bTIER\\s+F\\b/i.test(title)) return "Foundation";
  if (/\\bTIER\\s+H\\b/i.test(title)) return "Higher";
  return fallback;
}

function addRow(
  target: Dataset,
  qual: "GCSE" | "A-Level",
  board: string,
  subject: string,
  tier: string,
  maxMark: number,
  boundaries: Boundaries,
) {
  const boardData = (target[qual] ??= {});
  const subjectData = (boardData[board] ??= {});
  const current = (subjectData[subject] ??= {
    tiers: [],
    max_mark: {},
    years: {},
  });
  if (!current.tiers.includes(tier)) current.tiers.push(tier);
  current.max_mark[tier] = maxMark;
  current.years[tier] ??= {};
  current.years[tier]["2026"] = boundaries;
}

function rowsToBoundaries(row: ImportedRow, gradeLabels: string[], offset: number): Boundaries {
  const result: Boundaries = {};
  gradeLabels.forEach((grade, index) => {
    const value = row[offset + index];
    result[grade] = typeof value === "number" ? value : null;
  });
  return result;
}

function normalizeImported2026(raw: any): Dataset {
  const result: Dataset = {};

  const aqa = raw?.AQA;
  for (const row of aqa?.A_Level?.subject_grade_boundaries ?? []) {
    const [code, title, maxMark, ..._] = row as ImportedRow;
    if (typeof title !== "string" || typeof maxMark !== "number") continue;
    addRow(result, "A-Level", "AQA", cleanTitle(title), "Overall", maxMark, rowsToBoundaries(row, ["A*", "A", "B", "C", "D", "E"], 3));
  }
  for (const row of aqa?.GCSE?.subject_grade_boundaries ?? []) {
    const [, title, maxMark] = row as ImportedRow;
    if (typeof title !== "string" || typeof maxMark !== "number") continue;
    addRow(result, "GCSE", "AQA", cleanTitle(title), tierFromTitle(title), maxMark, rowsToBoundaries(row, ["9", "8", "7", "6", "5", "4", "3", "2", "1"], 3));
  }

  for (const row of raw?.Edexcel?.GCE_AS_A_Level?.subject_grade_boundaries ?? []) {
    const [, title, level, maxMark] = row as ImportedRow;
    if (level !== "A_Level" || typeof title !== "string" || typeof maxMark !== "number") continue;
    addRow(result, "A-Level", "Edexcel", cleanTitle(title, "A Level"), "Overall", maxMark, rowsToBoundaries(row, ["A*", "A", "B", "C", "D", "E"], 4));
  }
  for (const row of raw?.Edexcel?.GCSE_9_1?.subject_grade_boundaries ?? []) {
    const [, title, tier, maxMark] = row as ImportedRow;
    if (typeof title !== "string" || typeof maxMark !== "number") continue;
    const tierName = tier === "Foundation" || tier === "Higher" ? tier : "Overall";
    addRow(result, "GCSE", "Edexcel", cleanTitle(title), tierName, maxMark, rowsToBoundaries(row, ["9", "8", "7", "6", "5", "4", "3", "2", "1"], 4));
  }

  for (const row of raw?.OCR?.A_Level?.subject_grade_boundaries ?? []) {
    const [, title, maxMark] = row as ImportedRow;
    if (typeof title !== "string" || typeof maxMark !== "number") continue;
    addRow(result, "A-Level", "OCR", cleanTitle(title, "A Level"), "Overall", maxMark, rowsToBoundaries(row, ["A*", "A", "B", "C", "D", "E"], 3));
  }
  for (const row of raw?.OCR?.GCSE?.subject_grade_boundaries ?? []) {
    const [, title, maxMark] = row as ImportedRow;
    if (typeof title !== "string" || typeof maxMark !== "number") continue;
    addRow(result, "GCSE", "OCR", cleanTitle(title, "GCSE"), "Overall", maxMark, rowsToBoundaries(row, ["9", "8", "7", "6", "5", "4", "3", "2", "1"], 3));
  }

  return result;
}

const DATA_2026 = normalizeImported2026(IMPORTED_2026);

export const DATA = mergeDataset(DATA_RAW as Dataset, DATA_2019 as Dataset, DATA_2026);

export const GCSE_GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];
export const DOUBLE_SCIENCE_GRADES = [
  "9-9", "9-8", "8-8", "8-7", "7-7", "7-6", "6-6", "6-5",
  "5-5", "5-4", "4-4", "4-3", "3-3", "3-2", "2-2", "2-1", "1-1",
];
export const A_GRADES = ["A*", "A", "B", "C", "D", "E"];

export const GRADE_COLORS: Record<string, string> = {
  "9": "#16a34a", "8": "#22c55e", "7": "#15803d", "6": "#0ea5e9", "5": "#3b82f6",
  "4": "#8b5cf6", "3": "#f59e0b", "2": "#ea580c", "1": "#dc2626",
  "9-9": "#16a34a", "9-8": "#22c55e", "8-8": "#15803d", "8-7": "#0ea5e9", "7-7": "#3b82f6",
  "7-6": "#2563eb", "6-6": "#6366f1", "6-5": "#8b5cf6", "5-5": "#a855f7", "5-4": "#c084fc",
  "4-4": "#f59e0b", "4-3": "#f97316", "3-3": "#ea580c", "3-2": "#dc2626", "2-2": "#b91c1c",
  "2-1": "#991b1b", "1-1": "#7f1d1d", "A*": "#16a34a", A: "#15803d", B: "#0ea5e9",
  C: "#3b82f6", D: "#f59e0b", E: "#ea580c", U: "#6b7280",
};

export function gradesFor(qual: string) {
  if (qual === "GCSE Double Science") return DOUBLE_SCIENCE_GRADES;
  return qual === "GCSE" ? GCSE_GRADES : A_GRADES;
}

export function gradeForMark(mark: number, boundaries: Boundaries, qual: string): string {
  const order = gradesFor(qual);
  for (const g of order) {
    const v = boundaries[g];
    if (v != null && mark >= v) return g;
  }
  return "U";
}

export function predict(yearsObj: { [year: string]: Boundaries }): Boundaries | null {
  const validYears = Object.keys(yearsObj).map(Number).filter((y) => yearsObj[String(y)] != null).sort((a, b) => a - b);
  if (validYears.length < 2) return null;
  const grades = Object.keys(yearsObj[String(validYears[validYears.length - 1])] ?? {});
  const result: Boundaries = {};
  const targetYear = Math.max(2027, validYears[validYears.length - 1] + 1);
  grades.forEach((g) => {
    const points: { x: number; y: number }[] = [];
    validYears.forEach((y) => {
      const v = yearsObj[String(y)]?.[g];
      if (v != null) {
        const weight = y >= 2023 ? 3 : 1;
        for (let i = 0; i < weight; i++) points.push({ x: y, y: v });
      }
    });
    if (points.length >= 2) {
      const n = points.length;
      const sumX = points.reduce((a, b) => a + b.x, 0);
      const sumY = points.reduce((a, b) => a + b.y, 0);
      const sumXY = points.reduce((a, b) => a + b.x * b.y, 0);
      const sumXX = points.reduce((a, b) => a + b.x * b.x, 0);
      const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
      const intercept = (sumY - slope * sumX) / n;
      result[g] = Math.round(slope * targetYear + intercept);
    } else result[g] = null;
  });
  return result;
}
