import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Columns2, Download, ExternalLink, FileWarning, Square } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef } from "react";

import { isViewablePdf, safeBackPath } from "@/lib/papers";
import { PdfPane } from "@/components/viewer/PdfPane";
import { recallView, rememberView } from "@/lib/viewer-memory";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const DOCS = [
  { key: "qp", label: "Question paper", short: "Paper" },
  { key: "ms", label: "Mark scheme", short: "Marks" },
  { key: "er", label: "Examiner report", short: "Report" },
] as const;

type DocKey = (typeof DOCS)[number]["key"];

type ViewerSearch = {
  src?: string;
  title?: string;
  base?: string;
  back?: string;
  qp?: string;
  ms?: string;
  er?: string;
  doc?: string;
  split?: string;
};

const clamp = (value: unknown) =>
  typeof value === "string" && value.length > 0 && value.length < 500 ? value : undefined;

export const Route = createFileRoute("/viewer")({
  validateSearch: (search: Record<string, unknown>): ViewerSearch => ({
    src: clamp(search.src),
    title: typeof search.title === "string" ? search.title.slice(0, 180) : undefined,
    base: typeof search.base === "string" ? search.base.slice(0, 160) : undefined,
    back: typeof search.back === "string" ? search.back : undefined,
    qp: clamp(search.qp),
    ms: clamp(search.ms),
    er: clamp(search.er),
    doc: clamp(search.doc),
    split: clamp(search.split),
  }),
  head: () =>
    pageHead({
      title: "Past paper viewer | Grade Explorer",
      description:
        "View a past paper, mark scheme or examiner report in the browser, and download the PDF if you need it.",
      path: "/viewer",
      noindex: true,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Past paper viewer", path: "/viewer" },
      ]),
    }),
  component: ViewerPage,
});

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function downloadNameFor(value: string | undefined): string {
  const stem = (value ?? "")
    .trim()
    .replace(/\.pdf$/i, "")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 100);
  return `${stem || "paper"}.pdf`;
}

function ViewerPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/viewer" });
  const backPath = safeBackPath(search.back);

  // Every document belonging to this paper, already checked against the board allowlist.
  const docs = useMemo(() => {
    const list: { key: DocKey; label: string; short: string; url: string }[] = [];
    const urls: Record<DocKey, string | undefined> = {
      qp: search.qp,
      ms: search.ms,
      er: search.er,
    };
    for (const doc of DOCS) {
      const url = urls[doc.key];
      if (url && isViewablePdf(url))
        list.push({ key: doc.key, label: doc.label, short: doc.short, url });
    }
    return list;
  }, [search.qp, search.ms, search.er]);

  const active =
    docs.find((doc) => doc.key === search.doc) ??
    docs.find((doc) => doc.url === search.src) ??
    docs[0];

  const src = active?.url ?? search.src;
  const allowed = src ? isViewablePdf(src) : false;
  const label = active ? active.label : null;
  const heading = search.base
    ? label
      ? `${search.base} · ${label}`
      : search.base
    : (search.title ?? "Past paper");

  const companionKey = docs.find((doc) => doc.key === search.split && doc.key !== active?.key)?.key;
  const companion = docs.find((doc) => doc.key === companionKey);
  const host = src ? hostOf(src) : "";
  const downloadName = downloadNameFor(search.title || heading || src);
  const downloadHref = src
    ? `/api/paper?src=${encodeURIComponent(src)}&download=1&filename=${encodeURIComponent(downloadName)}`
    : "";

  const withSearch = useCallback(
    (next: Partial<ViewerSearch>) => ({
      src: search.src,
      title: search.title,
      base: search.base,
      back: search.back,
      qp: search.qp,
      ms: search.ms,
      er: search.er,
      doc: search.doc,
      split: search.split,
      ...next,
    }),
    [
      search.src,
      search.title,
      search.base,
      search.back,
      search.qp,
      search.ms,
      search.er,
      search.doc,
      search.split,
    ],
  );

  // Remember what this paper was left on, and reopen it the same way.
  const restored = useRef(false);
  useEffect(() => {
    if (restored.current) return;
    restored.current = true;
    if (!search.base || search.split) return;
    const memory = recallView(search.base);
    if (!memory?.split) return;
    if (!docs.some((doc) => doc.key === memory.split) || memory.split === active?.key) return;
    navigate({
      to: "/viewer/",
      search: withSearch({ split: memory.split }),
      replace: true,
    });
  }, [search.base, search.split, docs, active?.key, navigate, withSearch]);

  useEffect(() => {
    if (!search.base || !active) return;
    rememberView(search.base, active.key, companion?.key);
  }, [search.base, active, companion?.key]);

  if (!src || !allowed) {
    return (
      <main
        id="main-content"
        tabIndex={-1}
        className="flex min-h-dvh items-center justify-center bg-background px-4 outline-none"
      >
        <div className="card-panel max-w-md p-7 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground">
            <FileWarning className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold">This paper cannot be shown here</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The viewer only embeds PDFs that the exam boards publish themselves. This link is
            missing or does not come from an official board site.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link to="/gcse/" className="btn btn-primary btn-sm min-h-11 sm:min-h-0">
              Browse grade boundaries
            </Link>
            {backPath && (
              <Link
                to={backPath as "/gcse/"}
                className="btn btn-outline btn-sm min-h-11 sm:min-h-0"
              >
                Go back
              </Link>
            )}
          </div>
        </div>
      </main>
    );
  }

  const toggleSplit = () => {
    if (companion) {
      navigate({ to: "/viewer/", search: withSearch({ split: undefined }), replace: true });
      return;
    }
    const next = docs.find((doc) => doc.key !== active?.key);
    if (!next) return;
    navigate({ to: "/viewer/", search: withSearch({ split: next.key }), replace: true });
  };

  return (
    <div className="flex h-dvh max-h-dvh w-full max-w-full flex-col overflow-hidden bg-background">
      <header className="flex items-center gap-1.5 border-b border-border bg-card px-2 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
        {backPath ? (
          <Link
            to={backPath as "/gcse/"}
            aria-label="Back"
            title="Back"
            className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border text-xs font-semibold transition-colors hover:bg-muted sm:h-auto sm:w-auto sm:gap-1.5 sm:px-3 sm:py-1.5"
          >
            <ArrowLeft className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Back</span>
          </Link>
        ) : (
          <Link
            to="/"
            className="inline-flex min-h-11 shrink-0 items-center font-serif-display text-base font-semibold sm:min-h-0"
          >
            Grade Explorer
          </Link>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">{heading}</p>
          <p className="font-mono truncate text-[11px] text-muted-foreground">
            PDF served by {host}
          </p>
        </div>

        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open PDF in new tab"
          className="pressable inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-md bg-primary px-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-[#1e3a8a] sm:h-auto sm:px-3 sm:py-1.5"
        >
          <ExternalLink className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Open in new tab</span>
          <span className="sm:hidden">Open</span>
        </a>
        <a
          href={downloadHref}
          download={downloadName}
          aria-label="Download PDF"
          title="Download PDF"
          className="pressable inline-flex h-11 w-11 shrink-0 items-center justify-center gap-1.5 rounded-md border border-border text-xs font-semibold transition-colors hover:bg-muted sm:h-auto sm:w-auto sm:px-3 sm:py-1.5"
        >
          <Download className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Download</span>
        </a>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex min-h-0 min-w-0 flex-1 flex-col outline-none"
      >
        <h1 className="sr-only">Past paper viewer: {heading}</h1>
        {docs.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 border-b border-border bg-[#f8fafc] px-2 py-1.5 sm:gap-2 sm:px-4 sm:py-2">
            <nav
              aria-label="Documents"
              className="flex min-w-0 max-w-full items-center gap-0.5 overflow-x-auto rounded-md border border-border bg-muted p-0.5"
            >
              {docs.map((doc) => {
                const isActive = doc.key === active?.key;
                // Keep the split open, but never show the same document twice.
                const nextSplit = companion
                  ? companion.key === doc.key
                    ? docs.find((other) => other.key !== doc.key)?.key
                    : companion.key
                  : undefined;
                return (
                  <Link
                    key={doc.key}
                    to="/viewer/"
                    search={withSearch({ src: doc.url, doc: doc.key, split: nextSplit })}
                    replace
                    className={`pressable inline-flex min-h-11 shrink-0 items-center rounded px-3 text-xs font-semibold transition-colors sm:min-h-0 sm:py-1 ${
                      isActive
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span className="hidden sm:inline">{doc.label}</span>
                    <span className="sm:hidden">{doc.short}</span>
                  </Link>
                );
              })}
            </nav>

            {docs.length > 1 && (
              <button
                type="button"
                onClick={toggleSplit}
                aria-pressed={Boolean(companion)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold transition-colors sm:min-h-0 sm:px-3 sm:py-1.5 ${
                  companion
                    ? "border-primary bg-accent text-primary"
                    : "border-border bg-white text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {companion ? (
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {companion ? "Single view" : "Split view"}
              </button>
            )}

            {companion && (
              <label className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground sm:ml-auto">
                <span className="hidden sm:inline">Alongside:</span>
                <select
                  value={companion.key}
                  aria-label="Second document alongside"
                  onChange={(event) =>
                    navigate({
                      to: "/viewer/",
                      search: withSearch({ split: event.target.value }),
                      replace: true,
                    })
                  }
                  className="h-11 min-w-0 max-w-full rounded-md border border-border bg-card px-2.5 text-xs font-semibold text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:h-auto sm:py-1"
                >
                  {docs
                    .filter((doc) => doc.key !== active?.key)
                    .map((doc) => (
                      <option key={doc.key} value={doc.key}>
                        {doc.label}
                      </option>
                    ))}
                </select>
              </label>
            )}
          </div>
        )}

        <div className="min-h-0 min-w-0 flex-1 overflow-hidden bg-muted">
          {companion ? (
            <div className="grid h-full min-h-0 min-w-0 grid-cols-1 grid-rows-2 gap-px bg-border sm:grid-cols-2 sm:grid-rows-1">
              <Pane label={active?.label ?? "Document"} url={src} />
              <Pane label={companion.label} url={companion.url} />
            </div>
          ) : (
            <Pane label={active?.label ?? "Document"} url={src} />
          )}
        </div>
      </main>
    </div>
  );
}

function Pane({ label, url }: { label: string; url: string }) {
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-background">
      <p className="shrink-0 border-b border-border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <div className="min-h-0 min-w-0 flex-1">
        <PdfPane src={url} />
      </div>
    </div>
  );
}
