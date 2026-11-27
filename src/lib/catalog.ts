import CATALOG from "@/data/gcse-catalog.json";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

export type CatalogBoard = {
  name: string;
  subjects: string[];
  first: number | null;
  last: number | null;
};

const BOARDS = CATALOG.boards as CatalogBoard[];

export const GCSE_CATALOG = BOARDS;

export function listBoards(): string[] {
  return BOARDS.map((board) => board.name);
}

export function listSubjects(board: string): string[] {
  return BOARDS.find((item) => item.name === board)?.subjects ?? [];
}

export function boardRange(board: string): { first: number; last: number } | null {
  const item = BOARDS.find((entry) => entry.name === board);
  if (!item || item.first == null || item.last == null) return null;
  return { first: item.first, last: item.last };
}

export function hasSubject(board: string, subject: string): boolean {
  return listSubjects(board).includes(subject);
}

export function resolveBoard(slug: string): string | null {
  return BOARDS.find((board) => boardSlug(board.name) === slug)?.name ?? null;
}

export function resolveSubject(board: string, slug: string): string | null {
  return listSubjects(board).find((subject) => subjectSlug(subject) === slug) ?? null;
}
