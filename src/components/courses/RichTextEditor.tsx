import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";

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
    },
  });

  useEffect(() => {
    if (!editor) return;
    const incoming = value || "";
    if (incoming === lastEmittedRef.current) return;
    if (incoming === editor.getHTML()) return;
    lastEmittedRef.current = incoming;
    editor.commands.setContent(incoming, { emitUpdate: false } as any);
  }, [value, editor]);

  if (!editor)
    return (
      <div className="rounded border border-[var(--border)] p-3 text-sm text-[var(--text-muted)]">
        Loading editor…
      </div>
    );

  async function uploadImage(file: File) {
    if (file.size > 25 * 1024 * 1024) {
      alert("Image must be under 25 MB");
      return;
    }
    const path = `notes/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { error } = await supabase.storage.from("page-assets").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });
    if (error) {
      alert("Upload failed: " + error.message);
      return;
    }
    const { data } = await supabase.storage
      .from("page-assets")
      .createSignedUrl(path, 60 * 60 * 24 * 365);
    if (data?.signedUrl && editor) editor.chain().focus().setImage({ src: data.signedUrl }).run();
  }

  const btn =
    "rounded px-2 py-1 text-xs hover:bg-[var(--card-alt-bg)] border border-[var(--border)]";
  const active = (k: string, opts?: any) =>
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
