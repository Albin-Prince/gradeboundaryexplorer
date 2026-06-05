import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { adminSignIn } from "@/lib/auth-helpers";
import {
  isAdmin as isAdminFn,
  ensureAdminRole,
  listPagesAdmin,
  upsertPage,
  deletePage,
  registerPageFile,
  deletePageFile,
} from "@/lib/pages.functions";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Session } from "@supabase/supabase-js";

// --- TypeScript Interfaces ---
interface PageFile {
  id: string;
  name: string;
  mime: string;
  storage_path: string;
  is_image: boolean;
  url?: string;
}

interface Page {
  id?: string;
  title: string;
  text: string;
  slug?: string;
  files?: PageFile[];
}

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Grade Explorer" }] }),
  component: AdminPage,
});

function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [admin, setAdmin] = useState(false);

  const isAdminCall = useServerFn(isAdminFn);
  const ensureAdminCall = useServerFn(ensureAdminRole);

  async function checkAdmin() {
    try {
      const r = await isAdminCall();
      if (!r.isAdmin) {
        const e = await ensureAdminCall();
        setAdmin(!!e.isAdmin);
      } else {
        setAdmin(true);
      }
    } catch {
      setAdmin(false);
    }
  }

  useEffect(() => {
    // 1. Get initial session safely
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (data.session) {
        checkAdmin();
      }
      setChecking(false);
    });

    // 2. Setup event listener synchronously to avoid cleanup race conditions
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      if (s) {
        checkAdmin();
      } else {
        setAdmin(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-[var(--text-main)]">
        Loading...
      </div>
    );
  }

  if (!session) {
    return <LoginCard onSignedIn={async () => { await checkAdmin(); }} />;
  }

  if (!admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-[var(--text-main)]">
        <div className="rounded border border-[var(--border)] bg-[var(--card-bg)] p-8 text-center">
          <p>This account isn't an admin.</p>
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              setSession(null);
            }}
            className="mt-3 rounded bg-blue-600 px-4 py-2 text-white"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <AdminPanel
      onSignOut={async () => {
        await supabase.auth.signOut();
        setSession(null);
        setAdmin(false);
      }}
    />
  );
}

function LoginCard({ onSignedIn }: { onSignedIn: () => void }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);

    // Kept static login credentials as requested
    if (username !== "Admin" || password !== "Nerd@1702") {
      setErr("Invalid credentials");
      setBusy(false);
      return;
    }

    const r = await adminSignIn();
    if ((r as any)?.error) {
      setErr((r as any).error);
      setBusy(false);
      return;
    }

    onSignedIn();
    setBusy(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-[var(--text-main)]">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8 shadow">
        <button type="button" onClick={() => navigate({ to: "/" })} className="text-sm text-[var(--text-muted)] hover:underline">← Back</button>
        <h1 className="text-2xl font-bold">Admin sign in</h1>
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" />
        {err && <p className="text-sm text-red-500">{err}</p>}
        <button type="submit" disabled={busy} className="w-full rounded bg-blue-600 p-3 font-semibold text-white disabled:opacity-50">{busy ? "..." : "Sign in"}</button>
      </form>
    </div>
  );
}

function AdminPanel({ onSignOut }: { onSignOut: () => void }) {
  const qc = useQueryClient();
  const listFn = useServerFn(listPagesAdmin);
  const upsertFn = useServerFn(upsertPage);
  const deleteFn = useServerFn(deletePage);
  const regFileFn = useServerFn(registerPageFile);
  const delFileFn = useServerFn(deletePageFile);

  const { data: pages = [] } = useQuery<Page[]>({
    queryKey: ["admin-pages"],
    queryFn: () => listFn() as Promise<Page[]>,
  });

  const [editing, setEditing] = useState<Page | null>(null);

  async function save(p: Page) {
    await upsertFn({ data: p });
    qc.invalidateQueries({ queryKey: ["admin-pages"] });
    setEditing(null);
  }

  async function upload(pageId: string, file: File) {
    const ext = file.name.split(".").pop() || "bin";
    const path = `${pageId}/${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from("page-assets").upload(path, file, { contentType: file.type });
    
    if (error) {
      alert(error.message);
      return;
    }
    
    await regFileFn({
      data: {
        page_id: pageId,
        name: file.name,
        mime: file.type,
        storage_path: path,
        is_image: file.type.startsWith("image/"),
      },
    });
    qc.invalidateQueries({ queryKey: ["admin-pages"] });
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      <header className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--card-bg)] p-4">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-[var(--text-muted)] hover:underline">← Explorer</Link>
          <h1 className="text-xl font-bold">🛠 Admin</h1>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={onSignOut} className="text-sm text-[var(--text-muted)] hover:underline">Sign out</button>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 p-6">
        <button onClick={() => setEditing({ title: "", text: "" })} className="rounded bg-blue-600 px-4 py-2 text-white">+ New page</button>

        {editing && (
          <PageEditor page={editing} onCancel={() => setEditing(null)} onSave={save} />
        )}

        <section className="space-y-3">
          {pages.map((p) => (
            <div key={p.id} className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold">{p.title}</h2>
                  <p className="text-xs text-[var(--text-muted)]">/p/{p.slug}</p>
                </div>
                <div className="flex gap-2">
                  <Link to="/p/$slug" params={{ slug: p.slug ?? "" }} className="text-sm text-blue-500 hover:underline">View</Link>
                  <button onClick={() => setEditing(p)} className="text-sm text-blue-500 hover:underline">Edit</button>
                  <button
                    onClick={async () => {
                      if (confirm("Delete this page?")) {
                        await deleteFn({ data: { id: p.id } });
                        qc.invalidateQueries({ queryKey: ["admin-pages"] });
                      }
                    }}
                    className="text-sm text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="mt-3">
                <label className="text-sm">Upload image or file:&nbsp;</label>
                <input
                  type="file"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f && p.id) upload(p.id, f);
                    e.currentTarget.value = "";
                  }}
                />
              </div>

              {p.files && p.files.length > 0 && (
                <ul className="mt-3 grid gap-2 md:grid-cols-2">
                  {p.files.map((f) => (
                    <li key={f.id} className="flex items-center justify-between rounded border border-[var(--border)] p-2 text-sm">
                      <span className="flex items-center gap-2 truncate">
                        {f.is_image ? <img src={f.url} alt="" className="h-10 w-10 rounded object-cover" /> : <span>📄</span>}
                        <span className="truncate">{f.name}</span>
                      </span>
                      <button
                        onClick={async () => {
                          await delFileFn({ data: { id: f.id } });
                          qc.invalidateQueries({ queryKey: ["admin-pages"] });
                        }}
                        className="text-xs text-red-500 hover:underline"
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {!pages.length && <p className="text-[var(--text-muted)]">No pages yet.</p>}
        </section>
      </main>
    </div>
  );
}

function PageEditor({ page, onCancel, onSave }: { page: Page; onCancel: () => void; onSave: (p: Page) => void }) {
  const [title, setTitle] = useState(page.title || "");
  const [text, setText] = useState(page.text || "");
  const [slug, setSlug] = useState(page.slug || "");
  const [busy, setBusy] = useState(false);

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        await onSave({ id: page.id, title, text, slug: slug || undefined });
        setBusy(false);
      }}
      className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4"
    >
      <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" />
      <input value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="URL slug (auto from title if blank)" className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" />
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Body text" rows={6} className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" />
      <div className="flex gap-2">
        <button type="submit" disabled={busy} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Save</button>
        <button type="button" onClick={onCancel} className="rounded border border-[var(--border)] px-4 py-2">Cancel</button>
      </div>
    </form>
  );
}
