import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  requireActiveAccount,
  requireSupabaseAuth,
  requireTermsAccepted,
} from "@/integrations/supabase/auth-middleware";

// Bound the shape as well as each value: a record is user-controlled and must
// not be able to grow without limit before it reaches Postgres.
function marksRecord(value: z.ZodNumber) {
  return z
    .record(z.string().min(1).max(80), value)
    .refine((record) => Object.keys(record).length <= 40, {
      message: "Too many mark entries",
    });
}

export const listPinned = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth, requireTermsAccepted])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const { data, error } = await supabase
      .from("pinned_subjects")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) {
      console.error("[mocks] op failed", error);
      throw new Error("Operation failed. Please try again.");
    }
    return data || [];
  });

export const addPinned = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth, requireActiveAccount, requireTermsAccepted])
  .validator(
    z.object({
      qual: z.string().min(1).max(50),
      board: z.string().min(1).max(50),
      subject: z.string().min(1).max(200),
      tier: z.string().min(1).max(50),
    }),
  )
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    const { data: row, error } = await supabase
      .from("pinned_subjects")
      .insert({ ...data, user_id: userId })
      .select()
      .single();
    if (error) {
      console.error("[mocks] op failed", error);
      throw new Error("Operation failed. Please try again.");
    }
    return row;
  });

export const removePinned = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth, requireActiveAccount, requireTermsAccepted])
  .validator(z.object({ id: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    const { supabase } = context;
    const { error } = await supabase.from("pinned_subjects").delete().eq("id", data.id);
    if (error) {
      console.error("[mocks] op failed", error);
      throw new Error("Operation failed. Please try again.");
    }
    return { ok: true };
  });

export const listMocks = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth, requireTermsAccepted])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const { data, error } = await supabase
      .from("mock_scores")
      .select("*")
      .order("mock_date", { ascending: true });
    if (error) {
      console.error("[mocks] op failed", error);
      throw new Error("Operation failed. Please try again.");
    }
    return data || [];
  });

export const addMock = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth, requireActiveAccount, requireTermsAccepted])
  .validator(
    z.object({
      qual: z.string().min(1).max(50),
      board: z.string().min(1).max(50),
      subject: z.string().min(1).max(200),
      tier: z.string().min(1).max(50),
      mock_label: z.string().min(1).max(50),
      mock_color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
      mock_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      marks: marksRecord(z.number().min(0).max(1000)),
      max_marks: marksRecord(z.number().min(1).max(1000)),
      notes: z.string().max(500).optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    const { data: row, error } = await supabase
      .from("mock_scores")
      .insert({ ...data, user_id: userId })
      .select()
      .single();
    if (error) {
      console.error("[mocks] op failed", error);
      throw new Error("Operation failed. Please try again.");
    }
    return row;
  });

export const updateMock = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth, requireActiveAccount, requireTermsAccepted])
  .validator(
    z.object({
      id: z.string().uuid(),
      mock_label: z.string().min(1).max(50),
      mock_color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
      mock_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      marks: marksRecord(z.number().min(0).max(1000)),
      max_marks: marksRecord(z.number().min(1).max(1000)),
      notes: z.string().max(500).optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    const { id, ...updates } = data;
    const { data: row, error } = await supabase
      .from("mock_scores")
      .update(updates)
      .eq("id", id)
      .eq("user_id", userId)
      .select()
      .single();
    if (error) {
      console.error("[mocks] op failed", error);
      throw new Error("Operation failed. Please try again.");
    }
    return row;
  });

export const deleteMock = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth, requireActiveAccount, requireTermsAccepted])
  .validator(z.object({ id: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    const { error } = await supabase
      .from("mock_scores")
      .delete()
      .eq("id", data.id)
      .eq("user_id", userId);
    if (error) {
      console.error("[mocks] op failed", error);
      throw new Error("Operation failed. Please try again.");
    }
    return { ok: true };
  });
