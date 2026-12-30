import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  ALL_BOARDS,
  ALL_BOARDS_TEXT,
  ALEVEL_YEARS_LABEL,
  BOUNDARY_BOARDS,
  BOUNDARY_BOARDS_TEXT,
  COURSE_BOARDS,
  GCSE_BOUNDARY_SUBJECT_COUNT,
  GCSE_SUBJECT_COUNT,
  COURSE_COUNT,
  HOME_DESCRIPTION,
  ORGANIZATION_DESCRIPTION,
  TIMETABLE_BOARD_NAMES,
  TIMETABLE_EXAM_COUNT,
  TIMETABLE_SERIES,
  formatYearList,
  joinWithAnd,
} from "./site-stats";

const root = process.cwd();
function readJson<T>(relative: string): T {
  return JSON.parse(fs.readFileSync(path.join(root, relative), "utf8")) as T;
}

describe("site stats", () => {
  it("matches the generated data files", () => {
    const gcse = readJson<{ GCSE: Record<string, Record<string, unknown>> }>(
      "src/data/gcse.json",
    ).GCSE;
    const catalog = readJson<{ boards: { name: string; subjects: string[] }[] }>(
      "src/data/gcse-catalog.json",
    );
    const courses = readJson<{ courses: { board: string }[] }>(
      "src/data/course-cards.json",
    ).courses;
    const dir = path.join(root, "src/data/timetables");
    const timetables = fs
      .readdirSync(dir)
      .filter((name) => name.endsWith(".json"))
      .map((name) =>
        readJson<{ series: string; board: string; exams?: unknown[] }>(
          `src/data/timetables/${name}`,
        ),
      );

    expect([...BOUNDARY_BOARDS].sort()).toEqual(["AQA", "Edexcel", "OCR"]);
    expect(BOUNDARY_BOARDS.length).toBe(3);
    expect(new Set(COURSE_BOARDS)).toEqual(new Set(courses.map((course) => course.board)));
    expect(ALL_BOARDS.length).toBe(6);
    expect(GCSE_SUBJECT_COUNT).toBe(
      catalog.boards.reduce((sum, board) => sum + board.subjects.length, 0),
    );
    expect(GCSE_BOUNDARY_SUBJECT_COUNT).toBe(
      BOUNDARY_BOARDS.reduce(
        (sum, board) => sum + Object.keys(gcse[board] ?? {}).length,
        0,
      ),
    );
    expect(COURSE_COUNT).toBe(courses.length);
    expect(TIMETABLE_EXAM_COUNT).toBe(
      timetables.reduce((sum, item) => sum + (item.exams?.length ?? 0), 0),
    );
    expect(new Set(TIMETABLE_BOARD_NAMES)).toEqual(new Set(timetables.map((item) => item.board)));
    expect(new Set(timetables.map((item) => item.series))).toEqual(new Set([TIMETABLE_SERIES]));
    expect(TIMETABLE_SERIES).not.toBe("");
  });

  it("keeps the shared descriptions in step with the board list", () => {
    expect(HOME_DESCRIPTION.length).toBeLessThanOrEqual(155);
    expect(HOME_DESCRIPTION).toContain(BOUNDARY_BOARDS_TEXT);
    expect(HOME_DESCRIPTION).toContain(`${ALL_BOARDS.length} exam boards`);
    expect(HOME_DESCRIPTION).not.toContain("3 exam boards");
    expect(ORGANIZATION_DESCRIPTION).toContain(`${ALL_BOARDS.length} exam boards`);
    for (const board of ["WJEC", "Eduqas", "CCEA"]) {
      expect(ALL_BOARDS).toContain(board);
      expect(ALL_BOARDS_TEXT).toContain(board);
    }
  });

  it("formats lists and years from data", () => {
    expect(joinWithAnd(["A"])).toBe("A");
    expect(joinWithAnd(["A", "B"])).toBe("A and B");
    expect(joinWithAnd(["A", "B", "C"])).toBe("A, B and C");
    expect(formatYearList([2026, 2022, 2023, 2024, 2025, 2019])).toBe("2019 and 2022–2026");
    expect(ALEVEL_YEARS_LABEL).toBe(formatYearList([2019, 2022, 2023, 2024, 2025, 2026]));
  });
});
