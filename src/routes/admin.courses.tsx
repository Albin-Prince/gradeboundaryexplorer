import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAccess } from "@/hooks/useAdminAccess";
import { compressImageFile } from "@/lib/image-compress";
import {
  ArrowLeft,
  Plus,
  Trash2,
  ChevronDown,
  ChevronRight,
  FileText,
  NotebookPen,
  Upload,
  Link as LinkIcon,
  GripVertical,
} from "lucide-react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import {
  listCoursesPublic,
  upsertCourse,
  deleteCourse,
  getCourseAdmin,
  upsertSection,
  deleteSection,
  getSectionAdmin,
  upsertPaperGroup,
  deletePaperGroup,
  upsertPaperSubgroup,
  deletePaperSubgroup,
  upsertPaperRow,
  deletePaperRow,
  upsertPaperButton,
  deletePaperButton,
} from "@/lib/courses.functions";
import { SCIENCE_TIERS, isScienceCourse, scienceTiersFor } from "@/lib/science-tiers";

type Fn<Input, Output = unknown> = (args: { data: Input }) => Promise<Output>;
type IdInput = { id: string };
type SectionInput = {
  id?: string;
  course_id: string;
  title: string;
  kind: "papers" | "notes";
  slug?: string;
  sort_order?: number;
  classification?: string;
};
type PaperGroupInput = { id?: string; section_id: string; title: string; sort_order?: number };
type PaperSubgroupInput = { id?: string; group_id: string; title: string; sort_order?: number };
type PaperRowInput = { id?: string; subgroup_id: string; title: string; sort_order?: number };
type PaperButtonInput = {
  id?: string;
  row_id: string;
  label: string;
  url?: string | null;
  storage_path?: string | null;
  sort_order?: number;
};
type Qualification = "GCSE" | "A-Level" | "Other";
type CourseDraft = {
  id?: string;
  title: string;
  exam_board: string;
  qualification: Qualification;
  slug?: string;
  sort_order?: number;
  notes_repo_path?: string;
};
type AdminCourse = {
  id: string;
  slug: string;
  title: string;
  exam_board: string;
  qualification: string | null;
  sort_order: number;
  notes_repo_path?: string | null;
  sections?: SectionRow[];
};
type SectionRow = {
  id: string;
  slug?: string;
  title: string;
  kind: "papers" | "notes";
  sort_order: number;
  classification?: string | null;
};
type PaperButtonRow = {
  id: string;
  label: string;
  url: string | null;
  storage_path: string | null;
  sort_order: number;
};
type PaperLineRow = {
  id: string;
  title: string;
  sort_order: number;
  buttons: PaperButtonRow[];
};
type PaperSubgroupRow = {
  id: string;
  title: string;
  sort_order: number;
  rows: PaperLineRow[];
};
type PaperGroupRow = {
  id: string;
  title: string;
  sort_order: number;
  subgroups: PaperSubgroupRow[];
};
type AdminSectionData = {
  groups?: PaperGroupRow[];
};

function asQualification(value: string | null | undefined): Qualification {
  return value === "A-Level" || value === "Other" ? value : "GCSE";
}

function errorMessage(error: unknown, fallback = "Failed"): string {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string" &&
    error.message
  ) {
    return error.message;
  }
  if (typeof error === "string" && error) return error;
  return fallback;
}

export const Route = createFileRoute("/admin/courses")({
  head: () => ({
    meta: [
      { title: "Courses Admin — Grade Explorer" },
      { name: "description", content: "Grade Explorer course and paper administration." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CoursesAdmin,
});

function CoursesAdmin() {
  const { session, checking, admin } = useAdminAccess();
  const navigate = useNavigate();

  if (checking || session === undefined)
    return (
      <div className="grid min-h-screen place-items-center bg-[var(--bg)] text-[var(--text-main)]">
        Loading…
      </div>
    );
  if (!admin) {
    return (
      <div className="grid min-h-screen place-items-center bg-[var(--bg)] text-[var(--text-main)]">
        <div className="text-center">
          <h1 className="text-xl font-bold">Admin access required</h1>
          <button
            onClick={() => navigate({ to: "/auth/" })}
            className="mt-3 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white"
          >
            Sign in
          </button>
        </div>
      </div>
    );
  }

  return <CoursesAdminInner />;
}

function CoursesAdminInner() {
  const qc = useQueryClient();
  const listFn = useServerFn(listCoursesPublic);
  const upsertFn = useServerFn(upsertCourse);
  const deleteFn = useServerFn(deleteCourse);
  const courses = useQuery({ queryKey: ["admin-courses"], queryFn: () => listFn() });

  const [editing, setEditing] = useState<CourseDraft | null>(null);
  const [openCourseId, setOpenCourseId] = useState<string | null>(null);

  async function save() {
    if (!editing) return;
    try {
      await upsertFn({ data: editing });
      setEditing(null);
      await qc.invalidateQueries({ queryKey: ["admin-courses"] });
      toast.success("Course saved");
    } catch (e) {
      toast.error(errorMessage(e, "Failed to save course"));
    }
  }
  async function remove(id: string) {
    if (!confirm("Delete this course and everything in it?")) return;
    try {
      await deleteFn({ data: { id } });
      if (openCourseId === id) setOpenCourseId(null);
      await qc.invalidateQueries({ queryKey: ["admin-courses"] });
      toast.success("Course deleted");
    } catch (e) {
      toast.error(errorMessage(e, "Failed to delete course"));
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--card-bg)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Link to="/admin/" className="text-sm text-[var(--text-muted)] hover:underline">
              <ArrowLeft className="mr-1 inline h-4 w-4" /> Admin
            </Link>
            <h1 className="text-lg font-bold">Courses</h1>
          </div>
          <button
            onClick={() =>
              setEditing({
                title: "",
                exam_board: "",
                qualification: "GCSE",
                sort_order: 0,
                notes_repo_path: "",
              })
            }
            className="inline-flex items-center gap-1 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" /> New course
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 p-6">
        {editing && (
          <div className="rounded-lg border border-blue-500/40 bg-[var(--card-bg)] p-4">
            <h2 className="mb-3 text-sm font-semibold">
              {editing.id ? "Edit course" : "New course"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                className={inp}
                placeholder="Title (e.g. GCSE Mathematics)"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
              <input
                className={inp}
                placeholder="Exam board (e.g. AQA)"
                value={editing.exam_board}
                onChange={(e) => setEditing({ ...editing, exam_board: e.target.value })}
              />
              <select
                className={inp}
                value={editing.qualification ?? "GCSE"}
                onChange={(e) =>
                  setEditing({ ...editing, qualification: asQualification(e.target.value) })
                }
              >
                <option value="GCSE">GCSE</option>
                <option value="A-Level">A-Level</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="mt-3">
              <label
                htmlFor="course-notes-repo-path"
                className="mb-1 block text-xs font-medium text-[var(--text-muted)]"
              >
                Notes repo path
              </label>
              <input
                id="course-notes-repo-path"
                className={inp}
                placeholder="gcse/aqa/physics"
                value={editing.notes_repo_path ?? ""}
                onChange={(e) => setEditing({ ...editing, notes_repo_path: e.target.value })}
                aria-describedby="course-notes-repo-path-help"
              />
              <p id="course-notes-repo-path-help" className="mt-1 text-xs text-[var(--text-muted)]">
                Folder path inside the public{" "}
                <a
                  href="https://github.com/Albin-Prince/gbe-notes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline"
                >
                  Albin-Prince/gbe-notes
                </a>{" "}
                repo, e.g. <code>gcse/aqa/physics</code>. The site loads{" "}
                <code>&lt;path&gt;/manifest.json</code> and the Markdown files it lists. Leave blank
                if this course has no notes yet.
              </p>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={save}
                className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
              >
                Save
              </button>
              <button
                onClick={() => setEditing(null)}
                className="rounded border border-[var(--border)] px-3 py-1.5 text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {courses.data?.length === 0 && (
          <p className="text-sm text-[var(--text-muted)]">No courses yet — create one.</p>
        )}

        <ul className="space-y-2">
          {(courses.data || []).map((c) => (
            <li key={c.id} className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)]">
              <div className="flex items-center justify-between gap-3 p-3">
                <button
                  onClick={() => setOpenCourseId(openCourseId === c.id ? null : c.id)}
                  className="flex flex-1 items-center gap-2 text-left"
                >
                  {openCourseId === c.id ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                  <span className="font-semibold">{c.title}</span>
                  {c.qualification && (
                    <span className="rounded bg-blue-600/10 px-1.5 py-0.5 text-xs font-medium text-blue-500">
                      {c.qualification}
                    </span>
                  )}
                  {c.exam_board && (
                    <span className="text-xs text-[var(--text-muted)]">· {c.exam_board}</span>
                  )}
                </button>
                <div className="flex items-center gap-2">
                  <Link
                    to="/courses/$slug/"
                    params={{ slug: c.slug }}
                    className="text-xs text-blue-500 hover:underline"
                  >
                    View
                  </Link>
                  <button
                    onClick={() =>
                      setEditing({
                        id: c.id,
                        title: c.title,
                        exam_board: c.exam_board ?? "",
                        qualification: asQualification(c.qualification),
                        slug: c.slug,
                        sort_order: c.sort_order,
                        notes_repo_path: c.notes_repo_path ?? "",
                      })
                    }
                    className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => remove(c.id)}
                    className="text-xs text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
              {openCourseId === c.id && <CourseEditor courseId={c.id} />}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

const inp = "w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm";

function usePromptDialog() {
  const [state, setState] = useState<{
    title: string;
    placeholder?: string;
    resolve: (v: string | null) => void;
  } | null>(null);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const showPrompt = useCallback(
    (title: string, placeholder?: string): Promise<string | null> =>
      new Promise((resolve) => {
        setValue("");
        setState({ title, placeholder, resolve });
      }),
    [],
  );

  useEffect(() => {
    if (state) {
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [state]);

  function confirm() {
    console.log("[PromptDialog] confirm clicked, value:", JSON.stringify(value));
    if (!value.trim() || !state) {
      console.log("[PromptDialog] confirm: empty value or no state, ignoring");
      return;
    }
    const v = value.trim();
    const res = state.resolve;
    setState(null);
    setValue("");
    console.log("[PromptDialog] resolving with:", JSON.stringify(v));
    res(v);
  }

  function cancel() {
    if (!state) return;
    const res = state.resolve;
    setState(null);
    setValue("");
    res(null);
  }

  const dialogContent = state ? (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) cancel();
      }}
    >
      <div className="w-full max-w-sm rounded-lg border border-[var(--border)] bg-[var(--bg)] p-5 shadow-xl">
        <p className="mb-3 text-sm font-semibold text-[var(--text-main)]">{state.title}</p>
        <input
          ref={inputRef}
          className={inp}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={state.placeholder}
          onKeyDown={(e) => {
            if (e.key === "Enter") confirm();
            if (e.key === "Escape") cancel();
          }}
        />
        <div className="mt-3 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => cancel()}
            className="rounded border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text-main)]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => confirm()}
            disabled={!value.trim()}
            className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-50"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  ) : null;

  const promptDialog =
    typeof document !== "undefined" && dialogContent
      ? createPortal(dialogContent, document.body)
      : dialogContent;

  return { showPrompt, promptDialog };
}

function CourseEditor({ courseId }: { courseId: string }) {
  const qc = useQueryClient();
  const getFn = useServerFn(getCourseAdmin);
  const upsertSectionFn = useServerFn(upsertSection);
  const deleteSectionFn = useServerFn(deleteSection);
  const q = useQuery({
    queryKey: ["admin-course", courseId],
    queryFn: () => getFn({ data: { id: courseId } }),
  });
  const [adding, setAdding] = useState<{
    title: string;
    kind: "papers" | "notes";
    classification: string;
  } | null>(null);
  const [openSectionId, setOpenSectionId] = useState<string | null>(null);
  const [sections, setSections] = useState<SectionRow[]>([]);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const c = (q.data ?? null) as unknown as AdminCourse | null;
  const tierPresets =
    c?.title && isScienceCourse(c.title) ? scienceTiersFor(c.title) : SCIENCE_TIERS;

  useEffect(() => {
    if (c?.sections) setSections(c.sections);
  }, [c?.sections]);

  async function addSection() {
    if (!adding || !adding.title.trim()) return;
    try {
      await upsertSectionFn({
        data: {
          course_id: courseId,
          title: adding.title,
          kind: adding.kind,
          sort_order: sections.length,
          classification: adding.classification,
        },
      });
      setAdding(null);
      qc.invalidateQueries({ queryKey: ["admin-course", courseId] });
    } catch (e) {
      toast.error(errorMessage(e, "Failed to add section"));
    }
  }

  async function removeSection(id: string) {
    if (!confirm("Delete this section and everything in it?")) return;
    try {
      await deleteSectionFn({ data: { id } });
      if (openSectionId === id) setOpenSectionId(null);
      qc.invalidateQueries({ queryKey: ["admin-course", courseId] });
    } catch (e) {
      toast.error(errorMessage(e, "Failed to delete section"));
    }
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = sections.findIndex((s) => s.id === active.id);
    const newIndex = sections.findIndex((s) => s.id === over.id);
    const reordered = arrayMove(sections, oldIndex, newIndex);
    setSections(reordered);
    try {
      await Promise.all(
        reordered.map((s, i) =>
          upsertSectionFn({
            data: {
              id: s.id,
              course_id: courseId,
              title: s.title,
              kind: s.kind,
              slug: s.slug,
              sort_order: i,
            },
          }),
        ),
      );
      qc.invalidateQueries({ queryKey: ["admin-course", courseId] });
    } catch (e) {
      toast.error(errorMessage(e, "Failed to reorder sections"));
      setSections(c?.sections || []);
    }
  }

  return (
    <div className="border-t border-[var(--border)] bg-[var(--card-alt-bg)]/40 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Sections (big buttons)</h3>
        {!adding && (
          <button
            onClick={() => setAdding({ title: "", kind: "papers", classification: "" })}
            className="inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white"
          >
            <Plus className="h-3 w-3" /> Add section
          </button>
        )}
      </div>

      {adding && (
        <div className="mb-3 rounded border border-blue-500/40 bg-[var(--card-bg)] p-3 space-y-2">
          <div className="grid gap-2 sm:grid-cols-[1fr_auto_auto]">
            <input
              className={inp}
              placeholder="Section title (e.g. Past Papers, Notes, Videos)"
              value={adding.title}
              onChange={(e) => setAdding({ ...adding, title: e.target.value })}
            />
            <select
              className={inp}
              value={adding.kind}
              onChange={(e) => setAdding({ ...adding, kind: e.target.value as "papers" | "notes" })}
            >
              <option value="papers">Papers (button rows)</option>
              <option value="notes">Notes (Markdown from GitHub repo)</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-[var(--text-muted)] whitespace-nowrap">
              Classification:
            </label>
            <input
              list="classification-presets"
              className={inp}
              placeholder={`e.g. ${tierPresets.join(", ")} (leave blank for none)`}
              value={adding.classification}
              onChange={(e) => setAdding({ ...adding, classification: e.target.value })}
            />
            <datalist id="classification-presets">
              {tierPresets.map((tier) => (
                <option key={tier} value={tier} />
              ))}
            </datalist>
          </div>
          <div className="flex gap-2">
            <button
              onClick={addSection}
              className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
            >
              Add
            </button>
            <button
              onClick={() => setAdding(null)}
              className="rounded border border-[var(--border)] px-3 py-1.5 text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          <ul className="space-y-2">
            {sections.map((s) => (
              <SortableSectionItem
                key={s.id}
                courseId={courseId}
                tierPresets={tierPresets}
                section={s}
                openSectionId={openSectionId}
                setOpenSectionId={setOpenSectionId}
                removeSection={removeSection}
              />
            ))}
            {sections.length === 0 && (
              <p className="text-xs text-[var(--text-muted)]">No sections yet.</p>
            )}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}

function SortableSectionItem({
  courseId,
  tierPresets,
  section: s,
  openSectionId,
  setOpenSectionId,
  removeSection,
}: {
  courseId: string;
  tierPresets: readonly string[];
  section: SectionRow;
  openSectionId: string | null;
  setOpenSectionId: (id: string | null) => void;
  removeSection: (id: string) => Promise<void>;
}) {
  const qc = useQueryClient();
  const upSection = useServerFn(upsertSection);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: s.id,
  });
  const savedTier = (s.classification ?? "").trim();
  const [tier, setTier] = useState(savedTier);
  useEffect(() => {
    setTier(savedTier);
  }, [savedTier]);
  const tierOptions =
    !tier || tierPresets.some((option) => option === tier)
      ? [...tierPresets]
      : [...tierPresets, tier];

  async function saveTier(value: string) {
    setTier(value);
    try {
      await upSection({
        data: {
          id: s.id,
          course_id: courseId,
          title: s.title,
          kind: s.kind,
          sort_order: s.sort_order,
          classification: value,
        },
      });
      qc.invalidateQueries({ queryKey: ["admin-course", courseId] });
    } catch (e) {
      setTier(savedTier);
      toast.error(errorMessage(e, "Failed to save tier"));
    }
  }
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 10 : undefined,
  };
  return (
    <li
      ref={setNodeRef}
      style={style}
      className="rounded border border-[var(--border)] bg-[var(--card-bg)]"
    >
      <div className="flex items-center justify-between gap-2 p-2">
        <span
          {...attributes}
          {...listeners}
          className="cursor-grab touch-none text-[var(--text-muted)] hover:text-[var(--text)] active:cursor-grabbing"
          title="Drag to reorder"
        >
          <GripVertical className="h-4 w-4" />
        </span>
        <button
          onClick={() => setOpenSectionId(openSectionId === s.id ? null : s.id)}
          className="flex flex-1 items-center gap-2 text-left"
        >
          {openSectionId === s.id ? (
            <ChevronDown className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
          {s.kind === "papers" ? (
            <FileText className="h-4 w-4 text-blue-500" />
          ) : (
            <NotebookPen className="h-4 w-4 text-green-500" />
          )}
          <span className="text-sm font-medium">{s.title}</span>
          <span className="text-xs text-[var(--text-muted)]">· {s.kind}</span>
        </button>
        <select
          value={tier}
          onClick={(event) => event.stopPropagation()}
          onChange={(event) => void saveTier(event.target.value)}
          aria-label={`Tier for ${s.title}`}
          title="Tier"
          className="shrink-0 rounded border border-[var(--border)] bg-[var(--card-bg)] px-1.5 py-0.5 text-xs"
        >
          <option value="">No tier</option>
          {tierOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <button
          onClick={() => removeSection(s.id)}
          className="text-xs text-red-500 hover:underline"
        >
          Delete
        </button>
      </div>
      {openSectionId === s.id &&
        (s.kind === "papers" ? (
          <PapersEditor sectionId={s.id} tierPresets={tierPresets} />
        ) : (
          <div className="rounded border border-dashed border-[var(--border)] p-4 text-xs text-[var(--text-muted)]">
            Notes for this section come from Markdown files in the public{" "}
            <a
              href="https://github.com/Albin-Prince/gbe-notes"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline"
            >
              Albin-Prince/gbe-notes
            </a>{" "}
            repo. Edit the course&apos;s notes repo path above to change where topics load from. The
            in-site notes editor has been removed.
          </div>
        ))}
    </li>
  );
}

function PapersEditor({
  sectionId,
  tierPresets,
}: {
  sectionId: string;
  tierPresets: readonly string[];
}) {
  const qc = useQueryClient();
  const getFn = useServerFn(getSectionAdmin);
  const upGroup = useServerFn(upsertPaperGroup);
  const delGroup = useServerFn(deletePaperGroup);
  const upSub = useServerFn(upsertPaperSubgroup);
  const delSub = useServerFn(deletePaperSubgroup);
  const upRow = useServerFn(upsertPaperRow);
  const delRow = useServerFn(deletePaperRow);
  const upBtn = useServerFn(upsertPaperButton);
  const delBtn = useServerFn(deletePaperButton);

  const q = useQuery({
    queryKey: ["admin-section", sectionId],
    queryFn: () => getFn({ data: { id: sectionId } }),
  });
  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["admin-section", sectionId] });
  };
  const data = (q.data ?? undefined) as unknown as AdminSectionData | undefined;

  const [groups, setGroups] = useState<PaperGroupRow[]>([]);
  const groupSensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );
  const { showPrompt, promptDialog } = usePromptDialog();

  useEffect(() => {
    if (data?.groups) setGroups(data.groups);
  }, [data?.groups]);

  async function addGroup() {
    const title = await showPrompt("Group title", "e.g. AQA GCSE Maths Past Papers June 2024");
    if (!title) return;
    try {
      const newGroup = (await upGroup({
        data: { section_id: sectionId, title, sort_order: data?.groups?.length ?? 0 },
      })) as unknown as Omit<PaperGroupRow, "subgroups">;
      const groupForCache: PaperGroupRow = { ...newGroup, subgroups: [] };
      qc.setQueryData(["admin-section", sectionId], (old) => {
        const prev = (old ?? {}) as unknown as AdminSectionData;
        return { ...prev, groups: [...(prev.groups ?? []), groupForCache] };
      });
      qc.invalidateQueries({ queryKey: ["admin-section", sectionId] });
    } catch (e) {
      console.error("[addGroup] save failed:", e);
      toast.error(errorMessage(e, "Failed to add group"), { duration: 8000 });
    }
  }

  async function handleGroupDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = groups.findIndex((g) => g.id === active.id);
    const newIndex = groups.findIndex((g) => g.id === over.id);
    const reordered = arrayMove(groups, oldIndex, newIndex);
    setGroups(reordered);
    try {
      await Promise.all(
        reordered.map((g, i) =>
          upGroup({ data: { id: g.id, section_id: sectionId, title: g.title, sort_order: i } }),
        ),
      );
      refresh();
    } catch (e) {
      toast.error(errorMessage(e, "Failed to reorder groups"));
      setGroups(data?.groups || []);
    }
  }

  return (
    <div className="space-y-3 border-t border-[var(--border)] p-3">
      {promptDialog}
      <div className="flex justify-end">
        <button
          onClick={addGroup}
          className="inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white"
        >
          <Plus className="h-3 w-3" /> Add group
        </button>
      </div>
      <DndContext
        sensors={groupSensors}
        collisionDetection={closestCenter}
        onDragEnd={handleGroupDragEnd}
      >
        <SortableContext items={groups.map((g) => g.id)} strategy={verticalListSortingStrategy}>
          {groups.map((g) => (
            <SortablePaperGroupItem
              key={g.id}
              g={g}
              tierPresets={tierPresets}
              sectionId={sectionId}
              upGroup={upGroup}
              delGroup={delGroup}
              upSub={upSub}
              delSub={delSub}
              upRow={upRow}
              delRow={delRow}
              upBtn={upBtn}
              delBtn={delBtn}
              refresh={refresh}
            />
          ))}
        </SortableContext>
      </DndContext>
      {groups.length === 0 && <p className="text-xs text-[var(--text-muted)]">No groups yet.</p>}
    </div>
  );
}

function SortablePaperGroupItem({
  g,
  tierPresets,
  sectionId,
  upGroup,
  delGroup,
  upSub,
  delSub,
  upRow,
  delRow,
  upBtn,
  delBtn,
  refresh,
}: {
  g: PaperGroupRow;
  tierPresets: readonly string[];
  sectionId: string;
  upGroup: Fn<PaperGroupInput>;
  delGroup: Fn<IdInput>;
  upSub: Fn<PaperSubgroupInput>;
  delSub: Fn<IdInput>;
  upRow: Fn<PaperRowInput>;
  delRow: Fn<IdInput>;
  upBtn: Fn<PaperButtonInput>;
  delBtn: Fn<IdInput>;
  refresh: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: g.id,
  });
  const { showPrompt, promptDialog } = usePromptDialog();
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 10 : undefined,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="rounded border border-[var(--border)] bg-[var(--bg)] p-3"
    >
      <div className="flex items-center justify-between gap-2">
        <span
          {...attributes}
          {...listeners}
          className="cursor-grab touch-none text-[var(--text-muted)] hover:text-[var(--text-main)] active:cursor-grabbing"
          title="Drag to reorder"
        >
          <GripVertical className="h-4 w-4" />
        </span>
        <input
          defaultValue={g.title}
          className={`${inp} font-semibold`}
          onBlur={async (e) => {
            if (e.target.value !== g.title) {
              try {
                await upGroup({
                  data: {
                    id: g.id,
                    section_id: sectionId,
                    title: e.target.value,
                    sort_order: g.sort_order,
                  },
                });
                refresh();
              } catch (e) {
                toast.error(errorMessage(e, "Failed to save group"));
              }
            }
          }}
        />
        <button
          onClick={async () => {
            if (confirm("Delete group?")) {
              try {
                await delGroup({ data: { id: g.id } });
                refresh();
              } catch (e) {
                toast.error(errorMessage(e, "Failed to delete group"));
              }
            }
          }}
          className="text-xs text-red-500"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <div className="mt-3 space-y-3 pl-3">
        {(g.subgroups || []).map((s) => (
          <div key={s.id} className="rounded border border-[var(--border)] bg-[var(--card-bg)] p-2">
            <div className="flex items-center gap-2">
              <input
                defaultValue={s.title}
                className={`${inp} font-medium`}
                onBlur={async (e) => {
                  if (e.target.value !== s.title) {
                    try {
                      await upSub({
                        data: {
                          id: s.id,
                          group_id: g.id,
                          title: e.target.value,
                          sort_order: s.sort_order,
                        },
                      });
                      refresh();
                    } catch (e) {
                      toast.error(errorMessage(e, "Failed to save subheading"));
                    }
                  }
                }}
              />
              <button
                onClick={async () => {
                  if (confirm("Delete subheading?")) {
                    try {
                      await delSub({ data: { id: s.id } });
                      refresh();
                    } catch (e) {
                      toast.error(errorMessage(e, "Failed to delete subheading"));
                    }
                  }
                }}
                className="text-xs text-red-500"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
            <div className="mt-2 space-y-2 pl-3">
              {(s.rows || []).map((r) => (
                <RowEditor
                  key={r.id}
                  row={r}
                  subgroupId={s.id}
                  onChange={refresh}
                  upRow={upRow}
                  delRow={delRow}
                  upBtn={upBtn}
                  delBtn={delBtn}
                />
              ))}
              <button
                onClick={async () => {
                  const title = await showPrompt("Row title", "e.g. Paper 1: Non-Calculator");
                  if (!title) return;
                  try {
                    await upRow({
                      data: { subgroup_id: s.id, title, sort_order: s.rows.length },
                    });
                    refresh();
                  } catch (e) {
                    toast.error(errorMessage(e, "Failed to add row"));
                  }
                }}
                className="text-xs text-blue-500 hover:underline"
              >
                + Add row
              </button>
            </div>
          </div>
        ))}
        <button
          onClick={async () => {
            const title = await showPrompt("Subheading title", `e.g. ${tierPresets.join(", ")}`);
            if (!title) return;
            try {
              await upSub({ data: { group_id: g.id, title, sort_order: g.subgroups.length } });
              refresh();
            } catch (e) {
              toast.error(errorMessage(e, "Failed to add subheading"));
            }
          }}
          className="text-xs text-blue-500 hover:underline"
        >
          + Add subheading
        </button>
      </div>
      {promptDialog}
    </div>
  );
}

function RowEditor({
  row,
  subgroupId,
  onChange,
  upRow,
  delRow,
  upBtn,
  delBtn,
}: {
  row: PaperLineRow;
  subgroupId: string;
  onChange: () => void;
  upRow: Fn<PaperRowInput>;
  delRow: Fn<IdInput>;
  upBtn: Fn<PaperButtonInput>;
  delBtn: Fn<IdInput>;
}) {
  const { showPrompt, promptDialog } = usePromptDialog();
  return (
    <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-2">
      <div className="flex items-center gap-2">
        <input
          defaultValue={row.title}
          className={inp}
          onBlur={async (e) => {
            if (e.target.value !== row.title) {
              try {
                await upRow({
                  data: {
                    id: row.id,
                    subgroup_id: subgroupId,
                    title: e.target.value,
                    sort_order: row.sort_order,
                  },
                });
                onChange();
              } catch (e) {
                toast.error(errorMessage(e, "Failed to save row"));
              }
            }
          }}
        />
        <button
          onClick={async () => {
            if (confirm("Delete row?")) {
              try {
                await delRow({ data: { id: row.id } });
                onChange();
              } catch (e) {
                toast.error(errorMessage(e, "Failed to delete row"));
              }
            }
          }}
          className="text-xs text-red-500"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 pl-3">
        {row.buttons.map((b) => (
          <ButtonEditor
            key={b.id}
            btn={b}
            rowId={row.id}
            onChange={onChange}
            upBtn={upBtn}
            delBtn={delBtn}
          />
        ))}
        <button
          onClick={async () => {
            const label = await showPrompt("Button label", "e.g. Past Paper");
            if (!label) return;
            try {
              await upBtn({ data: { row_id: row.id, label, sort_order: row.buttons.length } });
              onChange();
            } catch (e) {
              toast.error(errorMessage(e, "Failed to add button"));
            }
          }}
          className="rounded border border-dashed border-blue-500 px-2 py-1 text-xs text-blue-500 hover:bg-blue-500/10"
        >
          + Button
        </button>
      </div>
      {promptDialog}
    </div>
  );
}

function ButtonEditor({
  btn,
  rowId,
  onChange,
  upBtn,
  delBtn,
}: {
  btn: PaperButtonRow;
  rowId: string;
  onChange: () => void;
  upBtn: Fn<PaperButtonInput>;
  delBtn: Fn<IdInput>;
}) {
  const [editing, setEditing] = useState(false);
  const [label, setLabel] = useState(btn.label);
  const [url, setUrl] = useState(btn.url || "");
  const [uploading, setUploading] = useState(false);

  async function save() {
    if (!label.trim()) {
      toast.error("Label is required");
      return;
    }
    try {
      await upBtn({
        data: {
          id: btn.id,
          row_id: rowId,
          label: label.trim(),
          url: url.trim() || null,
          storage_path: btn.storage_path || null,
          sort_order: btn.sort_order,
        },
      });
      setEditing(false);
      onChange();
    } catch (e) {
      toast.error(errorMessage(e, "Failed to save button"));
    }
  }
  async function upload(file: File) {
    const safeLabel = (label.trim() || btn.label || "").trim();
    if (!safeLabel) {
      toast.error("Add a label before uploading a file.");
      return;
    }
    const uploadFile = await compressImageFile(file);
    if (uploadFile.size > 25 * 1024 * 1024) {
      toast.error("File must be under 25 MB");
      return;
    }
    setUploading(true);
    let uploadedPath: string | null = null;
    try {
      const path = `courses/${Date.now()}-${uploadFile.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const { error } = await supabase.storage
        .from("page-assets")
        .upload(path, uploadFile, { contentType: uploadFile.type || undefined });
      if (error) {
        toast.error("Upload failed: " + error.message);
        return;
      }
      uploadedPath = path;
      // Uploading a file clears the URL (a button is either a link or a file, not both)
      await upBtn({
        data: {
          id: btn.id,
          row_id: rowId,
          label: safeLabel,
          url: null,
          storage_path: path,
          sort_order: btn.sort_order,
        },
      });
      uploadedPath = null;
      setUrl("");
      onChange();
      toast.success("File uploaded");
    } catch (e) {
      if (uploadedPath) {
        await supabase.storage
          .from("page-assets")
          .remove([uploadedPath])
          .catch(() => undefined);
      }
      toast.error(errorMessage(e, "Upload failed"));
    } finally {
      setUploading(false);
    }
  }

  if (!editing) {
    return (
      <span className="flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--card-bg)] px-2 py-1 text-xs">
        {btn.url ? (
          <LinkIcon className="h-3 w-3 text-blue-500" />
        ) : btn.storage_path ? (
          <Upload className="h-3 w-3 text-green-500" />
        ) : null}
        <button onClick={() => setEditing(true)} className="text-green-500 hover:underline">
          {btn.label}
        </button>
        <button
          onClick={async () => {
            if (confirm("Delete button?")) {
              try {
                await delBtn({ data: { id: btn.id } });
                onChange();
              } catch (e) {
                toast.error(errorMessage(e, "Failed to delete button"));
              }
            }
          }}
          className="ml-1 text-red-500"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </span>
    );
  }
  return (
    <div className="flex flex-col gap-1 rounded border border-blue-500 bg-[var(--card-bg)] p-2 text-xs">
      <input
        className={inp}
        placeholder="Label"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
      />
      <input
        className={inp}
        placeholder="URL (https://…) or leave blank and upload a file"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />
      <div className="flex items-center gap-2">
        <label className="cursor-pointer rounded border border-[var(--border)] px-2 py-1 hover:bg-[var(--card-alt-bg)]">
          {uploading ? "Uploading…" : btn.storage_path ? "Replace file" : "Upload file"}
          <input
            type="file"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) upload(f);
            }}
          />
        </label>
        {btn.storage_path && (
          <span className="text-[10px] text-[var(--text-muted)]">
            {btn.storage_path.split("/").pop()}
          </span>
        )}
        <div className="ml-auto flex gap-1">
          <button onClick={save} className="rounded bg-blue-600 px-2 py-1 font-medium text-white">
            Save
          </button>
          <button
            onClick={() => setEditing(false)}
            className="rounded border border-[var(--border)] px-2 py-1"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
