import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { getPagePublic, listPagesPublic } from "@/lib/pages.functions";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState, useRef, useEffect } from "react";

export const Route = createFileRoute("/p/$slug")({
  head: () => ({ meta: [{ title: "Page — Grade Explorer" }] }),
  component: PageView,
});

const TERMS_KEY = "gradeexplorer_terms_accepted";

function PageView() {
  const { slug } = Route.useParams();
  const getFn = useServerFn(getPagePublic);
  const listFn = useServerFn(listPagesPublic);
  const page = useQuery({ queryKey: ["page", slug], queryFn: () => getFn({ data: { slug } }), retry: false });
  const all = useQuery({ queryKey: ["pages"], queryFn: () => listFn() });

  const isTermsPage = slug === "terms-and-privacy";
  const [scrolledToBottom, setScrolledToBottom] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [saving, setSaving] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // If visiting terms page and already accepted, let them see the content normally
  useEffect(() => {
    if (isTermsPage && localStorage.getItem(TERMS_KEY)) {
      setAccepted(true);
    }
  }, [isTermsPage]);

  function handleScroll() {
    const el = contentRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 5;
    if (atBottom) setScrolledToBottom(true);
  }

  function handleAccept() {
    if (!scrolledToBottom || saving) return;
    setSaving(true);
    localStorage.setItem(TERMS_KEY, new Date().toISOString());
    setAccepted(true);
    setSaving(false);
  }

  if (page.isLoading)
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-[var(--text-main)]">
        Loading...
      </div>
    );

  if (!page.data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-[var(--text-main)]">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Page not found</h1>
          <Link to="/" className="mt-3 inline-block text-blue-500 hover:underline">
            ← Back to explorer
          </Link>
        </div>
      </div>
    );
  }

  const p = page.data;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      <header className="border-b border-[var(--border)] bg-[var(--card-bg)]">
        <div className="mx-auto flex max-w-4xl items-center justify-between p-4">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <Link to="/" className="font-semibold">
              📊 Grade Explorer
            </Link>
            {(all.data || []).map((pg: any) => (
              <Link
                key={pg.slug}
                to="/p/$slug"
                params={{ slug: pg.slug }}
                className="text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                {pg.title}
              </Link>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 p-6">
        <h1 className="text-3xl font-bold">{p.title}</h1>

        {isTermsPage && !accepted ? (
          <>
            {/* Scrollable terms content */}
            <div
              ref={contentRef}
              onScroll={handleScroll}
              className="max-h-[55vh] overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-6 whitespace-pre-wrap"
            >
              {p.text}
            </div>

            {/* Acceptance prompt */}
            <div className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-5">
              {!scrolledToBottom && (
                <p className="mb-3 text-sm text-amber-500">
                  ↓ Scroll to the bottom of the terms to enable acceptance
                </p>
              )}
              {scrolledToBottom && (
                <p className="mb-3 text-sm text-[var(--text-muted)]">
                  You've read the terms. Click below to accept and continue.
                </p>
              )}
              <button
                onClick={handleAccept}
                disabled={!scrolledToBottom || saving}
                className="w-full rounded-md bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? "Saving..." : "I have read and accept the Terms & Conditions"}
              </button>
            </div>
          </>
        ) : (
          <>
            {p.text && <div className="whitespace-pre-wrap text-[var(--text-main)]">{p.text}</div>}
            {isTermsPage && accepted && (
              <div className="rounded-lg border border-green-500 bg-green-50 p-4 text-center text-sm text-green-700 dark:bg-green-950 dark:text-green-300">
                ✅ You have accepted the Terms & Conditions.{" "}
                <Link to="/mocks" className="font-semibold underline">
                  Continue to the site →
                </Link>
              </div>
            )}
          </>
        )}

        {p.files?.some((f: any) => f.is_image) && (
          <section className="grid gap-4 md:grid-cols-2">
            {p.files
              .filter((f: any) => f.is_image)
              .map((f: any) => (
                <img
                  key={f.id}
                  src={f.url}
                  alt={f.name}
                  className="w-full rounded-lg border border-[var(--border)]"
                />
              ))}
          </section>
        )}
        {p.files?.some((f: any) => !f.is_image) && (
          <section>
            <h2 className="mb-2 text-lg font-semibold">Downloads</h2>
            <ul className="space-y-2">
              {p.files
                .filter((f: any) => !f.is_image)
                .map((f: any) => (
                  <li key={f.id}>
                    <a
                      href={f.url}
                      download={f.name}
                      className="inline-flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--card-bg)] px-4 py-2 text-blue-500 hover:bg-[var(--card-alt-bg)]"
                    >
                      📥 {f.name}
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
