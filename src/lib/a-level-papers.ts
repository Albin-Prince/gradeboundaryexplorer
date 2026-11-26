import A_LEVEL_INDEX from "@/data/a-level-papers-index.json";

export type ALevelDocumentKind = "qp" | "ms" | "er";

export type ALevelPaper = {
  code: string;
  label: string;
  spec: string;
  qp: string | null;
  ms: string | null;
  er: string | null;
};

export type ALevelSeries = {
  id: string;
  label: string;
  year: number;
  month: string;
  papers: ALevelPaper[];
};

export type ALevelSubjectData = {
  board: string;
  subject: string;
  page: string;
  specs: { code: string; label: string }[];
  series: ALevelSeries[];
  counts: { series: number; papers: number; documents: number };
};

export type ALevelSubjectSummary = {
  name: string;
  slug: string;
  count: number;
  series: number;
  papers: number;
  specs: number;
};

export type ALevelBoard = {
  name: string;
  subjects: ALevelSubjectSummary[];
};

export type ALevelIndex = { boards: Record<string, ALevelBoard> };

export const ALEVEL_INDEX = A_LEVEL_INDEX as ALevelIndex;

export const ALEVEL_BOARDS = Object.values(ALEVEL_INDEX.boards).sort((a, b) =>
  a.name.localeCompare(b.name),
);

export const ALEVEL_BOARD_SOURCES: Record<string, string> = {
  AQA: "https://www.aqa.org.uk/find-past-papers-and-mark-schemes",
  Edexcel: "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html",
  OCR: "https://www.ocr.org.uk/qualifications/past-paper-finder/",
};

export const ALEVEL_REVIEWED = "26 November 2026";
export const ALEVEL_REPORT_EMAIL = "albinprinceashok@gmail.com";

export function aLevelBoard(value: string | undefined): ALevelBoard | undefined {
  if (!value) return undefined;
  return ALEVEL_BOARDS.find((board) => board.name.toLowerCase() === value.toLowerCase());
}

export function aLevelSubject(
  board: string | undefined,
  value: string | undefined,
): ALevelSubjectSummary | undefined {
  return aLevelBoard(board)?.subjects.find((subject) => subject.slug === value);
}

export function aLevelSubjectPath(board: string, subject: string): string {
  return `/courses/a-level/${board.toLowerCase()}/${subject}`;
}

export async function loadALevelSubject(
  board: string,
  subject: string,
): Promise<ALevelSubjectData> {
  const res = await fetch(`/data/a-level/${board.toLowerCase()}/${subject}.json`);
  if (!res.ok) throw new Error(`A-Level papers could not be loaded (${res.status}).`);
  return (await res.json()) as ALevelSubjectData;
}
