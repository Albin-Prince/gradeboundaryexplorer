import STATS from "@/data/site-stats.json";

/**
 * Site-wide counts, board lists and series years, generated from the data by
 * scripts/build-catalog.mjs. UI copy and metadata read these instead of typing
 * numbers or board names by hand.
 */
export const BOUNDARY_BOARDS = STATS.boundaryBoards as string[];
export const COURSE_BOARDS = STATS.courseBoards as string[];
export const ALL_BOARDS = STATS.allBoards as string[];
export const EXTRA_COURSE_BOARDS = COURSE_BOARDS.filter(
  (board) => !BOUNDARY_BOARDS.includes(board),
);

export const GCSE_SUBJECT_COUNT = STATS.gcseSubjects;
export const GCSE_BOUNDARY_SUBJECT_COUNT = STATS.gcseBoundarySubjects;
export const ALEVEL_BOUNDARY_SUBJECT_COUNT = STATS.aLevelBoundarySubjects;
export const ALEVEL_PAPER_SUBJECT_COUNT = STATS.aLevelPaperSubjects;
export const COURSE_COUNT = STATS.courses;
export const GCSE_COURSE_COUNT = STATS.gcseCourses;
export const ALEVEL_COURSE_COUNT = STATS.aLevelCourses;
export const COURSE_SUBJECT_LABEL_COUNT = STATS.courseSubjectLabels;
export const COURSE_SUBJECT_ENTRY_COUNT = STATS.courseSubjectEntries;

export const GCSE_YEARS = STATS.gcseYears;
export const ALEVEL_YEARS = STATS.aLevelYears;
export const PREDICTION_YEAR = STATS.predictionYear;

export const TIMETABLE_SERIES = STATS.timetable.series;
export const TIMETABLE_BOARD_COUNT = STATS.timetable.boards;
export const TIMETABLE_EXAM_COUNT = STATS.timetable.exams;
export const TIMETABLE_BOARD_NAMES = STATS.timetable.boardNames;

/** Join names as natural English: "A", "A and B", "A, B and C". */
export function joinWithAnd(items: readonly string[]): string {
  const values = items.filter(Boolean);
  if (values.length <= 1) return values[0] ?? "";
  if (values.length === 2) return `${values[0]} and ${values[1]}`;
  return `${values.slice(0, -1).join(", ")} and ${values[values.length - 1]}`;
}

/** Compact human label for a list of years, grouping consecutive runs. */
export function formatYearList(years: readonly number[]): string {
  const sorted = [...new Set(years)].filter(Number.isFinite).sort((a, b) => a - b);
  if (sorted.length === 0) return "";
  const runs: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];
  for (const year of sorted.slice(1)) {
    if (year === prev + 1) {
      prev = year;
      continue;
    }
    runs.push(start === prev ? String(start) : `${start}–${prev}`);
    start = year;
    prev = year;
  }
  runs.push(start === prev ? String(start) : `${start}–${prev}`);
  return joinWithAnd(runs);
}

export const BOUNDARY_BOARDS_TEXT = joinWithAnd(BOUNDARY_BOARDS);
export const COURSE_BOARDS_TEXT = joinWithAnd(COURSE_BOARDS);
export const ALL_BOARDS_TEXT = joinWithAnd(ALL_BOARDS);
export const EXTRA_COURSE_BOARDS_TEXT = joinWithAnd(EXTRA_COURSE_BOARDS);
export const ALEVEL_YEARS_LABEL = formatYearList(ALEVEL_YEARS);
export const ALEVEL_YEAR_RANGE = ALEVEL_YEARS.length
  ? `${ALEVEL_YEARS[0]}–${ALEVEL_YEARS[ALEVEL_YEARS.length - 1]}`
  : "";
export const ALEVEL_LATEST_YEAR = ALEVEL_YEARS[ALEVEL_YEARS.length - 1] ?? 0;

/** Shared descriptions so the homepage, metadata and JSON-LD stay in step. */
export const ORGANIZATION_DESCRIPTION = `Free GCSE and A-Level grade boundaries from ${BOUNDARY_BOARDS_TEXT}, past papers, mark converters and revision notes across ${ALL_BOARDS.length} exam boards.`;
export const HOME_DESCRIPTION = `Check GCSE and A-Level grade boundaries from ${BOUNDARY_BOARDS_TEXT}, plus past papers and revision notes for ${ALL_BOARDS.length} exam boards, and convert mock marks.`;
