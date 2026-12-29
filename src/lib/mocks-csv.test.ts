import { describe, expect, it } from "vitest";
import { parseCsvLine, toAllMocksCsv, toResultsCsv } from "./mocks-csv";

describe("parseCsvLine", () => {
  it("splits simple unquoted fields and trims whitespace", () => {
    expect(parseCsvLine("a,b,c")).toEqual(["a", "b", "c"]);
    expect(parseCsvLine("  label , 2026-01-02 , 65 , 80 ")).toEqual([
      "label",
      "2026-01-02",
      "65",
      "80",
    ]);
  });

  it("keeps commas inside quoted fields", () => {
    expect(parseCsvLine('"Paper 1, retake",2026-01-02,65,80')).toEqual([
      "Paper 1, retake",
      "2026-01-02",
      "65",
      "80",
    ]);
  });

  it("unescapes doubled quotes inside quoted fields", () => {
    expect(parseCsvLine('"said ""well done""",2026-01-02,65,80')).toEqual([
      'said "well done"',
      "2026-01-02",
      "65",
      "80",
    ]);
  });

  it("tolerates whitespace before an opening quote", () => {
    expect(parseCsvLine('  "a,b" , c')).toEqual(["a,b", "c"]);
  });

  it("preserves empty and trailing fields", () => {
    expect(parseCsvLine("a,,c")).toEqual(["a", "", "c"]);
    expect(parseCsvLine("a,b,")).toEqual(["a", "b", ""]);
    expect(parseCsvLine('a,"",c')).toEqual(["a", "", "c"]);
  });

  it("parses the exported header layout", () => {
    expect(parseCsvLine("label,date,kind,mark,max,percent,notes")).toEqual([
      "label",
      "date",
      "kind",
      "mark",
      "max",
      "percent",
      "notes",
    ]);
  });
});

describe("toResultsCsv", () => {
  it("writes the export header plus one row per entry", () => {
    const csv = toResultsCsv([
      {
        mock_label: "Paper 1",
        mock_date: "2026-01-02",
        marks: { overall: 65 },
        max_marks: { overall: 80 },
      },
    ]);
    const lines = csv.split("\n");
    expect(lines[0]).toBe("label,date,kind,mark,max,percent,notes");
    expect(lines).toHaveLength(2);
  });

  it("marks test entries so imports can preserve their kind", () => {
    const csv = toResultsCsv([
      {
        mock_label: "Topic quiz",
        mock_date: "2026-01-02",
        marks: { overall: 7, __test: 1 },
        max_marks: { overall: 10, __test: 1 },
      },
    ]);
    const fields = parseCsvLine(csv.split("\n")[1]);
    expect(fields[2]).toBe("test");
    expect(fields[3]).toBe("7");
    expect(fields[4]).toBe("10");
  });

  it("round-trips labels and notes containing commas and quotes", () => {
    const csv = toResultsCsv([
      {
        mock_label: 'Paper 1, "retake"',
        mock_date: "2026-01-02",
        marks: { overall: 65 },
        max_marks: { overall: 80 },
        notes: 'did "well", tired',
      },
    ]);
    const fields = parseCsvLine(csv.split("\n")[1]);
    expect(fields[0]).toBe('Paper 1, "retake"');
    expect(fields[1]).toBe("2026-01-02");
    expect(fields[3]).toBe("65");
    expect(fields[4]).toBe("80");
    expect(fields[6]).toBe('did "well", tired');
  });
});

describe("toAllMocksCsv", () => {
  it("exports every subject with subject columns and matching kind", () => {
    const csv = toAllMocksCsv([
      {
        mock_label: "Mock 1",
        mock_date: "2026-01-10",
        qual: "GCSE",
        board: "AQA",
        subject: "Mathematics",
        tier: "Higher",
        marks: { overall: 142, paper1: 50 },
        max_marks: { overall: 240, paper1: 80 },
        notes: "first try",
      },
      {
        mock_label: "Topic quiz",
        mock_date: "2026-02-01",
        qual: "A-Level",
        board: "OCR",
        subject: "Biology (H420)",
        tier: "Overall",
        marks: { overall: 7, __test: 1 },
        max_marks: { overall: 10, __test: 1 },
      },
    ]);
    const lines = csv.split("\n");
    expect(lines).toHaveLength(3);
    expect(lines[0]).toBe("label,date,kind,qual,board,subject,tier,mark,max,percent,notes");
    const first = parseCsvLine(lines[1]);
    expect(first[0]).toBe("Mock 1");
    expect(first[2]).toBe("papers");
    expect(first[3]).toBe("GCSE");
    expect(first[4]).toBe("AQA");
    expect(first[5]).toBe("Mathematics");
    expect(first[6]).toBe("Higher");
    expect(first[7]).toBe("142");
    expect(first[8]).toBe("240");
    expect(first[9]).toBe("59");
    expect(first[10]).toBe("first try");
    const second = parseCsvLine(lines[2]);
    expect(second[0]).toBe("Topic quiz");
    expect(second[2]).toBe("test");
    expect(second[3]).toBe("A-Level");
    expect(second[5]).toBe("Biology (H420)");
    expect(second[9]).toBe("70");
  });

  it("handles empty lists, missing marks and quoted fields", () => {
    expect(toAllMocksCsv([])).toBe(
      "label,date,kind,qual,board,subject,tier,mark,max,percent,notes",
    );
    const csv = toAllMocksCsv([
      {
        mock_label: 'Paper 2, "retake"',
        mock_date: "2026-03-04",
        qual: "GCSE",
        board: "Edexcel",
        subject: "English, Language",
        tier: "Overall",
        notes: 'line one\nline "two"',
      },
    ]);
    const [header, row] = csv.split("\n");
    expect(header).toBe("label,date,kind,qual,board,subject,tier,mark,max,percent,notes");
    const fields = parseCsvLine(row);
    expect(fields[0]).toBe('Paper 2, "retake"');
    expect(fields[2]).toBe("mock");
    expect(fields[5]).toBe("English, Language");
    expect(fields[7]).toBe("0");
    expect(fields[8]).toBe("0");
    expect(fields[9]).toBe("0");
    expect(fields[10]).toBe('line one line "two"');
  });
});
