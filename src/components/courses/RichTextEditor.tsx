import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { DOMParser as ProseMirrorDOMParser } from "@tiptap/pm/model";
import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { compressImageFile } from "@/lib/image-compress";
import { toast } from "sonner";

// Converts plain-text/markdown-ish pasted content into HTML so headings,
// bold text, and lists from pasted notes (e.g. "1. Overview & Format",
// "**Exam Length:** ...", "- bullet") render as real formatted elements
// instead of one unformatted block of text.
function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inlineFormat(s: string) {
  let out = escapeHtml(s);
  // bold: **text** or __text__
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/__(.+?)__/g, "<strong>$1</strong>");
  // italic: *text* or _text_
  out = out.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
  out = out.replace(/(^|[^_])_([^_\n]+)_(?!_)/g, "$1<em>$2</em>");
  return out;
}

function plainTextToHtml(text: string): string {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const html: string[] = [];
  let listType: "ul" | "ol" | null = null;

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

    // Markdown-style headings: #, ##, ###
    let m = line.match(/^(#{1,3})\s+(.*)$/);
    if (m) {
      closeList();
      const level = m[1].length;
      html.push(`<h${level}>${inlineFormat(m[2])}</h${level}>`);
      continue;
    }

    // "1. Overview & Format" style numbered section headings -> H2
    m = line.match(/^(\d+)\.\s+([A-Z][^.]{0,80})$/);
    if (m) {
      closeList();
      html.push(`<h2>${inlineFormat(m[2])}</h2>`);
      continue;
    }

    // "Section A: Issue Evaluation (37 Marks)" style heading: short,
    // mostly Title Case, no trailing sentence period -> H3
    if (/^[A-Z][A-Za-z0-9 ()&:-]{2,80}$/.test(line) && !line.endsWith(".")) {
      const words = line.split(/\s+/);
      const titleCaseCount = words.filter((w) => /^[A-Z(]/.test(w)).length;
      if (words.length <= 8 && titleCaseCount / words.length > 0.5) {
        closeList();
        html.push(`<h3>${inlineFormat(line)}</h3>`);
        continue;
      }
    }

    // Bullet list: -, *, •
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

    // Ordered list with trailing punctuation/period (real list item)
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

export function RichTextEditor({
  value,
  onChange,
  editable = true,
}: {
  value: string;
  onChange?: (v: string) => void;
  editable?: boolean;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  // Track the HTML we last emitted so the external-sync effect can ignore
  // echoes of our own onUpdate (which would reset the caret on every keystroke).
  const lastEmittedRef = useRef<string>(value || "");
  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({ HTMLAttributes: { class: "rounded-lg my-3 max-w-full" } }),
      Link.configure({ openOnClick: true, HTMLAttributes: { class: "text-blue-500 underline" } }),
    ],
    content: value || "",
    editable,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      lastEmittedRef.current = html;
      onChange?.(html);
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-invert max-w-none focus:outline-none min-h-[200px] px-3 py-2 text-[var(--text-main)] rich-text-content",
      },
      handlePaste: (view, event) => {
        const clipboard = event.clipboardData;
        if (!clipboard) return false;
        const html = clipboard.getData("text/html");
        const text = clipboard.getData("text/plain");
        // If the clipboard only has plain text (e.g. pasted from a chat app
        // or plain notes), convert headings/lists/bold so they render
        // correctly instead of becoming one unformatted block.
        if (!html && text && text.trim()) {
          const converted = plainTextToHtml(text);
          const dom = new window.DOMParser().parseFromString(converted, "text/html");
          const slice = ProseMirrorDOMParser.fromSchema(view.state.schema).parseSlice(dom.body, {
            preserveWhitespace: true,
          });
          const tr = view.state.tr.replaceSelection(slice);
          view.dispatch(tr);
          return true;
        }
        return false;
      },
    },
  });

  useEffect(() => {
    if (!editor) return;
    const incoming = value || "";
    if (incoming === lastEmittedRef.current) return;
    if (incoming === editor.getHTML()) return;
    lastEmittedRef.current = incoming;
    editor.commands.setContent(incoming, { emitUpdate: false });
  }, [value, editor]);

  if (!editor)
    return (
      <div className="rounded border border-[var(--border)] p-3 text-sm text-[var(--text-muted)]">
        Loading editor…
      </div>
    );

  async function uploadImage(file: File) {
    if (file.size > 25 * 1024 * 1024) {
      toast.error("Image must be under 25 MB");
      return;
    }
    const uploadFile = await compressImageFile(file);
    if (uploadFile.size > 25 * 1024 * 1024) {
      toast.error("Image must be under 25 MB");
      return;
    }
    const path = `notes/${Date.now()}-${uploadFile.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { error } = await supabase.storage.from("page-assets").upload(path, uploadFile, {
      cacheControl: "3600",
      upsert: false,
      contentType: uploadFile.type || undefined,
    });
    if (error) {
      toast.error("Upload failed: " + error.message);
      return;
    }
    const { data } = await supabase.storage
      .from("page-assets")
      .createSignedUrl(path, 60 * 60 * 24 * 365);
    if (data?.signedUrl && editor) editor.chain().focus().setImage({ src: data.signedUrl }).run();
  }

  const btn =
    "rounded px-2 py-1 text-xs hover:bg-[var(--card-alt-bg)] border border-[var(--border)]";
  const active = (k: string, opts?: Record<string, unknown>) =>
    editor.isActive(k, opts) ? "bg-blue-600 text-white border-blue-600" : "";

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)]">
      {editable && (
        <div className="flex flex-wrap items-center gap-1 border-b border-[var(--border)] p-2">
          <button
            type="button"
            className={`${btn} ${active("heading", { level: 1 })}`}
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          >
            H1
          </button>
          <button
            type="button"
            className={`${btn} ${active("heading", { level: 2 })}`}
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          >
            H2
          </button>
          <button
            type="button"
            className={`${btn} ${active("heading", { level: 3 })}`}
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          >
            H3
          </button>
          <button
            type="button"
            className={`${btn} ${active("bold")}`}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            B
          </button>
          <button
            type="button"
            className={`${btn} ${active("italic")}`}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            I
          </button>
          <button
            type="button"
            className={`${btn} ${active("bulletList")}`}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            • List
          </button>
          <button
            type="button"
            className={`${btn} ${active("orderedList")}`}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            1. List
          </button>
          <button
            type="button"
            className={btn}
            onClick={() => {
              const url = prompt("Link URL");
              if (url) editor.chain().focus().setLink({ href: url }).run();
            }}
          >
            Link
          </button>
          <button type="button" className={btn} onClick={() => fileRef.current?.click()}>
            Image
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) uploadImage(f);
              e.target.value = "";
            }}
          />
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  );
}
