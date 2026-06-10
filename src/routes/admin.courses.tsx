import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";
import { 
  ArrowLeft, Plus, Trash2, ChevronDown, ChevronRight, FileText, 
  NotebookPen, Upload, Link as LinkIcon, Bold, Italic, List, 
  ListOrdered, Heading1, Heading2, Heading3, Save
} from "lucide-react";

import { isAdmin as isAdminFn } from "@/lib/pages.functions";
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
  upsertNoteNode,
  deleteNoteNode,
} from "@/lib/courses.functions";
import { RichTextEditor } from "@/components/courses/RichTextEditor";

export const Route = createFileRoute("/admin/courses")({
  head: () => ({ meta: [{ title: "Courses Admin — Grade Explorer" }] }),
  component: CoursesAdmin,
});

function CoursesAdmin() {
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [admin, setAdmin] = useState(false);
  const isAdminCall = useServerFn(isAdminFn);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        if (!session) { setAdmin(false); setChecking(false); return; }
        const r = await isAdminCall();
        setAdmin(r.isAdmin);
      } finally { setChecking(false); }
    })();
  }, [session]);

  if (checking) return <div className="grid min-h-screen place-items-center bg-[var(--bg)] text-[var(--text-main)]">Loading…</div>;
  if (!admin) {
    return (
      <div className="grid min-h-screen place-items-center bg-[var(--bg)] text-[var(--text-main)]">
        <div className="text-center">
          <h1 className="text-xl font-bold">Admin access required</h1>
          <button onClick={() => navigate({ to: "/auth" })} className="mt-3 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white">Sign in</button>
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

  const [editing, setEditing] = useState<any | null>(null);
  const [openCourseId, setOpenCourseId] = useState<string | null>(null);

  async function save() {
    if (!editing) return;
    await upsertFn({ data: editing });
    setEditing(null);
    qc.invalidateQueries({ queryKey: ["admin-courses"] });
  }
  async function remove(id: string) {
    if (!confirm("Delete this course and everything in it?")) return;
    await deleteFn({ data: { id } });
    if (openCourseId === id) setOpenCourseId(null);
    qc.invalidateQueries({ queryKey: ["admin-courses"] });
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      <header className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--card-bg)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Link to="/admin" className="text-sm text-[var(--text-muted)] hover:underline">
              <ArrowLeft className="mr-1 inline h-4 w-4" /> Admin
            </Link>
            <h1 className="text-lg font-bold">Courses</h1>
          </div>
          <button
            onClick={() => setEditing({ title: "", exam_board: "", sort_order: 0 })}
            className="inline-flex items-center gap-1 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" /> New course
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 p-6">
        {editing && (
          <div className="rounded-lg border border-blue-500/40 bg-[var(--card-bg)] p-4">
            <h2 className="mb-3 text-sm font-semibold">{editing.id ? "Edit course" : "New course"}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input className={inp} placeholder="Title (e.g. GCSE Mathematics)" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
              <input className={inp} placeholder="Exam board (e.g. AQA)" value={editing.exam_board} onChange={(e) => setEditing({ ...editing, exam_board: e.target.value })} />
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={save} className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white">Save</button>
              <button onClick={() => setEditing(null)} className="rounded border border-[var(--border)] px-3 py-1.5 text-sm">Cancel</button>
            </div>
          </div>
        )}

        {courses.data?.length === 0 && <p className="text-sm text-[var(--text-muted)]">No courses yet — create one.</p>}

        <ul className="space-y-2">
          {(courses.data || []).map((c: any) => (
            <li key={c.id} className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)]">
              <div className="flex items-center justify-between gap-3 p-3">
                <button onClick={() => setOpenCourseId(openCourseId === c.id ? null : c.id)} className="flex flex-1 items-center gap-2 text-left">
                  {openCourseId === c.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  <span className="font-semibold">{c.title}</span>
                  {c.exam_board && <span className="text-xs text-[var(--text-muted)]">· {c.exam_board}</span>}
                </button>
                <div className="flex items-center gap-2">
                  <Link to="/courses/$slug" params={{ slug: c.slug }} className="text-xs text-blue-500 hover:underline">View</Link>
                  <button onClick={() => setEditing({ id: c.id, title: c.title, exam_board: c.exam_board, slug: c.slug, sort_order: c.sort_order })} className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)]">Edit</button>
                  <button onClick={() => remove(c.id)} className="text-xs text-red-500 hover:underline">Delete</button>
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

function CourseEditor({ courseId }: { courseId: string }) {
  const qc = useQueryClient();
  const getFn = useServerFn(getCourseAdmin);
  const upsertSectionFn = useServerFn(upsertSection);
  const deleteSectionFn = useServerFn(deleteSection);
  const q = useQuery({ queryKey: ["admin-course", courseId], queryFn: () => getFn({ data: { id: courseId } }) });
  const [adding, setAdding] = useState<{ title: string; kind: "papers" | "notes" } | null>(null);
  const [openSectionId, setOpenSectionId] = useState<string | null>(null);

  async function addSection() {
    if (!adding || !adding.title.trim()) return;
    await upsertSectionFn({ data: { course_id: courseId, title: adding.title, kind: adding.kind, sort_order: (q.data as any)?.sections?.length ?? 0 } });
    setAdding(null);
    qc.invalidateQueries({ queryKey: ["admin-course", courseId] });
  }
  async function removeSection(id: string) {
    if (!confirm("Delete this section and everything in it?")) return;
    await deleteSectionFn({ data: { id } });
    if (openSectionId === id) setOpenSectionId(null);
    qc.invalidateQueries({ queryKey: ["admin-course", courseId] });
  }

  const c: any = q.data;
  return (
    <div className="border-t border-[var(--border)] bg-[var(--card-alt-bg)]/40 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Sections (big buttons)</h3>
        {!adding && (
          <button onClick={() => setAdding({ title: "", kind: "papers" })} className="inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white">
            <Plus className="h-3 w-3" /> Add section
          </button>
        )}
      </div>

      {adding && (
        <div className="mb-3 grid gap-2 rounded border border-blue-500/40 bg-[var(--card-bg)] p-3 sm:grid-cols-[1fr_auto_auto_auto]">
          <input className={inp} placeholder="Section title (e.g. Past Papers, Notes, Videos)" value={adding.title} onChange={(e) => setAdding({ ...adding, title: e.target.value })} />
          <select className={inp} value={adding.kind} onChange={(e) => setAdding({ ...adding, kind: e.target.value as any })}>
            <option value="papers">Papers (button rows)</option>
            <option value="notes">Notes (tree + text)</option>
          </select>
          <button onClick={addSection} className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white">Add</button>
          <button onClick={() => setAdding(null)} className="rounded border border-[var(--border)] px-3 py-1.5 text-sm">Cancel</button>
        </div>
      )}

      <ul className="space-y-2">
        {(c?.sections || []).map((s: any) => (
          <li key={s.id} className="rounded border border-[var(--border)] bg-[var(--card-bg)]">
            <div className="flex items-center justify-between gap-2 p-2">
              <button onClick={() => setOpenSectionId(openSectionId === s.id ? null : s.id)} className="flex flex-1 items-center gap-2 text-left">
                {openSectionId === s.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                {s.kind === "papers" ? <FileText className="h-4 w-4 text-blue-500" /> : <NotebookPen className="h-4 w-4 text-green-500" />}
                <span className="text-sm font-medium">{s.title}</span>
                <span className="text-xs text-[var(--text-muted)]">· {s.kind}</span>
              </button>
              <button onClick={() => removeSection(s.id)} className="text-xs text-red-500 hover:underline">Delete</button>
            </div>
            {openSectionId === s.id && (s.kind === "papers" ? <PapersEditor sectionId={s.id} /> : <NotesEditor sectionId={s.id} />)}
          </li>
        ))}
        {c?.sections?.length === 0 && <p className="text-xs text-[var(--text-muted)]">No sections yet.</p>}
      </ul>
    </div>
  );
}

function PapersEditor({ sectionId }: { sectionId: string }) {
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

  const q = useQuery({ queryKey: ["admin-section", sectionId], queryFn: () => getFn({ data: { id: sectionId } }) });
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin-section", sectionId] });
  const data: any = q.data;

  async function addGroup() {
    const title = prompt("Group title (e.g. AQA GCSE Maths Past Papers June 2024)");
    if (!title) return;
    await upGroup({ data: { section_id: sectionId, title, sort_order: data?.groups?.length ?? 0 } });
    refresh();
  }

  return (
    <div className="space-y-3 border-t border-[var(--border)] p-3">
      <div className="flex justify-end">
        <button onClick={addGroup} className="inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white">
          <Plus className="h-3 w-3" /> Add group
        </button>
      </div>
      {(data?.groups || []).map((g: any) => (
        <div key={g.id} className="rounded border border-[var(--border)] bg-[var(--bg)] p-3">
          <div className="flex items-center justify-between gap-2">
            <input
              defaultValue={g.title}
              className={`${inp} font-semibold`}
              onBlur={async (e) => { if (e.target.value !== g.title) { await upGroup({ data: { id: g.id, section_id: sectionId, title: e.target.value, sort_order: g.sort_order } }); refresh(); } }}
            />
            <button onClick={async () => { if (confirm("Delete group?")) { await delGroup({ data: { id: g.id } }); refresh(); } }} className="text-xs text-red-500"><Trash2 className="h-3 w-3" /></button>
          </div>
          <div className="mt-3 space-y-3 pl-3">
            {(g.subgroups || []).map((s: any) => (
              <div key={s.id} className="rounded border border-[var(--border)] bg-[var(--card-bg)] p-2">
                <div className="flex items-center gap-2">
                  <input defaultValue={s.title} className={`${inp} font-medium`}
                    onBlur={async (e) => { if (e.target.value !== s.title) { await upSub({ data: { id: s.id, group_id: g.id, title: e.target.value, sort_order: s.sort_order } }); refresh(); } }} />
                  <button onClick={async () => { if (confirm("Delete subheading?")) { await delSub({ data: { id: s.id } }); refresh(); } }} className="text-xs text-red-500"><Trash2 className="h-3 w-3" /></button>
                </div>
                <div className="mt-2 space-y-2 pl-3">
                  {(s.rows || []).map((r: any) => (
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
                      const title = prompt("Row title (e.g. Paper 1: Non-Calculator)");
                      if (!title) return;
                      await upRow({ data: { subgroup_id: s.id, title, sort_order: s.rows.length } });
                      refresh();
                    }}
                    className="text-xs text-blue-500 hover:underline"
                  >+ Add row</button>
                </div>
              </div>
            ))}
            <button
              onClick={async () => {
                const title = prompt("Subheading title (e.g. Foundation)");
                if (!title) return;
                await upSub({ data: { group_id: g.id, title, sort_order: g.subgroups.length } });
                refresh();
              }}
              className="text-xs text-blue-500 hover:underline"
            >+ Add subheading</button>
          </div>
        </div>
      ))}
      {data?.groups?.length === 0 && <p className="text-xs text-[var(--text-muted)]">No groups yet.</p>}
    </div>
  );
}

function RowEditor({ row, subgroupId, onChange, upRow, delRow, upBtn, delBtn }: any) {
  return (
    <div className="rounded border border-[var(--border)] bg-[var(--bg)] p-2">
      <div className="flex items-center gap-2">
        <input defaultValue={row.title} className={inp}
          onBlur={async (e) => { if (e.target.value !== row.title) { await upRow({ data: { id: row.id, subgroup_id: subgroupId, title: e.target.value, sort_order: row.sort_order } }); onChange(); } }} />
        <button onClick={async () => { if (confirm("Delete row?")) { await delRow({ data: { id: row.id } }); onChange(); } }} className="text-xs text-red-500"><Trash2 className="h-3 w-3" /></button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 pl-3">
        {row.buttons.map((b: any) => (
          <ButtonEditor key={b.id} btn={b} rowId={row.id} onChange={onChange} upBtn={upBtn} delBtn={delBtn} />
        ))}
        <button
          onClick={async () => {
            const label = prompt("Button label (e.g. Past Paper)");
            if (!label) return;
            await upBtn({ data: { row_id: row.id, label, sort_order: row.buttons.length } });
            onChange();
          }}
          className="rounded border border-dashed border-blue-500 px-2 py-1 text-xs text-blue-500 hover:bg-blue-500/10"
        >+ Button</button>
      </div>
    </div>
  );
}

function ButtonEditor({ btn, rowId, onChange, upBtn, delBtn }: any) {
  const [editing, setEditing] = useState(false);
  const [label, setLabel] = useState(btn.label);
  const [url, setUrl] = useState(btn.url || "");
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setLabel(btn.label);
    setUrl(btn.url || "");
  }, [btn, editing]);

  async function save() {
    if (!label.trim()) { alert("Label is required"); return; }
    await upBtn({ data: { id: btn.id, row_id: rowId, label: label.trim(), url: url.trim() || null, storage_path: btn.storage_path || null, sort_order: btn.sort_order } });
    setEditing(false);
    onChange();
  }
  async function upload(file: File) {
    const safeLabel = (label.trim() || btn.label || "").trim();
    if (!safeLabel) { alert("Add a label before uploading a file."); return; }
    if (file.size > 25 * 1024 * 1024) { alert("File must be under 25 MB"); return; }
    setUploading(true);
    try {
      const path = `courses/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const { error } = await supabase.storage.from("page-assets").upload(path, file);
      if (error) { alert("Upload failed: " + error.message); return; }
      await upBtn({ data: { id: btn.id, row_id: rowId, label: safeLabel, url: null, storage_path: path, sort_order: btn.sort_order } });
      setUrl("");
      onChange();
    } finally { setUploading(false); }
  }

  if (!editing) {
    return (
      <span className="flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--card-bg)] px-2 py-1 text-xs">
        {btn.url ? <LinkIcon className="h-3 w-3 text-blue-500" /> : btn.storage_path ? <Upload className="h-3 w-3 text-green-500" /> : null}
        <button onClick={() => setEditing(true)} className="text-green-500 hover:underline">{btn.label}</button>
        <button onClick={async () => { if (confirm("Delete button?")) { await delBtn({ data: { id: btn.id } }); onChange(); } }} className="ml-1 text-red-500"><Trash2 className="h-3 w-3" /></button>
      </span>
    );
  }
  return (
    <div className="flex flex-col gap-1 rounded border border-blue-500 bg-[var(--card-bg)] p-2 text-xs">
      <input className={inp} placeholder="Label" value={label} onChange={(e) => setLabel(e.target.value)} />
      <input className={inp} placeholder="URL (https://…) or leave blank and upload a file" value={url} onChange={(e) => setUrl(e.target.value)} />
      <div className="flex items-center gap-2">
        <label className="cursor-pointer rounded border border-[var(--border)] px-2 py-1 hover:bg-[var(--card-alt-bg)]">
          {uploading ? "Uploading…" : btn.storage_path ? "Replace file" : "Upload file"}
          <input type="file" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
        </label>
        {btn.storage_path && <span className="text-[10px] text-[var(--text-muted)]">{btn.storage_path.split("/").pop()}</span>}
        <div className="ml-auto flex gap-1">
          <button onClick={save} className="rounded bg-blue-600 px-2 py-1 font-medium text-white">Save</button>
          <button onClick={() => setEditing(false)} className="rounded border border-[var(--border)] px-2 py-1">Cancel</button>
        </div>
      </div>
    </div>
  );
}

// ---------- NOTES EDITOR ----------

function NotesEditor({ sectionId }: { sectionId: string }) {
  const qc = useQueryClient();
  const getFn = useServerFn(getSectionAdmin);
  const upFn = useServerFn(upsertNoteNode);
  const delFn = useServerFn(deleteNoteNode);
  const q = useQuery({ queryKey: ["admin-section", sectionId], queryFn: () => getFn({ data: { id: sectionId } }) });
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin-section", sectionId] });

  const nodes: any[] = (q.data as any)?.nodes || [];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = nodes.find((n) => n.id === selectedId) || null;

  const tree = buildTree(nodes);

  async function addChild(parentId: string | null) {
    const title = prompt("Title");
    if (!title) return;
    const siblings = nodes.filter((n) => n.parent_id === parentId);
    const r = await upFn({ data: { section_id: sectionId, parent_id: parentId, title, content: "", sort_order: siblings.length } });
    setSelectedId((r as any).id);
    refresh();
  }
  async function removeNode(id: string) {
    if (!confirm("Delete this and all its children?")) return;
    await delFn({ data: { id } });
    if (selectedId === id) setSelectedId(null);
    refresh();
  }

  return (
    <div className="grid gap-3 border-t border-[var(--border)] p-3 lg:grid-cols-[280px_1fr]">
      <aside className="space-y-1 rounded border border-[var(--border)] bg-[var(--bg)] p-2 text-[var(--text-main)]">
        <div className="mb-2 flex justify-end">
          <button onClick={() => addChild(null)} className="inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs text-white">
            <Plus className="h-3 w-3" /> Unit
          </button>
        </div>
        {tree.map((n: any) => (
          <NodeRow key={n.id} node={n} depth={0} selectedId={selectedId} onSelect={setSelectedId} onAdd={addChild} onDelete={removeNode} />
        ))}
        {tree.length === 0 && <p className="px-2 text-xs text-[var(--text-muted)]">No units yet.</p>}
      </aside>
      <div className="space-y-2">
        {selected ? (
          <NodeEditor key={selected.id} node={selected} sectionId={sectionId} onSave={refresh} upFn={upFn} />
        ) : (
          <p className="rounded border border-dashed border-[var(--border)] p-6 text-center text-sm text-[var(--text-muted)]">Select a topic or add a Unit.</p>
        )}
      </div>
    </div>
  );
}

function NodeRow({ node, depth, selectedId, onSelect, onAdd, onDelete }: any) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <div className={`group flex items-center gap-1 rounded px-1 py-1 text-xs ${selectedId === node.id ? "bg-blue-600/15 text-blue-500" : "hover:bg-[var(--card-alt-bg)]"}`} style={{ paddingLeft: 4 + depth * 12 }}>
        {node.children.length > 0 ? (
          <button onClick={() => setOpen(!open)}>{open ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}</button>
        ) : <span className="w-3" />}
        <button onClick={() => onSelect(node.id)} className="flex-1 truncate text-left">{node.title}</button>
        <button onClick={() => onAdd(node.id)} className="opacity-0 group-hover:opacity-100" title="Add child"><Plus className="h-3 w-3" /></button>
        <button onClick={() => onDelete(node.id)} className="opacity-0 text-red-500 group-hover:opacity-100" title="Delete"><Trash2 className="h-3 w-3" /></button>
      </div>
      {open && node.children.map((c: any) => (
        <NodeRow key={c.id} node={c} depth={depth + 1} selectedId={selectedId} onSelect={onSelect} onAdd={onAdd} onDelete={onDelete} />
      ))}
    </div>
  );
}

function NodeEditor({ node, sectionId, onSave, upFn }: any) {
  const [title, setTitle] = useState(node.title);
  const [content, setContent] = useState(node.content || "");
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<"idle" | "dirty" | "saving" | "saved">("idle");

  const timeoutRef = useRef<any>(null);
  const initial = useRef(true);

  const latestValues = useRef({ id: node.id, section_id: sectionId, parent_id: node.parent_id, title, content, sort_order: node.sort_order, status });
  
  useEffect(() => {
    latestValues.current = { id: node.id, section_id: sectionId, parent_id: node.parent_id, title, content, sort_order: node.sort_order, status };
  }, [node, sectionId, title, content, status]);

  async function save() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setSaving(true);
    setStatus("saving");
    try {
      await upFn({ data: { id: node.id, section_id: sectionId, parent_id: node.parent_id, title, content, sort_order: node.sort_order } });
      setStatus("saved");
      onSave();
    } catch {
      setStatus("dirty");
    } finally { setSaving(false); }
  }

  useEffect(() => {
    if (initial.current) { initial.current = false; return; }
    setStatus("dirty");
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = setTimeout(() => {
      save();
    }, 1500);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [title, content]);

  useEffect(() => {
    return () => {
      if (latestValues.current.status === "dirty") {
        upFn({
          data: {
            id: latestValues.current.id,
            section_id: latestValues.current.section_id,
            parent_id: latestValues.current.parent_id,
            title: latestValues.current.title,
            content: latestValues.current.content,
            sort_order: latestValues.current.sort_order,
          }
        }).then(() => {
          onSave();
        }).catch(() => {});
      }
    };
  }, []);

  // Utility to inject mockup formatting markers into text selection if needed
  const runMockCommand = (tag: string) => {
    alert(`MS Word Format trigger: Your RichTextEditor component will handle styling selections using the raw context tools when you type.`);
  };

  return (
    <div className="flex flex-col rounded border border-neutral-300 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 shadow-sm overflow-hidden">
      
      {/* 🛠️ MICROSOFT WORD STYLE FUNCTION BAR / TOOLBAR */}
      <div className="flex flex-wrap items-center justify-between gap-y-2 border-b border-neutral-300 bg-neutral-50 p-2 dark:border-neutral-700 dark:bg-neutral-800">
        <div className="flex flex-wrap items-center gap-1">
          {/* Document Title Input embedded into Word header panel */}
          <input 
            className="mr-2 rounded border border-neutral-300 bg-white px-2 py-1 text-sm font-semibold text-neutral-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-neutral-600 dark:bg-neutral-700 dark:text-neutral-100 w-48 sm:w-64" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            placeholder="Document Title"
          />

          <div className="h-5 w-px bg-neutral-300 dark:bg-neutral-600 mx-1" />

          {/* Heading Controls Group */}
          <button type="button" onClick={() => runMockCommand('h1')} className="p-1.5 text-neutral-600 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-700 rounded" title="Heading 1"><Heading1 className="h-4 w-4" /></button>
          <button type="button" onClick={() => runMockCommand('h2')} className="p-1.5 text-neutral-600 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-700 rounded" title="Heading 2"><Heading2 className="h-4 w-4" /></button>
          <button type="button" onClick={() => runMockCommand('h3')} className="p-1.5 text-neutral-600 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-700 rounded" title="Heading 3"><Heading3 className="h-4 w-4" /></button>

          <div className="h-5 w-px bg-neutral-300 dark:bg-neutral-600 mx-1" />

          {/* Standard Text Formatting Group */}
          <button type="button" onClick={() => runMockCommand('bold')} className="p-1.5 text-neutral-600 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-700 rounded font-bold" title="Bold"><Bold className="h-4 w-4" /></button>
          <button type="button" onClick={() => runMockCommand('italic')} className="p-1.5 text-neutral-600 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-700 rounded italic" title="Italic"><Italic className="h-4 w-4" /></button>

          <div className="h-5 w-px bg-neutral-300 dark:bg-neutral-600 mx-1" />

          {/* Lists Group */}
          <button type="button" onClick={() => runMockCommand('ul')} className="p-1.5 text-neutral-600 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-700 rounded" title="Bullet List"><List className="h-4 w-4" /></button>
          <button type="button" onClick={() => runMockCommand('ol')} className="p-1.5 text-neutral-600 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-700 rounded" title="Numbered List"><ListOrdered className="h-4 w-4" /></button>
        </div>

        {/* Action Status Block (Save buttons & Sync monitors) */}
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
            {status === "saved" && <span className="text-green-500 font-medium">✓ Auto-saved</span>}
            {status === "saving" && "Saving changes…"}
            {status === "dirty" && "Unsaved changes"}
          </span>
          <button 
            onClick={save} 
            disabled={saving} 
            className="inline-flex items-center gap-1 rounded bg-blue-600 px-3 py-1 text-xs font-medium text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
          >
            <Save className="h-3 w-3" /> {saving ? "Saving" : "Save"}
          </button>
        </div>
      </div>

      {/* 📄 WORD PROCESSOR PAGE WRAPPER 
          This adds physical page boundaries and sets deep override rules for internal editor tags.
      */}
      <div className="p-4 sm:p-8 bg-neutral-200 dark:bg-neutral-950 flex justify-center min-h-[450px]">
        <div className="w-full max-w-4xl bg-white dark:bg-neutral-900 shadow-md border border-neutral-300 dark:border-neutral-800 rounded-sm p-6 sm:p-12 text-neutral-900 dark:text-neutral-100
          [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mt-6 [&_h1]:mb-3 [&_h1]:text-black dark:[&_h1]:text-white [&_h1]:block
          [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:mt-5 [&_h2]:mb-2 [&_h2]:text-neutral-800 dark:[&_h2]:text-neutral-200 [&_h2]:block
          [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:text-neutral-700 dark:[&_h3]:text-neutral-300 [&_h3]:block
          [&_p]:mb-4 [&_p]:leading-relaxed [&_p]:text-base [&_p]:block
          [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:block
          [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:block
          [&_li]:mb-1 [&_li]:list-item
          focus-within:outline-none
        ">
          <RichTextEditor value={content} onChange={setContent} />
        </div>
      </div>
      
    </div>
  );
}

function buildTree(nodes: any[]) {
  const map = new Map<string, any>();
  nodes.forEach((n) => map.set(n.id, { ...n, children: [] }));
  const roots: any[] = [];
  nodes.forEach((n) => {
    if (n.parent_id && map.has(n.parent_id)) map.get(n.parent_id).children.push(map.get(n.id));
    else roots.push(map.get(n.id));
  });
  const sortRec = (arr: any[]) => { arr.sort((a, b) => a.sort_order - b.sort_order); arr.forEach((c) => sortRec(c.children)); };
  sortRec(roots);
  return roots;
}
