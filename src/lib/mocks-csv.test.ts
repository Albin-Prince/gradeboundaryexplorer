import { describe, expect, it } from "vitest";
import { parseCsvLine, toResultsCsv } from "./mocks-csv";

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
