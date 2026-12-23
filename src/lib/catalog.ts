import CATALOG from "@/data/gcse-catalog.json";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

export type CatalogBoard = {
  name: string;
  subjects: string[];
  labels: Record<string, string>;
  first: number | null;
  last: number | null;
  /** Subjects with official past papers but no boundary table (Combined Science). */
  papersOnly?: string[];
};

const BOARDS = CATALOG.boards as unknown as CatalogBoard[];

export const GCSE_CATALOG = BOARDS;

export function listBoards(): string[] {
  return BOARDS.map((board) => board.name);
}

export function listSubjects(board: string): string[] {
  return BOARDS.find((item) => item.name === board)?.subjects ?? [];
}

/** Display name without component-paper codes or a redundant tier suffix. */
export function subjectLabel(board: string, subject: string): string {
  return BOARDS.find((item) => item.name === board)?.labels?.[subject] ?? subject;
}

export function boardRange(board: string): { first: number; last: number } | null {
  const item = BOARDS.find((entry) => entry.name === board);
  if (!item || item.first == null || item.last == null) return null;
  return { first: item.first, last: item.last };
}

export function hasSubject(board: string, subject: string): boolean {
  return listSubjects(board).includes(subject);
}

export function isPaperOnly(board: string, subject: string): boolean {
  return BOARDS.find((item) => item.name === board)?.papersOnly?.includes(subject) ?? false;
}

export function resolveBoard(slug: string): string | null {
  return BOARDS.find((board) => boardSlug(board.name) === slug)?.name ?? null;
}

export function resolveSubject(board: string, slug: string): string | null {
  return listSubjects(board).find((subject) => subjectSlug(subject) === slug) ?? null;
}
