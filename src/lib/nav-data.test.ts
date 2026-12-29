import { describe, expect, it } from "vitest";

import {
  aLevelBoardsNav,
  baseSubjectLabel,
  gcseBoardsNav,
  gcseSubjectIndex,
  notesIndexGroups,
  notesShortcuts,
  STUDY_TOOLS,
  subjectGroup,
} from "./nav-data";

describe("top bar navigation data", () => {
  it("groups subjects into core, languages, humanities and extras", () => {
    expect(subjectGroup("Mathematics")).toBe("core");
    expect(subjectGroup("English Language 2.0")).toBe("core");
    expect(subjectGroup("Physics B (Twenty First Century Science)")).toBe("core");
    expect(subjectGroup("Classical Greek")).toBe("languages");
    expect(subjectGroup("Biblical Hebrew")).toBe("languages");
    expect(subjectGroup("French")).toBe("languages");
    expect(subjectGroup("History A")).toBe("humanities");
    expect(subjectGroup("Religious Studies B")).toBe("humanities");
    expect(subjectGroup("Astronomy")).toBe("extras");
    expect(subjectGroup("Classical Civilisation")).toBe("extras");
  });

  it("strips spec codes, paper codes and tiers from base subject labels", () => {
    expect(baseSubjectLabel("Mathematics (Foundation) (1F 2F 3F)")).toBe("Mathematics");
    expect(baseSubjectLabel("Physics B (Twenty First Century Science) (J259H)")).toBe(
      "Physics B (Twenty First Century Science)",
    );
    expect(baseSubjectLabel("English Language (01 02)")).toBe("English Language");
    expect(baseSubjectLabel("English Language 2.0 (01 02)")).toBe("English Language 2.0");
    expect(baseSubjectLabel("Computer Science (2018–2019)")).toBe("Computer Science");
  });

  it("builds every GCSE board menu from the live catalogue", () => {
    const boards = gcseBoardsNav();
    expect(boards.map((board) => board.name)).toEqual(["AQA", "Edexcel", "OCR"]);
    const labels = boards.flatMap((board) => board.subjects.map((subject) => subject.label));
    expect(labels.some((label) => /Classical Greek/.test(label))).toBe(true);
    expect(labels.some((label) => /Astronomy/.test(label))).toBe(true);
    expect(labels.some((label) => /Biblical Hebrew/.test(label))).toBe(true);
    expect(labels.some((label) => /English Language 2\.0/.test(label))).toBe(true);
    expect(labels.some((label) => /Physics B \(Twenty First Century Science\)/.test(label))).toBe(
      true,
    );
    for (const board of boards) {
      for (const subject of board.subjects) {
        expect(subject.to).toMatch(/^\/gcse\/[a-z0-9-]+\/[a-z0-9-]+\/$/);
      }
      expect(board.groups.map((group) => group.id)).toContain("core");
    }
  });

  it("builds A-Level menus with grouped subject links", () => {
    const boards = aLevelBoardsNav();
    expect(boards.map((board) => board.name)).toEqual(["AQA", "Edexcel", "OCR"]);
    for (const board of boards) {
      expect(board.subjects.length).toBeGreaterThan(20);
      for (const subject of board.subjects) {
        expect(subject.to).toMatch(/^\/courses\/a-level\/[a-z0-9-]+\/[a-z0-9-]+\/$/);
      }
      expect(board.groups.some((group) => group.id === "languages")).toBe(true);
    }
  });

  it("creates one by-subject index across boards for the boundaries menu", () => {
    const index = gcseSubjectIndex();
    const maths = index.find((entry) => entry.label === "Mathematics");
    expect(maths?.boards.map((board) => board.board)).toEqual(["AQA", "Edexcel", "OCR"]);
    expect(index.find((entry) => entry.label === "Classical Greek")?.boards).toEqual([
      { board: "OCR", boardSlug: "ocr", to: "/gcse/ocr/classical-greek/" },
    ]);
    expect(index.every((entry) => entry.boards.length > 0)).toBe(true);
  });

  it("lists every notes course in a group and gives working shortcuts", () => {
    const groups = notesIndexGroups();
    const total = groups.reduce((sum, group) => sum + group.courseCount, 0);
    expect(total).toBeGreaterThan(100);
    for (const group of groups) {
      expect(group.subjects.length).toBeGreaterThan(0);
      for (const subject of group.subjects) {
        for (const course of subject.courses) {
          expect(course.href).toMatch(/^\/courses\/[a-z0-9-]+\/study-notes\/$/);
        }
      }
    }
    const shortcuts = notesShortcuts(groups);
    expect(shortcuts.length).toBeGreaterThan(5);
    expect(shortcuts[0]).toMatchObject({
      label: "Mathematics",
      href: "/study-notes/#subject-mathematics",
    });
    for (const shortcut of shortcuts) {
      expect(shortcut.href).toMatch(/^\/study-notes\/#subject-[a-z0-9-]+$/);
    }
  });

  it("lists the grade calculator, lookup, reverse calculator, converters, timetable, planner and tracker", () => {
    const ids = STUDY_TOOLS.map((tool) => tool.id);
    expect(ids).toEqual([
      "grade-calculator",
      "boundary-explorer",
      "boundary-lookup",
      "mark-needed",
      "grade-converter",
      "exam-timetable",
      "grade-converter-old-new",
      "revision-planner",
      "mock-tracker",
      "planner",
      "mocks",
    ]);
    for (const tool of STUDY_TOOLS) {
      expect(tool.to.endsWith("/")).toBe(true);
    }
  });
});
