import { describe, expect, it } from "vitest";

import {
  TIMETABLES,
  UNTIERED_VALUE,
  boardChoices,
  countDateGroups,
  dateBounds,
  filterExams,
  formatCheckedDate,
  formatExamDate,
  groupExamsByDate,
  normaliseBoard,
  qualificationOptions,
  sortExams,
  sourceLinksFor,
  subjectOptions,
  summariseTimetables,
  tierLabel,
  tierOptions,
  type RawBoardTimetable,
  type TimetableExam,
} from "./exam-timetable";

const fixtureRaw: RawBoardTimetable = {
  board: "Testboard",
  series: "Summer 2026",
  status: "published",
  sourcePage: "https://example.org/timetables",
  sourcePdf: "https://example.org/timetable.pdf",
  checkedAt: "2026-12-29",
  notes: "Test fixture",
  exams: [
    {
      date: "2026-05-12",
      session: "AM",
      qualification: "GCSE",
      subject: "Biology",
      component: "Paper 1",
      code: "B1",
      duration: "1h 45m",
      tier: "Foundation",
    },
    {
      date: "2026-05-12",
      session: "AM",
      qualification: "GCSE",
      subject: "Biology",
      component: "Paper 1",
      code: "B1",
      duration: "1h 45m",
      tier: "Higher",
    },
    {
      date: "2026-05-12",
      session: "PM",
      qualification: "GCSE",
      subject: "Chemistry",
      component: "Paper 1",
      code: "C1",
      duration: "1h 45m",
      tier: "",
    },
    {
      date: "2026-05-14",
      session: "AM",
      qualification: "A-Level",
      subject: "Mathematics",
      component: "Paper 1",
      code: "M1",
      duration: "2h",
      tier: "",
    },
  ],
};

const fixture = normaliseBoard(fixtureRaw);

function exam(overrides: Partial<TimetableExam>): TimetableExam {
  return {
    board: "Testboard",
    id: "test",
    date: "2026-05-12",
    session: "AM",
    qualification: "GCSE",
    subject: "Biology",
    component: "Paper 1",
    code: "B1",
    duration: "1h 45m",
    tier: "",
    ...overrides,
  };
}

describe("exam timetable data", () => {
  it("loads all six boards and leaves Edexcel unpublished with no rows", () => {
    expect(TIMETABLES.map((board) => board.board)).toEqual([
      "AQA",
      "Edexcel",
      "OCR",
      "WJEC",
      "Eduqas",
      "CCEA",
    ]);
    const edexcel = TIMETABLES.find((board) => board.board === "Edexcel");
    expect(edexcel?.status).toBe("not_published");
    expect(edexcel?.exams).toEqual([]);
    expect(edexcel?.sourceLinks.some((link) => link.url.includes("pearson.com"))).toBe(true);

    const summary = summariseTimetables();
    expect(summary.boards).toBe(6);
    expect(summary.publishedBoards).toBe(5);
    expect(summary.unpublishedBoards).toBe(1);
    expect(summary.exams).toBe(1220);
    expect(summary.series).toBe("Summer 2026");
    expect(summary.checkedAt).toBe("2026-12-29");
  });

  it("has valid board, date and session values in every published row", () => {
    const rows = TIMETABLES.flatMap((board) => board.exams);
    expect(rows).toHaveLength(1220);
    for (const row of rows) {
      expect(row.board).toBeTruthy();
      expect(row.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(["AM", "PM"]).toContain(row.session);
      expect(row.qualification === "GCSE" || row.qualification === "A-Level").toBe(true);
      expect(row.subject.length).toBeGreaterThan(0);
      expect(row.code.length).toBeGreaterThan(0);
    }
    expect(rows.some((row) => row.board === "Edexcel")).toBe(false);
  });

  it("summarises board choices and tier labels", () => {
    const choices = boardChoices();
    expect(choices.find((choice) => choice.board === "AQA")).toMatchObject({
      status: "published",
      statusLabel: "Published",
      count: 236,
    });
    expect(choices.find((choice) => choice.board === "WJEC")).toMatchObject({
      status: "published",
      statusLabel: "Published",
      count: 234,
    });
    expect(choices.find((choice) => choice.board === "Edexcel")).toMatchObject({
      status: "not_published",
      statusLabel: "Not published",
      count: 0,
    });
    expect(tierLabel("")).toBe("Untiered");
    expect(tierLabel("Intermediate")).toBe("Intermediate");
  });

  it("extracts every official source link without duplicates", () => {
    const links = sourceLinksFor({
      ...fixtureRaw,
      sourcePdfs: { gcse: "https://example.org/gcse.pdf", aLevel: "https://example.org/gce.pdf" },
      sourcePdfAlevel: "https://example.org/gce.pdf",
      sourceSpreadsheet: "https://example.org/rows.xlsx | https://example.org/rows.xlsx",
    });
    expect(links.map((link) => link.url)).toEqual([
      "https://example.org/timetables",
      "https://example.org/gcse.pdf",
      "https://example.org/gce.pdf",
      "https://example.org/rows.xlsx",
    ]);
    expect(sourceLinksFor({ ...fixtureRaw, status: "not_published", sourcePdf: "" })).toEqual([
      { label: "Official timetable page", url: "https://example.org/timetables" },
    ]);
  });
});

describe("exam timetable filtering", () => {
  it("filters by board, qualification, subject, tier and date", () => {
    expect(filterExams([fixture])).toHaveLength(4);
    expect(filterExams([fixture], { qualification: "GCSE" })).toHaveLength(3);
    expect(filterExams([fixture], { subject: "Biology", tier: "Higher" })).toHaveLength(1);
    expect(filterExams([fixture], { subject: "Biology", tier: UNTIERED_VALUE })).toHaveLength(0);
    expect(filterExams([fixture], { tier: UNTIERED_VALUE })).toHaveLength(2);
    expect(filterExams([fixture], { fromDate: "2026-05-13" })).toHaveLength(1);
    expect(filterExams([fixture], { fromDate: "2026-05-12", toDate: "2026-05-12" })).toHaveLength(3);
    expect(filterExams([fixture], { board: "Other" })).toHaveLength(0);
    expect(filterExams([fixture], { query: "c1" })).toHaveLength(1);
  });

  it("uses the real AQA rows for board and tier filters", () => {
    const aqaGcse = filterExams(TIMETABLES, { board: "AQA", qualification: "GCSE" });
    expect(aqaGcse).toHaveLength(140);
    expect(filterExams(TIMETABLES, { board: "AQA", qualification: "GCSE", tier: "Foundation" })).toHaveLength(51);
    expect(filterExams(TIMETABLES, { board: "AQA", qualification: "GCSE", tier: "Higher" })).toHaveLength(51);
    expect(filterExams(TIMETABLES, { board: "AQA", qualification: "GCSE", subject: "Mathematics" }).length).toBeGreaterThan(0);
    expect(filterExams(TIMETABLES, { board: "Edexcel" })).toEqual([]);
  });

  it("derives options and date bounds from the current scope", () => {
    expect(qualificationOptions([fixture])).toEqual(["GCSE", "A-Level"]);
    expect(subjectOptions([fixture], { qualification: "GCSE" })).toEqual(["Biology", "Chemistry"]);
    expect(subjectOptions([fixture], { tier: "Foundation" })).toEqual(["Biology"]);
    expect(tierOptions([fixture], { subject: "Biology" })).toEqual(["Foundation", "Higher"]);
    expect(tierOptions([fixture], { subject: "Chemistry" })).toEqual([]);
    expect(tierOptions(TIMETABLES.filter((board) => board.board === "WJEC"))).toEqual([
      "Foundation",
      "Intermediate",
      "Higher",
    ]);
    expect(dateBounds([fixture])).toEqual({ min: "2026-05-12", max: "2026-05-14" });
    expect(dateBounds([fixture], { subject: "Mathematics" })).toEqual({
      min: "2026-05-14",
      max: "2026-05-14",
    });
  });

  it("sorts AM before PM and groups rows by date", () => {
    const sorted = sortExams([
      exam({ session: "PM", subject: "Chemistry", code: "C1" }),
      exam({ session: "AM", subject: "Chemistry", code: "C1" }),
      exam({ session: "AM", subject: "Biology", code: "B1" }),
    ]);
    expect(sorted.map((row) => `${row.session} ${row.subject}`)).toEqual([
      "AM Biology",
      "AM Chemistry",
      "PM Chemistry",
    ]);
    const groups = groupExamsByDate(fixture.exams);
    expect(groups).toHaveLength(2);
    expect(groups[0].date).toBe("2026-05-12");
    expect(groups[0].exams).toHaveLength(3);
    expect(groups[1].label).toContain("2026");
    expect(countDateGroups(fixture.exams)).toBe(2);
  });

  it("formats dates and checked dates without timezone drift", () => {
    expect(formatExamDate("2026-05-07")).toBe("Thu 7 May");
    expect(formatExamDate("2026-05-07", "long")).toBe("Thursday 7 May 2026");
    expect(formatCheckedDate("2026-12-29")).toBe("29 December 2026");
    expect(formatExamDate("bad")).toBe("bad");
  });
});
