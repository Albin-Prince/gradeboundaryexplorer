import { describe, expect, it } from "vitest";

import PAPERS from "@/data/papers.json";
import {
  documentLinkKind,
  docViewerLinks,
  isAudioDocument,
  isViewablePdf,
  isZipDocument,
  materialLinkKind,
  materialLinks,
  seriesHeaderReport,
  type PaperEntry,
  type PaperSeries,
} from "./papers";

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
  it("attaches the AQA History June 2023 section report to every option row", () => {
    // Regression: the section report used to sit on a report-only 1A row, so
    // the header could open it beside Paper 1AA's question paper. The importer
    // now copies the section report onto each 1AA-1AD / 1BA-1BE option row.
    const series = seriesOf("AQA", "History", "2023-jun");
    expect(series.papers.some((row) => row.code === "1A")).toBe(false);
    const paper1AA = paperOf(series, "1AA");
    expect(paper1AA.qp).not.toBeNull();
    expect(paper1AA.ms).not.toBeNull();
    expect(paper1AA.er).not.toBeNull();
    const report = seriesHeaderReport(series);
    expect(report).toBe(paper1AA);
    expect(headerLinks(series)).toEqual({
      src: paper1AA.er,
      doc: "er",
      qp: paper1AA.qp,
      ms: paper1AA.ms,
      er: paper1AA.er,
    });
  });

  it("pairs the recovered AQA History June 2025 Paper 1BB question paper with its own row", () => {
    const series = seriesOf("AQA", "History", "2025-jun");
    expect(series.papers.some((row) => row.code === "1B")).toBe(false);
    const paper1BB = paperOf(series, "1BB");
    expect(paper1BB.qp).not.toBeNull();
    expect(paper1BB.qp).not.toBe(paperOf(series, "1AA").qp);
    expect(paper1BB.ms).not.toBeNull();
    expect(paper1BB.er).not.toBeNull();
    expect(docViewerLinks(paper1BB, "er")).toEqual({
      src: paper1BB.er,
      doc: "er",
      qp: paper1BB.qp,
      ms: paper1BB.ms,
      er: paper1BB.er,
    });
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

describe("document link policy", () => {
  it("keeps MFL speaking materials separate from QP and opens them directly", () => {
    const series = seriesOf("Edexcel", "Spanish (1SP0)", "2025-jun");
    const paper = paperOf(series, "Paper 2F");
    expect(paper.qp).toBeNull();
    expect(paper.speaking).toMatch(/\.zip$/i);
    expect(isZipDocument(paper.speaking!)).toBe(true);
    expect(isViewablePdf(paper.speaking!)).toBe(false);
    expect(materialLinkKind(paper.speaking!)).toBe("zip");
    expect(materialLinks(paper)).toContainEqual({
      key: "speaking",
      label: "Speaking materials (ZIP)",
      url: paper.speaking,
    });
    expect(paper.er).toMatch(/\.pdf$/i);
    expect(documentLinkKind(paper.er!)).toBe("viewer");
    expect(isViewablePdf(paper.er!)).toBe(true);
  });

  it("labels and opens language audio and transcripts as direct material links", () => {
    const series = seriesOf("AQA", "Italian", "2025-jun");
    const paper = paperOf(series, "LF");
    expect(paper.audio).toMatch(/\.mp3$/i);
    expect(isAudioDocument(paper.audio!)).toBe(true);
    expect(isViewablePdf(paper.audio!)).toBe(false);
    expect(documentLinkKind(paper.audio!)).toBe("audio");
    expect(materialLinkKind(paper.audio!)).toBe("audio");
    const links = materialLinks(paper);
    expect(links.find((link) => link.key === "audio")).toEqual({
      key: "audio",
      label: "Listening audio (MP3)",
      url: paper.audio,
    });
    const higher = paperOf(series, "LH");
    const transcript = materialLinks(higher).find((link) => link.key === "transcript");
    expect(transcript?.label).toBe("Transcript");
    expect(materialLinkKind(transcript!.url)).toBe("direct");
    // PDF transcripts stay out of the viewer URL policy: only QP/MS/ER can be
    // passed to docViewerLinks, and material links always render as direct anchors.
    expect("transcript" in (docViewerLinks(higher, "qp") ?? {})).toBe(false);
  });

  it("attaches Edexcel listening packs as audio on the matching component row", () => {
    const series = seriesOf("Edexcel", "French (1FR0)", "2025-jun");
    const paper = paperOf(series, "Paper 1F");
    expect(paper.audio).toMatch(/\.zip$/i);
    expect(isZipDocument(paper.audio!)).toBe(true);
    expect(materialLinkKind(paper.audio!)).toBe("zip");
    expect(materialLinks(paper)).toContainEqual({
      key: "audio",
      label: "Listening audio (ZIP)",
      url: paper.audio,
    });
  });

  it("keeps only https PDFs on board hosts in the viewer", () => {
    expect(
      isViewablePdf(
        "https://www.ocr.org.uk/Images/500699-new-gcse-9-1-grade-boundaries-june-2018.pdf",
      ),
    ).toBe(true);
    expect(
      isZipDocument(
        "https://qualifications.pearson.com/content/dam/pdf/GCSE/Spanish/2016/Exam-materials/1sp0-2f-speaking-materials-2506.zip",
      ),
    ).toBe(true);
    expect(isZipDocument("https://example.test/file.zip")).toBe(false);
    expect(isViewablePdf("https://example.test/file.pdf")).toBe(false);
    expect(documentLinkKind("https://example.test/file.zip")).toBe("direct");
    expect(isAudioDocument("https://example.test/file.mp3")).toBe(false);
    expect(isAudioDocument("http://qualifications.pearson.com/file.mp3")).toBe(false);
  });
});
