import { describe, expect, it } from "vitest";

import { searchSubjects } from "./subject-search";

describe("searchSubjects", () => {
  it("finds Mathematics from the common short name", () => {
    const labels = searchSubjects("maths").map((hit) => hit.label);
    expect(labels.some((label) => label.includes("Mathematics"))).toBe(true);
    const aqa = searchSubjects("aqa maths");
    expect(aqa.length).toBeGreaterThan(0);
    expect(aqa.every((hit) => hit.board === "AQA")).toBe(true);
    expect(aqa.some((hit) => hit.label.includes("Mathematics"))).toBe(true);
  });

  it("handles further maths and subject abbreviations", () => {
    const further = searchSubjects("further maths");
    expect(further.length).toBeGreaterThan(0);
    expect(further.every((hit) => hit.label.includes("Further Mathematics"))).toBe(true);
    expect(searchSubjects("eng lang").some((hit) => hit.label.includes("English Language"))).toBe(
      true,
    );
    expect(searchSubjects("comp sci").some((hit) => hit.label.includes("Computer Science"))).toBe(
      true,
    );
  });

  it("ignores queries shorter than two characters", () => {
    expect(searchSubjects("")).toEqual([]);
    expect(searchSubjects("m")).toEqual([]);
  });
});
