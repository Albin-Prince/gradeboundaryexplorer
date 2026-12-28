import { describe, expect, it } from "vitest";

import { DATA } from "./grade-utils";
import {
  boundaryRowsForYear,
  comparableMark,
  convertGradeBetweenSeries,
  gradeComparisonTable,
  markNeededForGrade,
  resolveSelection,
} from "./study-tools";

describe("study tool boundary helpers", () => {
  it("resolves AQA GCSE Mathematics Higher to the exact stored boundaries", () => {
    const { source, years, effectiveTier } = resolveSelection({
      qual: "GCSE",
      board: "AQA",
      subject: "Mathematics",
      tier: "Higher",
      option: "",
    });
    expect(effectiveTier).toBe("Higher");
    expect(years[0]).toBe(2026);
    const raw = DATA.GCSE.AQA.Mathematics.years.Higher["2026"];
    const needed = markNeededForGrade(source!, 2026, "7");
    expect(needed?.mark).toBe(raw["7"] ?? raw[7 as unknown as string]);
    expect(needed?.maxMark).toBe(240);
    expect(needed?.pct).toBeCloseTo(((raw["7"] as number) / 240) * 100, 6);
    expect(markNeededForGrade(source!, 2026, "1")).toBeNull();
  });

  it("returns every grade row for a series, including not-awarded grades as null", () => {
    const { source } = resolveSelection({
      qual: "GCSE",
      board: "AQA",
      subject: "Mathematics",
      tier: "Higher",
      option: "",
    });
    const rows = boundaryRowsForYear(source!, 2026, ["9", "8", "7", "6", "5", "4", "3", "2", "1"]);
    expect(rows).toHaveLength(9);
    expect(rows.find((row) => row.grade === "9")?.mark).toBe(219);
    expect(rows.find((row) => row.grade === "1")).toMatchObject({ mark: null, pct: null });
  });

  it("resolves an A-Level route option to its own years and total", () => {
    const { source, selectedOption, effectiveTier } = resolveSelection({
      qual: "A-Level",
      board: "AQA",
      subject: "History",
      tier: "Overall",
      option: "AA",
    });
    expect(selectedOption).toBe("AA");
    expect(effectiveTier).toBe("Overall");
    expect(source).not.toBeNull();
    const raw = DATA["A-Level"].AQA.History.options!.AA;
    const needed = markNeededForGrade(source!, 2026, "A*");
    expect(needed?.mark).toBe(raw.years["2026"]["A*"]);
    expect(needed?.maxMark).toBe(raw.max_mark);
  });

  it("converts a 9-1 grade between an old and new series with exact marks", () => {
    const { source } = resolveSelection({
      qual: "GCSE",
      board: "AQA",
      subject: "Mathematics",
      tier: "Higher",
      option: "",
    });
    const conversion = convertGradeBetweenSeries({
      qual: "GCSE",
      grade: "7",
      fromYear: 2019,
      toYear: 2026,
      years: source!.years,
      maxMark: source!.maxMark,
      yearMax: source!.yearMax,
    });
    expect(conversion.from).toMatchObject({ mark: 136, maxMark: 240 });
    expect(conversion.equivalent?.mark).toBe(166);
    expect(conversion.markInToSeries).toMatchObject({
      mark: 136,
      maxMark: 240,
      grade: "6",
      converted: false,
    });
  });

  it("scales proportionally when the two series used different totals", () => {
    const { source } = resolveSelection({
      qual: "GCSE",
      board: "OCR",
      subject: "Ancient History",
      tier: "Higher",
      option: "",
    });
    expect(source).not.toBeNull();
    expect(comparableMark(105, 165, 210)).toBe(134);
    const conversion = convertGradeBetweenSeries({
      qual: "GCSE",
      grade: "7",
      fromYear: 2022,
      toYear: 2023,
      years: source!.years,
      maxMark: source!.maxMark,
      yearMax: source!.yearMax,
    });
    expect(conversion.from).toMatchObject({ mark: 105, maxMark: 165 });
    expect(conversion.equivalent).toMatchObject({ mark: 136, maxMark: 210 });
    expect(conversion.markInToSeries).toMatchObject({
      mark: 134,
      maxMark: 210,
      grade: "6",
      converted: true,
    });
  });

  it("builds the grade-by-grade comparison table with deltas", () => {
    const { source } = resolveSelection({
      qual: "GCSE",
      board: "AQA",
      subject: "Mathematics",
      tier: "Higher",
      option: "",
    });
    const table = gradeComparisonTable({
      qual: "GCSE",
      grades: ["9", "7", "1"],
      fromYear: 2019,
      toYear: 2026,
      years: source!.years,
      maxMark: source!.maxMark,
      yearMax: source!.yearMax,
    });
    expect(table.find((row) => row.grade === "7")).toMatchObject({
      fromMark: 136,
      toMark: 166,
      delta: 30,
    });
    expect(table.find((row) => row.grade === "1")).toMatchObject({
      fromMark: null,
      toMark: null,
      delta: null,
    });
  });
});
