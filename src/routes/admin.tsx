import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  loadPages,
  upsertPage,
  deletePage,
  slugify,
  fileToDataUrl,
  isAdmin,
  setAdmin,
  type CustomPage,
} from "@/lib/pages-store";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin" }] }),
  component: AdminPage,
});

function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => setAuthed(isAdmin()), []);

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (u === "Admin" && p === "Admin@123") {
              setAdmin(true);
              setAuthed(true);
            } else setErr("Invalid credentials");
          }}
          className="w-full max-w-sm space-y-4 rounded-xl border bg-white p-6 shadow"
        >
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <input
            className="w-full rounded border p-2"
            placeholder="Username"
            value={u}
            onChange={(e) => setU(e.target.value)}
          />
          <input
            className="w-full rounded border p-2"
            type="password"
            placeholder="Password"
            value={p}
            onChange={(e) => setP(e.target.value)}
          />
          {err && <p className="text-sm text-red-600">{err}</p>}
          <button className="w-full rounded bg-blue-600 p-2 font-medium text-white hover:bg-blue-700">
            Sign in
          </button>
          <Link to="/" className="block text-center text-sm text-blue-600 hover:underline">
            ← Back to site
          </Link>
        </form>
      </div>
    );
  }

  return <AdminPanel onLogout={() => { setAdmin(false); setAuthed(false); }} />;
}

function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [pages, setPages] = useState<CustomPage[]>([]);
  const [editing, setEditing] = useState<CustomPage | null>(null);
  const navigate = useNavigate();

  useEffect(() => setPages(loadPages()), []);

  const refresh = () => setPages(loadPages());

  const newPage = () =>
    setEditing({
      slug: "",
      title: "",
      text: "",
      images: [],
      files: [],
      createdAt: Date.now(),
    });

  if (editing) {
    return (
      <PageEditor
        initial={editing}
        onCancel={() => setEditing(null)}
        onSave={(p) => {
          upsertPage(p);
          setEditing(null);
          refresh();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <div className="flex gap-2">
            <Link to="/" className="rounded border bg-white px-3 py-2 text-sm hover:bg-gray-50">
              View Site
            </Link>
            <button
              onClick={onLogout}
              className="rounded border bg-white px-3 py-2 text-sm hover:bg-gray-50"
            >
              Logout
            </button>
          </div>
        </div>

        <button
          onClick={newPage}
          className="mb-6 rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          + Add New Page
        </button>

        <div className="space-y-3">
          {pages.length === 0 && (
            <div className="rounded border bg-white p-8 text-center text-gray-500">
              No pages yet. Click "Add New Page" to create one.
            </div>
          )}
          {pages.map((p) => (
            <div
              key={p.slug}
              className="flex items-center justify-between rounded-lg border bg-white p-4 shadow-sm"
            >
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-500">
                  /p/{p.slug} · {p.images.length} image(s) · {p.files.length} file(s)
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate({ to: "/p/$slug", params: { slug: p.slug } })}
                  className="rounded border px-3 py-1.5 text-sm hover:bg-gray-50"
                >
                  View
                </button>
                <button
                  onClick={() => setEditing(p)}
                  className="rounded border px-3 py-1.5 text-sm hover:bg-gray-50"
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete "${p.title}"?`)) {
                      deletePage(p.slug);
                      refresh();
                    }
                  }}
                  className="rounded border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PageEditor({
  initial,
  onCancel,
  onSave,
}: {
  initial: CustomPage;
  onCancel: () => void;
  onSave: (p: CustomPage) => void;
}) {
  const [title, setTitle] = useState(initial.title);
  const [slug, setSlug] = useState(initial.slug);
  const [text, setText] = useState(initial.text);
  const [images, setImages] = useState(initial.images);
  const [files, setFiles] = useState(initial.files);
  const isNew = !initial.slug;

  const handleImages = async (list: FileList | null) => {
    if (!list) return;
    const added = await Promise.all(
      Array.from(list).map(async (f) => ({
        name: f.name,
        dataUrl: await fileToDataUrl(f),
      })),
    );
    setImages([...images, ...added]);
  };

  const handleFiles = async (list: FileList | null) => {
    if (!list) return;
    const added = await Promise.all(
      Array.from(list).map(async (f) => ({
        name: f.name,
        type: f.type || "application/octet-stream",
        dataUrl: await fileToDataUrl(f),
      })),
    );
    setFiles([...files, ...added]);
  };

  const submit = () => {
    if (!title.trim()) return alert("Title required");
    const finalSlug = isNew ? slugify(slug || title) : initial.slug;
    onSave({ ...initial, slug: finalSlug, title: title.trim(), text, images, files });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] p-6">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">{isNew ? "New Page" : `Edit: ${initial.title}`}</h1>
          <button onClick={onCancel} className="rounded border bg-white px-3 py-2 text-sm">
            Cancel
          </button>
        </div>

        <div className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
          <div>
            <label className="mb-1 block text-sm font-medium">Title</label>
            <input
              className="w-full rounded border p-2"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {isNew && (
            <div>
              <label className="mb-1 block text-sm font-medium">
                URL slug (optional, auto from title)
              </label>
              <input
                className="w-full rounded border p-2"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="my-page"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium">Content</label>
            <textarea
              className="min-h-[200px] w-full rounded border p-2"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your page content here..."
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Photos</label>
            <input type="file" accept="image/*" multiple onChange={(e) => handleImages(e.target.files)} />
            <div className="mt-2 flex flex-wrap gap-2">
              {images.map((img, i) => (
                <div key={i} className="relative">
                  <img src={img.dataUrl} alt={img.name} className="h-20 w-20 rounded object-cover" />
                  <button
                    onClick={() => setImages(images.filter((_, j) => j !== i))}
                    className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-red-600 text-xs text-white"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Downloadable Files
            </label>
            <input type="file" multiple onChange={(e) => handleFiles(e.target.files)} />
            <ul className="mt-2 space-y-1">
              {files.map((f, i) => (
                <li key={i} className="flex items-center justify-between rounded bg-gray-50 px-3 py-1.5 text-sm">
                  <span>📎 {f.name}</span>
                  <button
                    onClick={() => setFiles(files.filter((_, j) => j !== i))}
                    className="text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-1 text-xs text-gray-500">
              Note: files are stored in your browser (localStorage). Keep total size small.
            </p>
          </div>

          <button
            onClick={submit}
            className="w-full rounded bg-blue-600 p-2 font-medium text-white hover:bg-blue-700"
          >
            Save Page
          </button>
        </div>
      </div>
    </div>
  );
}
