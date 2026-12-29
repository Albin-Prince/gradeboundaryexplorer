import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Download,
  Printer,
  RefreshCw,
} from "lucide-react";
import "katex/dist/katex.min.css";
import { NoteClip } from "@/components/courses/NoteClip";
import { buildNotePdf, noteHtmlToPdfBlocks, notePdfFileName } from "@/lib/note-pdf";
import {
  extractNoteDescription,
  findTopicBySlug,
  type NoteHeading,
  type NoteTopic,
  renderNoteMarkdown,
} from "@/lib/notes";
import {
  NotesRequestError,
  noteQueryOptions,
  notesErrorMessage,
  notesManifestQueryOptions,
  sanitizeNoteHtml,
} from "@/lib/notes-client";
import { readStaticNoteHydration } from "@/lib/static-page";

type NoteReaderProps = {
  courseSlug: string;
  sectionSlug: string;
  courseTitle: string;
  sectionTitle: string;
  repoPath: string;
  topicSlug: string;
};

function setMetaContent(selector: string, content: string): () => void {
  const node = document.head.querySelector<HTMLMetaElement>(selector);
  if (!node) return () => undefined;
  const previous = node.getAttribute("content");
  node.setAttribute("content", content);
  return () => {
    if (previous == null) node.removeAttribute("content");
    else node.setAttribute("content", previous);
  };
}

function ReadingFrame({
  courseSlug,
  sectionSlug,
  courseTitle,
  sectionTitle,
  topic,
  heading,
  eyebrow,
  children,
}: {
  courseSlug: string;
  sectionSlug: string;
  courseTitle: string;
  sectionTitle: string;
  topic?: NoteTopic | null;
  heading?: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  const title = heading ?? topic?.title ?? sectionTitle;
  const tag = eyebrow ?? (topic?.specCode ? `Spec ${topic.specCode}` : "Revision notes");
  // Built static notes reload the pre-rendered CDN page, so clicking between
  // built notes makes no worker request. An unbuilt notes section uses the
  // client fetch fallback instead.
  const reloadStatic = Boolean(readStaticNoteHydration());
  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted-foreground"
          >
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/" className="hover:text-primary">
              Past papers
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/$slug/" params={{ slug: courseSlug }} className="hover:text-primary">
              {courseTitle}
            </Link>
            <span aria-hidden="true"> / </span>
            <Link
              to="/courses/$slug/$section/"
              params={{ slug: courseSlug, section: sectionSlug }}
              reloadDocument={reloadStatic}
              className="hover:text-primary"
            >
              {sectionTitle}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="min-w-0 break-words font-medium text-foreground">
              {topic?.title ?? title}
            </span>
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              to="/courses/$slug/$section/"
              params={{ slug: courseSlug, section: sectionSlug }}
              reloadDocument={reloadStatic}
              className="btn btn-outline btn-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to topics
            </Link>
          </div>
          <p className="eyebrow mt-4">{tag}</p>
          <h1 className="mt-3 break-words">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {courseTitle} · {sectionTitle}
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">{children}</div>
    </div>
  );
}

function TableOfContents({ headings }: { headings: NoteHeading[] }) {
  if (headings.length === 0) return null;
  const items = headings.map((h) => (
    <li key={h.id} style={{ paddingLeft: `${Math.max(0, h.level - 2) * 12}px` }}>
      <a
        href={`#${h.id}`}
        className="block rounded px-2 py-1.5 text-sm leading-snug text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        {h.text}
      </a>
    </li>
  ));
  return (
    <nav aria-label="On this page" className="card-panel p-4">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
        On this page
      </p>
      <ul className="space-y-0.5">{items}</ul>
    </nav>
  );
}

function Pager({
  courseSlug,
  sectionSlug,
  prev,
  next,
}: {
  courseSlug: string;
  sectionSlug: string;
  prev: NoteTopic | null;
  next: NoteTopic | null;
}) {
  const reloadStatic = Boolean(readStaticNoteHydration());
  return (
    <nav aria-label="Topic navigation" className="grid grid-cols-2 gap-2 sm:gap-3">
      {prev ? (
        <Link
          to="/courses/$slug/$section/$topic/"
          params={{ slug: courseSlug, section: sectionSlug, topic: prev.slug }}
          reloadDocument={reloadStatic}
          className="card-panel card-hover flex min-h-14 min-w-0 items-center gap-2 p-3"
        >
          <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Previous
            </span>
            <span className="block truncate text-sm font-medium text-foreground">{prev.title}</span>
          </span>
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="card-panel flex min-h-14 items-center gap-2 p-3 text-sm text-muted-foreground opacity-60"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          First topic
        </span>
      )}
      {next ? (
        <Link
          to="/courses/$slug/$section/$topic/"
          params={{ slug: courseSlug, section: sectionSlug, topic: next.slug }}
          reloadDocument={reloadStatic}
          className="card-panel card-hover flex min-h-14 min-w-0 items-center justify-end gap-2 p-3 text-right"
        >
          <span className="min-w-0">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Next
            </span>
            <span className="block truncate text-sm font-medium text-foreground">{next.title}</span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="card-panel flex min-h-14 items-center justify-end gap-2 p-3 text-right text-sm text-muted-foreground opacity-60"
        >
          Last topic
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}

function RetryButton({
  onClick,
  retrying,
  label = "Retry",
}: {
  onClick: () => void;
  retrying: boolean;
  label?: string;
}) {
  return (
    <button type="button" onClick={onClick} disabled={retrying} className="btn btn-primary btn-sm">
      <RefreshCw className={`h-4 w-4 ${retrying ? "animate-spin" : ""}`} aria-hidden="true" />
      {retrying ? "Trying again…" : label}
    </button>
  );
}

function NoteError({
  message,
  missing,
  onRetry,
  retrying,
}: {
  message: string;
  missing: boolean;
  onRetry: () => void;
  retrying: boolean;
}) {
  return (
    <div role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden="true" />
        <div className="min-w-0">
          <h2 className="font-serif-display text-lg font-semibold text-foreground">
            {missing ? "Note not available yet" : "This note could not be loaded"}
          </h2>
          <p className="mt-1 break-words text-sm text-muted-foreground">{message}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <RetryButton onClick={onRetry} retrying={retrying} />
            <span className="text-xs text-muted-foreground">
              You can also go back to the topic list and try another topic.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingNote() {
  return (
    <div aria-busy="true" aria-live="polite">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-border border-t-primary"
          aria-hidden="true"
        />
        Loading note…
      </p>
      <div className="mt-5 space-y-3" aria-hidden="true">
        <div className="h-6 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-4 w-full animate-pulse rounded bg-muted" />
        <div className="h-4 w-11/12 animate-pulse rounded bg-muted" />
        <div className="h-4 w-4/5 animate-pulse rounded bg-muted" />
        <div className="mt-6 h-6 w-1/2 animate-pulse rounded bg-muted" />
        <div className="h-4 w-full animate-pulse rounded bg-muted" />
        <div className="h-4 w-10/12 animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}

export function NoteReader({
  courseSlug,
  sectionSlug,
  courseTitle,
  sectionTitle,
  repoPath,
  topicSlug,
}: NoteReaderProps) {
  const hasRepo = Boolean(repoPath);
  const hydration = readStaticNoteHydration();
  const staticNote =
    hydration &&
    hydration.kind === "note" &&
    hydration.repoPath === repoPath &&
    hydration.topicSlug === topicSlug
      ? hydration
      : null;
  const manifestQuery = useQuery({
    ...notesManifestQueryOptions(repoPath),
    ...(staticNote ? { initialData: staticNote.manifest, initialDataUpdatedAt: Date.now() } : {}),
    enabled: hasRepo && typeof window !== "undefined" && !staticNote,
  });

  const found = manifestQuery.data ? findTopicBySlug(manifestQuery.data, topicSlug) : null;
  const topic = found?.topic ?? null;
  const index = found?.index ?? -1;
  const topics = manifestQuery.data?.topics ?? [];
  const prev = index > 0 ? topics[index - 1] : null;
  const next = index >= 0 && index < topics.length - 1 ? topics[index + 1] : null;
  const topicFile = topic?.file ?? "";
  const staticMarkdown = staticNote?.markdown;

  const noteQuery = useQuery({
    ...noteQueryOptions(topicFile),
    ...(staticMarkdown ? { initialData: staticMarkdown, initialDataUpdatedAt: Date.now() } : {}),
    enabled: Boolean(found) && typeof window !== "undefined" && !staticMarkdown,
  });
  const markdown = noteQuery.data;
  const articleRef = useRef<HTMLDivElement>(null);
  const [clipHosts, setClipHosts] = useState<
    { node: HTMLElement; id: string; title: string; channel: string }[]
  >([]);

  const rendered = useMemo(() => {
    if (!markdown || !topic) return null;
    return renderNoteMarkdown(markdown, topic.file);
  }, [markdown, topic]);
  const html = useMemo(() => (rendered ? sanitizeNoteHtml(rendered.html) : ""), [rendered]);
  const headings = rendered?.headings ?? [];

  // Turn every ```youtube placeholder into a click-to-load React clip. The
  // static fallback link inside the placeholder is replaced only when React
  // mounts the interactive card, so no YouTube request happens before click.
  useEffect(() => {
    const element = articleRef.current;
    if (!element) return;
    type ClipHost = { node: HTMLElement; id: string; title: string; channel: string };
    const found: (ClipHost | null)[] = Array.from(
      element.querySelectorAll<HTMLElement>(".note-clip"),
    ).map((node) => {
      const id = node.getAttribute("data-youtube-id") ?? "";
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null;
      return {
        node,
        id,
        title: node.getAttribute("data-youtube-title") || "YouTube clip",
        channel: node.getAttribute("data-youtube-channel") ?? "",
      };
    });
    const hosts = found.filter((item): item is ClipHost => item !== null);
    for (const host of hosts) host.node.replaceChildren();
    setClipHosts(hosts.map(({ node, id, title, channel }) => ({ node, id, title, channel })));
  }, [html]);

  // Swap a failed jsDelivr image for the worker image proxy (capture phase,
  // because image error events do not bubble).
  useEffect(() => {
    const element = articleRef.current;
    if (!element) return;
    const onError = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLImageElement)) return;
      const fallback = target.getAttribute("data-note-fallback");
      if (!fallback) return;
      target.removeAttribute("data-note-fallback");
      if (target.getAttribute("src") !== fallback) target.setAttribute("src", fallback);
    };
    element.addEventListener("error", onError, true);
    return () => element.removeEventListener("error", onError, true);
  }, [html]);

  useEffect(() => {
    if (typeof window !== "undefined") window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [topicSlug]);

  useEffect(() => {
    if (!topic) return;
    const previousTitle = document.title;
    const specPrefix = topic.specCode ? `${topic.specCode} ` : "";
    const manifest = manifestQuery.data;
    const label =
      [manifest?.board, manifest?.qualification, manifest?.subject].filter(Boolean).join(" ") ||
      courseTitle;
    const title = `${specPrefix}${topic.title} — ${label} revision notes | Grade Explorer`;
    const description =
      topic.description ||
      (markdown ? extractNoteDescription(markdown, 155) : "") ||
      `Revision notes for ${topic.title} (${courseTitle}) on Grade Explorer.`;
    document.title = title;
    const restoreDescription = setMetaContent('meta[name="description"]', description);
    const restoreOgTitle = setMetaContent('meta[property="og:title"]', title);
    const restoreOgDescription = setMetaContent('meta[property="og:description"]', description);
    return () => {
      document.title = previousTitle;
      restoreDescription();
      restoreOgTitle();
      restoreOgDescription();
    };
  }, [topic, markdown, courseTitle, manifestQuery.data]);

  if (!hasRepo) {
    return (
      <ReadingFrame
        courseSlug={courseSlug}
        sectionSlug={sectionSlug}
        courseTitle={courseTitle}
        sectionTitle={sectionTitle}
        heading="Topics"
      >
        <div className="card-panel p-6">
          <h2 className="font-serif-display text-xl font-semibold text-foreground">
            Notes coming soon
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Revision notes for {courseTitle} have not been published yet. Check back soon — every
            note on Grade Explorer stays free.
          </p>
        </div>
      </ReadingFrame>
    );
  }

  if (manifestQuery.isLoading) {
    return (
      <ReadingFrame
        courseSlug={courseSlug}
        sectionSlug={sectionSlug}
        courseTitle={courseTitle}
        sectionTitle={sectionTitle}
      >
        <div className="card-panel p-5 sm:p-8">
          <LoadingNote />
        </div>
      </ReadingFrame>
    );
  }

  if (manifestQuery.isError) {
    return (
      <ReadingFrame
        courseSlug={courseSlug}
        sectionSlug={sectionSlug}
        courseTitle={courseTitle}
        sectionTitle={sectionTitle}
      >
        <div className="card-panel p-5 sm:p-8">
          <div
            role="alert"
            className="rounded-md border border-destructive/30 bg-destructive/5 p-5"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-destructive"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <h2 className="font-serif-display text-lg font-semibold text-foreground">
                  The topic list could not be loaded
                </h2>
                <p className="mt-1 break-words text-sm text-muted-foreground">
                  {notesErrorMessage(manifestQuery.error)}
                </p>
                <div className="mt-4">
                  <RetryButton
                    onClick={() => void manifestQuery.refetch()}
                    retrying={manifestQuery.isFetching}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </ReadingFrame>
    );
  }

  if (!topic) {
    return (
      <ReadingFrame
        courseSlug={courseSlug}
        sectionSlug={sectionSlug}
        courseTitle={courseTitle}
        sectionTitle={sectionTitle}
        heading="Topic not found"
      >
        <div className="card-panel p-6">
          <h2 className="font-serif-display text-xl font-semibold text-foreground">
            We could not find that topic
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            This topic may have been renamed or removed from the notes list. Go back to the topics
            page to pick another topic.
          </p>
          <div className="mt-4">
            <Link
              to="/courses/$slug/$section/"
              params={{ slug: courseSlug, section: sectionSlug }}
              reloadDocument={Boolean(staticNote)}
              className="btn btn-primary btn-sm"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to topics
            </Link>
          </div>
        </div>
      </ReadingFrame>
    );
  }

  const missingNote =
    noteQuery.error instanceof NotesRequestError && noteQuery.error.kind === "missing";
  const noteFailed = noteQuery.isError && !markdown;
  const notePending = !markdown && (noteQuery.isLoading || noteQuery.isPending) && !noteFailed;
  const unexpectedState = !markdown && !noteFailed && !notePending;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    const root = articleRef.current;
    if (!root || !topic) return;
    const manifest = manifestQuery.data;
    const label =
      [manifest?.board, manifest?.qualification, manifest?.subject].filter(Boolean).join(" ") ||
      courseTitle;
    const subtitle = [label, topic.specCode ? `Spec ${topic.specCode}` : "", topic.tier]
      .filter(Boolean)
      .join(" · ");
    let blocks = noteHtmlToPdfBlocks(root);
    if (blocks.length === 0) blocks = [{ kind: "paragraph", text: topic.title }];
    const bytes = buildNotePdf({ title: topic.title, subtitle, blocks });
    const blob = new Blob([new Uint8Array(bytes)], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = notePdfFileName(topic.slug);
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  return (
    <ReadingFrame
      courseSlug={courseSlug}
      sectionSlug={sectionSlug}
      courseTitle={courseTitle}
      sectionTitle={sectionTitle}
      topic={topic}
    >
      <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
        <aside className="hidden lg:sticky lg:top-24 lg:block">
          <TableOfContents headings={headings} />
        </aside>
        <div className="min-w-0">
          {headings.length > 0 && (
            <details className="card-panel mb-4 p-3 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                On this page
                <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
              </summary>
              <div className="mt-2 border-t border-border pt-2">
                <TableOfContents headings={headings} />
              </div>
            </details>
          )}

          <Pager courseSlug={courseSlug} sectionSlug={sectionSlug} prev={prev} next={next} />

          {markdown && html && (
            <div
              className="note-toolbar no-print mt-4 flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Note tools"
            >
              <button
                type="button"
                className="btn btn-outline btn-sm min-h-11"
                onClick={handlePrint}
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm min-h-11"
                onClick={handleDownloadPdf}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </button>
              <span className="text-xs text-muted-foreground">
                Print or save this note. Both work in your browser with no account.
              </span>
            </div>
          )}

          <article className="card-panel note-article mt-4 min-w-0 p-4 sm:p-6 md:p-8">
            {notePending && <LoadingNote />}
            {(noteFailed || unexpectedState) && (
              <NoteError
                message={
                  unexpectedState
                    ? "The note could not be displayed. Please try again."
                    : notesErrorMessage(noteQuery.error)
                }
                missing={missingNote}
                onRetry={() => void noteQuery.refetch()}
                retrying={noteQuery.isFetching}
              />
            )}
            {markdown && html && (
              <>
                <div
                  ref={articleRef}
                  className="notes-markdown rich-text-content max-w-none text-[var(--text-main)]"
                  dangerouslySetInnerHTML={{ __html: html }}
                />
                {clipHosts.map((clip, index) =>
                  createPortal(
                    <NoteClip
                      key={`${clip.id}-${index}`}
                      id={clip.id}
                      title={clip.title}
                      channel={clip.channel}
                    />,
                    clip.node,
                  ),
                )}
              </>
            )}
          </article>

          <div className="mt-5">
            <Pager courseSlug={courseSlug} sectionSlug={sectionSlug} prev={prev} next={next} />
          </div>
        </div>
      </div>
    </ReadingFrame>
  );
}
