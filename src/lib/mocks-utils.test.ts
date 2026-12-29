import { describe, expect, it } from "vitest";
import { academicYearOf, gapToBoundary, resolveYearFilter, trendPercents } from "./mocks-utils";

describe("trendPercents", () => {
  it("fits a straight least-squares line through results", () => {
    expect(trendPercents([40, 60])).toEqual([40, 60]);
    expect(trendPercents([80, 60, 40])).toEqual([80, 60, 40]);
    expect(trendPercents([50, 55, 60])).toEqual([50, 55, 60]);
  });

  it("handles a single value, an empty list and clamps to 0–100", () => {
    expect(trendPercents([42])).toEqual([42]);
    expect(trendPercents([])).toEqual([]);
    expect(trendPercents([0, 100])).toEqual([0, 100]);
    expect(trendPercents([0, 0, 0, 100])).toEqual([0, 10, 40, 70]);
    const fitted = trendPercents([90, 100, 100]);
    expect(fitted.every((value) => value >= 0 && value <= 100)).toBe(true);
  });
});

describe("academicYearOf", () => {
  it("rolls the academic year over in September", () => {
    expect(academicYearOf("2026-01-15")).toBe("2025–26");
    expect(academicYearOf("2026-08-31")).toBe("2025–26");
    expect(academicYearOf("2026-09-01")).toBe("2026–27");
    expect(academicYearOf("")).toBe("Unknown");
  });
});

describe("resolveYearFilter", () => {
  it("keeps a selected year that still has mocks and falls back to all otherwise", () => {
    expect(resolveYearFilter("2025–26", ["2025–26", "2024–25"])).toBe("2025–26");
    expect(resolveYearFilter("2024–25", ["2025–26"])).toBe("all");
    expect(resolveYearFilter("2024–25", [])).toBe("all");
    expect(resolveYearFilter("all", ["2025–26"])).toBe("all");
  });
});

describe("gapToBoundary", () => {
  it("reports marks and percentage points still needed", () => {
    const gap = gapToBoundary({ mark: 142, max: 240, percent: 59 }, 166, 240);
    expect(gap).toEqual({
      scaledMark: 142,
      boundaryMark: 166,
      boundaryPercent: 69,
      markGap: 24,
      percentGap: 10,
      onTrack: false,
    });
  });

  it("scales a paper result to the qualification total before comparing", () => {
    const gap = gapToBoundary({ mark: 60, max: 80, percent: 75 }, 166, 240);
    expect(gap).toMatchObject({
      scaledMark: 180,
      markGap: -14,
      percentGap: -6,
      onTrack: true,
    });
  });

  it("returns null when no boundary exists or the total is invalid", () => {
    expect(gapToBoundary({ mark: 50, max: 100, percent: 50 }, null, 100)).toBeNull();
    expect(gapToBoundary({ mark: 50, max: 100, percent: 50 }, 70, 0)).toBeNull();
  });
});
