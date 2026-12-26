import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { assertAdmin } from "./is-admin.functions";
import { PAPER_TOPICS_MIGRATION } from "./topics";

const ERR_GENERIC = "Operation failed. Please try again.";
const ERR_MISSING_TABLE = `Topic overrides are not available yet. Apply supabase/migrations/${PAPER_TOPICS_MIGRATION} to enable saving tags.`;

export type PaperTopicRow = {
  id: string;
  qual: string;
  board: string;
  subject: string;
  tier: string;
  series_id: string;
  paper_code: string;
  question: string;
  topic: string;
  updated_by: string | null;
  created_at: string;
  updated_at: string;
};

export type PaperTopicsList = {
  available: boolean;
  rows: PaperTopicRow[];
  message?: string;
};

type DbError = { code?: string; message?: string } | null;
type ListResult = { data: PaperTopicRow[] | null; error: DbError };
type RowResult = { data: PaperTopicRow | null; error: DbError };
type DeleteResult = { error: DbError };

type ListQuery = PromiseLike<ListResult> & {
  order: (column: string, opts?: { ascending?: boolean }) => PromiseLike<ListResult>;
};
type SelectQuery = PromiseLike<RowResult> & {
  single: () => PromiseLike<RowResult>;
  maybeSingle: () => PromiseLike<RowResult>;
};
type LooseDb = {
  from: (table: string) => {
    select: (columns?: string) => ListQuery;
    insert?: never;
    upsert: (
      row: Record<string, unknown>,
      opts?: { onConflict?: string },
    ) => {
      select: (columns?: string) => SelectQuery;
    };
    delete: () => { eq: (column: string, value: unknown) => PromiseLike<DeleteResult> };
  };
};

// The generated Database type predates the paper_topics migration. Keep the
// narrow query surface local so the rest of the app stays strictly typed.
function topicDb(): LooseDb {
  return supabaseAdmin as unknown as LooseDb;
}

function isMissingTable(error: DbError): boolean {
  if (!error) return false;
  const code = String(error.code ?? "");
  const message = String(error.message ?? "").toLowerCase();
  return (
    code === "42P01" ||
    code === "PGRST205" ||
    (message.includes("paper_topics") &&
      (message.includes("does not exist") || message.includes("could not find the table")))
  );
}

const QUAL = z.enum(["GCSE", "A-Level"]);

/** Public read of saved admin overrides; missing table is reported, not thrown. */
export const listPaperTopics = createServerFn({ method: "GET" }).handler(
  async (): Promise<PaperTopicsList> => {
    try {
      const { data, error } = await topicDb()
        .from("paper_topics")
        .select("*")
        .order("updated_at", { ascending: false });
      if (error) {
        if (isMissingTable(error)) {
          return {
            available: false,
            rows: [],
            message: "Topic overrides table is not available yet.",
          };
        }
        console.error("[topics] list failed", error);
        throw new Error(ERR_GENERIC);
      }
      return { available: true, rows: data ?? [] };
    } catch (error) {
      if (error instanceof Error && error.message === ERR_GENERIC) throw error;
      console.error("[topics] list failed", error);
      return { available: false, rows: [], message: "Topic overrides could not be loaded." };
    }
  },
);

const upsertInput = z.object({
  qual: QUAL,
  board: z.string().trim().min(1).max(40),
  subject: z.string().trim().min(1).max(200),
  tier: z.string().trim().max(80).optional().default(""),
  series_id: z.string().trim().max(80).optional().default(""),
  paper_code: z.string().trim().min(1).max(200),
  question: z.string().trim().max(40).optional().default(""),
  topic: z.string().trim().min(1).max(500),
});

/** Admin-only create/update of one topic tag (paper-level or question-level). */
export const upsertPaperTopic = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(upsertInput)
  .handler(async ({ context, data }): Promise<PaperTopicRow> => {
    await assertAdmin(context.supabase, context.userId);
    const row = {
      qual: data.qual,
      board: data.board,
      subject: data.subject,
      tier: data.tier ?? "",
      series_id: data.series_id ?? "",
      paper_code: data.paper_code,
      question: (data.question ?? "").toUpperCase(),
      topic: data.topic,
      updated_by: context.userId,
      updated_at: new Date().toISOString(),
    };
    const { data: saved, error } = await topicDb()
      .from("paper_topics")
      .upsert(row, {
        onConflict: "qual,board,subject,tier,series_id,paper_code,question",
      })
      .select("*")
      .single();
    if (error) {
      if (isMissingTable(error)) throw new Error(ERR_MISSING_TABLE);
      console.error("[topics] upsert failed", error);
      throw new Error(ERR_GENERIC);
    }
    if (!saved) throw new Error(ERR_GENERIC);
    return saved;
  });

/** Admin-only delete of a saved topic override. */
export const deletePaperTopic = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ id: z.string().uuid() }))
  .handler(async ({ context, data }): Promise<{ ok: true }> => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await topicDb().from("paper_topics").delete().eq("id", data.id);
    if (error) {
      if (isMissingTable(error)) throw new Error(ERR_MISSING_TABLE);
      console.error("[topics] delete failed", error);
      throw new Error(ERR_GENERIC);
    }
    return { ok: true };
  });
