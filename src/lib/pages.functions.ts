import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const BUCKET = "page-assets";
const SIGNED_TTL = 60 * 60 * 24 * 365; // 1 year

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60) || "page";
}

async function signFile(supabase: any, path: string): Promise<string> {
  const { data } = await supabase.storage.from(BUCKET).createSignedUrl(path, SIGNED_TTL);
  return data?.signedUrl || "";
}

/** Public: list all pages (just slug + title for nav) */
export const listPagesPublic = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("pages")
    .select("id, slug, title, updated_at")
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);
  return data || [];
});

/** Public: get a page + files (with signed URLs) */
export const getPagePublic = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => z.object({ slug: z.string().min(1).max(100) }).parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: page, error } = await supabaseAdmin
      .from("pages")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!page) return null;

    const { data: files } = await supabaseAdmin
      .from("page_files")
      .select("*")
      .eq("page_id", page.id)
      .order("sort", { ascending: true });

    const out = await Promise.all(
      (files || []).map(async (f: any) => ({
        ...f,
        url: await signFile(supabaseAdmin, f.storage_path),
      })),
    );
    return { ...page, files: out };
  });

/** Ensure the calling user is admin (used by the legacy Admin/Admin@123 login). */
export const ensureAdminRole = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { userId, claims } = context;
    const email = (claims as any)?.email as string | undefined;
    if (email !== "admin@gradeexplorer.local") {
      // Allow if no admin exists yet (first admin bootstrapping)
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { count } = await supabaseAdmin
        .from("user_roles")
        .select("id", { head: true, count: "exact" })
        .eq("role", "admin");
      if ((count || 0) > 0) return { ok: false, isAdmin: false };
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: userId, role: "admin" })
      .select();
    return { ok: true, isAdmin: true };
  });

/** Check if the current user is admin */
export const isAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .maybeSingle();
    return { isAdmin: !!data };
  });

/** Admin: list pages with file metadata + signed urls */
export const listPagesAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase } = context;
    const { data: pages, error } = await supabase
      .from("pages")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    const { data: files } = await supabase.from("page_files").select("*");
    const byPage: Record<string, any[]> = {};
    for (const f of files || []) {
      (byPage[f.page_id] = byPage[f.page_id] || []).push(f);
    }
    const out = await Promise.all(
      (pages || []).map(async (p: any) => {
        const fs = byPage[p.id] || [];
        const withUrls = await Promise.all(
          fs.map(async (f: any) => ({
            ...f,
            url: (await supabase.storage.from(BUCKET).createSignedUrl(f.storage_path, SIGNED_TTL)).data?.signedUrl,
          })),
        );
        return { ...p, files: withUrls };
      }),
    );
    return out;
  });

/** Admin: upsert page */
export const upsertPage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id?: string; title: string; text: string; slug?: string }) =>
    z
      .object({
        id: z.string().uuid().optional(),
        title: z.string().min(1).max(200),
        text: z.string().max(50000).default(""),
        slug: z.string().max(100).optional(),
      })
      .parse(input),
  )
  .handler(async ({ context, data }) => {
    const { supabase, userId } = context;
    const slug = (data.slug && data.slug.length ? slugify(data.slug) : slugify(data.title));
    if (data.id) {
      const { data: p, error } = await supabase
        .from("pages")
        .update({ title: data.title, text: data.text, slug, updated_at: new Date().toISOString() })
        .eq("id", data.id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return p;
    }
    const { data: p, error } = await supabase
      .from("pages")
      .insert({ title: data.title, text: data.text, slug, created_by: userId })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return p;
  });

/** Admin: delete page (cascade deletes files via FK) */
export const deletePage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ context, data }) => {
    const { supabase } = context;
    const { data: files } = await supabase.from("page_files").select("storage_path").eq("page_id", data.id);
    if (files && files.length) {
      await supabase.storage.from(BUCKET).remove(files.map((f: any) => f.storage_path));
    }
    const { error } = await supabase.from("pages").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/** Admin: add a file (uploaded directly client->storage; here we just register the metadata) */
export const registerPageFile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { page_id: string; name: string; mime: string; storage_path: string; is_image: boolean }) =>
    z
      .object({
        page_id: z.string().uuid(),
        name: z.string().min(1).max(255),
        mime: z.string().max(100),
        storage_path: z.string().min(1).max(500),
        is_image: z.boolean(),
      })
      .parse(input),
  )
  .handler(async ({ context, data }) => {
    const { supabase } = context;
    const { data: f, error } = await supabase
      .from("page_files")
      .insert(data)
      .select()
      .single();
    if (error) throw new Error(error.message);
    const { data: signed } = await supabase.storage.from(BUCKET).createSignedUrl(data.storage_path, SIGNED_TTL);
    return { ...f, url: signed?.signedUrl };
  });

/** Admin: delete file */
export const deletePageFile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ context, data }) => {
    const { supabase } = context;
    const { data: row } = await supabase.from("page_files").select("storage_path").eq("id", data.id).maybeSingle();
    if (row) await supabase.storage.from("page-assets").remove([row.storage_path]);
    const { error } = await supabase.from("page_files").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });
