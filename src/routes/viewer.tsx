import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download, ExternalLink, FileWarning } from "lucide-react";

import { isViewablePdf, safeBackPath } from "@/lib/papers";

type ViewerSearch = { src?: string; title?: string; back?: string };

export const Route = createFileRoute("/viewer")({
  validateSearch: (search: Record<string, unknown>): ViewerSearch => ({
    src: typeof search.src === "string" ? search.src : undefined,
    title: typeof search.title === "string" ? search.title.slice(0, 180) : undefined,
    back: typeof search.back === "string" ? search.back : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Past paper | Grade Explorer" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ViewerPage,
});

function ViewerPage() {
  const { src, title, back } = Route.useSearch();
  const backPath = safeBackPath(back);
  const allowed = src ? isViewablePdf(src) : false;

  let host = "";
  try {
    host = src ? new URL(src).hostname.replace(/^www\./, "") : "";
  } catch {
    host = "";
  }

  if (!src || !allowed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="card-panel max-w-md p-7 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-muted text-muted-foreground">
            <FileWarning className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold">This paper cannot be shown here</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The viewer only embeds PDFs that the exam boards publish themselves. This link is missing or
            does not come from an official board site.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Link to="/gcse" className="btn btn-primary btn-sm">
              Browse grade boundaries
            </Link>
            {backPath && (
              <Link to={backPath as any} className="btn btn-outline btn-sm">
                Go back
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center gap-3 border-b border-border bg-card px-3 py-2.5 sm:px-4">
        {backPath ? (
          <Link
            to={backPath as any}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Back</span>
          </Link>
        ) : (
          <Link to="/" className="text-sm font-extrabold">
            Grade Explorer
          </Link>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{title ?? "Past paper"}</p>
          <p className="truncate text-[11px] text-muted-foreground">PDF served by {host}</p>
        </div>

        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Open in new tab</span>
          <span className="sm:hidden">Open</span>
        </a>
        <a
          href={src}
          download
          className="hidden shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-muted sm:inline-flex"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          Download
        </a>
      </header>

      <div className="min-h-0 flex-1 bg-muted">
        <iframe
          src={src}
          title={title ?? "Past paper PDF"}
          className="h-[calc(100vh-57px)] w-full border-0"
        />
      </div>
    </div>
  );
}
