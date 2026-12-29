/**
 * Old GCSE (A*–G) to new GCSE (9–1) grade comparison.
 *
 * This is a comparison tool, not a conversion formula. It follows the public
 * Ofqual guidance:
 *  - comparable points: bottom of 7 / A, bottom of 4 / C, bottom of 1 / G;
 *  - broad replacement groups: A* and A → 9, 8, 7; B and C → 6, 5, 4;
 *    D, E, F and G → 3, 2, 1; U stays U.
 *
 * Source URLs are kept here so the page and tests use the same citations.
 */

export const OLD_GRADES = ["A*", "A", "B", "C", "D", "E", "F", "G", "U"] as const;
export const NEW_GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1", "U"] as const;

export type OldGrade = (typeof OLD_GRADES)[number];
export type NewGrade = (typeof NEW_GRADES)[number];
export type GradeDirection = "old-to-new" | "new-to-old";

export type GradeSource = {
  id: string;
  name: string;
  publisher: string;
  url: string;
  date: string;
  note: string;
};

export const GRADE_SCALE_SOURCES: GradeSource[] = [
  {
    id: "ofqual-govuk",
    name: "GCSE 9 to 1 grade scale explained",
    publisher: "Ofqual / GOV.UK",
    url: "https://www.gov.uk/government/publications/gcse-9-to-1-grade-scale-explained/gcse-9-to-1-grade-scale-explained",
    date: "30 June 2025",
    note: "States that the scales are not directly equivalent and sets the comparable points at the bottom of grades 7/A, 4/C and 1/G.",
  },
  {
    id: "ofqual-parents-guide",
    name: "GCSE 9 to 1 grades: a brief guide for parents",
    publisher: "Ofqual",
    url: "https://ofqual.blog.gov.uk/2018/03/02/gcse-9-to-1-grades-a-brief-guide-for-parents",
    date: "2 March 2018",
    note: "Sets out the broad replacement groups: A* and A → 9, 8 and 7; B and C → 4, 5 and 6; D, E, F and G → 1, 2 and 3; U → U.",
  },
  {
    id: "pearson-understanding-9-1",
    name: "Understanding GCSE 9-1 marks and grades",
    publisher: "Pearson Edexcel",
    url: "https://qualifications.pearson.com/en/qualifications/edexcel-gcses/understanding-9-1.html",
    date: "Board guidance",
    note: "Explains the 9–1 scale and repeats the key alignment points at grades 4/C, 7/A and 1/G.",
  },
];

export type AnchorPoint = {
  oldGrade: OldGrade;
  newGrade: NewGrade;
  text: string;
};

export const ANCHOR_POINTS: AnchorPoint[] = [
  {
    oldGrade: "A",
    newGrade: "7",
    text: "The bottom of grade 7 is comparable to the bottom of the old grade A.",
  },
  {
    oldGrade: "C",
    newGrade: "4",
    text: "The bottom of grade 4 is comparable to the bottom of the old grade C.",
  },
  {
    oldGrade: "G",
    newGrade: "1",
    text: "The bottom of grade 1 is comparable to the bottom of the old grade G.",
  },
];

export type GradeGroup = {
  oldGrades: OldGrade[];
  newGrades: NewGrade[];
  label: string;
};

export const GRADE_GROUPS: GradeGroup[] = [
  {
    oldGrades: ["A*", "A"],
    newGrades: ["9", "8", "7"],
    label: "A* and A were replaced by 9, 8 and 7",
  },
  {
    oldGrades: ["B", "C"],
    newGrades: ["6", "5", "4"],
    label: "B and C were replaced by 6, 5 and 4",
  },
  {
    oldGrades: ["D", "E", "F", "G"],
    newGrades: ["3", "2", "1"],
    label: "D, E, F and G were replaced by 3, 2 and 1",
  },
  { oldGrades: ["U"], newGrades: ["U"], label: "U is unclassified on both scales" },
];

export type OldToNewResult = {
  direction: "old-to-new";
  input: OldGrade;
  inputLabel: string;
  outputLabel: string;
  outputGrades: NewGrade[];
  anchor: AnchorPoint | null;
  anchorText: string | null;
  summary: string;
};

export type NewToOldResult = {
  direction: "new-to-old";
  input: NewGrade;
  inputLabel: string;
  outputLabel: string;
  outputGrades: OldGrade[];
  anchor: AnchorPoint | null;
  anchorText: string | null;
  summary: string;
};

export type ConversionResult = OldToNewResult | NewToOldResult;

function anchorByOld(oldGrade: OldGrade): AnchorPoint | null {
  return ANCHOR_POINTS.find((point) => point.oldGrade === oldGrade) ?? null;
}

function anchorByNew(newGrade: NewGrade): AnchorPoint | null {
  return ANCHOR_POINTS.find((point) => point.newGrade === newGrade) ?? null;
}

function listGrades(grades: readonly string[]): string {
  if (grades.length <= 1) return grades[0] ?? "";
  if (grades.length === 2) return `${grades[0]} or ${grades[1]}`;
  return `${grades.slice(0, -1).join(", ")} or ${grades[grades.length - 1]}`;
}

const OLD_TO_NEW_SUMMARY: Record<OldGrade, string> = {
  "A*": "Old A* and A are in the top group that became grades 9, 8 and 7. Grade 9 is a new top grade above the old A* standard; the bottom of grade 7 is comparable to the bottom of old grade A.",
  A: "Old A and A* are in the top group that became grades 7, 8 and 9. Grade 7 is the official comparable point: its bottom is comparable to the bottom of old grade A, while grades 8 and 9 sit above it.",
  B: "Old B and C are in the middle group that became grades 4, 5 and 6. Grade 4 is the comparable point for the bottom of old grade C; grades 5 and 6 sit above it.",
  C: "Old C and B are in the middle group that became grades 4, 5 and 6. Grade 4 is the official comparable point: its bottom is comparable to the bottom of old grade C. It is the grade usually quoted as the standard pass replacing C.",
  D: "Old D, E, F and G are in the lower group that became grades 1, 2 and 3. Grade 3 is the top of that group; the bottom of grade 1 is comparable to the bottom of old grade G.",
  E: "Old D, E, F and G are in the lower group that became grades 1, 2 and 3. Grade 2 sits in the middle of that group; the bottom of grade 1 is comparable to the bottom of old grade G.",
  F: "Old D, E, F and G are in the lower group that became grades 1, 2 and 3. Grade 1 is the bottom of that group; its bottom is comparable to the bottom of old grade G.",
  G: "Old G is the bottom of the lower group that became grades 1, 2 and 3. Grade 1 is the official comparable point: its bottom is comparable to the bottom of old grade G.",
  U: "U is unclassified on both the old A*–G scale and the new 9–1 scale.",
};

const OLD_TO_NEW_LABELS: Record<OldGrade, string> = {
  "A*": "New grades 9, 8 or 7",
  A: "New grades 9, 8 or 7",
  B: "New grades 6, 5 or 4",
  C: "New grades 6, 5 or 4",
  D: "New grades 3, 2 or 1",
  E: "New grades 3, 2 or 1",
  F: "New grades 3, 2 or 1",
  G: "New grades 3, 2 or 1",
  U: "U",
};

/** Compare an old GCSE letter grade with the new 9–1 scale. */
export function convertOldToNew(oldGrade: string): OldToNewResult | null {
  const input = oldGrade.trim().toUpperCase() as OldGrade;
  if (!OLD_GRADES.includes(input)) return null;
  const group = GRADE_GROUPS.find((item) => item.oldGrades.includes(input));
  if (!group) return null;
  const anchor = anchorByOld(input);
  return {
    direction: "old-to-new",
    input,
    inputLabel: `Old GCSE grade ${input}`,
    outputLabel: OLD_TO_NEW_LABELS[input],
    outputGrades: [...group.newGrades],
    anchor,
    anchorText: anchor
      ? `${anchor.text} Other grades in the same broad group are not exact equivalents.`
      : input === "A*"
        ? "There is no bottom-of-grade anchor for A*. Grade 9 is above the old A* standard; use the grade 7 / old A anchor for formal requirements."
        : input === "U"
          ? "Ungraded on both scales."
          : "No bottom-of-grade anchor applies to this grade. It belongs to the broad replacement group above; check the entry requirement you are comparing against.",
    summary: OLD_TO_NEW_SUMMARY[input],
  };
}

const NEW_TO_OLD_SUMMARY: Record<NewGrade, string> = {
  "9": "Grade 9 is a new top grade, awarded to fewer students than the old A*. It sits above the old A* standard and is part of the top group that replaced A* and A.",
  "8": "Grade 8 is part of the top group that replaced old A* and A. There is no bottom-of-grade anchor at 8; use grade 7 for the old A comparison.",
  "7": "Grade 7 is the official comparable point for old A: the bottom of grade 7 is comparable to the bottom of old grade A. Grades 8 and 9 sit above it.",
  "6": "Grade 6 is part of the middle group that replaced old B and C. Grade 4 is the comparable point for the bottom of old C.",
  "5": "Grade 5 is part of the middle group that replaced old B and C. Grade 4 is the official comparable point for old C; some providers call grade 5 a strong pass.",
  "4": "Grade 4 is the official comparable point for old C: the bottom of grade 4 is comparable to the bottom of old grade C. It is the grade usually quoted as the standard pass replacing C.",
  "3": "Grade 3 is part of the lower group that replaced old D, E, F and G. Grade 1 is the comparable point for the bottom of old G.",
  "2": "Grade 2 is part of the lower group that replaced old D, E, F and G. Grade 1 is the comparable point for the bottom of old G.",
  "1": "Grade 1 is the official comparable point for old G: the bottom of grade 1 is comparable to the bottom of old grade G.",
  U: "U is unclassified on both the old A*–G scale and the new 9–1 scale.",
};

const NEW_TO_OLD_LABELS: Record<NewGrade, string> = {
  "9": "Old grades A* or A",
  "8": "Old grades A* or A",
  "7": "Old grades A* or A",
  "6": "Old grades B or C",
  "5": "Old grades B or C",
  "4": "Old grades B or C",
  "3": "Old grades D, E, F or G",
  "2": "Old grades D, E, F or G",
  "1": "Old grades D, E, F or G",
  U: "U",
};

/** Compare a new GCSE 9–1 grade with the old A*–G scale. */
export function convertNewToOld(newGrade: string): NewToOldResult | null {
  const input = newGrade.trim().toUpperCase() as NewGrade;
  if (!NEW_GRADES.includes(input)) return null;
  const group = GRADE_GROUPS.find((item) => item.newGrades.includes(input));
  if (!group) return null;
  const anchor = anchorByNew(input);
  return {
    direction: "new-to-old",
    input,
    inputLabel: `New GCSE grade ${input}`,
    outputLabel: NEW_TO_OLD_LABELS[input],
    outputGrades: [...group.oldGrades],
    anchor,
    anchorText: anchor
      ? `${anchor.text} Other grades in the same broad group are not exact equivalents.`
      : input === "9"
        ? "There is no bottom-of-grade anchor for grade 9. It is above the old A* standard; use the grade 7 / old A anchor for formal requirements."
        : input === "U"
          ? "Ungraded on both scales."
          : "No bottom-of-grade anchor applies to this grade. It belongs to the broad replacement group above; check the entry requirement you are comparing against.",
    summary: NEW_TO_OLD_SUMMARY[input],
  };
}

/** Run the comparison in either direction and return null for an unknown grade. */
export function compareGrade(direction: GradeDirection, grade: string): ConversionResult | null {
  return direction === "old-to-new" ? convertOldToNew(grade) : convertNewToOld(grade);
}

/**
 * Rows for the full comparison table. Anchors are shown separately from the
 * broad group so the page never presents a group as an exact conversion.
 */
export type ComparisonRow = {
  oldGrade: OldGrade;
  newGrades: NewGrade[];
  newLabel: string;
  anchor: AnchorPoint | null;
  note: string;
};

export const COMPARISON_TABLE: ComparisonRow[] = OLD_GRADES.map((oldGrade) => {
  const group = GRADE_GROUPS.find((item) => item.oldGrades.includes(oldGrade));
  const newGrades = [...(group?.newGrades ?? [])];
  const anchor = anchorByOld(oldGrade);
  return {
    oldGrade,
    newGrades,
    newLabel: listGrades(newGrades),
    anchor,
    note: anchor
      ? anchor.text
      : oldGrade === "A*"
        ? "Top of the group; grade 9 is above the old A* standard."
        : oldGrade === "U"
          ? "Unclassified on both scales."
          : "Broad replacement group only; no bottom-of-grade anchor.",
  };
});
