/** Pure CSV helpers for the mocks tracker (no React imports, safe for unit tests). */

export function toResultsCsv(entries: { [key: string]: unknown }[]): string {
  const rows = [
    ["label", "date", "kind", "mark", "max", "percent", "notes"],
    ...entries.map((entry) => {
      const record = entry as Record<string, unknown>;
      const marks = (record.marks as Record<string, number> | undefined) ?? {};
      const maxMarks = (record.max_marks as Record<string, number> | undefined) ?? {};
      const mark = Number(marks.overall ?? 0);
      const max = Number(maxMarks.overall ?? 0);
      const kind =
        Number(marks.__test) === 1
          ? "test"
          : Object.keys(marks).some((key) => key.startsWith("paper"))
            ? "papers"
            : "mock";
      const percent = max > 0 ? Math.round((mark / max) * 100) : 0;
      const escape = (value: unknown) => `"${String(value ?? "").replace(/"/g, '""')}"`;
      return [
        escape(record.mock_label),
        escape(record.mock_date),
        escape(kind),
        String(mark),
        String(max),
        String(percent),
        escape(record.notes),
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
