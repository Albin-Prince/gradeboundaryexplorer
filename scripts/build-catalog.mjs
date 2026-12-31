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
const PAPERS = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/papers.json"), "utf8"));
const A_LEVEL = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/a-level.json"), "utf8"));

const GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];

function yearsFor(data) {
  const years = new Set();
  for (const tierYears of Object.values(data?.years ?? {})) {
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

/**
 * Pearson/AQA/OCR catalogue titles often append component codes and a tier:
 * "Mathematics (Foundation) (1F 2F 3F)" or "Art & Design: Fine Art (01 02)".
 * Those are paper codes, not part of the qualification name. Strip only
 * multi-token code groups so genuine specification identifiers such as
 * "French (1FR0)" or "Computer Science (8525)" stay intact.
 */
function cleanSubjectName(subject) {
  return subject
    .replace(/\s*\(\s*\d[A-Z0-9]*(?:(?:\s*&\s*|\s*,\s*|\s+)\d[A-Z0-9]*)+\s*\)\s*$/i, "")
    .replace(/\s*\((Foundation|Higher)\)\s*$/i, "")
    .trim();
}

/** Human labels, with a year range only when two cleaned names collide. */
function subjectLabels(board, subjects) {
  const cleaned = new Map(subjects.map((subject) => [subject, cleanSubjectName(subject)]));
  const counts = new Map();
  for (const label of cleaned.values()) counts.set(label, (counts.get(label) ?? 0) + 1);
  return Object.fromEntries(
    subjects.map((subject) => {
      let label = cleaned.get(subject);
      if ((counts.get(label) ?? 0) > 1) {
        const specCode = subject.match(/\(([^()]+)\)\s*$/)?.[1];
        if (specCode && !/[\s&]/.test(specCode)) {
          label = label + " (" + specCode + ")";
        } else {
          const years = yearsFor(GCSE[board]?.[subject]);
          if (years.length)
            label = label + " (" + Math.min(...years) + "–" + Math.max(...years) + ")";
        }
      }
      return [subject, label];
    }),
  );
}

const boards = Object.keys(GCSE)
  .sort()
  .map((name) => {
    // Combined Science (double award) has official papers but paired grades
    // (9-9 ... 1-1), which the boundary tables do not hold yet. A subject with
    // papers but no boundary data still gets a catalogue entry so its past-paper
    // page is reachable from search and the board lists.
    const boundarySubjects = Object.keys(GCSE[name] ?? {});
    // A paper key that is just a renamed boundary subject ("Latin" vs
    // "Latin (J282)") must not become a duplicate paper-only page.
    const base = (subject) => subject.replace(/\s*\([^()]*\)/g, "").trim();
    const boundaryBases = new Set(boundarySubjects.map(base));
    const paperOnly = Object.keys(PAPERS[name] ?? {})
      .filter(
        (subject) =>
          !(subject in (GCSE[name] ?? {})) &&
          (PAPERS[name][subject]?.papers?.length ?? 0) > 0 &&
          !boundaryBases.has(base(subject)),
      )
      .sort((a, b) => a.localeCompare(b));
    const subjects = [...new Set([...boundarySubjects, ...paperOnly])].sort((a, b) =>
      a.localeCompare(b),
    );
    const years = boundarySubjects.flatMap((subject) => yearsFor(GCSE[name][subject]));
    return {
      name,
      subjects,
      papersOnly: paperOnly,
      labels: subjectLabels(name, subjects),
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

// The homepage only needs the number of A-Level subjects it covers. Keeping
// the count in a tiny metadata file means the landing page does not download
// the full boundary dataset.
const aLevelSubjects = Object.values(A_LEVEL).reduce(
  (total, subjects) => total + Object.keys(subjects ?? {}).length,
  0,
);

// ---------------------------------------------------------------------------
// Site-wide counts and board lists, generated once from the data so that no
// page has to type a count or a board list by hand.
// ---------------------------------------------------------------------------
const GCSE_META = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/gcse-meta.json"), "utf8"));
const COURSE_CARDS =
  JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/course-cards.json"), "utf8")).courses ?? [];
const A_LEVEL_INDEX = JSON.parse(
  fs.readFileSync(path.join(ROOT, "src/data/a-level-papers-index.json"), "utf8"),
);
const TIMETABLE_DIR = path.join(ROOT, "src/data/timetables");
const TIMETABLES = fs
  .readdirSync(TIMETABLE_DIR)
  .filter((file) => file.endsWith(".json"))
  .map((file) => JSON.parse(fs.readFileSync(path.join(TIMETABLE_DIR, file), "utf8")));

const BOARD_ORDER = ["AQA", "Edexcel", "OCR", "WJEC", "Eduqas", "CCEA"];
function orderBoards(names) {
  return [...new Set(names)].sort((a, b) => {
    const ai = BOARD_ORDER.indexOf(a);
    const bi = BOARD_ORDER.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi) || a.localeCompare(b);
  });
}

const aLevelYears = new Set();
for (const subjects of Object.values(A_LEVEL)) {
  for (const data of Object.values(subjects ?? {})) {
    for (const year of yearsFor(data)) aLevelYears.add(year);
  }
}
const gcseYears = [...(GCSE_META.years ?? [])]
  .map(Number)
  .filter(Number.isFinite)
  .sort((a, b) => a - b);
const aLevelYearList = [...aLevelYears].filter(Number.isFinite).sort((a, b) => a - b);
const boundaryBoards = orderBoards(Object.keys(GCSE).filter(b => Object.values(GCSE[b]).some(s => Object.keys(s.years).length > 0)));
const courseBoards = orderBoards(COURSE_CARDS.map((course) => course.board).filter(Boolean));
const allBoards = orderBoards([...boundaryBoards, ...courseBoards]);
const aLevelPaperSubjects = Object.values(A_LEVEL_INDEX.boards ?? {}).reduce(
  (total, board) => total + (Array.isArray(board?.subjects) ? board.subjects.length : 0),
  0,
);
const timetableSeries = [...new Set(TIMETABLES.map((item) => item.series).filter(Boolean))];
const siteStats = {
  boundaryBoards,
  courseBoards,
  allBoards,
  gcseSubjects: boards.reduce((total, board) => total + board.subjects.length, 0),
  gcseBoundarySubjects: boundaryBoards.reduce(
    (total, board) => total + Object.keys(GCSE[board] ?? {}).length,
    0,
  ),
  aLevelBoundarySubjects: aLevelSubjects,
  aLevelPaperSubjects,
  courses: COURSE_CARDS.length,
  gcseCourses: COURSE_CARDS.filter((course) => course.level === "GCSE").length,
  aLevelCourses: COURSE_CARDS.filter((course) => course.level === "A-Level").length,
  courseSubjectLabels: new Set(COURSE_CARDS.map((course) => course.subject).filter(Boolean)).size,
  courseSubjectEntries: new Set(
    COURSE_CARDS.map((course) => `${course.level ?? ""}|${course.subject ?? ""}`),
  ).size,
  gcseYears,
  aLevelYears: aLevelYearList,
  predictionYear: Math.max(...gcseYears, ...aLevelYearList) + 1,
  timetable: {
    series: timetableSeries.length === 1 ? timetableSeries[0] : (timetableSeries[0] ?? ""),
    boards: TIMETABLES.length,
    publishedBoards: TIMETABLES.filter((item) => item.status === "published").length,
    exams: TIMETABLES.reduce(
      (total, item) => total + (Array.isArray(item.exams) ? item.exams.length : 0),
      0,
    ),
    boardNames: orderBoards(TIMETABLES.map((item) => item.board).filter(Boolean)),
  },
};

const out = path.join(ROOT, "src/data");
fs.writeFileSync(path.join(out, "gcse-catalog.json"), JSON.stringify({ boards }, null, 2) + "\n");
fs.writeFileSync(
  path.join(out, "a-level-meta.json"),
  JSON.stringify({ subjects: aLevelSubjects }, null, 2) + "\n",
);
fs.writeFileSync(
  path.join(out, "home-highlights.json"),
  JSON.stringify(highlights, null, 2) + "\n",
);
fs.writeFileSync(path.join(out, "site-stats.json"), JSON.stringify(siteStats, null, 2) + "\n");
console.log(
  "[catalog] " +
    boards.length +
    " boards, " +
    boards.reduce((total, board) => total + board.subjects.length, 0) +
    " subjects, " +
    aLevelSubjects +
    " A-Level subjects, " +
    highlights.length +
    " homepage highlights",
);
