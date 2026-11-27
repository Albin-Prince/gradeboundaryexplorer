#!/usr/bin/env node
/**
 * Builds the small client catalog and the homepage's precomputed highlights.
 *
 * The full GCSE dataset is ~280 KB. Keeping it out of the header search and
 * homepage means the initial bundle does not carry every boundary table, while
 * still letting those screens render without a loading state.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const GCSE = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/gcse.json"), "utf8")).GCSE;

const GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];

function yearsFor(data) {
  const years = new Set();
  for (const tierYears of Object.values(data.years ?? {})) {
    for (const year of Object.keys(tierYears)) years.add(Number(year));
  }
  return [...years].filter(Number.isFinite);
}

function gradeForMark(mark, boundaries) {
  for (const grade of GRADES) {
    const value = boundaries?.[grade];
    if (value != null && mark >= value) return grade;
  }
  return "U";
}

const boards = Object.keys(GCSE)
  .sort()
  .map((name) => {
    const subjects = Object.keys(GCSE[name] ?? {}).sort((a, b) => a.localeCompare(b));
    const years = subjects.flatMap((subject) => yearsFor(GCSE[name][subject]));
    return {
      name,
      subjects,
      first: years.length ? Math.min(...years) : null,
      last: years.length ? Math.max(...years) : null,
    };
  });

const HIGHLIGHTS = [
  { board: "AQA", subject: "Mathematics", label: "AQA Mathematics", tier: "Higher" },
  { board: "AQA", subject: "English Language", label: "AQA English Language", tier: "Overall" },
  {
    board: "Edexcel",
    subject: "Mathematics (Foundation) (1F 2F 3F)",
    label: "Edexcel Mathematics",
    tier: "Foundation",
  },
  {
    board: "OCR",
    subject: "Computer Science (J277)",
    label: "OCR Computer Science",
    tier: "Higher",
  },
];

const highlights = HIGHLIGHTS.map((pick) => {
  const data = GCSE[pick.board]?.[pick.subject];
  if (!data)
    throw new Error("Homepage highlight subject is missing: " + pick.board + " " + pick.subject);
  const tier = data.tiers.includes(pick.tier) ? pick.tier : data.tiers[0];
  const years = Object.keys(data.years?.[tier] ?? {})
    .map(Number)
    .filter(Number.isFinite)
    .sort((a, b) => b - a);
  const year = years[0];
  if (!year)
    throw new Error("Homepage highlight has no series: " + pick.board + " " + pick.subject);
  const boundaries = data.years[tier][String(year)] ?? {};
  const maxMark = data.year_max?.[tier]?.[String(year)] ?? data.max_mark?.[tier] ?? 0;
  const exampleMark = Math.round(maxMark * 0.59);
  const grades = GRADES.filter((grade) => boundaries[grade] != null)
    .slice(0, 6)
    .map((grade) => ({ grade, mark: boundaries[grade] }));
  return {
    ...pick,
    tier,
    year,
    maxMark,
    exampleMark,
    exampleGrade: gradeForMark(exampleMark, boundaries),
    grades,
  };
});

const out = path.join(ROOT, "src/data");
fs.writeFileSync(path.join(out, "gcse-catalog.json"), JSON.stringify({ boards }, null, 2) + "\n");
fs.writeFileSync(
  path.join(out, "home-highlights.json"),
  JSON.stringify(highlights, null, 2) + "\n",
);
console.log(
  "[catalog] " +
    boards.length +
    " boards, " +
    boards.reduce((total, board) => total + board.subjects.length, 0) +
    " subjects, " +
    highlights.length +
    " homepage highlights",
);
