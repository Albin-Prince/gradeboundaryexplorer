import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

import {
  isAdmin as isAdminFn,
  listPagesAdmin,
  upsertPage,
  deletePage,
  registerPageFile,
  deletePageFile,
  reorderPages,
} from "@/lib/pages.functions";
import { isOwner as isOwnerFn, listUsersWithRoles, grantAdmin, revokeAdmin } from "@/lib/admin-users.functions";
import { getDashboardStats } from "@/lib/analytics.functions";
import { useOnlineCount } from "@/hooks/usePresence";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Session } from "@supabase/supabase-js";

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
  placement?: "sidebar" | "footer";
  footer_column?: string | null;
  sort_order?: number;
}

const FOOTER_COLUMNS = ["Resources", "Dashboard", "Company", "Subjects"] as const;

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Grade Explorer" }] }),
  component: AdminPage,
});

function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [admin, setAdmin] = useState(false);

  const isAdminCall = useServerFn(isAdminFn);

  async function checkAdmin() {
    try {
      // Strictly verify admin status with the server function
      const r = await isAdminCall();
      if (r && r.isAdmin) {
        setAdmin(true);
      } else {
        setAdmin(false);
      }
    } catch {
      setAdmin(false);
    }
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (data.session) {
        checkAdmin();
      }
      setChecking(false);
    });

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
          <p className="text-red-500 font-semibold">Access Denied</p>
          <p className="text-sm text-[var(--text-muted)] mt-1">This account does not have administrator privileges.</p>
          <button
            onClick={async () => {
              await supabase.auth.signOut();
              setSession(null);
            }}
            className="mt-4 rounded bg-blue-600 px-4 py-2 text-white text-sm"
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
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setBusy(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setErr("Invalid email or password.");
        setBusy(false);
        return;
      }
      onSignedIn();
    } catch {
      setErr("Sign in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-[var(--text-main)]">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8 shadow">
        <button type="button" onClick={() => navigate({ to: "/" })} className="text-sm text-[var(--text-muted)] hover:underline">← Back</button>
        <h1 className="text-2xl font-bold">Admin sign in</h1>
        <p className="text-xs text-[var(--text-muted)]">Sign in with your administrator account. Admin role is granted via the database, not by signing up here.</p>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" required className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" required className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3" />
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
        <DashboardStats />
        <OwnerUsersSection />

        <button onClick={() => setEditing({ title: "", text: "", placement: "footer", footer_column: "Resources", sort_order: 0 })} className="rounded bg-blue-600 px-4 py-2 text-white">+ New page</button>

        {editing && (
          <PageEditor page={editing} onCancel={() => setEditing(null)} onSave={save} />
        )}

        <section className="space-y-3">
          {pages.map((p) => (
            <div key={p.id} className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold">{p.title}</h2>
                  <p className="text-xs text-[var(--text-muted)]">/p/{p.slug}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link to="/p/$slug" params={{ slug: p.slug ?? "" }} className="text-sm text-blue-500 hover:underline">View</Link>
                  <button onClick={() => setEditing(p)} className="text-sm text-blue-500 hover:underline">Edit</button>
                  <button
                    onClick={async () => {
                      if (confirm("Delete this page?")) {
                        if (!p.id) return;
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

              <PlacementControls page={p} />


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

// Subcomponent unchanged but correctly typed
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

function OwnerUsersSection() {
  const qc = useQueryClient();
  const isOwnerCall = useServerFn(isOwnerFn);
  const listUsersCall = useServerFn(listUsersWithRoles);
  const grantCall = useServerFn(grantAdmin);
  const revokeCall = useServerFn(revokeAdmin);

  const ownerQ = useQuery({ queryKey: ["is-owner"], queryFn: () => isOwnerCall() });
  const enabled = !!ownerQ.data?.isOwner;
  const usersQ = useQuery({
    queryKey: ["all-users"],
    queryFn: () => listUsersCall(),
    enabled,
  });

  if (!enabled) return null;

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">👑 Owner — Users & roles</h2>
        <button
          onClick={() => qc.invalidateQueries({ queryKey: ["all-users"] })}
          className="text-sm text-[var(--text-muted)] hover:underline"
        >
          Refresh
        </button>
      </div>
      {usersQ.isLoading && <p className="text-sm text-[var(--text-muted)]">Loading users…</p>}
      {usersQ.error && <p className="text-sm text-red-500">Could not load users.</p>}
      {usersQ.data && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-[var(--text-muted)]">
              <tr>
                <th className="py-2 pr-3">Email</th>
                <th className="py-2 pr-3">Joined</th>
                <th className="py-2 pr-3">Role</th>
                <th className="py-2 pr-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {usersQ.data.map((u: any) => (
                <tr key={u.id} className="border-t border-[var(--border)]">
                  <td className="py-2 pr-3">
                    {u.email}
                    {u.is_owner && <span className="ml-2 rounded bg-yellow-500/20 px-1.5 py-0.5 text-xs text-yellow-600">owner</span>}
                  </td>
                  <td className="py-2 pr-3 text-[var(--text-muted)]">{new Date(u.created_at).toLocaleDateString()}</td>
                  <td className="py-2 pr-3">
                    {u.is_admin ? (
                      <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-xs text-blue-600">admin</span>
                    ) : (
                      <span className="text-[var(--text-muted)]">student</span>
                    )}
                  </td>
                  <td className="py-2 pr-3 text-right">
                    {u.is_owner ? (
                      <span className="text-xs text-[var(--text-muted)]">—</span>
                    ) : u.is_admin ? (
                      <button
                        onClick={async () => {
                          if (!confirm(`Remove admin from ${u.email}?`)) return;
                          try {
                            await revokeCall({ data: { userId: u.id } });
                            qc.invalidateQueries({ queryKey: ["all-users"] });
                          } catch (e: any) {
                            alert(e?.message || "Failed");
                          }
                        }}
                        className="text-xs text-red-500 hover:underline"
                      >
                        Revoke admin
                      </button>
                    ) : (
                      <button
                        onClick={async () => {
                          try {
                            await grantCall({ data: { userId: u.id } });
                            qc.invalidateQueries({ queryKey: ["all-users"] });
                          } catch (e: any) {
                            alert(e?.message || "Failed");
                          }
                        }}
                        className="text-xs text-blue-500 hover:underline"
                      >
                        Make admin
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
