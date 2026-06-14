import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { f as useNavigate, L as Link } from "../_libs/tanstack__react-router.mjs";
import { r as reactDomExports } from "../_libs/react-dom.mjs";
import { a as useQueryClient, u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as useServerFn, i as isAdmin, t as createSsrRpc } from "./router--_lUVR2x.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { s as supabase } from "./client-CO-Vn1ZS.mjs";
import { c as useSensors, d as useSensor, D as DndContext, e as closestCenter, P as PointerSensor } from "../_libs/dnd-kit__core.mjs";
import { S as SortableContext, v as verticalListSortingStrategy, a as arrayMove, u as useSortable } from "../_libs/dnd-kit__sortable.mjs";
import { C as CSS } from "../_libs/dnd-kit__utilities.mjs";
import { l as listCoursesPublic, u as upsertCourse, d as deleteCourse, g as getCourseAdmin, a as upsertSection, b as deleteSection, c as getSectionAdmin, e as upsertPaperGroup, f as deletePaperGroup, h as upsertPaperSubgroup, i as deletePaperSubgroup, j as upsertPaperRow, k as deletePaperRow, m as upsertPaperButton, n as deletePaperButton, o as upsertNoteNode, p as deleteNoteNode, s as syncGoogleDoc } from "./courses.functions-CyqipOcw.mjs";
import { u as useEditor, E as EditorContent } from "../_libs/tiptap__react.mjs";
import { i as index_default } from "../_libs/tiptap__starter-kit.mjs";
import { i as index_default$1 } from "../_libs/tiptap__extension-image.mjs";
import { i as index_default$2 } from "../_libs/tiptap__extension-link.mjs";
import { c as DOMParser } from "../_libs/prosemirror-model.mjs";
import { c as createServerFn } from "./server-CLXwMKL-.mjs";
import { r as requireSupabaseAuth } from "./auth-middleware-DYct5iWZ.mjs";

import "../_libs/seroval.mjs";
import { A as ArrowLeft, P as Plus, g as ChevronDown, C as ChevronRight, G as GripVertical, F as FileText, N as NotebookPen, T as Trash2, h as Link$1, U as Upload } from "../_libs/lucide-react.mjs";
import { o as objectType, s as stringType } from "../_libs/zod.mjs";

import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";


import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/unenv.mjs";



import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/tslib.mjs";
import "../_libs/supabase__functions-js.mjs";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "../_libs/dnd-kit__accessibility.mjs";
import "../_libs/use-sync-external-store.mjs";
import "../_libs/tiptap__core.mjs";
import "../_libs/prosemirror-transform.mjs";
import "../_libs/prosemirror-commands.mjs";
import "../_libs/prosemirror-state.mjs";
import "../_libs/prosemirror-schema-list.mjs";
import "../_libs/prosemirror-view.mjs";
import "../_libs/prosemirror-keymap.mjs";
import "../_libs/w3c-keyname.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/tiptap__extension-blockquote.mjs";
import "../_libs/tiptap__extension-bold.mjs";
import "../_libs/tiptap__extension-code.mjs";
import "../_libs/tiptap__extension-code-block.mjs";
import "../_libs/tiptap__extension-document.mjs";
import "../_libs/tiptap__extension-hard-break.mjs";
import "../_libs/tiptap__extension-heading.mjs";
import "../_libs/@tiptap/extension-horizontal-rule+[...].mjs";
import "../_libs/tiptap__extension-italic.mjs";
import "../_libs/tiptap__extension-list.mjs";
import "../_libs/tiptap__extension-paragraph.mjs";
import "../_libs/tiptap__extension-strike.mjs";
import "../_libs/tiptap__extension-text.mjs";
import "../_libs/tiptap__extension-underline.mjs";
import "../_libs/tiptap__extensions.mjs";
import "../_libs/prosemirror-dropcursor.mjs";
import "../_libs/prosemirror-gapcursor.mjs";
import "../_libs/prosemirror-history.mjs";
import "../_libs/rope-sequence.mjs";
import "../_libs/linkifyjs.mjs";
import "../_libs/orderedmap.mjs";
function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function inlineFormat(s) {
  let out = escapeHtml(s);
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/__(.+?)__/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
  out = out.replace(/(^|[^_])_([^_\n]+)_(?!_)/g, "$1<em>$2</em>");
  return out;
}
function plainTextToHtml(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let listType = null;
  const closeList = () => {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  };
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }
    let m = line.match(/^(#{1,3})\s+(.*)$/);
    if (m) {
      closeList();
      const level = m[1].length;
      html.push(`<h${level}>${inlineFormat(m[2])}</h${level}>`);
      continue;
    }
    m = line.match(/^(\d+)\.\s+([A-Z][^.]{0,80})$/);
    if (m) {
      closeList();
      html.push(`<h2>${inlineFormat(m[2])}</h2>`);
      continue;
    }
    if (/^[A-Z][A-Za-z0-9 ()&:-]{2,80}$/.test(line) && !line.endsWith(".")) {
      const words = line.split(/\s+/);
      const titleCaseCount = words.filter((w) => /^[A-Z(]/.test(w)).length;
      if (words.length <= 8 && titleCaseCount / words.length > 0.5) {
        closeList();
        html.push(`<h3>${inlineFormat(line)}</h3>`);
        continue;
      }
    }
    m = line.match(/^[-*•]\s+(.*)$/);
    if (m) {
      if (listType !== "ul") {
        closeList();
        html.push("<ul>");
        listType = "ul";
      }
      html.push(`<li>${inlineFormat(m[1])}</li>`);
      continue;
    }
    m = line.match(/^(\d+)[.)]\s+(.*\.)$/);
    if (m) {
      if (listType !== "ol") {
        closeList();
        html.push("<ol>");
        listType = "ol";
      }
      html.push(`<li>${inlineFormat(m[2])}</li>`);
      continue;
    }
    closeList();
    html.push(`<p>${inlineFormat(line)}</p>`);
  }
  closeList();
  return html.join("\n");
}
function RichTextEditor({
  value,
  onChange,
  editable = true
}) {
  const fileRef = reactExports.useRef(null);
  const lastEmittedRef = reactExports.useRef(value || "");
  const editor = useEditor({
    extensions: [
      index_default,
      index_default$1.configure({ HTMLAttributes: { class: "rounded-lg my-3 max-w-full" } }),
      index_default$2.configure({ openOnClick: true, HTMLAttributes: { class: "text-blue-500 underline" } })
    ],
    content: value || "",
    editable,
    immediatelyRender: false,
    onUpdate: ({ editor: editor2 }) => {
      const html = editor2.getHTML();
      lastEmittedRef.current = html;
      onChange?.(html);
    },
    editorProps: {
      attributes: {
        class: "prose prose-invert max-w-none focus:outline-none min-h-[200px] px-3 py-2 text-[var(--text-main)] rich-text-content"
      },
      handlePaste: (view, event) => {
        const clipboard = event.clipboardData;
        if (!clipboard) return false;
        const html = clipboard.getData("text/html");
        const text = clipboard.getData("text/plain");
        if (!html && text && text.trim()) {
          const converted = plainTextToHtml(text);
          const dom = new window.DOMParser().parseFromString(converted, "text/html");
          const slice = DOMParser.fromSchema(view.state.schema).parseSlice(dom.body, {
            preserveWhitespace: true
          });
          const tr = view.state.tr.replaceSelection(slice);
          view.dispatch(tr);
          return true;
        }
        return false;
      }
    }
  });
  reactExports.useEffect(() => {
    if (!editor) return;
    const incoming = value || "";
    if (incoming === lastEmittedRef.current) return;
    if (incoming === editor.getHTML()) return;
    lastEmittedRef.current = incoming;
    editor.commands.setContent(incoming, { emitUpdate: false });
  }, [value, editor]);
  if (!editor)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded border border-[var(--border)] p-3 text-sm text-[var(--text-muted)]", children: "Loading editor…" });
  async function uploadImage(file) {
    if (file.size > 25 * 1024 * 1024) {
      alert("Image must be under 25 MB");
      return;
    }
    const path = `notes/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { error } = await supabase.storage.from("page-assets").upload(path, file, {
      cacheControl: "3600",
      upsert: false
    });
    if (error) {
      alert("Upload failed: " + error.message);
      return;
    }
    const { data } = await supabase.storage.from("page-assets").createSignedUrl(path, 60 * 60 * 24 * 365);
    if (data?.signedUrl && editor) editor.chain().focus().setImage({ src: data.signedUrl }).run();
  }
  const btn = "rounded px-2 py-1 text-xs hover:bg-[var(--card-alt-bg)] border border-[var(--border)]";
  const active = (k, opts) => editor.isActive(k, opts) ? "bg-blue-600 text-white border-blue-600" : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-[var(--border)] bg-[var(--card-bg)]", children: [
    editable && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1 border-b border-[var(--border)] p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `${btn} ${active("heading", { level: 1 })}`,
          onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
          children: "H1"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `${btn} ${active("heading", { level: 2 })}`,
          onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
          children: "H2"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `${btn} ${active("heading", { level: 3 })}`,
          onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
          children: "H3"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `${btn} ${active("bold")}`,
          onClick: () => editor.chain().focus().toggleBold().run(),
          children: "B"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `${btn} ${active("italic")}`,
          onClick: () => editor.chain().focus().toggleItalic().run(),
          children: "I"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `${btn} ${active("bulletList")}`,
          onClick: () => editor.chain().focus().toggleBulletList().run(),
          children: "• List"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: `${btn} ${active("orderedList")}`,
          onClick: () => editor.chain().focus().toggleOrderedList().run(),
          children: "1. List"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: btn,
          onClick: () => {
            const url = prompt("Link URL");
            if (url) editor.chain().focus().setLink({ href: url }).run();
          },
          children: "Link"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: btn, onClick: () => fileRef.current?.click(), children: "Image" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: fileRef,
          type: "file",
          accept: "image/*",
          className: "hidden",
          onChange: (e) => {
            const f = e.target.files?.[0];
            if (f) uploadImage(f);
            e.target.value = "";
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(EditorContent, { editor })
  ] });
}
const fetchNoteContentFromServer = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  gdrive_file_id: stringType().min(1).max(500)
})).handler(createSsrRpc("b83dd4735af4aad81155fb0667a891f3d73286f4af5eb23806386fa48bd54dcf"));
const updateNoteContentOnServer = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).validator(objectType({
  gdrive_file_id: stringType().min(1).max(500),
  content: stringType().max(2e6)
})).handler(createSsrRpc("918b18affdd913f49ff18486a27fbc897aa36283cba6a3b2b9464bcffb6e42da"));
const triggerCloudflarePublish = createServerFn({
  method: "POST"
}).middleware([requireSupabaseAuth]).handler(createSsrRpc("16b8a63c1f26ecabcad7bd5c57466607fd220a9326f14789fa18ba299fe6b72c"));
function CoursesAdmin() {
  const [session, setSession] = reactExports.useState(null);
  const [checking, setChecking] = reactExports.useState(true);
  const [admin, setAdmin] = reactExports.useState(false);
  const isAdminCall = useServerFn(isAdmin);
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    supabase.auth.getSession().then(({
      data: data2
    }) => setSession(data2.session));
    const {
      data
    } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  reactExports.useEffect(() => {
    (async () => {
      try {
        if (!session) {
          setAdmin(false);
          setChecking(false);
          return;
        }
        const r = await isAdminCall();
        setAdmin(r.isAdmin);
      } finally {
        setChecking(false);
      }
    })();
  }, [session]);
  if (checking) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid min-h-screen place-items-center bg-[var(--bg)] text-[var(--text-main)]", children: "Loading…" });
  if (!admin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid min-h-screen place-items-center bg-[var(--bg)] text-[var(--text-main)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold", children: "Admin access required" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => navigate({
        to: "/auth"
      }), className: "mt-3 rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white", children: "Sign in" })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CoursesAdminInner, {});
}
function CoursesAdminInner() {
  const qc = useQueryClient();
  const listFn = useServerFn(listCoursesPublic);
  const upsertFn = useServerFn(upsertCourse);
  const deleteFn = useServerFn(deleteCourse);
  const courses = useQuery({
    queryKey: ["admin-courses"],
    queryFn: () => listFn()
  });
  const [editing, setEditing] = reactExports.useState(null);
  const [openCourseId, setOpenCourseId] = reactExports.useState(null);
  async function save() {
    if (!editing) return;
    await upsertFn({
      data: editing
    });
    setEditing(null);
    qc.invalidateQueries({
      queryKey: ["admin-courses"]
    });
  }
  async function remove(id) {
    if (!confirm("Delete this course and everything in it?")) return;
    await deleteFn({
      data: {
        id
      }
    });
    if (openCourseId === id) setOpenCourseId(null);
    qc.invalidateQueries({
      queryKey: ["admin-courses"]
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-[var(--bg)] text-[var(--text-main)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--card-bg)]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto flex max-w-6xl items-center justify-between p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin", className: "text-sm text-[var(--text-muted)] hover:underline", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "mr-1 inline h-4 w-4" }),
          " Admin"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-bold", children: "Courses" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setEditing({
        title: "",
        exam_board: "",
        qualification: "GCSE",
        sort_order: 0
      }), className: "inline-flex items-center gap-1 rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        " New course"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "mx-auto max-w-6xl space-y-4 p-6", children: [
      editing && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-blue-500/40 bg-[var(--card-bg)] p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-3 text-sm font-semibold", children: editing.id ? "Edit course" : "New course" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inp, placeholder: "Title (e.g. GCSE Mathematics)", value: editing.title, onChange: (e) => setEditing({
            ...editing,
            title: e.target.value
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inp, placeholder: "Exam board (e.g. AQA)", value: editing.exam_board, onChange: (e) => setEditing({
            ...editing,
            exam_board: e.target.value
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: inp, value: editing.qualification ?? "GCSE", onChange: (e) => setEditing({
            ...editing,
            qualification: e.target.value
          }), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "GCSE", children: "GCSE" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "A-Level", children: "A-Level" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Other", children: "Other" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, className: "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white", children: "Save" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(null), className: "rounded border border-[var(--border)] px-3 py-1.5 text-sm", children: "Cancel" })
        ] })
      ] }),
      courses.data?.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-[var(--text-muted)]", children: "No courses yet — create one." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: (courses.data || []).map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "rounded-lg border border-[var(--border)] bg-[var(--card-bg)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpenCourseId(openCourseId === c.id ? null : c.id), className: "flex flex-1 items-center gap-2 text-left", children: [
            openCourseId === c.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: c.title }),
            c.qualification && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-blue-600/10 px-1.5 py-0.5 text-xs font-medium text-blue-500", children: c.qualification }),
            c.exam_board && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-[var(--text-muted)]", children: [
              "· ",
              c.exam_board
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/courses/$slug", params: {
              slug: c.slug
            }, className: "text-xs text-blue-500 hover:underline", children: "View" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing({
              id: c.id,
              title: c.title,
              exam_board: c.exam_board,
              qualification: c.qualification ?? "GCSE",
              slug: c.slug,
              sort_order: c.sort_order
            }), className: "text-xs text-[var(--text-muted)] hover:text-[var(--text-main)]", children: "Edit" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(c.id), className: "text-xs text-red-500 hover:underline", children: "Delete" })
          ] })
        ] }),
        openCourseId === c.id && /* @__PURE__ */ jsxRuntimeExports.jsx(CourseEditor, { courseId: c.id })
      ] }, c.id)) })
    ] })
  ] });
}
const inp = "w-full rounded border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm";
function usePromptDialog() {
  const [state, setState] = reactExports.useState(null);
  const [value, setValue] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const showPrompt = reactExports.useCallback((title, placeholder) => new Promise((resolve) => {
    setValue("");
    setState({
      title,
      placeholder,
      resolve
    });
  }), []);
  reactExports.useEffect(() => {
    if (state) {
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [state]);
  function confirm2() {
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
  const dialogContent = state ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 z-[9999] flex items-center justify-center bg-black/60", onMouseDown: (e) => {
    if (e.target === e.currentTarget) cancel();
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-sm rounded-lg border border-[var(--border)] bg-[var(--bg)] p-5 shadow-xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-sm font-semibold text-[var(--text-main)]", children: state.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ref: inputRef, className: inp, value, onChange: (e) => setValue(e.target.value), placeholder: state.placeholder, onKeyDown: (e) => {
      if (e.key === "Enter") confirm2();
      if (e.key === "Escape") cancel();
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex justify-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => cancel(), className: "rounded border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text-main)]", children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => confirm2(), disabled: !value.trim(), className: "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-50", children: "OK" })
    ] })
  ] }) }) : null;
  const promptDialog = typeof document !== "undefined" && dialogContent ? reactDomExports.createPortal(dialogContent, document.body) : dialogContent;
  return {
    showPrompt,
    promptDialog
  };
}
function CourseEditor({
  courseId
}) {
  const qc = useQueryClient();
  const getFn = useServerFn(getCourseAdmin);
  const upsertSectionFn = useServerFn(upsertSection);
  const deleteSectionFn = useServerFn(deleteSection);
  const q = useQuery({
    queryKey: ["admin-course", courseId],
    queryFn: () => getFn({
      data: {
        id: courseId
      }
    })
  });
  const [adding, setAdding] = reactExports.useState(null);
  const [openSectionId, setOpenSectionId] = reactExports.useState(null);
  const [sections, setSections] = reactExports.useState([]);
  const sensors = useSensors(useSensor(PointerSensor, {
    activationConstraint: {
      distance: 5
    }
  }));
  const c = q.data;
  reactExports.useEffect(() => {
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
          classification: adding.classification
        }
      });
      setAdding(null);
      qc.invalidateQueries({
        queryKey: ["admin-course", courseId]
      });
    } catch (e) {
      toast.error(e?.message || "Failed to add section");
    }
  }
  async function removeSection(id) {
    if (!confirm("Delete this section and everything in it?")) return;
    try {
      await deleteSectionFn({
        data: {
          id
        }
      });
      if (openSectionId === id) setOpenSectionId(null);
      qc.invalidateQueries({
        queryKey: ["admin-course", courseId]
      });
    } catch (e) {
      toast.error(e?.message || "Failed to delete section");
    }
  }
  async function handleDragEnd(event) {
    const {
      active,
      over
    } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = sections.findIndex((s) => s.id === active.id);
    const newIndex = sections.findIndex((s) => s.id === over.id);
    const reordered = arrayMove(sections, oldIndex, newIndex);
    setSections(reordered);
    try {
      await Promise.all(reordered.map((s, i) => upsertSectionFn({
        data: {
          id: s.id,
          course_id: courseId,
          title: s.title,
          kind: s.kind,
          slug: s.slug,
          sort_order: i
        }
      })));
      qc.invalidateQueries({
        queryKey: ["admin-course", courseId]
      });
    } catch (e) {
      toast.error(e?.message || "Failed to reorder sections");
      setSections(c?.sections || []);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-[var(--border)] bg-[var(--card-alt-bg)]/40 p-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold", children: "Sections (big buttons)" }),
      !adding && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setAdding({
        title: "",
        kind: "papers",
        classification: ""
      }), className: "inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }),
        " Add section"
      ] })
    ] }),
    adding && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 rounded border border-blue-500/40 bg-[var(--card-bg)] p-3 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-2 sm:grid-cols-[1fr_auto_auto]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inp, placeholder: "Section title (e.g. Past Papers, Notes, Videos)", value: adding.title, onChange: (e) => setAdding({
          ...adding,
          title: e.target.value
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { className: inp, value: adding.kind, onChange: (e) => setAdding({
          ...adding,
          kind: e.target.value
        }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "papers", children: "Papers (button rows)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "notes", children: "Notes (tree + text)" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("label", { className: "text-xs text-[var(--text-muted)] whitespace-nowrap", children: "Classification:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { list: "classification-presets", className: inp, placeholder: "e.g. Foundation, Higher, Triple (leave blank for none)", value: adding.classification, onChange: (e) => setAdding({
          ...adding,
          classification: e.target.value
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("datalist", { id: "classification-presets", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Foundation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Higher" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Double Foundation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Double Higher" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "Triple" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: addSection, className: "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white", children: "Add" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setAdding(null), className: "rounded border border-[var(--border)] px-3 py-1.5 text-sm", children: "Cancel" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DndContext, { sensors, collisionDetection: closestCenter, onDragEnd: handleDragEnd, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SortableContext, { items: sections.map((s) => s.id), strategy: verticalListSortingStrategy, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2", children: [
      sections.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SortableSectionItem, { section: s, openSectionId, setOpenSectionId, removeSection }, s.id)),
      sections.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--text-muted)]", children: "No sections yet." })
    ] }) }) })
  ] });
}
function SortableSectionItem({
  section: s,
  openSectionId,
  setOpenSectionId,
  removeSection
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: s.id
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 10 : void 0
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { ref: setNodeRef, style, className: "rounded border border-[var(--border)] bg-[var(--card-bg)]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { ...attributes, ...listeners, className: "cursor-grab touch-none text-[var(--text-muted)] hover:text-[var(--text)] active:cursor-grabbing", title: "Drag to reorder", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setOpenSectionId(openSectionId === s.id ? null : s.id), className: "flex flex-1 items-center gap-2 text-left", children: [
        openSectionId === s.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" }),
        s.kind === "papers" ? /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 text-blue-500" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotebookPen, { className: "h-4 w-4 text-green-500" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: s.title }),
        s.classification && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded bg-amber-500/10 px-1.5 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400", children: s.classification }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-[var(--text-muted)]", children: [
          "· ",
          s.kind
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => removeSection(s.id), className: "text-xs text-red-500 hover:underline", children: "Delete" })
    ] }),
    openSectionId === s.id && (s.kind === "papers" ? /* @__PURE__ */ jsxRuntimeExports.jsx(PapersEditor, { sectionId: s.id }) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotesEditor, { sectionId: s.id }))
  ] });
}
function PapersEditor({
  sectionId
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
    queryFn: () => getFn({
      data: {
        id: sectionId
      }
    })
  });
  const refresh = () => {
    qc.invalidateQueries({
      queryKey: ["admin-section", sectionId]
    });
  };
  const data = q.data;
  const [groups, setGroups] = reactExports.useState([]);
  const groupSensors = useSensors(useSensor(PointerSensor, {
    activationConstraint: {
      distance: 5
    }
  }));
  const {
    showPrompt,
    promptDialog
  } = usePromptDialog();
  reactExports.useEffect(() => {
    if (data?.groups) setGroups(data.groups);
  }, [data?.groups]);
  async function addGroup() {
    const title = await showPrompt("Group title", "e.g. AQA GCSE Maths Past Papers June 2024");
    if (!title) return;
    try {
      const newGroup = await upGroup({
        data: {
          section_id: sectionId,
          title,
          sort_order: data?.groups?.length ?? 0
        }
      });
      qc.setQueryData(["admin-section", sectionId], (old) => ({
        ...old || {},
        groups: [...old?.groups || [], {
          ...newGroup,
          subgroups: []
        }]
      }));
      qc.invalidateQueries({
        queryKey: ["admin-section", sectionId]
      });
    } catch (e) {
      console.error("[addGroup] save failed:", e);
      toast.error(String(e?.message || e) || "Failed to add group", {
        duration: 8e3
      });
    }
  }
  async function handleGroupDragEnd(event) {
    const {
      active,
      over
    } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = groups.findIndex((g) => g.id === active.id);
    const newIndex = groups.findIndex((g) => g.id === over.id);
    const reordered = arrayMove(groups, oldIndex, newIndex);
    setGroups(reordered);
    try {
      await Promise.all(reordered.map((g, i) => upGroup({
        data: {
          id: g.id,
          section_id: sectionId,
          title: g.title,
          sort_order: i
        }
      })));
      refresh();
    } catch (e) {
      toast.error(e?.message || "Failed to reorder groups");
      setGroups(data?.groups || []);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 border-t border-[var(--border)] p-3", children: [
    promptDialog,
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: addGroup, className: "inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs font-medium text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }),
      " Add group"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DndContext, { sensors: groupSensors, collisionDetection: closestCenter, onDragEnd: handleGroupDragEnd, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SortableContext, { items: groups.map((g) => g.id), strategy: verticalListSortingStrategy, children: groups.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsx(SortablePaperGroupItem, { g, sectionId, upGroup, delGroup, upSub, delSub, upRow, delRow, upBtn, delBtn, refresh }, g.id)) }) }),
    groups.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[var(--text-muted)]", children: "No groups yet." })
  ] });
}
function SortablePaperGroupItem({
  g,
  sectionId,
  upGroup,
  delGroup,
  upSub,
  delSub,
  upRow,
  delRow,
  upBtn,
  delBtn,
  refresh
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({
    id: g.id
  });
  const {
    showPrompt,
    promptDialog
  } = usePromptDialog();
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 10 : void 0
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: setNodeRef, style, className: "rounded border border-[var(--border)] bg-[var(--bg)] p-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { ...attributes, ...listeners, className: "cursor-grab touch-none text-[var(--text-muted)] hover:text-[var(--text-main)] active:cursor-grabbing", title: "Drag to reorder", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "h-4 w-4" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { defaultValue: g.title, className: `${inp} font-semibold`, onBlur: async (e) => {
        if (e.target.value !== g.title) {
          try {
            await upGroup({
              data: {
                id: g.id,
                section_id: sectionId,
                title: e.target.value,
                sort_order: g.sort_order
              }
            });
            refresh();
          } catch (e2) {
            toast.error(e2?.message || "Failed to save group");
          }
        }
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
        if (confirm("Delete group?")) {
          try {
            await delGroup({
              data: {
                id: g.id
              }
            });
            refresh();
          } catch (e) {
            toast.error(e?.message || "Failed to delete group");
          }
        }
      }, className: "text-xs text-red-500", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 space-y-3 pl-3", children: [
      (g.subgroups || []).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded border border-[var(--border)] bg-[var(--card-bg)] p-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { defaultValue: s.title, className: `${inp} font-medium`, onBlur: async (e) => {
            if (e.target.value !== s.title) {
              try {
                await upSub({
                  data: {
                    id: s.id,
                    group_id: g.id,
                    title: e.target.value,
                    sort_order: s.sort_order
                  }
                });
                refresh();
              } catch (e2) {
                toast.error(e2?.message || "Failed to save subheading");
              }
            }
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
            if (confirm("Delete subheading?")) {
              try {
                await delSub({
                  data: {
                    id: s.id
                  }
                });
                refresh();
              } catch (e) {
                toast.error(e?.message || "Failed to delete subheading");
              }
            }
          }, className: "text-xs text-red-500", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 space-y-2 pl-3", children: [
          (s.rows || []).map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(RowEditor, { row: r, subgroupId: s.id, onChange: refresh, upRow, delRow, upBtn, delBtn }, r.id)),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
            const title = await showPrompt("Row title", "e.g. Paper 1: Non-Calculator");
            if (!title) return;
            try {
              await upRow({
                data: {
                  subgroup_id: s.id,
                  title,
                  sort_order: s.rows.length
                }
              });
              refresh();
            } catch (e) {
              toast.error(e?.message || "Failed to add row");
            }
          }, className: "text-xs text-blue-500 hover:underline", children: "+ Add row" })
        ] })
      ] }, s.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
        const title = await showPrompt("Subheading title", "e.g. Foundation");
        if (!title) return;
        try {
          await upSub({
            data: {
              group_id: g.id,
              title,
              sort_order: g.subgroups.length
            }
          });
          refresh();
        } catch (e) {
          toast.error(e?.message || "Failed to add subheading");
        }
      }, className: "text-xs text-blue-500 hover:underline", children: "+ Add subheading" })
    ] }),
    promptDialog
  ] });
}
function RowEditor({
  row,
  subgroupId,
  onChange,
  upRow,
  delRow,
  upBtn,
  delBtn
}) {
  const {
    showPrompt,
    promptDialog
  } = usePromptDialog();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded border border-[var(--border)] bg-[var(--bg)] p-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { defaultValue: row.title, className: inp, onBlur: async (e) => {
        if (e.target.value !== row.title) {
          try {
            await upRow({
              data: {
                id: row.id,
                subgroup_id: subgroupId,
                title: e.target.value,
                sort_order: row.sort_order
              }
            });
            onChange();
          } catch (e2) {
            toast.error(e2?.message || "Failed to save row");
          }
        }
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
        if (confirm("Delete row?")) {
          try {
            await delRow({
              data: {
                id: row.id
              }
            });
            onChange();
          } catch (e) {
            toast.error(e?.message || "Failed to delete row");
          }
        }
      }, className: "text-xs text-red-500", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex flex-wrap items-center gap-2 pl-3", children: [
      row.buttons.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(ButtonEditor, { btn: b, rowId: row.id, onChange, upBtn, delBtn }, b.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
        const label = await showPrompt("Button label", "e.g. Past Paper");
        if (!label) return;
        try {
          await upBtn({
            data: {
              row_id: row.id,
              label,
              sort_order: row.buttons.length
            }
          });
          onChange();
        } catch (e) {
          toast.error(e?.message || "Failed to add button");
        }
      }, className: "rounded border border-dashed border-blue-500 px-2 py-1 text-xs text-blue-500 hover:bg-blue-500/10", children: "+ Button" })
    ] }),
    promptDialog
  ] });
}
function ButtonEditor({
  btn,
  rowId,
  onChange,
  upBtn,
  delBtn
}) {
  const [editing, setEditing] = reactExports.useState(false);
  const [label, setLabel] = reactExports.useState(btn.label);
  const [url, setUrl] = reactExports.useState(btn.url || "");
  const [uploading, setUploading] = reactExports.useState(false);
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
          sort_order: btn.sort_order
        }
      });
      setEditing(false);
      onChange();
    } catch (e) {
      toast.error(e?.message || "Failed to save button");
    }
  }
  async function upload(file) {
    const safeLabel = (label.trim() || btn.label || "").trim();
    if (!safeLabel) {
      alert("Add a label before uploading a file.");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      alert("File must be under 25 MB");
      return;
    }
    setUploading(true);
    try {
      const path = `courses/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const {
        error
      } = await supabase.storage.from("page-assets").upload(path, file);
      if (error) {
        alert("Upload failed: " + error.message);
        return;
      }
      await upBtn({
        data: {
          id: btn.id,
          row_id: rowId,
          label: safeLabel,
          url: null,
          storage_path: path,
          sort_order: btn.sort_order
        }
      });
      setUrl("");
      onChange();
    } finally {
      setUploading(false);
    }
  }
  if (!editing) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--card-bg)] px-2 py-1 text-xs", children: [
      btn.url ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link$1, { className: "h-3 w-3 text-blue-500" }) : btn.storage_path ? /* @__PURE__ */ jsxRuntimeExports.jsx(Upload, { className: "h-3 w-3 text-green-500" }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(true), className: "text-green-500 hover:underline", children: btn.label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: async () => {
        if (confirm("Delete button?")) {
          try {
            await delBtn({
              data: {
                id: btn.id
              }
            });
            onChange();
          } catch (e) {
            toast.error(e?.message || "Failed to delete button");
          }
        }
      }, className: "ml-1 text-red-500", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1 rounded border border-blue-500 bg-[var(--card-bg)] p-2 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inp, placeholder: "Label", value: label, onChange: (e) => setLabel(e.target.value) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: inp, placeholder: "URL (https://…) or leave blank and upload a file", value: url, onChange: (e) => setUrl(e.target.value) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "cursor-pointer rounded border border-[var(--border)] px-2 py-1 hover:bg-[var(--card-alt-bg)]", children: [
        uploading ? "Uploading…" : btn.storage_path ? "Replace file" : "Upload file",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", className: "hidden", onChange: (e) => {
          const f = e.target.files?.[0];
          if (f) upload(f);
        } })
      ] }),
      btn.storage_path && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-[var(--text-muted)]", children: btn.storage_path.split("/").pop() }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, className: "rounded bg-blue-600 px-2 py-1 font-medium text-white", children: "Save" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setEditing(false), className: "rounded border border-[var(--border)] px-2 py-1", children: "Cancel" })
      ] })
    ] })
  ] });
}
function NotesEditor({
  sectionId
}) {
  const qc = useQueryClient();
  const getFn = useServerFn(getSectionAdmin);
  const upFn = useServerFn(upsertNoteNode);
  const delFn = useServerFn(deleteNoteNode);
  const publishFn = useServerFn(triggerCloudflarePublish);
  const q = useQuery({
    queryKey: ["admin-section", sectionId],
    queryFn: () => getFn({
      data: {
        id: sectionId
      }
    })
  });
  const refresh = () => {
    qc.invalidateQueries({
      queryKey: ["admin-section", sectionId]
    });
  };
  const nodes = q.data?.nodes || [];
  const [selectedId, setSelectedId] = reactExports.useState(null);
  const selected = nodes.find((n) => n.id === selectedId) || null;
  const [publishing, setPublishing] = reactExports.useState(false);
  const {
    showPrompt,
    promptDialog
  } = usePromptDialog();
  const tree = buildTree(nodes);
  async function addChild(parentId) {
    console.log("[addChild] opening prompt");
    toast.info("+ Unit clicked — opening dialog…", {
      id: "add-unit-step1",
      duration: 6e3
    });
    const title = await showPrompt("Unit title", "e.g. Overview");
    console.log("[addChild] prompt returned:", JSON.stringify(title));
    if (!title) {
      toast.dismiss("add-unit-step1");
      return;
    }
    toast.dismiss("add-unit-step1");
    const siblings = nodes.filter((n) => n.parent_id === parentId);
    try {
      console.log("[addChild] calling upsertNoteNode, sectionId:", sectionId, "title:", title);
      toast.loading(`Saving "${title}"…`, {
        id: "add-unit-saving",
        duration: 15e3
      });
      const r = await upFn({
        data: {
          section_id: sectionId,
          parent_id: parentId,
          title,
          content: "",
          sort_order: siblings.length
        }
      });
      console.log("[addChild] upsert succeeded:", r);
      toast.dismiss("add-unit-saving");
      toast.success(`"${title}" added!`);
      const newNode = r;
      qc.setQueryData(["admin-section", sectionId], (old) => ({
        ...old || {},
        nodes: [...old?.nodes || [], newNode]
      }));
      setSelectedId(newNode.id);
    } catch (e) {
      console.error("[addChild] save failed:", e);
      toast.dismiss("add-unit-saving");
      toast.error(`Save failed: ${String(e?.message || e)}`, {
        duration: 12e3
      });
    }
  }
  async function removeNode(id) {
    if (!confirm("Delete this and all its children?")) return;
    try {
      await delFn({
        data: {
          id
        }
      });
      if (selectedId === id) setSelectedId(null);
      await qc.invalidateQueries({
        queryKey: ["admin-section", sectionId]
      });
      await qc.refetchQueries({
        queryKey: ["admin-section", sectionId]
      });
    } catch (e) {
      toast.error("Delete failed: " + (e?.message || "Unknown error"));
    }
  }
  async function handlePublish() {
    if (!confirm("Trigger a Cloudflare production build? This publishes all current Google Drive changes to the live site.")) return;
    setPublishing(true);
    try {
      await publishFn();
      alert("Build triggered! Changes will be live in a few minutes.");
    } catch (e) {
      alert("Publish failed: " + (e?.message || "Unknown error"));
    } finally {
      setPublishing(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 border-t border-[var(--border)] p-3 lg:grid-cols-[280px_1fr]", children: [
    promptDialog,
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-1 rounded border border-[var(--border)] bg-[var(--bg)] p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-2 flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => addChild(null), className: "inline-flex items-center gap-1 rounded bg-blue-600 px-2 py-1 text-xs text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }),
        " Unit"
      ] }) }),
      tree.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(NodeRow, { node: n, depth: 0, selectedId, onSelect: setSelectedId, onAdd: addChild, onDelete: removeNode }, n.id)),
      tree.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "px-2 text-xs text-[var(--text-muted)]", children: "No units yet." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 border-t border-[var(--border)] pt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handlePublish, disabled: publishing, className: "w-full rounded bg-orange-600 px-2 py-2 text-xs font-semibold text-white hover:bg-orange-700 disabled:opacity-50", children: publishing ? "Publishing…" : "🚀 Publish Changes to Live Site" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: selected ? /* @__PURE__ */ jsxRuntimeExports.jsx(NodeEditor, { node: selected, sectionId, onSave: refresh, upFn }, selected.id) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "rounded border border-dashed border-[var(--border)] p-6 text-center text-sm text-[var(--text-muted)]", children: "Select a topic or add a Unit." }) })
  ] });
}
function NodeRow({
  node,
  depth,
  selectedId,
  onSelect,
  onAdd,
  onDelete
}) {
  const [open, setOpen] = reactExports.useState(true);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `group flex items-center gap-1 rounded px-1 py-1 text-xs ${selectedId === node.id ? "bg-blue-600/15 text-blue-500" : "hover:bg-[var(--card-alt-bg)]"}`, style: {
      paddingLeft: 4 + depth * 12
    }, children: [
      node.children.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(!open), children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onSelect(node.id), className: "flex-1 truncate text-left", children: node.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onAdd(node.id), className: "opacity-0 group-hover:opacity-100", title: "Add child", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3 w-3" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => onDelete(node.id), className: "opacity-0 text-red-500 group-hover:opacity-100", title: "Delete", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3 w-3" }) })
    ] }),
    open && node.children.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(NodeRow, { node: c, depth: depth + 1, selectedId, onSelect, onAdd, onDelete }, c.id))
  ] });
}
function NodeEditor({
  node,
  sectionId,
  onSave,
  upFn
}) {
  const qc = useQueryClient();
  const [title, setTitle] = reactExports.useState(node.title);
  const [content, setContent] = reactExports.useState(node.content || "");
  const [saving, setSaving] = reactExports.useState(false);
  const [status, setStatus] = reactExports.useState("idle");
  const [gdriveFileId, setGdriveFileId] = reactExports.useState(node.gdrive_file_id || "");
  const [loadingGdrive, setLoadingGdrive] = reactExports.useState(false);
  const [docUrl, setDocUrl] = reactExports.useState(node.source_url || "");
  const [syncing, setSyncing] = reactExports.useState(false);
  const syncFn = useServerFn(syncGoogleDoc);
  const fetchGdriveFn = useServerFn(fetchNoteContentFromServer);
  const updateGdriveFn = useServerFn(updateNoteContentOnServer);
  const patchNodeInCache = (patch) => {
    qc.setQueryData(["admin-section", sectionId], (old) => {
      if (!old?.nodes) return old;
      return {
        ...old,
        nodes: old.nodes.map((n) => n.id === node.id ? {
          ...n,
          ...patch
        } : n)
      };
    });
  };
  reactExports.useEffect(() => {
    if (node.gdrive_file_id) {
      setLoadingGdrive(true);
      setContent("");
      fetchGdriveFn({
        data: {
          gdrive_file_id: node.gdrive_file_id
        }
      }).then(({
        content: c
      }) => setContent(c || "")).catch((e) => console.error("[NodeEditor] GDrive fetch failed:", e?.message || e)).finally(() => setLoadingGdrive(false));
    }
  }, [node.id, node.gdrive_file_id]);
  async function save() {
    setSaving(true);
    setStatus("saving");
    try {
      const currentGdriveId = gdriveFileId.trim();
      if (currentGdriveId) {
        await updateGdriveFn({
          data: {
            gdrive_file_id: currentGdriveId,
            content
          }
        });
      }
      await upFn({
        data: {
          id: node.id,
          section_id: sectionId,
          parent_id: node.parent_id,
          title,
          content: currentGdriveId ? "" : content,
          sort_order: node.sort_order,
          gdrive_file_id: currentGdriveId || null
        }
      });
      patchNodeInCache({
        title,
        content: currentGdriveId ? "" : content,
        gdrive_file_id: currentGdriveId || null
      });
      setStatus("saved");
    } catch (e) {
      setStatus("dirty");
      toast.error("Save failed: " + (e?.message || "Unknown error"), {
        duration: 8e3
      });
    } finally {
      setSaving(false);
    }
  }
  async function handleSync() {
    if (!docUrl.trim()) {
      alert("Please paste a Google Doc URL first.");
      return;
    }
    if (!docUrl.includes("docs.google.com/document/")) {
      alert("URL must be a Google Docs document link.");
      return;
    }
    setSyncing(true);
    try {
      const result = await syncFn({
        data: {
          id: node.id,
          source_url: docUrl.trim()
        }
      });
      const synced = result.content || "";
      setContent(synced);
      patchNodeInCache({
        source_url: docUrl.trim(),
        content: synced
      });
      setStatus("saved");
      alert("Synced successfully!");
    } catch (e) {
      alert("Sync failed: " + (e?.message || "Unknown error"));
    } finally {
      setSyncing(false);
    }
  }
  async function clearDoc() {
    setDocUrl("");
    await upFn({
      data: {
        id: node.id,
        section_id: sectionId,
        parent_id: node.parent_id,
        title,
        content,
        sort_order: node.sort_order,
        source_url: null,
        source_type: null
      }
    });
    patchNodeInCache({
      source_url: null,
      source_type: null
    });
  }
  const initial = reactExports.useRef(true);
  reactExports.useEffect(() => {
    if (initial.current) {
      initial.current = false;
      return;
    }
    if (gdriveFileId.trim()) return;
    setStatus("dirty");
    const t = setTimeout(() => {
      save();
    }, 1500);
    return () => clearTimeout(t);
  }, [title, content]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: `${inp} text-base font-semibold`, value: title, onChange: (e) => setTitle(e.target.value) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, disabled: saving || loadingGdrive, className: "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-50", children: saving ? "Saving…" : "Save" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-[var(--text-muted)]", children: [
        status === "saved" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-500", children: "Saved" }),
        status === "saving" && "Saving…",
        status === "dirty" && "Unsaved changes"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded border border-dashed border-blue-400 bg-blue-400/5 p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-xs font-semibold text-blue-500", children: "GDrive File ID" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: `${inp} flex-1 font-mono text-xs`, placeholder: "e.g. 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms", value: gdriveFileId, onChange: (e) => setGdriveFileId(e.target.value) }),
      loadingGdrive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-xs text-blue-500", children: "Loading…" }),
      gdriveFileId && !loadingGdrive && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "shrink-0 text-xs text-green-500", children: "✓ Linked" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 rounded border border-dashed border-green-500 bg-green-500/5 p-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link$1, { className: "h-4 w-4 shrink-0 text-green-500" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { className: `${inp} flex-1 text-xs`, placeholder: "https://docs.google.com/document/d/.../edit", value: docUrl, onChange: (e) => setDocUrl(e.target.value) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: handleSync, disabled: syncing, className: "rounded bg-green-600 px-2 py-1 text-xs font-medium text-white disabled:opacity-50", children: syncing ? "Syncing…" : "Sync" }),
      node.source_url && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: clearDoc, className: "text-xs text-red-500 hover:underline", title: "Unlink Google Doc", children: "Unlink" })
    ] }),
    node.source_url && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-[var(--text-muted)]", children: [
      "Linked to: ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-500", children: node.source_url })
    ] }),
    loadingGdrive ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-32 items-center justify-center rounded border border-[var(--border)] text-sm text-[var(--text-muted)]", children: "Loading content from Google Drive…" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(RichTextEditor, { value: content, onChange: setContent })
  ] });
}
function buildTree(nodes) {
  const map = /* @__PURE__ */ new Map();
  nodes.forEach((n) => map.set(n.id, {
    ...n,
    children: []
  }));
  const roots = [];
  nodes.forEach((n) => {
    if (n.parent_id && map.has(n.parent_id)) map.get(n.parent_id).children.push(map.get(n.id));
    else roots.push(map.get(n.id));
  });
  const sortRec = (arr) => {
    arr.sort((a, b) => a.sort_order - b.sort_order);
    arr.forEach((c) => sortRec(c.children));
  };
  sortRec(roots);
  return roots;
}
export {
  CoursesAdmin as component
};
