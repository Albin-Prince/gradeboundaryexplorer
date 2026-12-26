import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { compressImageFile } from "@/lib/image-compress";
import { invalidatePagesNav } from "@/lib/pages-nav";
import {
  listPagesAdmin,
  upsertPage,
  deletePage,
  registerPageFile,
  deletePageFile,
  reorderPages,
} from "@/lib/pages.functions";
import {
  isOwner as isOwnerFn,
  listUsersWithRoles,
  grantAdmin,
  revokeAdmin,
  suspendUser,
  unsuspendUser,
  deleteUser,
} from "@/lib/admin-users.functions";
import { getDashboardStats } from "@/lib/analytics.functions";
import { useOnlineCount } from "@/hooks/usePresence";
import { useAdminAccess } from "@/hooks/useAdminAccess";
import { ThemeToggle } from "@/components/ThemeToggle";
import { toast } from "sonner";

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
  footer_column?: "Resources" | "Dashboard" | "Company" | "Subjects" | null;
  sort_order?: number;
}
const FOOTER_COLUMNS = ["Resources", "Dashboard", "Company", "Subjects"] as const;

function errorText(error: unknown): string {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message || "Failed";
  }
  return "Failed";
}

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin — Grade Explorer" },
      { name: "description", content: "Grade Explorer administration dashboard." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { session, checking, admin, verifyFailed, verifyError, checkAdmin, recheck } =
    useAdminAccess({ refreshBeforeCheck: true });
  if (checking || session === undefined) return <Message>Loading...</Message>;
  if (!session) return <LoginCard onSignedIn={checkAdmin} />;
  if (!admin)
    return (
      <Message>
        <p className="font-semibold text-red-500">Access Denied</p>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Signed in as{" "}
          <span className="font-medium text-[var(--text-main)]">{session.user.email}</span>.{" "}
          {verifyFailed
            ? "We could not verify this sign-in — the session may have expired."
            : "This account does not have administrator privileges."}
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          If this is your owner account, try again; otherwise sign out and use the account that owns
          the site.
        </p>
        {verifyError ? (
          <p className="mt-2 max-w-md break-words text-[11px] text-[var(--text-muted)]">
            {verifyError}
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <button
            onClick={recheck}
            className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold"
          >
            Try again
          </button>
          <button
            onClick={() => supabase.auth.signOut()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Sign out
          </button>
        </div>
      </Message>
    );
  return <AdminPanel onSignOut={() => supabase.auth.signOut()} />;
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
        setErr(
          error.message === "Invalid login credentials"
            ? "Email or password is incorrect. If you usually sign in with Google, use Continue with Google."
            : error.message,
        );
        return;
      }
      await onSignedIn();
    } catch {
      setErr("Sign in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-[var(--text-main)]">
      <form
        onSubmit={submit}
        className="w-full max-w-sm space-y-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8 shadow"
      >
        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-[var(--bg)]"
        >
          <span>←</span> Back
        </button>
        <h1 className="text-2xl font-bold">Admin sign in</h1>
        <p className="text-xs text-[var(--text-muted)]">
          Use the same account you use across Grade Explorer. Admin access is checked against the
          database.
        </p>
        <button
          type="button"
          onClick={async () => {
            setErr("");
            try {
              const { error } = await supabase.auth.signInWithOAuth({
                provider: "google",
                options: { redirectTo: window.location.origin + "/admin/" },
              });
              if (error) setErr(error.message);
            } catch {
              setErr("Google sign-in failed.");
            }
          }}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3 font-semibold shadow-sm transition hover:bg-[var(--bg)]"
        >
          Continue with Google
        </button>
        <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[var(--text-muted)]">
          <span className="h-px flex-1 bg-[var(--border)]" />
          or
          <span className="h-px flex-1 bg-[var(--border)]" />
        </div>
        <div>
          <label htmlFor="admin-email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            id="admin-email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            required
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3"
          />
        </div>
        <div>
          <label htmlFor="admin-password" className="mb-1 block text-sm font-medium">
            Password
          </label>
          <input
            id="admin-password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3"
          />
        </div>
        {err && (
          <p role="alert" className="text-sm text-red-500">
            {err}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white disabled:opacity-50"
        >
          {busy ? "..." : "Sign in"}
        </button>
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
    try {
      await upsertFn({ data: p });
      await qc.invalidateQueries({ queryKey: ["admin-pages"] });
      setEditing(null);
      toast.success("Page saved");
    } catch (e) {
      toast.error(errorText(e));
    }
  }
  async function upload(pageId: string, file: File) {
    const uploadFile = await compressImageFile(file);
    const ext = uploadFile.name.split(".").pop() || "bin";
    const path = `${pageId}/${crypto.randomUUID()}.${ext}`;
    try {
      const { error } = await supabase.storage
        .from("page-assets")
        .upload(path, uploadFile, { contentType: uploadFile.type });
      if (error) {
        toast.error(error.message);
        return;
      }
      try {
        await regFileFn({
          data: {
            page_id: pageId,
            name: uploadFile.name,
            mime: uploadFile.type,
            storage_path: path,
            is_image: uploadFile.type.startsWith("image/"),
          },
        });
      } catch (registerError) {
        // Do not leave an orphaned Storage object when the database insert fails.
        await supabase.storage
          .from("page-assets")
          .remove([path])
          .catch(() => undefined);
        throw registerError;
      }
      await qc.invalidateQueries({ queryKey: ["admin-pages"] });
      toast.success("File uploaded");
    } catch (e) {
      toast.error(errorText(e));
    }
  }
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--card-bg)] p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-[var(--bg)]"
          >
            <span>←</span> Explorer
          </Link>
          <h1 className="mx-1 text-xl font-bold">🛠 Admin</h1>
          <Link
            to="/admin/analytics/"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            📊 Analytics
          </Link>
          <Link
            to="/admin/footer/"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-[var(--bg)]"
          >
            🔗 Footer pages
          </Link>
          <Link
            to="/admin/courses/"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-[var(--bg)]"
          >
            📚 Courses
          </Link>
          <Link
            to="/admin/topics/"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-[var(--bg)]"
          >
            🏷 Topic tags
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onSignOut}
            className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium transition hover:bg-[var(--bg)]"
          >
            Sign out
          </button>
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-5xl space-y-6 p-6">
        <DashboardStats />
        <OwnerUsersSection />
        <button
          onClick={() =>
            setEditing({
              title: "",
              text: "",
              placement: "footer",
              footer_column: "Resources",
              sort_order: 0,
            })
          }
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          + New page
        </button>
        {editing && <PageEditor page={editing} onCancel={() => setEditing(null)} onSave={save} />}
        <section className="space-y-3">
          {pages.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold">{p.title}</h2>
                  <p className="text-xs text-[var(--text-muted)]">/p/{p.slug}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link
                    to="/p/$slug/"
                    params={{ slug: p.slug ?? "" }}
                    className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm font-medium hover:bg-[var(--bg)]"
                  >
                    View
                  </Link>
                  <button
                    onClick={() => setEditing(p)}
                    className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={async () => {
                      if (!confirm("Delete this page?")) return;
                      if (!p.id) return;
                      try {
                        await deleteFn({ data: { id: p.id } });
                        await qc.invalidateQueries({ queryKey: ["admin-pages"] });
                        toast.success("Page deleted");
                      } catch (e) {
                        toast.error(errorText(e));
                      }
                    }}
                    className="rounded-lg border border-red-500/30 px-3 py-1.5 text-sm font-medium text-red-500 hover:bg-red-500/10"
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
                    <li
                      key={f.id}
                      className="flex items-center justify-between rounded-lg border border-[var(--border)] p-2 text-sm"
                    >
                      <span className="flex items-center gap-2 truncate">
                        {f.is_image ? (
                          <img src={f.url} alt="" className="h-10 w-10 rounded object-cover" />
                        ) : (
                          <span>📄</span>
                        )}
                        <span className="truncate">{f.name}</span>
                      </span>
                      <button
                        type="button"
                        aria-label={`Delete ${f.name}`}
                        onClick={async () => {
                          if (!confirm(`Delete ${f.name}?`)) return;
                          try {
                            await delFileFn({ data: { id: f.id } });
                            await qc.invalidateQueries({ queryKey: ["admin-pages"] });
                            toast.success("File deleted");
                          } catch (e) {
                            toast.error(errorText(e));
                          }
                        }}
                        className="text-xs text-red-500"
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

function PageEditor({
  page,
  onCancel,
  onSave,
}: {
  page: Page;
  onCancel: () => void;
  onSave: (p: Page) => void;
}) {
  const [title, setTitle] = useState(page.title || "");
  const [text, setText] = useState(page.text || "");
  const [slug, setSlug] = useState(page.slug || "");
  const [busy, setBusy] = useState(false);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setBusy(true);
        try {
          await onSave({
            id: page.id,
            title,
            text,
            slug: slug || undefined,
            placement: page.placement,
            footer_column: page.footer_column,
            sort_order: page.sort_order,
            files: page.files,
          });
        } finally {
          setBusy(false);
        }
      }}
      className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4"
    >
      <input
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3"
      />
      <input
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
        placeholder="URL slug (auto from title if blank)"
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3"
      />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Body text"
        rows={8}
        className="w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          disabled={busy}
          className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white"
        >
          {busy ? "Saving…" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-[var(--border)] px-4 py-2"
        >
          Cancel
        </button>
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
  const suspendCall = useServerFn(suspendUser);
  const unsuspendCall = useServerFn(unsuspendUser);
  const deleteCall = useServerFn(deleteUser);
  const ownerQ = useQuery({ queryKey: ["is-owner"], queryFn: () => isOwnerCall() });
  const enabled = !!ownerQ.data?.isOwner;
  const usersQ = useQuery({ queryKey: ["all-users"], queryFn: () => listUsersCall(), enabled });
  const [suspending, setSuspending] = useState<string | null>(null);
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
                <th className="py-2 pr-3">Status</th>
                <th className="py-2 pr-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersQ.data.map((u) => (
                <tr key={u.id} className="border-t border-[var(--border)]">
                  <td className="py-2 pr-3">
                    {u.email}
                    {u.is_owner && (
                      <span className="ml-2 rounded bg-yellow-500/20 px-1.5 py-0.5 text-xs text-yellow-600">
                        owner
                      </span>
                    )}
                  </td>
                  <td className="py-2 pr-3 text-[var(--text-muted)]">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-2 pr-3">
                    {u.is_admin ? (
                      <span className="rounded bg-blue-500/20 px-1.5 py-0.5 text-xs text-blue-600">
                        admin
                      </span>
                    ) : (
                      <span className="text-[var(--text-muted)]">student</span>
                    )}
                  </td>
                  <td className="py-2 pr-3">
                    {u.suspended_until && new Date(u.suspended_until) > new Date() ? (
                      <span className="text-red-600">Suspended</span>
                    ) : (
                      <span className="text-green-600">Active</span>
                    )}
                  </td>
                  <td className="py-2 pr-3 text-right">
                    <div className="flex justify-end gap-2">
                      {!u.is_owner && (
                        <>
                          {u.is_admin ? (
                            <button
                              onClick={async () => {
                                if (!confirm(`Remove admin from ${u.email}?`)) return;
                                try {
                                  await revokeCall({ data: { userId: u.id } });
                                  qc.invalidateQueries({ queryKey: ["all-users"] });
                                } catch (e) {
                                  toast.error(errorText(e));
                                }
                              }}
                              className="text-xs text-red-500"
                            >
                              Revoke admin
                            </button>
                          ) : (
                            <button
                              onClick={async () => {
                                try {
                                  await grantCall({ data: { userId: u.id } });
                                  qc.invalidateQueries({ queryKey: ["all-users"] });
                                } catch (e) {
                                  toast.error(errorText(e));
                                }
                              }}
                              className="text-xs text-blue-500"
                            >
                              Make admin
                            </button>
                          )}
                          <button
                            onClick={() => setSuspending(u.id)}
                            className="text-xs text-orange-500"
                          >
                            {u.suspended_until && new Date(u.suspended_until) > new Date()
                              ? "Suspended"
                              : "Suspend"}
                          </button>
                          <button
                            onClick={async () => {
                              if (!confirm(`Permanently delete ${u.email}? This cannot be undone.`))
                                return;
                              try {
                                await deleteCall({ data: { userId: u.id } });
                                qc.invalidateQueries({ queryKey: ["all-users"] });
                              } catch (e) {
                                toast.error(errorText(e));
                              }
                            }}
                            className="text-xs text-red-600"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {suspending && (
        <SuspendModal
          userId={suspending}
          onClose={() => setSuspending(null)}
          onConfirm={async (hours) => {
            try {
              await suspendCall({ data: { userId: suspending, durationHours: hours } });
              qc.invalidateQueries({ queryKey: ["all-users"] });
              setSuspending(null);
            } catch (e) {
              toast.error(errorText(e));
            }
          }}
        />
      )}
    </section>
  );
}

function SuspendModal({
  userId,
  onClose,
  onConfirm,
}: {
  userId: string;
  onClose: () => void;
  onConfirm: (hours: number) => Promise<void>;
}) {
  const [hours, setHours] = useState(24);
  const [busy, setBusy] = useState(false);
  const presets = [
    { label: "24h", value: 24 },
    { label: "7 days", value: 168 },
    { label: "30 days", value: 720 },
    { label: "1 year", value: 8760 },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-sm rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-lg">
        <h3 className="text-lg font-semibold">Suspend user</h3>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          How long should this user be suspended?
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.value}
              onClick={() => setHours(p.value)}
              className={`rounded px-3 py-1.5 text-sm font-medium ${hours === p.value ? "bg-blue-600 text-white" : "border border-[var(--border)]"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="mt-3">
          <label className="text-xs text-[var(--text-muted)]">Custom hours</label>
          <input
            type="number"
            min={1}
            max={87600}
            value={hours}
            onChange={(e) => setHours(Number(e.target.value))}
            className="mt-1 w-full rounded border border-[var(--border)] p-2 text-sm"
          />
        </div>
        <div className="mt-5 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded border border-[var(--border)] px-4 py-2 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              setBusy(true);
              await onConfirm(hours);
              setBusy(false);
            }}
            disabled={busy}
            className="flex-1 rounded bg-orange-600 px-4 py-2 text-sm font-semibold text-white"
          >
            {busy ? "Suspending..." : `Suspend for ${hours}h`}
          </button>
        </div>
      </div>
    </div>
  );
}

function DashboardStats() {
  const online = useOnlineCount();
  const statsFn = useServerFn(getDashboardStats);
  const statsQ = useQuery({
    queryKey: ["dash-stats"],
    queryFn: () => statsFn(),
    refetchInterval: 60000,
  });
  const s = statsQ.data;
  return (
    <section className="grid gap-4 md:grid-cols-3">
      <StatCard label="Online now" value={String(online)} hint="Live presence" />
      <StatCard
        label="Total sign-ups"
        value={s ? String(s.totalSignups) : "…"}
        hint={s ? `+${s.signupsLast7} in last 7 days` : ""}
      />
      <StatCard
        label="Visits (30d)"
        value={s ? String(s.totalVisits30d) : "…"}
        hint="Open Analytics for visitor details"
      />
    </section>
  );
}
function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
      <div className="text-xs uppercase tracking-widest text-[var(--text-muted)]">{label}</div>
      <div className="mt-1 text-3xl font-bold">{value}</div>
      {hint && <div className="mt-1 text-xs text-[var(--text-muted)]">{hint}</div>}
    </div>
  );
}
function PlacementControls({ page }: { page: Page }) {
  const qc = useQueryClient();
  const reorderFn = useServerFn(reorderPages);
  const [placement, setPlacement] = useState<"sidebar" | "footer">(page.placement ?? "footer");
  const [col, setCol] = useState(page.footer_column ?? "Resources");
  const [order, setOrder] = useState(page.sort_order ?? 0);
  const [busy, setBusy] = useState(false);
  async function save() {
    if (!page.id) return;
    setBusy(true);
    try {
      await reorderFn({
        data: {
          items: [
            {
              id: page.id,
              placement,
              footer_column: placement === "footer" ? col : null,
              sort_order: order,
            },
          ],
        },
      });
      await qc.invalidateQueries({ queryKey: ["admin-pages"] });
      await invalidatePagesNav(qc);
      toast.success("Placement saved");
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mt-3 flex flex-wrap items-end gap-3 rounded-lg border border-dashed border-[var(--border)] p-3">
      <div>
        <label className="block text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
          Placement
        </label>
        <select
          value={placement}
          onChange={(e) => setPlacement(e.target.value === "sidebar" ? "sidebar" : "footer")}
          className="rounded border border-[var(--border)] bg-[var(--card-alt-bg)] p-2 text-sm"
        >
          <option value="sidebar">Sidebar</option>
          <option value="footer">Footer</option>
        </select>
      </div>
      {placement === "footer" && (
        <div>
          <label className="block text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
            Footer column
          </label>
          <select
            value={col}
            onChange={(e) =>
              setCol(e.target.value as "Resources" | "Dashboard" | "Company" | "Subjects")
            }
            className="rounded border border-[var(--border)] bg-[var(--card-alt-bg)] p-2 text-sm"
          >
            {FOOTER_COLUMNS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label className="block text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
          Order
        </label>
        <input
          type="number"
          min={0}
          value={order}
          onChange={(e) => setOrder(Number(e.target.value))}
          className="w-20 rounded border border-[var(--border)] bg-[var(--card-alt-bg)] p-2 text-sm"
        />
      </div>
      <button
        onClick={save}
        disabled={busy}
        className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white"
      >
        {busy ? "Saving…" : "Save placement"}
      </button>
    </div>
  );
}
function Message({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-center text-[var(--text-main)]">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8">
        {children}
      </div>
    </div>
  );
}
