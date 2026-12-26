import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAccess } from "@/hooks/useAdminAccess";
import { toast } from "sonner";
import { listPagesAdmin, upsertPage, deletePage } from "@/lib/pages.functions";
import { invalidatePagesNav } from "@/lib/pages-nav";

interface Page {
  id?: string;
  title: string;
  text: string;
  slug?: string;
  placement?: "sidebar" | "footer";
  footer_column?: "Resources" | "Dashboard" | "Company" | "Subjects" | null;
  sort_order?: number;
}

const FOOTER_COLUMNS = ["Resources", "Dashboard", "Company", "Subjects"] as const;

export const Route = createFileRoute("/admin/footer")({
  head: () => ({
    meta: [
      { title: "Edit Footer Pages — Grade Explorer" },
      { name: "description", content: "Grade Explorer footer pages administration." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FooterAdminPage,
});

function FooterAdminPage() {
  const { session, checking, admin, checkAdmin } = useAdminAccess();

  if (checking || session === undefined) return <CenteredMessage>Loading...</CenteredMessage>;
  if (!session) return <AdminLogin onSignedIn={checkAdmin} />;
  if (!admin) {
    return (
      <CenteredMessage>
        <p className="font-semibold text-red-500">Access Denied</p>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Administrator privileges are required to edit footer pages.
        </p>
        <button
          onClick={() => supabase.auth.signOut()}
          className="mt-4 rounded bg-blue-600 px-4 py-2 text-sm text-white"
        >
          Sign out
        </button>
      </CenteredMessage>
    );
  }

  return <FooterEditor />;
}

function FooterEditor() {
  const qc = useQueryClient();
  const listFn = useServerFn(listPagesAdmin);
  const saveFn = useServerFn(upsertPage);
  const deleteFn = useServerFn(deletePage);
  const [editing, setEditing] = useState<Page | null>(null);
  const [saving, setSaving] = useState(false);

  const pagesQ = useQuery<Page[]>({
    queryKey: ["admin-footer-pages"],
    queryFn: () => listFn() as Promise<Page[]>,
  });

  const footerPages = (pagesQ.data ?? [])
    .filter((page) => page.placement === "footer")
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  async function save(page: Page) {
    setSaving(true);
    try {
      await saveFn({
        data: {
          id: page.id,
          title: page.title,
          text: page.text,
          slug: page.slug,
          placement: "footer",
          footer_column: page.footer_column ?? "Resources",
          sort_order: page.sort_order ?? 0,
        },
      });
      await qc.invalidateQueries({ queryKey: ["admin-footer-pages"] });
      await invalidatePagesNav(qc);
      setEditing(null);
      toast.success("Footer page saved");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not save the footer page.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(page: Page) {
    if (!page.id || !confirm(`Delete “${page.title}”?`)) return;
    try {
      await deleteFn({ data: { id: page.id } });
      await qc.invalidateQueries({ queryKey: ["admin-footer-pages"] });
      await invalidatePagesNav(qc);
      toast.success("Footer page deleted");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not delete the footer page.");
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      <header className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--card-bg)] p-4">
        <div className="flex items-center gap-4">
          <Link
            to="/admin/"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm font-medium text-[var(--text-main)] shadow-sm transition hover:bg-[var(--bg)] hover:shadow"
            aria-label="Back to admin dashboard"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Admin</span>
          </Link>
          <Link
            to="/admin/analytics/"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            <span aria-hidden="true">📊</span>
            <span>Visitor Analytics</span>
          </Link>
          <h1 className="text-xl font-bold">Edit footer pages</h1>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm font-medium text-[var(--text-main)] shadow-sm transition hover:bg-[var(--bg)] hover:shadow"
        >
          <span aria-hidden="true">↗</span>
          <span>View site</span>
        </Link>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Team, requests and other footer links</h2>
            <p className="text-sm text-[var(--text-muted)]">
              Edit the title, page content, URL, column and order. Changes appear in the footer
              automatically.
            </p>
          </div>
          <button
            onClick={() =>
              setEditing({
                title: "",
                text: "",
                placement: "footer",
                footer_column: "Company",
                sort_order: footerPages.length,
              })
            }
            className="rounded bg-blue-600 px-4 py-2 font-medium text-white"
          >
            + New footer page
          </button>
        </div>

        {editing && (
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              await save(editing);
            }}
            className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-1">
                <span className="text-sm font-medium">Title</span>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3"
                />
              </label>
              <label className="space-y-1">
                <span className="text-sm font-medium">URL slug</span>
                <input
                  value={editing.slug ?? ""}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  placeholder="team"
                  className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-sm font-medium">Page content</span>
              <textarea
                value={editing.text}
                onChange={(e) => setEditing({ ...editing, text: e.target.value })}
                rows={10}
                className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3"
              />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-1">
                <span className="text-sm font-medium">Footer column</span>
                <select
                  value={editing.footer_column ?? "Resources"}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      footer_column: e.target.value as
                        "Resources" | "Dashboard" | "Company" | "Subjects",
                    })
                  }
                  className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3"
                >
                  {FOOTER_COLUMNS.map((column) => (
                    <option key={column}>{column}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-sm font-medium">Order</span>
                <input
                  type="number"
                  min={0}
                  value={editing.sort_order ?? 0}
                  onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                  className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3"
                />
              </label>
            </div>

            <div className="flex gap-2">
              <button
                disabled={saving}
                className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
              >
                {saving ? "Saving…" : "Save changes"}
              </button>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded border border-[var(--border)] px-4 py-2"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {pagesQ.isLoading && (
          <p className="text-sm text-[var(--text-muted)]">Loading footer pages…</p>
        )}
        {pagesQ.error && <p className="text-sm text-red-500">Could not load footer pages.</p>}

        <section className="space-y-3">
          {footerPages.map((page) => (
            <div
              key={page.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4"
            >
              <div>
                <h3 className="font-semibold">{page.title}</h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {page.footer_column ?? "Resources"} · /p/{page.slug}
                </p>
              </div>
              <div className="flex gap-3">
                <Link
                  to="/p/$slug/"
                  params={{ slug: page.slug ?? "" }}
                  className="text-sm text-blue-500 hover:underline"
                >
                  View
                </Link>
                <button
                  onClick={() => setEditing({ ...page })}
                  className="text-sm text-blue-500 hover:underline"
                >
                  Edit
                </button>
                <button
                  onClick={() => remove(page)}
                  className="text-sm text-red-500 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {!pagesQ.isLoading && footerPages.length === 0 && (
            <p className="text-sm text-[var(--text-muted)]">No footer pages exist yet.</p>
          )}
        </section>
      </main>
    </div>
  );
}

function AdminLogin({ onSignedIn }: { onSignedIn: () => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-[var(--text-main)]">
      <form
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setError("");
          const result = await supabase.auth.signInWithPassword({ email, password });
          if (result.error) setError("Invalid email or password.");
          else await onSignedIn();
          setBusy(false);
        }}
        className="w-full max-w-sm space-y-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8 shadow"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm font-medium text-[var(--text-main)] shadow-sm transition hover:bg-[var(--bg)] hover:shadow"
          aria-label="Back to Grade Explorer"
        >
          <span aria-hidden="true">←</span>
          <span>Back to site</span>
        </Link>
        <h1 className="text-2xl font-bold">Admin sign in</h1>
        <div>
          <label htmlFor="admin-footer-email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            id="admin-footer-email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            required
            className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3"
          />
        </div>
        <div>
          <label htmlFor="admin-footer-password" className="mb-1 block text-sm font-medium">
            Password
          </label>
          <input
            id="admin-footer-password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            required
            className="w-full rounded border border-[var(--border)] bg-[var(--card-bg)] p-3"
          />
        </div>
        {error && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}
        <button
          disabled={busy}
          className="w-full rounded bg-blue-600 p-3 font-semibold text-white disabled:opacity-50"
        >
          {busy ? "…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

function CenteredMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-center text-[var(--text-main)]">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8">
        {children}
      </div>
    </div>
  );
}
