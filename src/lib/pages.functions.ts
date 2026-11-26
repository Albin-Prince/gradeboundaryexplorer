import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabase } from "@/integrations/supabase/client";

const ERR_GENERIC = "Operation failed. Please try again.";
const ERR_NOT_FOUND = "Not found";
const ERR_UNAUTHORIZED = "Unauthorized";

function slugify(input: string): string {
  return input.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "page";
}

async function assertAdmin(supabaseClient: any, userId: string) {
  const { data, error } = await supabaseClient.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle();
  if (error) { console.error("[pages] role check failed", error); throw new Error(ERR_GENERIC); }
  if (data) return;

  // The owner row in app_owners is the source of truth for this site. If the
  // matching admin role is missing (a database restore, or an account that has
  // not signed in since owner access moved into the database), repair it so the
  // owner can never be locked out of the panel they own.
  const { data: owner, error: ownerError } = await supabaseClient.rpc("is_owner", { _user_id: userId });
  if (ownerError) { console.error("[pages] owner check failed", ownerError); throw new Error(ERR_GENERIC); }
  if (!owner) throw new Error(ERR_UNAUTHORIZED);

  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error: grantError } = await supabaseAdmin.from("user_roles").insert({ user_id: userId, role: "admin" });
    if (grantError && !String(grantError.message).toLowerCase().includes("duplicate")) {
      console.error("[pages] owner admin repair failed", grantError);
    }
  } catch (repairError) {
    // The panel still opens for the owner; owner-only actions use the service
    // role, so access can be repaired from Admin → Users.
    console.error("[pages] owner admin repair unavailable", repairError);
  }
}

// Cache signed page-asset URLs in the server isolate for almost their full
// lifetime. This prevents repeated navigation from repeatedly signing the same file.
const signedAssetCache = new Map<string, { url?: string; expiresAt: number }>();
const signingInFlight = new Map<string, Promise<string | undefined>>();

async function signAsset(supabaseClient: any, path: string): Promise<string | undefined> {
  const cached = signedAssetCache.get(path);
  if (cached && cached.expiresAt > Date.now()) return cached.url;

  const existing = signingInFlight.get(path);
  if (existing) return existing;

  const promise = supabaseClient.storage.from("page-assets").createSignedUrl(path, 60 * 60)
    .then(({ data }: any) => {
      const url = data?.signedUrl;
      signedAssetCache.set(path, { url, expiresAt: Date.now() + 55 * 60 * 1000 });
      return url;
    })
    .finally(() => signingInFlight.delete(path));
  signingInFlight.set(path, promise);
  return promise;
}

async function attachUrls(supabaseClient: any, files: any[]) {
  if (!files || files.length === 0) return files || [];
  return Promise.all(files.map(async (f: any) => ({ ...f, url: await signAsset(supabaseClient, f.storage_path) })));
}

export const isAdmin = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  try { await assertAdmin(context.supabase, context.userId); return { isAdmin: true }; }
  catch (error) { console.error("[pages] isAdmin check failed", error); return { isAdmin: false }; }
});

export const listPagesAdmin = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  await assertAdmin(context.supabase, context.userId);
  const { data, error } = await context.supabase.from("pages").select(`*, files:page_files(*)`).order("placement", { ascending: true }).order("footer_column", { ascending: true, nullsFirst: true }).order("sort_order", { ascending: true });
  if (error) { console.error("[pages] list failed", error); throw new Error(ERR_GENERIC); }
  const pages = data || [];
  await Promise.all(pages.map(async (p: any) => { p.files = await attachUrls(context.supabase, p.files || []); }));
  return pages;
});

const PlacementSchema = z.enum(["sidebar", "footer"]);
const FooterColumnSchema = z.enum(["Resources", "Dashboard", "Company", "Subjects"]).nullable().optional();

export const upsertPage = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator(z.object({ id: z.string().uuid().optional(), title: z.string().min(1).max(200), text: z.string().max(20000).optional().default(""), slug: z.string().min(1).max(80).regex(/^[a-z0-9-]+$/).optional(), placement: PlacementSchema.optional(), footer_column: FooterColumnSchema, sort_order: z.number().int().min(0).max(10000).optional() })).handler(async ({ context, data }) => {
  await assertAdmin(context.supabase, context.userId);
  const row: any = { title: data.title, text: data.text ?? "", slug: data.slug || slugify(data.title), created_by: context.userId, placement: data.placement ?? "footer", footer_column: data.placement === "footer" ? (data.footer_column ?? "Resources") : null, sort_order: data.sort_order ?? 0 };
  if (data.id) row.id = data.id;
  const { data: saved, error } = await context.supabase.from("pages").upsert(row).select().single();
  if (error) { console.error("[pages] upsert failed", error); throw new Error(ERR_GENERIC); }
  return saved;
});

export const reorderPages = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator(z.object({ items: z.array(z.object({ id: z.string().uuid(), placement: PlacementSchema, footer_column: z.string().max(50).nullable(), sort_order: z.number().int().min(0).max(10000) })).max(500) })).handler(async ({ context, data }) => {
  await assertAdmin(context.supabase, context.userId);
  for (const it of data.items) {
    const { error } = await context.supabase.from("pages").update({ placement: it.placement, footer_column: it.placement === "footer" ? it.footer_column : null, sort_order: it.sort_order }).eq("id", it.id);
    if (error) { console.error("[pages] reorder failed", error); throw new Error(ERR_GENERIC); }
  }
  return { ok: true };
});

export const deletePage = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator(z.object({ id: z.string().uuid() })).handler(async ({ context, data }) => {
  await assertAdmin(context.supabase, context.userId);
  const { error } = await context.supabase.from("pages").delete().eq("id", data.id);
  if (error) { console.error("[pages] delete failed", error); throw new Error(ERR_GENERIC); }
  return { success: true };
});

export const registerPageFile = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator(z.object({ page_id: z.string().uuid(), name: z.string().min(1).max(255), mime: z.string().min(1).max(100), storage_path: z.string().min(1).max(500), is_image: z.boolean() })).handler(async ({ context, data }) => {
  await assertAdmin(context.supabase, context.userId);
  const { data: row, error } = await context.supabase.from("page_files").insert(data).select().single();
  if (error) { console.error("[pages] register file failed", error); throw new Error(ERR_GENERIC); }
  return row;
});

export const deletePageFile = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).validator(z.object({ id: z.string().uuid() })).handler(async ({ context, data }) => {
  await assertAdmin(context.supabase, context.userId);
  const { error } = await context.supabase.from("page_files").delete().eq("id", data.id);
  if (error) { console.error("[pages] delete file failed", error); throw new Error(ERR_GENERIC); }
  return { success: true };
});

export const listPagesPublic = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabase.from("pages").select("id, slug, title, placement, footer_column, sort_order").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
  if (error) { console.error("[pages] public list failed", error); throw new Error(ERR_GENERIC); }
  return data || [];
});

export const getPagePublic = createServerFn({ method: "POST" }).validator(z.object({ slug: z.string().min(1).max(80).regex(/^[a-z0-9-]+$/) })).handler(async ({ data }) => {
  const { data: page, error } = await supabase.from("pages").select(`id, slug, title, text, files:page_files(id, name, mime, storage_path, is_image)`).eq("slug", data.slug).maybeSingle();
  if (error) { console.error("[pages] public get failed", error); throw new Error(ERR_GENERIC); }
  if (!page) throw new Error(ERR_NOT_FOUND);
  page.files = await attachUrls(supabase, page.files || []);
  return page;
});
