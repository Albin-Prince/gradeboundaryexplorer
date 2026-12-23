import { describe, expect, it } from "vitest";

import PAPERS from "@/data/papers.json";
import { docViewerLinks, seriesHeaderReport, type PaperEntry, type PaperSeries } from "./papers";

type GcsePapers = Record<string, Record<string, { papers: PaperSeries[] }>>;
const DATA = PAPERS as unknown as GcsePapers;

function seriesOf(board: string, subject: string, id: string): PaperSeries {
  const series = DATA[board]?.[subject]?.papers.find((row) => row.id === id);
  if (!series) throw new Error(`Missing series ${board} / ${subject} / ${id}`);
  return series;
}

function paperOf(series: PaperSeries, code: string): PaperEntry {
  const paper = series.papers.find((row) => row.code === code);
  if (!paper) throw new Error(`Missing paper ${series.id} / ${code}`);
  return paper;
}

function row(code: string, links: Partial<PaperEntry> = {}): PaperEntry {
  return { code, label: `Paper ${code}`, qp: null, ms: null, er: null, ...links };
}

function rows(papers: PaperEntry[]): PaperSeries {
  return { id: "2025-jun", label: "June 2025", year: 2025, month: "JUN", papers };
}

/** The viewer search fields for a series header's quick Examiner report button. */
function headerLinks(series: PaperSeries) {
  const report = seriesHeaderReport(series);
  return report ? docViewerLinks(report, "er") : null;
}

describe("series-header examiner report", () => {
  it("leaves the AQA History June 2023 Paper 1A report unpaired from Paper 1AA", () => {
    // Regression: the header used to take the first question paper and mark
    // scheme in the series, so the Paper 1A report opened beside Paper 1AA's.
    const series = seriesOf("AQA", "History", "2023-jun");
    const paper1A = paperOf(series, "1A");
    expect(seriesHeaderReport(series)).toBe(paper1A);
    expect(headerLinks(series)).toEqual({
      src: paper1A.er,
      doc: "er",
      qp: undefined,
      ms: undefined,
      er: paper1A.er,
    });
    // Paper 1AA holds the question paper and mark scheme the old header borrowed.
    const paper1AA = paperOf(series, "1AA");
    expect(paper1AA.qp).not.toBeNull();
    expect(paper1AA.ms).not.toBeNull();
  });

  it("pairs the AQA History June 2025 Paper 1B report with its own question paper", () => {
    const series = seriesOf("AQA", "History", "2025-jun");
    const paper1B = paperOf(series, "1B");
    expect(seriesHeaderReport(series)).toBe(paper1B);
    expect(headerLinks(series)).toEqual({
      src: paper1B.er,
      doc: "er",
      qp: paper1B.qp,
      ms: undefined,
      er: paper1B.er,
    });
    expect(paper1B.qp).not.toBe(paperOf(series, "1AA").qp);
    expect(docViewerLinks(paper1B, "ms")).toBeNull();
  });

  it("prefers a report on a paper row over an earlier report-only row", () => {
    const reportOnly = row("EN", { er: "https://example.test/endorsement.pdf" });
    const full = row("1B", {
      qp: "https://example.test/1b-qp.pdf",
      er: "https://example.test/1b-er.pdf",
    });
    expect(seriesHeaderReport(rows([reportOnly, full]))).toBe(full);
  });

  it("falls back to the first report-only row when no report row has a paper", () => {
    const first = row("EN", { er: "https://example.test/endorsement.pdf" });
    const second = row("1A", { er: "https://example.test/1a-er.pdf" });
    const other = row("1AA", { qp: "https://example.test/1aa-qp.pdf" });
    expect(seriesHeaderReport(rows([first, second, other]))).toBe(first);
  });

  it("returns nothing when the series has no examiner report", () => {
    const papers = [row("1AA", { qp: "https://example.test/1aa-qp.pdf" })];
    expect(headerLinks(rows(papers))).toBeNull();
  });
});
