/** Pure CSV helpers for the mocks tracker (no React imports, safe for unit tests). */

type CsvRecord = { [key: string]: unknown };

function csvCell(value: unknown): string {
  return `"${String(value ?? "")
    .replace(/\r?\n/g, " ")
    .replace(/"/g, '""')}"`;
}

function rowStats(record: CsvRecord): {
  mark: number;
  max: number;
  percent: number;
  kind: "test" | "papers" | "mock";
} {
  const marks = (record.marks as Record<string, number> | undefined) ?? {};
  const maxMarks = (record.max_marks as Record<string, number> | undefined) ?? {};
  const rawMark = Number(marks.overall ?? 0);
  const rawMax = Number(maxMarks.overall ?? 0);
  const mark = Number.isFinite(rawMark) ? rawMark : 0;
  const max = Number.isFinite(rawMax) ? rawMax : 0;
  const kind =
    Number(marks.__test) === 1
      ? "test"
      : Object.keys(marks).some((key) => key.startsWith("paper"))
        ? "papers"
        : "mock";
  return {
    mark,
    max,
    percent: max > 0 ? Math.round((mark / max) * 100) : 0,
    kind,
  };
}

/** Per-subject export used beside one subject's results (and accepted by BulkImport). */
export function toResultsCsv(entries: CsvRecord[]): string {
  const rows = [
    ["label", "date", "kind", "mark", "max", "percent", "notes"],
    ...entries.map((entry) => {
      const record = entry as Record<string, unknown>;
      const { mark, max, percent, kind } = rowStats(record);
      return [
        csvCell(record.mock_label),
        csvCell(record.mock_date),
        csvCell(kind),
        String(mark),
        String(max),
        String(percent),
        csvCell(record.notes),
      ].join(",");
    }),
  ];
  return rows.map((row) => (Array.isArray(row) ? row.join(",") : row)).join("\n");
}

/**
 * All-subject export for the student's own tracker rows. Subject columns let
 * BulkImport put each row back on the right pinned subject; the header names
 * match the import parser's `label,date,kind,qual,board,subject,tier,mark,max,percent,notes`.
 */
export function toAllMocksCsv(entries: CsvRecord[]): string {
  const rows = [
    [
      "label",
      "date",
      "kind",
      "qual",
      "board",
      "subject",
      "tier",
      "mark",
      "max",
      "percent",
      "notes",
    ],
    ...entries.map((entry) => {
      const record = entry as Record<string, unknown>;
      const { mark, max, percent, kind } = rowStats(record);
      return [
        csvCell(record.mock_label),
        csvCell(record.mock_date),
        csvCell(kind),
        csvCell(record.qual),
        csvCell(record.board),
        csvCell(record.subject),
        csvCell(record.tier),
        String(mark),
        String(max),
        String(percent),
        csvCell(record.notes),
      ].join(",");
    }),
  ];
  return rows.map((row) => (Array.isArray(row) ? row.join(",") : row)).join("\n");
}

export function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (inQuotes) {
      if (char === '"') {
        if (line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        current += char;
      }
    } else if (char === '"' && current.trim() === "") {
      // Allow leading whitespace before an opening quote: `  "a,b"`.
      current = "";
      inQuotes = true;
    } else if (char === ",") {
      fields.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  fields.push(current.trim());
  return fields;
}
