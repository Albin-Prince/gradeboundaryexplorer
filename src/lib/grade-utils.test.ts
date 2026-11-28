import { describe, expect, it } from "vitest";
import { DATA, gradeForMark, gradesFor, predict } from "./grade-utils";

describe("gradeForMark", () => {
  it("returns the highest grade reached and U below the lowest boundary", () => {
    const boundaries = { "9": 90, "8": 80, "7": 70, "6": 60, "5": 50, "4": 40, "3": 30, "2": 20, "1": 10 };
    expect(gradeForMark(95, boundaries, "GCSE")).toBe("9");
    expect(gradeForMark(70, boundaries, "GCSE")).toBe("7");
    expect(gradeForMark(9, boundaries, "GCSE")).toBe("U");
  });

  it("skips missing boundaries instead of treating them as zero", () => {
    expect(gradeForMark(55, { "9": null, "8": 60, "7": 50 }, "GCSE")).toBe("7");
  });

  it("uses A-Level grades for A-Level data", () => {
    expect(gradesFor("A-Level")).toEqual(["A*", "A", "B", "C", "D", "E"]);
    expect(gradeForMark(80, { "A*": 90, A: 80 }, "A-Level")).toBe("A");
  });
});

describe("published boundary data", () => {
  it("has GCSE and A-Level datasets", () => {
    expect(Object.keys(DATA.GCSE).length).toBeGreaterThan(0);
    expect(Object.keys(DATA["A-Level"]).length).toBeGreaterThan(0);
  });

  it("keeps every published series in descending grade order", () => {
    let checked = 0;
    for (const [qual, boards] of Object.entries(DATA)) {
      const grades = gradesFor(qual);
      for (const subjects of Object.values(boards)) {
        for (const subject of Object.values(subjects)) {
          for (const years of Object.values(subject.years)) {
            for (const boundaries of Object.values(years)) {
              const present = grades
                .map((grade) => boundaries[grade])
                .filter((mark): mark is number => typeof mark === "number");
              for (let i = 1; i < present.length; i += 1) {
                expect(present[i]).toBeLessThanOrEqual(present[i - 1]);
              }
              checked += 1;
            }
          }
        }
      }
    }
    expect(checked).toBeGreaterThan(1000);
  });
});

describe("predict", () => {
  it("refuses to project from fewer than three series", () => {
    expect(predict({ "2024": { "9": 90 }, "2025": { "9": 88 } })).toBeNull();
  });

  it("projects a descending boundary ladder", () => {
    const projection = predict(
      {
        "2022": { "9": 90, "8": 80, "7": 70, "6": 60, "5": 50, "4": 40, "3": 30, "2": 20, "1": 10 },
        "2023": { "9": 89, "8": 79, "7": 69, "6": 59, "5": 49, "4": 39, "3": 29, "2": 19, "1": 9 },
        "2024": { "9": 88, "8": 78, "7": 68, "6": 58, "5": 48, "4": 38, "3": 28, "2": 18, "1": 8 },
      },
      { targetYear: 2025, maxMark: 100 },
    );
    expect(projection).not.toBeNull();
    expect(projection!["9"]!).toBeGreaterThan(projection!["8"]!);
    expect(projection!["8"]!).toBeGreaterThan(projection!["7"]!);
    expect(projection!["9"]!).toBeLessThanOrEqual(100);
  });
});
