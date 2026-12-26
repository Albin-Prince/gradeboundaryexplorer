import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import PAPERS from "@/data/papers.json";
import type { SubjectPapers } from "./papers";

const DATA = PAPERS as Record<
  string,
  Record<string, { page: string; papers: SubjectPapers["papers"] }>
>;

/**
 * Returns the official paper links for one subject. Keeping the dataset behind a
 * server function means a page downloads a few kB of links, not every board's.
 */
export const getSubjectPapers = createServerFn({ method: "GET" })
  .validator(
    z.object({
      board: z.string().min(1).max(40),
      subject: z.string().min(1).max(200),
    }),
  )
  .handler(async ({ data }): Promise<SubjectPapers | null> => {
    const entry = DATA[data.board]?.[data.subject];
    if (!entry) return null;
    return { board: data.board, subject: data.subject, page: entry.page, papers: entry.papers };
  });
