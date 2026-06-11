import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const ERR_GENERIC = "Operation failed. Please try again.";
const ERR_NOT_FOUND = "Not found";
const ERR_UNAUTHORIZED = "Unauthorized";

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "page"
  );
}

async function assertAdmin(supabase: any, userId: string) {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error) {
    console.error("[pages] role check failed", error);
    throw new Error(ERR_GENERIC);
  }
  if (!data) throw new Error(ERR_UNAUTHORIZED);
}

async function attachUrls(supabase: any, files: any[]) {
  if (!files || files.length === 0) return files || [];
  return Promise.all(
    files.map(async (f: any) => {
      const { data } = await supabase.storage
        .from("page-assets")
        .createSignedUrl(f.storage_path, 60 * 60);
      return { ...f, url: data?.signedUrl };
    }),
  );
}

// ---------- Admin-facing ----------

export const isAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    try {
      await assertAdmin(context.supabase, context.userId);
      return { isAdmin: true };
    } catch {
      return { isAdmin: false };
    }
  });

export const listPagesAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data, error } = await context.supabase
      .from("pages")
      .select(`*, files:page_files(*)`)
      .order("placement", { ascending: true })
      .order("footer_column", { ascending: true, nullsFirst: true })
      .order("sort_order", { ascending: true });
    if (error) {
      console.error("[pages] list failed", error);
      throw new Error(ERR_GENERIC);
    }
    const pages = data || [];
    for (const p of pages) {
      p.files = await attachUrls(context.supabase, p.files || []);
    }
    return pages;
  });

const PlacementSchema = z.enum(["sidebar", "footer"]);
const FooterColumnSchema = z
  .enum(["Resources", "Dashboard", "Company", "Subjects"])
  .nullable()
  .optional();

export const upsertPage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    (input: {
      id?: string;
      title: string;
      text?: string;
      slug?: string;
      placement?: "sidebar" | "footer";
      footer_column?: string | null;
      sort_order?: number;
    }) =>
      z
        .object({
          id: z.string().uuid().optional(),
          title: z.string().min(1).max(200),
          text: z.string().max(20000).optional().default(""),
          slug: z
            .string()
            .min(1)
            .max(80)
            .regex(/^[a-z0-9-]+$/)
            .optional(),
          placement: PlacementSchema.optional(),
          footer_column: FooterColumnSchema,
          sort_order: z.number().int().min(0).max(10000).optional(),
        })
        .parse(input),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const row: any = {
      title: data.title,
      text: data.text ?? "",
      slug: data.slug || slugify(data.title),
      created_by: context.userId,
      placement: data.placement ?? "footer",
      footer_column: data.placement === "footer" ? (data.footer_column ?? "Resources") : null,
      sort_order: data.sort_order ?? 0,
    };
    if (data.id) row.id = data.id;
    const { data: saved, error } = await context.supabase
      .from("pages")
      .upsert(row)
      .select()
      .single();
    if (error) {
      console.error("[pages] upsert failed", error);
      throw new Error(ERR_GENERIC);
    }
    return saved;
  });

export const reorderPages = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    (input: {
      items: Array<{
        id: string;
        placement: "sidebar" | "footer";
        footer_column: string | null;
        sort_order: number;
      }>;
    }) =>
      z
        .object({
          items: z
            .array(
              z.object({
                id: z.string().uuid(),
                placement: PlacementSchema,
                footer_column: z.string().max(50).nullable(),
                sort_order: z.number().int().min(0).max(10000),
              }),
            )
            .max(500),
        })
        .parse(input),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    // Run updates sequentially via supabase client (no transaction needed: each is idempotent)
    for (const it of data.items) {
      const { error } = await context.supabase
        .from("pages")
        .update({
          placement: it.placement,
          footer_column: it.placement === "footer" ? it.footer_column : null,
          sort_order: it.sort_order,
        })
        .eq("id", it.id);
      if (error) {
        console.error("[pages] reorder failed", error);
        throw new Error(ERR_GENERIC);
      }
    }
    return { ok: true };
  });

export const deletePage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("pages").delete().eq("id", data.id);
    if (error) {
      console.error("[pages] delete failed", error);
      throw new Error(ERR_GENERIC);
    }
    return { success: true };
  });

export const registerPageFile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    (input: {
      page_id: string;
      name: string;
      mime: string;
      storage_path: string;
      is_image: boolean;
    }) =>
      z
        .object({
          page_id: z.string().uuid(),
          name: z.string().min(1).max(255),
          mime: z.string().min(1).max(100),
          storage_path: z.string().min(1).max(500),
          is_image: z.boolean(),
        })
        .parse(input),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data: row, error } = await context.supabase
      .from("page_files")
      .insert(data)
      .select()
      .single();
    if (error) {
      console.error("[pages] register file failed", error);
      throw new Error(ERR_GENERIC);
    }
    return row;
  });

export const deletePageFile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await context.supabase.from("page_files").delete().eq("id", data.id);
    if (error) {
      console.error("[pages] delete file failed", error);
      throw new Error(ERR_GENERIC);
    }
    return { success: true };
  });

// ---------- Public-facing ----------

export const listPagesPublic = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("pages")
    .select("id, slug, title, placement, footer_column, sort_order")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[pages] public list failed", error);
    throw new Error(ERR_GENERIC);
  }
  return data || [];
});

export const getPagePublic = createServerFn({ method: "POST" })
  .inputValidator((input: { slug: string }) =>
    z
      .object({
        slug: z
          .string()
          .min(1)
          .max(80)
          .regex(/^[a-z0-9-]+$/),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: page, error } = await supabaseAdmin
      .from("pages")
      .select(`id, slug, title, text, files:page_files(id, name, mime, storage_path, is_image)`)
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) {
      console.error("[pages] public get failed", error);
      throw new Error(ERR_GENERIC);
    }
    if (!page) throw new Error(ERR_NOT_FOUND);
    page.files = await attachUrls(supabaseAdmin, page.files || []);
    return page;
  });
