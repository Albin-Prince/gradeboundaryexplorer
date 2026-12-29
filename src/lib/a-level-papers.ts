import A_LEVEL_INDEX from "@/data/a-level-papers-index.json";
import { DATA_CHECKED } from "@/lib/site";

export type ALevelDocumentKind = "qp" | "ms" | "er";

export type ALevelPaper = {
  code: string;
  label: string;
  spec: string;
  qp: string | null;
  ms: string | null;
  er: string | null;
  audio?: string | null;
  transcript?: string | null;
  speaking?: string | null;
  script?: string | null;
  topic?: string | null;
  questionTopics?: Record<string, string> | null;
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

export const ALEVEL_REVIEWED = DATA_CHECKED;
export const ALEVEL_REPORT_EMAIL = "albinprinceashok@gmail.com";

// A-Level boundaries and past papers were imported from different board PDFs,
// so some subjects use different titles. These aliases map both ways without
// loading the boundary dataset into the header/search bundle.

// Boundary subject title -> one or more paper-library subject slugs.
const BOUNDARY_TO_PAPER_SLUGS: Record<string, Record<string, string[]>> = {
  AQA: {
    "D&T: Fashion and Textiles": ["design-and-technology"],
    "D&T: Product Design": ["design-and-technology"],
    "Drama and Theatre": ["drama"],
  },
  Edexcel: {
    "Art and Design (3D Design)": ["art-and-design"],
    "Art and Design (Art, Craft and Design)": ["art-and-design"],
    "Art and Design (Fine Art)": ["art-and-design"],
    "Art and Design (Graphic Communication)": ["art-and-design"],
    "Art and Design (Photography)": ["art-and-design"],
    "Art and Design (Textile Design)": ["art-and-design"],
    "Biology A (Salters Nuffield)": ["biology"],
    "Biology B": ["biology"],
    "Design and Technology": ["product-design"],
    "Economics A": ["economics"],
    "Economics B": ["economics-b"],
    "English Language & Literature": ["english-language-and-literature"],
  },
  OCR: {
    "Law (H415)": ["law"],
    "Law (H418)": ["law"],
  },
};

// Paper subject slug -> boundary subject titles where the names do not match.
const PAPER_SLUG_TO_BOUNDARY_SUBJECTS: Record<string, Record<string, string[]>> = {
  AQA: {
    "design-and-technology": ["D&T: Product Design", "D&T: Fashion and Textiles"],
    drama: ["Drama and Theatre"],
  },
  Edexcel: {
    "art-and-design": [
      "Art and Design (3D Design)",
      "Art and Design (Art, Craft and Design)",
      "Art and Design (Fine Art)",
      "Art and Design (Graphic Communication)",
      "Art and Design (Photography)",
      "Art and Design (Textile Design)",
    ],
    biology: ["Biology A (Salters Nuffield)", "Biology B"],
    "product-design": ["Design and Technology"],
    economics: ["Economics A"],
    "english-language-and-literature": ["English Language & Literature"],
  },
  OCR: {
    law: ["Law (H418)", "Law (H415)"],
  },
};

function normalizeALevelSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Boundary subject titles that correspond to an A-Level paper-library subject. */
export function aLevelBoundarySubjects(boardName: string, paperSlug: string): string[] {
  const board = aLevelBoard(boardName);
  if (!board) return [];
  const mapped = PAPER_SLUG_TO_BOUNDARY_SUBJECTS[board.name]?.[paperSlug];
  if (mapped) return mapped;
  const reverse = Object.entries(BOUNDARY_TO_PAPER_SLUGS[board.name] ?? {})
    .filter(([, slugs]) => slugs.includes(paperSlug))
    .map(([name]) => name);
  if (reverse.length > 0) return reverse;
  const subject = board.subjects.find((item) => item.slug === paperSlug);
  return subject ? [subject.name] : [];
}

/** Paper-library subject slug for a boundary subject title, when one exists. */
export function aLevelPaperSubjectForBoundary(
  boardName: string,
  boundarySubject: string,
): string | undefined {
  const board = aLevelBoard(boardName);
  if (!board) return undefined;
  const mapped = BOUNDARY_TO_PAPER_SLUGS[board.name]?.[boundarySubject];
  if (mapped?.length) {
    return mapped.find((slug) => board.subjects.some((item) => item.slug === slug)) ?? mapped[0];
  }
  const candidate = normalizeALevelSlug(boundarySubject);
  return board.subjects.some((item) => item.slug === candidate) ? candidate : undefined;
}

/** In-app link that opens the explorer on A-Level, with the subject preselected where supported. */
export function aLevelBoundaryExplorerPath(boardName: string, boundarySubject: string): string {
  const params = new URLSearchParams({
    qual: "A-Level",
    board: boardName,
    subject: boundarySubject,
  });
  return `/explorer/?${params.toString()}`;
}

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
  return `/courses/a-level/${board.toLowerCase()}/${subject}/`;
}

const ALEVEL_STUDY_NOTES_COURSES: Record<string, Record<string, string>> = {
  AQA: {
    mathematics: "aqa-a-level-mathematics",
    biology: "aqa-a-level-biology",
    chemistry: "aqa-a-level-chemistry",
    physics: "aqa-a-level-physics",
    "computer-science": "aqa-a-level-computer-science",
    economics: "aqa-a-level-economics",
    geography: "aqa-a-level-geography",
    history: "aqa-a-level-history",
    psychology: "aqa-a-level-psychology",
    "english-literature-a": "aqa-a-level-english-literature",
    "further-mathematics": "aqa-a-level-further-mathematics",
  },
  Edexcel: {
    mathematics: "edexcel-a-level-mathematics",
    economics: "edexcel-a-level-economics",
    geography: "edexcel-a-level-geography",
  },
  OCR: {
    "computer-science": "ocr-a-level-computer-science",
    "mathematics-a": "ocr-a-level-mathematics",
  },
};

/** Course slug for a published A-level study-notes set, when one exists. */
export function aLevelStudyNotesCourse(
  boardName: string,
  subjectSlug: string,
): string | undefined {
  const board = aLevelBoard(boardName);
  if (!board) return undefined;
  return ALEVEL_STUDY_NOTES_COURSES[board.name]?.[subjectSlug];
}

export async function loadALevelSubject(
  board: string,
  subject: string,
): Promise<ALevelSubjectData> {
  const res = await fetch(`/data/a-level/${board.toLowerCase()}/${subject}.json`);
  if (!res.ok) throw new Error(`A-Level papers could not be loaded (${res.status}).`);
  return (await res.json()) as ALevelSubjectData;
}
