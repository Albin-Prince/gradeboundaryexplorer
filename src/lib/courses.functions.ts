import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabase } from "@/integrations/supabase/client";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { fetchGDriveContent } from "./gdrive-client";

const ERR = "Operation failed. Please try again.";
const ERR_NOT_FOUND = "Not found";

/**
 * Accept either a bare file ID or any Google Drive/Docs URL containing the
 * ID after /d/ — e.g. https://drive.google.com/file/d/FILE_ID/view
 */
function resolveFileId(input: string): string {
  const match = input.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : input.trim();
}

function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "item"
  );
}

async function assertAdmin(supabaseClient: any, userId: string) {
  const { data, error } = await supabaseClient
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error) throw new Error(ERR);
  if (!data) throw new Error("Unauthorized");
}

async function signButton(supabaseClient: any, b: any) {
  if (!b.storage_path) return b;
  const { data } = await supabaseClient.storage
    .from("page-assets")
    .createSignedUrl(b.storage_path, 60 * 60);
  return { ...b, signed_url: data?.signedUrl };
}

// ---------- PUBLIC ----------

export const listCoursesPublic = createServerFn({ method: "GET" }).handler(async () => {
  const { data, error } = await supabase
    .from("courses")
    .select("id, slug, title, exam_board, qualification, sort_order")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });
  if (error) throw new Error(ERR);
  return data || [];
});

export const getCoursePublic = createServerFn({ method: "POST" })
  .inputValidator((i: { slug: string }) =>
    z
      .object({
        slug: z
          .string()
          .min(1)
          .max(80)
          .regex(/^[a-z0-9-]+$/),
      })
      .parse(i),
  )
  .handler(async ({ data }) => {
    const { data: c, error } = await supabase
      .from("courses")
      .select(
        "id, slug, title, exam_board, qualification, sections:course_sections(id, slug, title, kind, sort_order, classification)",
      )
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(ERR);
    if (!c) throw new Error(ERR_NOT_FOUND);
    (c as any).sections = ((c as any).sections || []).sort(
      (a: any, b: any) => a.sort_order - b.sort_order,
    );
    return c;
  });

export const getSectionPublic = createServerFn({ method: "POST" })
  .inputValidator((i: { courseSlug: string; sectionSlug: string }) =>
    z
      .object({
        courseSlug: z
          .string()
          .min(1)
          .max(80)
          .regex(/^[a-z0-9-]+$/),
        sectionSlug: z
          .string()
          .min(1)
          .max(80)
          .regex(/^[a-z0-9-]+$/),
      })
      .parse(i),
  )
  .handler(async ({ data }) => {
    const { data: course, error: ec } = await supabase
      .from("courses")
      .select("id, slug, title, exam_board")
      .eq("slug", data.courseSlug)
      .maybeSingle();
    if (ec) throw new Error(ERR);
    if (!course) throw new Error(ERR_NOT_FOUND);

    const { data: section, error: es } = await supabase
      .from("course_sections")
      .select("id, slug, title, kind")
      .eq("course_id", course.id)
      .eq("slug", data.sectionSlug)
      .maybeSingle();
    if (es) throw new Error(ERR);
    if (!section) throw new Error(ERR_NOT_FOUND);

    if (section.kind === "papers") {
      const { data: groups } = await supabase
        .from("paper_groups")
        .select(
          "id, title, sort_order, subgroups:paper_subgroups(id, title, sort_order, rows:paper_rows(id, title, sort_order, buttons:paper_buttons(id, label, url, storage_path, sort_order)))",
        )
        .eq("section_id", section.id)
        .order("sort_order", { ascending: true });
      const sorted = (groups || []).map((g: any) => ({
        ...g,
        subgroups: (g.subgroups || [])
          .sort((a: any, b: any) => a.sort_order - b.sort_order)
          .map((s: any) => ({
            ...s,
            rows: (s.rows || [])
              .sort((a: any, b: any) => a.sort_order - b.sort_order)
              .map((r: any) => ({
                ...r,
                buttons: (r.buttons || []).sort((a: any, b: any) => a.sort_order - b.sort_order),
              })),
          })),
      }));
      // Sign all upload buttons
      for (const g of sorted)
        for (const s of g.subgroups)
          for (const r of s.rows)
            r.buttons = await Promise.all(r.buttons.map((b: any) => signButton(supabase, b)));
      return { course, section, groups: sorted };
    } else {
      const { data: nodes } = await supabase
        .from("note_nodes")
        .select("id, parent_id, title, content, sort_order, gdrive_file_id")
        .eq("section_id", section.id)
        .order("sort_order", { ascending: true });
      // For nodes linked to Google Drive, fetch live content at render time
      const enriched = await Promise.all(
        (nodes || []).map(async (node: any) => {
          if (node.gdrive_file_id) {
            try {
              node.content = await fetchGDriveContent(node.gdrive_file_id);
            } catch (e) {
              console.error(`[getSectionPublic] GDrive fetch failed for node ${node.id}:`, e);
            }
          }
          return node;
        }),
      );
      return { course, section, nodes: enriched };
    }
  });

// ---------- ADMIN ----------

export const upsertCourse = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    (i: { id?: string; title: string; exam_board?: string; qualification?: string; slug?: string; sort_order?: number }) =>
      z
        .object({
          id: z.string().uuid().optional(),
          title: z.string().min(1).max(200),
          exam_board: z.string().max(100).optional().default(""),
          qualification: z.enum(["GCSE", "A-Level", "Other"]).optional().default("GCSE"),
          slug: z
            .string()
            .min(1)
            .max(80)
            .regex(/^[a-z0-9-]+$/)
            .optional(),
          sort_order: z.number().int().min(0).max(10000).optional(),
        })
        .parse(i),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const row: any = {
      title: data.title,
      exam_board: data.exam_board ?? "",
      qualification: data.qualification ?? "GCSE",
      slug: data.slug || slugify(data.title),
      created_by: context.userId,
      sort_order: data.sort_order ?? 0,
    };
    if (data.id) row.id = data.id;
    const { data: saved, error } = await supabaseAdmin
      .from("courses")
      .upsert(row)
      .select()
      .single();
    if (error) throw new Error(ERR);
    return saved;
  });

export const deleteCourse = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string }) => z.object({ id: z.string().uuid() }).parse(i))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await supabaseAdmin.from("courses").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    return { ok: true };
  });

export const upsertSection = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    (i: {
      id?: string;
      course_id: string;
      title: string;
      kind: "papers" | "notes";
      slug?: string;
      sort_order?: number;
      classification?: string;
    }) =>
      z
        .object({
          id: z.string().uuid().optional(),
          course_id: z.string().uuid(),
          title: z.string().min(1).max(200),
          kind: z.enum(["papers", "notes"]),
          slug: z
            .string()
            .min(1)
            .max(80)
            .regex(/^[a-z0-9-]+$/)
            .optional(),
          sort_order: z.number().int().min(0).max(10000).optional(),
          classification: z.string().max(100).optional().default(""),
        })
        .parse(i),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const row: any = {
      course_id: data.course_id,
      title: data.title,
      kind: data.kind,
      slug: data.slug || slugify(data.title),
      sort_order: data.sort_order ?? 0,
      classification: data.classification ?? "",
    };
    if (data.id) row.id = data.id;
    const { data: saved, error } = await supabaseAdmin
      .from("course_sections")
      .upsert(row)
      .select()
      .single();
    if (error) throw new Error(ERR);
    return saved;
  });

export const deleteSection = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string }) => z.object({ id: z.string().uuid() }).parse(i))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await supabaseAdmin.from("course_sections").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    return { ok: true };
  });

// Paper hierarchy — per-table validated upserts/deletes

const uuid = z.string().uuid();
const order = z.number().int().min(0).max(100000).optional();
const titleStr = z.string().min(1).max(300);

async function adminUpsert(context: any, table: string, row: any) {
  await assertAdmin(context.supabase, context.userId);
  const { data: saved, error } = await supabaseAdmin.from(table).upsert(row).select().single();
  if (error) throw new Error(ERR);
  return saved;
}

export const upsertPaperGroup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: any) =>
    z
      .object({
        id: uuid.optional(),
        section_id: uuid,
        title: titleStr,
        sort_order: order,
      })
      .parse(i),
  )
  .handler(({ context, data }) => adminUpsert(context, "paper_groups", data));

export const deletePaperGroup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string }) => z.object({ id: uuid }).parse(i))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await supabaseAdmin.from("paper_groups").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    return { ok: true };
  });

export const upsertPaperSubgroup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: any) =>
    z
      .object({
        id: uuid.optional(),
        group_id: uuid,
        title: titleStr,
        sort_order: order,
      })
      .parse(i),
  )
  .handler(({ context, data }) => adminUpsert(context, "paper_subgroups", data));

  export const deletePaperSubgroup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string }) => z.object({ id: uuid }).parse(i))
  .handler(async ({ context, data }) => {
  await assertAdmin(context.supabase, context.userId);
  const { error } = await supabaseAdmin.from("paper_subgroups").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return { ok: true };
  });

  export const upsertPaperRow = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: any) =>
    z
      .object({
        id: uuid.optional(),
        subgroup_id: uuid,
        title: titleStr,
        sort_order: order,
      })
      .parse(i),
  )
  .handler(({ context, data }) => adminUpsert(context, "paper_rows", data));

  export const deletePaperRow = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string }) => z.object({ id: uuid }).parse(i))
  .handler(async ({ context, data }) => {
  await assertAdmin(context.supabase, context.userId);
  const { error } = await supabaseAdmin.from("paper_rows").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return { ok: true };
  });

  export const upsertPaperButton = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: any) =>
    z
      .object({
        id: uuid.optional(),
        row_id: uuid,
        label: z.string().min(1).max(100),
        url: z.string().url().max(2000).nullable().optional(),
        storage_path: z.string().max(500).nullable().optional(),
        sort_order: order,
      })
      .parse(i),
  )
  .handler(({ context, data }) => adminUpsert(context, "paper_buttons", data));

  export const deletePaperButton = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string }) => z.object({ id: uuid }).parse(i))
  .handler(async ({ context, data }) => {
  await assertAdmin(context.supabase, context.userId);
  const { error } = await supabaseAdmin.from("paper_buttons").delete().eq("id", data.id);
  if (error) throw new Error(ERR);
  return { ok: true };
  });

export const upsertNoteNode = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    (i: {
      id?: string;
      section_id: string;
      parent_id?: string | null;
      title: string;
      content?: string;
      sort_order?: number;
      source_url?: string | null;
      source_type?: string | null;
      gdrive_file_id?: string | null;
    }) =>
      z
        .object({
          id: z.string().uuid().optional(),
          section_id: z.string().uuid(),
          parent_id: z.string().uuid().nullable().optional(),
          title: z.string().min(1).max(200),
          content: z.string().max(200000).optional().default(""),
          sort_order: z.number().int().min(0).max(10000).optional(),
          source_url: z.string().max(500).nullable().optional(),
          source_type: z.string().max(50).nullable().optional(),
          gdrive_file_id: z.string().max(500).nullable().optional(),
        })
        .parse(i),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const row: any = {
      section_id: data.section_id,
      parent_id: data.parent_id ?? null,
      title: data.title,
      content: data.content ?? "",
      sort_order: data.sort_order ?? 0,
    };
    if (data.id) row.id = data.id;
    if (data.source_url !== undefined) row.source_url = data.source_url;
    if (data.source_type !== undefined) row.source_type = data.source_type;
    // Resolve full Drive URLs to bare file IDs before persisting
    if (data.gdrive_file_id !== undefined) {
      row.gdrive_file_id = data.gdrive_file_id ? resolveFileId(data.gdrive_file_id) : null;
    }
    const { data: saved, error } = await supabaseAdmin
      .from("note_nodes")
      .upsert(row)
      .select()
      .single();
    if (error) throw new Error(ERR);
    return saved;
  });

export const deleteNoteNode = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string }) => z.object({ id: uuid }).parse(i))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { error } = await supabaseAdmin.from("note_nodes").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    return { ok: true };
  });

// Sync Google Doc content into a note node
export const syncGoogleDoc = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string; source_url: string }) =>
    z.object({ id: z.string().uuid(), source_url: z.string().url().startsWith("https://docs.google.com/document/") }).parse(i),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);

    // Extract doc ID from various Google Doc URL formats
    const docId = extractGoogleDocId(data.source_url);
    if (!docId) throw new Error("Could not extract Google Doc ID from URL.");

    // Fetch as HTML export
    const exportUrl = `https://docs.google.com/document/d/${docId}/export?format=html`;
    const response = await fetch(exportUrl, {
      redirect: "follow",
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch Google Doc: ${response.status} ${response.statusText}`);
    }
    const html = await response.text();

    // Clean the HTML
    const cleaned = cleanGoogleDocHtml(html);

    // Update the node
    const { data: updated, error } = await supabaseAdmin
      .from("note_nodes")
      .update({ source_url: data.source_url, source_type: "google_doc", content: cleaned })
      .eq("id", data.id)
      .select()
      .single();
    if (error) throw new Error(ERR);
    return updated;
  });

function extractGoogleDocId(url: string): string | null {
  // Handles:
  // https://docs.google.com/document/d/DOC_ID/edit
  // https://docs.google.com/document/d/DOC_ID/edit?usp=sharing
  // https://docs.google.com/document/d/DOC_ID/preview
  // https://docs.google.com/document/d/DOC_ID/view
  const match = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

function cleanGoogleDocHtml(raw: string): string {
  // Remove Google Doc head, meta tags, and script/style tags
  let html = raw;

  // Remove <head> content entirely
  html = html.replace(/<head>.*?<\/head>/s, "");

  // Remove script tags
  html = html.replace(/<script[^>]*>.*?<\/script>/gs, "");

  // Remove style tags
  html = html.replace(/<style[^>]*>.*?<\/style>/gs, "");

  // Remove conditional comments for IE
  html = html.replace(/<!--\[if.*?\[endif\]-->/gs, "");

  // Remove class="cN" (Google Doc internal numbering classes)
  html = html.replace(/\s*class="c\d+"/g, "");

  // Remove id attributes that are Google Doc internal (start with id. or h.)
  html = html.replace(/\s*id="id\.[^"]*"/g, "");
  html = html.replace(/\s*id="h\.[^"]*"/g, "");

  // Keep ALL inline styles from Google Docs intact — the user's formatting
  // (font-size, color, background-color, line-height, margin, padding, etc.)
  // is authored in the doc and should be preserved exactly.
  // Only remove empty style attributes so the HTML stays clean.
  html = html.replace(/\s*style="\s*"/g, "");

  // Remove empty class attributes
  html = html.replace(/\s*class="\s*"/g, "");

  // Unwrap <body> to just its content
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
  if (bodyMatch) html = bodyMatch[1].trim();

  // Remove <hr> that Google Docs adds at top
  html = html.replace(/<hr[^>]*>/g, "");

  // Trim extra whitespace
  html = html.replace(/\n\s*\n/g, "\n");

  return html;
}

// Admin lists everything for a course
export const getCourseAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string }) => z.object({ id: z.string().uuid() }).parse(i))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data: c, error } = await supabaseAdmin
      .from("courses")
      .select(
        "id, slug, title, exam_board, qualification, sort_order, sections:course_sections(id, slug, title, kind, sort_order, classification)",
      )
      .eq("id", data.id)
      .maybeSingle();
    if (error || !c) throw new Error(ERR);
    (c as any).sections = ((c as any).sections || []).sort(
      (a: any, b: any) => a.sort_order - b.sort_order,
    );
    return c;
  });

export const getSectionAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { id: string }) => z.object({ id: z.string().uuid() }).parse(i))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data: section, error } = await supabaseAdmin
      .from("course_sections")
      .select("id, slug, title, kind, course_id")
      .eq("id", data.id)
      .maybeSingle();
    if (error || !section) throw new Error(ERR);

    if (section.kind === "papers") {
      const { data: groups } = await supabaseAdmin
        .from("paper_groups")
        .select(
          "id, title, sort_order, subgroups:paper_subgroups(id, title, sort_order, rows:paper_rows(id, title, sort_order, buttons:paper_buttons(id, label, url, storage_path, sort_order)))",
        )
        .eq("section_id", section.id)
        .order("sort_order", { ascending: true });
      const sorted = (groups || []).map((g: any) => ({
        ...g,
        subgroups: (g.subgroups || [])
          .sort((a: any, b: any) => a.sort_order - b.sort_order)
          .map((s: any) => ({
            ...s,
            rows: (s.rows || [])
              .sort((a: any, b: any) => a.sort_order - b.sort_order)
              .map((r: any) => ({
                ...r,
                buttons: (r.buttons || []).sort((a: any, b: any) => a.sort_order - b.sort_order),
              })),
          })),
      }));
      for (const g of sorted)
        for (const s of g.subgroups)
          for (const r of s.rows)
            r.buttons = await Promise.all(
              r.buttons.map((b: any) => signButton(context.supabase, b)),
            );
      return { section, groups: sorted };
    } else {
      const { data: nodes } = await supabaseAdmin
        .from("note_nodes")
        .select("id, parent_id, title, content, sort_order, gdrive_file_id, source_url")
        .eq("section_id", section.id)
        .order("sort_order", { ascending: true });
      return { section, nodes: nodes || [] };
    }
  });

export const signFilePath = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((i: { path: string }) => z.object({ path: z.string().min(1).max(500) }).parse(i))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data: signed } = await context.supabase.storage
      .from("page-assets")
      .createSignedUrl(data.path, 60 * 60);
    return { url: signed?.signedUrl };
  });
