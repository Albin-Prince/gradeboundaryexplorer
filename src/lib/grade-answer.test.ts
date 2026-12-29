import { describe, expect, it } from "vitest";

import { DATA, gradesFor } from "@/lib/grade-utils";
import { availableGrades, gradeTargetAnswer, suggestTargetGrade } from "./grade-answer";

const GCSE_GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];
const A_LEVEL_GRADES = ["A*", "A", "B", "C", "D", "E"];

const AQA_MATHS_2026 = {
  "9": 219,
  "8": 192,
  "7": 166,
  "6": 142,
  "5": 97,
  "4": 63,
  "3": 38,
};

function mathsInput(overrides: Record<string, unknown> = {}) {
  return {
    board: "AQA",
    qual: "GCSE",
    name: "Mathematics",
    tierLabel: "Higher tier",
    year: 2026,
    maxMark: 240,
    gradeOrder: GCSE_GRADES,
    boundaries: AQA_MATHS_2026,
    targetGrade: "7",
    currentMark: 142,
    ...overrides,
  };
}

describe("availableGrades", () => {
  it("keeps only grades with numeric boundaries, in displayed order", () => {
    expect(availableGrades(GCSE_GRADES, AQA_MATHS_2026)).toEqual([
      "9",
      "8",
      "7",
      "6",
      "5",
      "4",
      "3",
    ]);
  });
});

describe("suggestTargetGrade", () => {
  it("aims one grade above the current grade", () => {
    expect(suggestTargetGrade(GCSE_GRADES, AQA_MATHS_2026, "6")).toBe("7");
    expect(suggestTargetGrade(A_LEVEL_GRADES, { "A*": 169, A: 143, B: 122 }, "B")).toBe("A");
  });

  it("handles the top grade, U and missing current grades", () => {
    expect(suggestTargetGrade(GCSE_GRADES, AQA_MATHS_2026, "9")).toBe("9");
    expect(suggestTargetGrade(GCSE_GRADES, AQA_MATHS_2026, "U")).toBe("3");
    expect(suggestTargetGrade(GCSE_GRADES, AQA_MATHS_2026)).toBe("7");
    expect(suggestTargetGrade(A_LEVEL_GRADES, { "A*": 169, A: 143, B: 122 })).toBe("A");
    expect(suggestTargetGrade(GCSE_GRADES, {})).toBe("");
  });
});

describe("gradeTargetAnswer", () => {
  it("gives the target mark, paper line and marks below the target", () => {
    const answer = gradeTargetAnswer(mathsInput());
    expect(answer.status).toBe("below");
    expect(answer.grade).toBe("7");
    expect(answer.targetMark).toBe(166);
    expect(answer.targetPercent).toBe(69);
    expect(answer.distanceMarks).toBe(24);
    expect(answer.distancePercent).toBe(10);
    expect(answer.summary).toBe("You need 24 more marks (10%) for Grade 7.");
    expect(answer.paperLine).toBe(
      "Paper: AQA GCSE Mathematics · Higher tier · 2026 series (whole qualification, 240 marks across all papers).",
    );
  });

  it("reports on-target, above-target and top-grade answers", () => {
    const onTarget = gradeTargetAnswer(mathsInput({ currentMark: 166 }));
    expect(onTarget.status).toBe("on");
    expect(onTarget.distanceMarks).toBe(0);
    expect(onTarget.summary).toBe("You are on the Grade 7 boundary (166/240 marks).");

    const above = gradeTargetAnswer(mathsInput({ currentMark: 178 }));
    expect(above.status).toBe("above");
    expect(above.distanceMarks).toBe(-12);
    expect(above.distancePercent).toBe(5);
    expect(above.summary).toBe("You are 12 marks (5%) above Grade 7.");

    const top = gradeTargetAnswer(mathsInput({ targetGrade: "9", currentMark: 200 }));
    expect(top.status).toBe("below");
    expect(top.distanceMarks).toBe(19);
    expect(top.summary).toBe("You need 19 more marks (8%) for Grade 9.");
  });

  it("asks for a mark when none is entered", () => {
    const answer = gradeTargetAnswer(mathsInput({ currentMark: null }));
    expect(answer.status).toBe("no-mark");
    expect(answer.currentMark).toBeNull();
    expect(answer.summary).toBe("Enter a mock mark to see how far you are from Grade 7.");
  });

  it("answers for every qualification, board and tier with boundaries", () => {
    let combinations = 0;
    for (const [qual, boards] of Object.entries(DATA)) {
      for (const [board, subjects] of Object.entries(boards)) {
        for (const [subject, data] of Object.entries(subjects)) {
          const gradeOrder = gradesFor(qual);
          for (const tier of data.tiers ?? []) {
            const years = data.years?.[tier] ?? {};
            const yearsAvailable = Object.keys(years).sort();
            const year = yearsAvailable[yearsAvailable.length - 1];
            if (!year) continue;
            const boundaries = years[year] ?? {};
            if (availableGrades(gradeOrder, boundaries).length === 0) continue;
            const answer = gradeTargetAnswer({
              board,
              qual,
              name: subject,
              tierLabel: tier,
              year: Number(year),
              maxMark: Number(data.max_mark?.[tier] ?? 0),
              gradeOrder,
              boundaries,
              targetGrade: suggestTargetGrade(gradeOrder, boundaries),
              currentMark: 0,
            });
            expect(answer.targetMark).not.toBeNull();
            expect(answer.paperLine).toContain("Paper:");
            if (answer.maxMark > 0) {
              expect(answer.targetMark ?? -1).toBeGreaterThanOrEqual(0);
              expect(answer.targetMark ?? Infinity).toBeLessThanOrEqual(answer.maxMark);
            }
            combinations += 1;
          }
        }
      }
    }
    expect(combinations).toBeGreaterThan(100);
  });

  it("handles missing grades, zero totals and marks outside the range", () => {
    expect(gradeTargetAnswer(mathsInput({ targetGrade: "1" })).status).toBe("no-target");
    expect(gradeTargetAnswer(mathsInput({ boundaries: {} })).grade).toBe("");
    expect(gradeTargetAnswer(mathsInput({ maxMark: 0 })).maxMark).toBe(0);

    const clampedHigh = gradeTargetAnswer(mathsInput({ currentMark: 999 }));
    expect(clampedHigh.currentMark).toBe(240);
    expect(clampedHigh.currentPercent).toBe(100);
    expect(clampedHigh.status).toBe("above");

    const clampedLow = gradeTargetAnswer(mathsInput({ currentMark: -5 }));
    expect(clampedLow.currentMark).toBe(0);
    expect(clampedLow.status).toBe("below");
  });
});
