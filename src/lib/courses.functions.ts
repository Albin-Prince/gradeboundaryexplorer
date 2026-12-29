import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database } from "@/integrations/supabase/types";
import { assertAdmin } from "./is-admin.functions";
import { normalizeNotesRepoPath } from "./notes";

const ERR = "Operation failed. Please try again.";
const ERR_NOT_FOUND = "Not found";

type AdminContext = { supabase: SupabaseClient<Database>; userId: string };
type AdminUpsertTable = "paper_groups" | "paper_subgroups" | "paper_rows" | "paper_buttons";
type SectionInsert = Database["public"]["Tables"]["course_sections"]["Insert"] & {
  classification?: string;
};
// The generated Database type predates two columns that the schema already
// has; these local row shapes add them back for the queries that select them.
type CourseSection = Pick<
  Database["public"]["Tables"]["course_sections"]["Row"],
  "id" | "slug" | "title" | "kind" | "sort_order"
> & { classification: string };
type CoursePublicRow = Pick<
  Database["public"]["Tables"]["courses"]["Row"],
  "id" | "slug" | "title" | "exam_board" | "qualification" | "notes_repo_path"
> & { sections: CourseSection[] | null };
type CourseAdminRow = CoursePublicRow & { sort_order: number };
const bySortOrder = <T extends { sort_order: number }>(a: T, b: T) => a.sort_order - b.sort_order;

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

// Public pages must not perform one Storage signing request per paper button.
// Stored files are signed lazily only when a visitor opens one.

async function readSupabase() {
  return (await import("@/integrations/supabase/client")).supabase;
}

export const listCoursesPublic = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = await readSupabase();
  const { data, error } = await supabase
    .from("courses")
    .select("id, slug, title, exam_board, qualification, sort_order, notes_repo_path")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });
  if (error) throw new Error(ERR);
  return data || [];
});

export const getCoursePublic = createServerFn({ method: "POST" })
  .validator(
    z.object({
      slug: z
        .string()
        .min(1)
        .max(80)
        .regex(/^[a-z0-9-]+$/),
    }),
  )
  .handler(async ({ data }) => {
    const supabase = await readSupabase();
    const { data: c, error } = await supabase
      .from("courses")
      .select(
        "id, slug, title, exam_board, qualification, notes_repo_path, sections:course_sections(id, slug, title, kind, sort_order, classification)",
      )
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(ERR);
    if (!c) throw new Error(ERR_NOT_FOUND);
    const course = c as unknown as CoursePublicRow;
    return {
      ...course,
      notesRepoPath: normalizeNotesRepoPath(course.notes_repo_path),
      sections: [...(course.sections || [])].sort(bySortOrder),
    };
  });

export const getSectionPublic = createServerFn({ method: "POST" })
  .validator(
    z.object({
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
    }),
  )
  .handler(async ({ data }) => {
    const supabase = await readSupabase();
    const { data: course, error: ec } = await supabase
      .from("courses")
      .select("id, slug, title, exam_board, notes_repo_path")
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
      const sorted = (groups || []).map((g) => ({
        ...g,
        subgroups: (g.subgroups || []).sort(bySortOrder).map((s) => ({
          ...s,
          rows: (s.rows || []).sort(bySortOrder).map((r) => ({
            ...r,
            buttons: (r.buttons || []).sort(bySortOrder),
          })),
        })),
      }));
      return { course, section, groups: sorted };
    }

    const notesRepoPath = normalizeNotesRepoPath(
      (course as { notes_repo_path?: string | null }).notes_repo_path,
    );
    return {
      course: {
        id: course.id,
        slug: course.slug,
        title: course.title,
        exam_board: course.exam_board,
      },
      section,
      notesRepoPath,
    };
  });

// Public, narrowly scoped file signing. The ID must belong to a paper button;
// arbitrary Storage paths can never be signed by this endpoint.
export const signPaperButton = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string().uuid() }))
  .handler(async ({ data }) => {
    const supabase = await readSupabase();
    const { data: button, error } = await supabase
      .from("paper_buttons")
      .select("id, url, storage_path")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw new Error(ERR);
    if (!button) throw new Error(ERR_NOT_FOUND);
    if (button.url) return { url: button.url };
    if (!button.storage_path) throw new Error(ERR_NOT_FOUND);
    const { data: signed, error: signError } = await supabase.storage
      .from("page-assets")
      .createSignedUrl(button.storage_path, 60 * 60);
    if (signError || !signed?.signedUrl) throw new Error(ERR);
    return { url: signed.signedUrl };
  });

// ---------- ADMIN ----------

export const upsertCourse = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(
    z.object({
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
      notes_repo_path: z.string().max(200).optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const rawNotesPath = data.notes_repo_path?.trim() ?? "";
    const notesPath = normalizeNotesRepoPath(rawNotesPath);
    if (rawNotesPath && !notesPath) {
      throw new Error(
        "Notes repo path can only contain letters, numbers, dots, dashes, underscores and slashes (for example gcse/aqa/physics).",
      );
    }
    const row: Database["public"]["Tables"]["courses"]["Insert"] = {
      title: data.title,
      exam_board: data.exam_board ?? "",
      qualification: data.qualification ?? "GCSE",
      slug: data.slug || slugify(data.title),
      created_by: context.userId,
      sort_order: data.sort_order ?? 0,
    };
    if (data.id) row.id = data.id;
    if (data.notes_repo_path !== undefined) row.notes_repo_path = notesPath;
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
  .validator(z.object({ id: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const paths = await pathsForCourseIds([data.id]);
    const { error } = await supabaseAdmin.from("courses").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    if (!(await removeStoragePaths(paths))) {
      throw new Error("Course deleted, but some uploaded files could not be removed from storage.");
    }
    return { ok: true };
  });

export const upsertSection = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(
    z.object({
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
      classification: z.string().max(100).optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    // An update only writes the fields it was given, so reordering sections
    // keeps each tier and changing a tier keeps the section's slug.
    const row: Partial<SectionInsert> = data.id
      ? {
          id: data.id,
          course_id: data.course_id,
          title: data.title,
          kind: data.kind,
          ...(data.slug ? { slug: data.slug } : {}),
          ...(data.sort_order !== undefined ? { sort_order: data.sort_order } : {}),
          ...(data.classification !== undefined ? { classification: data.classification } : {}),
        }
      : {
          course_id: data.course_id,
          title: data.title,
          kind: data.kind,
          slug: data.slug || slugify(data.title),
          sort_order: data.sort_order ?? 0,
          classification: data.classification ?? "",
        };
    const { data: saved, error } = await supabaseAdmin
      .from("course_sections")
      .upsert(row as never)
      .select()
      .single();
    if (error) throw new Error(ERR);
    return saved;
  });

export const deleteSection = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ id: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const paths = await pathsForSectionIds([data.id]);
    const { error } = await supabaseAdmin.from("course_sections").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    if (!(await removeStoragePaths(paths))) {
      throw new Error(
        "Section deleted, but some uploaded files could not be removed from storage.",
      );
    }
    return { ok: true };
  });

const uuid = z.string().uuid();
const order = z.number().int().min(0).max(100000).optional();
const titleStr = z.string().min(1).max(300);

// Uploaded paper files live in the shared page-assets bucket. Collect every
// path under a row before the database cascade removes the button rows, so no
// orphaned objects stay behind in Storage.
async function removeStoragePaths(paths: string[]): Promise<boolean> {
  const unique = [...new Set(paths.filter((path): path is string => Boolean(path)))];
  if (unique.length === 0) return true;
  const { error } = await supabaseAdmin.storage.from("page-assets").remove(unique);
  if (error) {
    console.error("[courses] delete storage objects failed", error);
    return false;
  }
  return true;
}

async function pathsForRowIds(rowIds: string[]): Promise<string[]> {
  if (rowIds.length === 0) return [];
  const { data, error } = await supabaseAdmin
    .from("paper_buttons")
    .select("storage_path")
    .in("row_id", rowIds);
  if (error) throw new Error(ERR);
  return ((data ?? []) as { storage_path: string | null }[])
    .map((row) => row.storage_path)
    .filter((path): path is string => Boolean(path));
}

async function pathsForSubgroupIds(subgroupIds: string[]): Promise<string[]> {
  if (subgroupIds.length === 0) return [];
  const { data, error } = await supabaseAdmin
    .from("paper_rows")
    .select("id")
    .in("subgroup_id", subgroupIds);
  if (error) throw new Error(ERR);
  return pathsForRowIds((data ?? []).map((row) => row.id as string));
}

async function pathsForGroupIds(groupIds: string[]): Promise<string[]> {
  if (groupIds.length === 0) return [];
  const { data, error } = await supabaseAdmin
    .from("paper_subgroups")
    .select("id")
    .in("group_id", groupIds);
  if (error) throw new Error(ERR);
  return pathsForSubgroupIds((data ?? []).map((subgroup) => subgroup.id as string));
}

async function pathsForSectionIds(sectionIds: string[]): Promise<string[]> {
  if (sectionIds.length === 0) return [];
  const { data, error } = await supabaseAdmin
    .from("paper_groups")
    .select("id")
    .in("section_id", sectionIds);
  if (error) throw new Error(ERR);
  return pathsForGroupIds((data ?? []).map((group) => group.id as string));
}

async function pathsForCourseIds(courseIds: string[]): Promise<string[]> {
  if (courseIds.length === 0) return [];
  const { data, error } = await supabaseAdmin
    .from("course_sections")
    .select("id")
    .in("course_id", courseIds);
  if (error) throw new Error(ERR);
  return pathsForSectionIds((data ?? []).map((section) => section.id as string));
}

async function adminUpsert<T extends AdminUpsertTable>(
  context: AdminContext,
  table: T,
  row: Database["public"]["Tables"][T]["Insert"],
): Promise<Database["public"]["Tables"][T]["Row"]> {
  await assertAdmin(context.supabase, context.userId);
  // The table name is chosen by the four typed callers below, never by input.
  const { data: saved, error } = await supabaseAdmin
    .from(table)
    .upsert(row as never)
    .select()
    .single();
  if (error) throw new Error(ERR);
  return saved as unknown as Database["public"]["Tables"][T]["Row"];
}

export const upsertPaperGroup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(
    z.object({ id: uuid.optional(), section_id: uuid, title: titleStr, sort_order: order }),
  )
  .handler(({ context, data }) => adminUpsert(context, "paper_groups", data));
export const deletePaperGroup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ id: uuid }))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const paths = await pathsForGroupIds([data.id]);
    const { error } = await supabaseAdmin.from("paper_groups").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    if (!(await removeStoragePaths(paths))) {
      throw new Error("Group deleted, but some uploaded files could not be removed from storage.");
    }
    return { ok: true };
  });
export const upsertPaperSubgroup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ id: uuid.optional(), group_id: uuid, title: titleStr, sort_order: order }))
  .handler(({ context, data }) => adminUpsert(context, "paper_subgroups", data));
export const deletePaperSubgroup = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ id: uuid }))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const paths = await pathsForSubgroupIds([data.id]);
    const { error } = await supabaseAdmin.from("paper_subgroups").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    if (!(await removeStoragePaths(paths))) {
      throw new Error(
        "Subgroup deleted, but some uploaded files could not be removed from storage.",
      );
    }
    return { ok: true };
  });
export const upsertPaperRow = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(
    z.object({ id: uuid.optional(), subgroup_id: uuid, title: titleStr, sort_order: order }),
  )
  .handler(({ context, data }) => adminUpsert(context, "paper_rows", data));
export const deletePaperRow = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ id: uuid }))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const paths = await pathsForRowIds([data.id]);
    const { error } = await supabaseAdmin.from("paper_rows").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    if (!(await removeStoragePaths(paths))) {
      throw new Error("Row deleted, but some uploaded files could not be removed from storage.");
    }
    return { ok: true };
  });
export const upsertPaperButton = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(
    z.object({
      id: uuid.optional(),
      row_id: uuid,
      label: z.string().min(1).max(100),
      url: z.string().url().max(2000).nullable().optional(),
      storage_path: z.string().max(500).nullable().optional(),
      sort_order: order,
    }),
  )
  .handler(async ({ context, data }) => {
    let previousPath: string | null = null;
    if (data.id) {
      const { data: existing, error } = await supabaseAdmin
        .from("paper_buttons")
        .select("storage_path")
        .eq("id", data.id)
        .maybeSingle();
      if (error) throw new Error(ERR);
      previousPath = (existing as { storage_path?: string | null } | null)?.storage_path ?? null;
    }
    const saved = await adminUpsert(context, "paper_buttons", data);
    const nextPath = (saved as unknown as { storage_path?: string | null }).storage_path ?? null;
    if (previousPath && previousPath !== nextPath) {
      if (!(await removeStoragePaths([previousPath]))) {
        throw new Error(
          "Button saved, but its old uploaded file could not be removed from storage.",
        );
      }
    }
    return saved;
  });
export const deletePaperButton = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ id: uuid }))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data: existing, error: readError } = await supabaseAdmin
      .from("paper_buttons")
      .select("storage_path")
      .eq("id", data.id)
      .maybeSingle();
    if (readError) throw new Error(ERR);
    const storedPath = (existing as { storage_path?: string | null } | null)?.storage_path;
    const { error } = await supabaseAdmin.from("paper_buttons").delete().eq("id", data.id);
    if (error) throw new Error(ERR);
    if (storedPath && !(await removeStoragePaths([storedPath]))) {
      throw new Error("Button deleted, but its uploaded file could not be removed from storage.");
    }
    return { ok: true };
  });

export const getCourseAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ id: z.string().uuid() }))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data: c, error } = await supabaseAdmin
      .from("courses")
      .select(
        "id, slug, title, exam_board, qualification, sort_order, notes_repo_path, sections:course_sections(id, slug, title, kind, sort_order, classification)",
      )
      .eq("id", data.id)
      .maybeSingle();
    if (error || !c) throw new Error(ERR);
    const course = c as unknown as CourseAdminRow;
    return {
      ...course,
      notes_repo_path: course.notes_repo_path ?? "",
      sections: [...(course.sections || [])].sort(bySortOrder),
    };
  });

export const getSectionAdmin = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ id: z.string().uuid() }))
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
      const sorted = (groups || []).map((g) => ({
        ...g,
        subgroups: (g.subgroups || []).sort(bySortOrder).map((s) => ({
          ...s,
          rows: (s.rows || []).sort(bySortOrder).map((r) => ({
            ...r,
            buttons: (r.buttons || []).sort(bySortOrder),
          })),
        })),
      }));
      return { section, groups: sorted };
    }
    return { section, nodes: [] };
  });

export const signFilePath = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .validator(z.object({ path: z.string().min(1).max(500) }))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { data: signed } = await context.supabase.storage
      .from("page-assets")
      .createSignedUrl(data.path, 60 * 60);
    return { url: signed?.signedUrl };
  });
