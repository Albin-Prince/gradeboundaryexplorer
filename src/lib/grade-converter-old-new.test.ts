import { describe, expect, it } from "vitest";

import {
  ANCHOR_POINTS,
  COMPARISON_TABLE,
  GRADE_GROUPS,
  GRADE_SCALE_SOURCES,
  NEW_GRADES,
  OLD_GRADES,
  compareGrade,
  convertNewToOld,
  convertOldToNew,
} from "./grade-converter-old-new";

describe("old to new GCSE grade comparison", () => {
  it("covers every old and new grade exactly once", () => {
    expect(OLD_GRADES).toEqual(["A*", "A", "B", "C", "D", "E", "F", "G", "U"]);
    expect(NEW_GRADES).toEqual(["9", "8", "7", "6", "5", "4", "3", "2", "1", "U"]);
    expect(COMPARISON_TABLE.map((row) => row.oldGrade)).toEqual([...OLD_GRADES]);
  });

  it("uses only the three official bottom-of-grade anchors", () => {
    expect(ANCHOR_POINTS.map(({ oldGrade, newGrade }) => [newGrade, oldGrade])).toEqual([
      ["7", "A"],
      ["4", "C"],
      ["1", "G"],
    ]);
    for (const point of ANCHOR_POINTS) {
      expect(point.text).toContain("bottom");
    }
  });

  it("states the broad replacement groups without calling them exact equivalents", () => {
    expect(GRADE_GROUPS).toEqual([
      expect.objectContaining({ oldGrades: ["A*", "A"], newGrades: ["9", "8", "7"] }),
      expect.objectContaining({ oldGrades: ["B", "C"], newGrades: ["6", "5", "4"] }),
      expect.objectContaining({
        oldGrades: ["D", "E", "F", "G"],
        newGrades: ["3", "2", "1"],
      }),
      expect.objectContaining({ oldGrades: ["U"], newGrades: ["U"] }),
    ]);
    for (const group of GRADE_GROUPS) {
      expect(group.label).not.toMatch(/equal/i);
    }
  });

  it("converts old C to the B/C group with the grade 4 anchor", () => {
    const result = convertOldToNew("c");
    expect(result).not.toBeNull();
    expect(result!.input).toBe("C");
    expect(result!.outputLabel).toBe("New grades 6, 5 or 4");
    expect(result!.outputGrades).toEqual(["6", "5", "4"]);
    expect(result!.anchor).toMatchObject({ oldGrade: "C", newGrade: "4" });
    expect(result!.anchorText).toContain("bottom of grade 4");
    expect(result!.summary).toContain("comparable point");
  });

  it("converts old A and old G to their anchors", () => {
    const a = convertOldToNew("A");
    expect(a!.outputGrades).toEqual(["9", "8", "7"]);
    expect(a!.anchor).toMatchObject({ oldGrade: "A", newGrade: "7" });

    const g = convertOldToNew("G");
    expect(g!.outputGrades).toEqual(["3", "2", "1"]);
    expect(g!.anchor).toMatchObject({ oldGrade: "G", newGrade: "1" });
  });

  it("keeps A* in the top group but does not invent an exact new grade", () => {
    const result = convertOldToNew("A*");
    expect(result!.outputGrades).toEqual(["9", "8", "7"]);
    expect(result!.anchor).toBeNull();
    expect(result!.summary).toContain("Grade 9 is a new top grade above the old A* standard");
    expect(result!.anchorText).toContain("no bottom-of-grade anchor");
  });

  it("keeps U unclassified on both scales", () => {
    const oldU = convertOldToNew("U");
    expect(oldU).toMatchObject({
      outputLabel: "U",
      outputGrades: ["U"],
      anchor: null,
    });
    const newU = convertNewToOld("U");
    expect(newU).toMatchObject({
      outputLabel: "U",
      outputGrades: ["U"],
      anchor: null,
    });
  });

  it("converts new 4, 7 and 1 to their old anchors", () => {
    const four = convertNewToOld("4");
    expect(four!.outputLabel).toBe("Old grades B or C");
    expect(four!.outputGrades).toEqual(["B", "C"]);
    expect(four!.anchor).toMatchObject({ oldGrade: "C", newGrade: "4" });

    const seven = convertNewToOld("7");
    expect(seven!.outputGrades).toEqual(["A*", "A"]);
    expect(seven!.anchor).toMatchObject({ oldGrade: "A", newGrade: "7" });

    const one = convertNewToOld("1");
    expect(one!.outputGrades).toEqual(["D", "E", "F", "G"]);
    expect(one!.anchor).toMatchObject({ oldGrade: "G", newGrade: "1" });
  });

  it("explains grade 9 as above old A* rather than equal to it", () => {
    const nine = convertNewToOld("9");
    expect(nine!.outputGrades).toEqual(["A*", "A"]);
    expect(nine!.anchor).toBeNull();
    expect(nine!.summary).toContain("above the old A* standard");
    expect(nine!.summary).toContain("fewer students");
  });

  it("makes both directions agree at every official anchor", () => {
    for (const point of ANCHOR_POINTS) {
      const oldResult = convertOldToNew(point.oldGrade);
      const newResult = convertNewToOld(point.newGrade);
      expect(oldResult!.anchor).toEqual(point);
      expect(newResult!.anchor).toEqual(point);
      expect(oldResult!.outputGrades).toContain(point.newGrade);
      expect(newResult!.outputGrades).toContain(point.oldGrade);
    }
  });

  it("returns null for unknown grades and trims whitespace", () => {
    expect(convertOldToNew("8")).toBeNull();
    expect(convertOldToNew("")).toBeNull();
    expect(convertOldToNew("Z")).toBeNull();
    expect(convertNewToOld("A")).toBeNull();
    expect(convertNewToOld("10")).toBeNull();
    expect(convertNewToOld(" 4 ")).toMatchObject({ input: "4" });
    expect(compareGrade("old-to-new", "C")).toMatchObject({ direction: "old-to-new" });
    expect(compareGrade("new-to-old", "4")).toMatchObject({ direction: "new-to-old" });
  });

  it("cites the official guidance sources", () => {
    const urls = GRADE_SCALE_SOURCES.map((source) => source.url);
    expect(urls).toContain(
      "https://www.gov.uk/government/publications/gcse-9-to-1-grade-scale-explained/gcse-9-to-1-grade-scale-explained",
    );
    expect(urls).toContain(
      "https://ofqual.blog.gov.uk/2018/03/02/gcse-9-to-1-grades-a-brief-guide-for-parents",
    );
    expect(GRADE_SCALE_SOURCES.every((source) => source.publisher && source.name)).toBe(true);
  });

  it("keeps anchors visible in the full comparison table", () => {
    const anchors = COMPARISON_TABLE.filter((row) => row.anchor);
    expect(anchors.map((row) => row.oldGrade)).toEqual(["A", "C", "G"]);
    expect(anchors.map((row) => row.anchor?.newGrade)).toEqual(["7", "4", "1"]);
    const aStar = COMPARISON_TABLE.find((row) => row.oldGrade === "A*")!;
    expect(aStar.newLabel).toBe("9, 8 or 7");
    expect(aStar.anchor).toBeNull();
  });
});
