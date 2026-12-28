import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, ChevronRight, RefreshCw } from "lucide-react";
import { groupNoteTopics, type NoteTopic } from "@/lib/notes";
import { notesErrorMessage, notesManifestQueryOptions } from "@/lib/notes-client";
import { readStaticNoteHydration } from "@/lib/static-page";

type NotesTopicsProps = {
  courseSlug: string;
  sectionSlug: string;
  courseTitle: string;
  sectionTitle: string;
  repoPath: string;
};

function ErrorPanel({
  message,
  onRetry,
  retrying,
}: {
  message: string;
  onRetry: () => void;
  retrying: boolean;
}) {
  return (
    <div
      role="alert"
      className="card-panel flex flex-col gap-4 border-destructive/30 bg-destructive/5 p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="min-w-0">
        <p className="font-semibold text-foreground">Notes could not be loaded</p>
        <p className="mt-1 break-words text-sm text-muted-foreground">{message}</p>
      </div>
      <button
        type="button"
        onClick={onRetry}
        disabled={retrying}
        className="btn btn-primary btn-sm shrink-0"
      >
        <RefreshCw className={`h-4 w-4 ${retrying ? "animate-spin" : ""}`} aria-hidden="true" />
        {retrying ? "Trying again…" : "Retry"}
      </button>
    </div>
  );
}

function TopicSkeleton() {
  return (
    <div className="space-y-3" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="card-panel flex items-center gap-4 p-4">
          <div className="h-6 w-14 shrink-0 animate-pulse rounded bg-muted" />
          <div className="h-5 flex-1 animate-pulse rounded bg-muted" />
        </div>
      ))}
    </div>
  );
}

function TopicRow({
  courseSlug,
  sectionSlug,
  topic,
  index,
  reloadStatic,
}: {
  courseSlug: string;
  sectionSlug: string;
  topic: NoteTopic;
  index: number;
  reloadStatic: boolean;
}) {
  return (
    <li>
      <Link
        to="/courses/$slug/$section/$topic/"
        params={{ slug: courseSlug, section: sectionSlug, topic: topic.slug }}
        reloadDocument={reloadStatic}
        className="card-panel card-hover group flex min-h-14 items-center gap-3 p-4 sm:gap-4 sm:p-5"
      >
        <span
          className="font-mono-num w-7 shrink-0 text-right text-xs text-muted-foreground"
          aria-hidden="true"
        >
          {index + 1}.
        </span>
        {topic.specCode ? (
          <span className="chip font-mono-num min-w-0 max-w-[42%] whitespace-normal break-words text-left text-[11px] leading-snug sm:max-w-[260px] sm:text-xs">
            {topic.specCode}
          </span>
        ) : (
          <BookOpen className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug text-foreground group-hover:text-primary">
            {topic.title}
          </span>
          {topic.tier && (
            <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wide text-primary/80">
              {topic.tier}
            </span>
          )}
          {topic.description && (
            <span className="mt-0.5 line-clamp-2 block text-sm text-muted-foreground">
              {topic.description}
            </span>
          )}
        </span>
        <ChevronRight
          className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}

export function NotesTopics({
  courseSlug,
  sectionSlug,
  courseTitle,
  sectionTitle,
  repoPath,
}: NotesTopicsProps) {
  const options = notesManifestQueryOptions(repoPath);
  const hydration = readStaticNoteHydration();
  const initialManifest =
    hydration &&
    hydration.kind === "list" &&
    hydration.courseSlug === courseSlug &&
    hydration.sectionSlug === sectionSlug &&
    hydration.repoPath === repoPath
      ? hydration.manifest
      : undefined;
  const query = useQuery({
    ...options,
    ...(initialManifest ? { initialData: initialManifest, initialDataUpdatedAt: Date.now() } : {}),
    enabled: Boolean(repoPath) && typeof window !== "undefined" && !initialManifest,
  });

  if (!repoPath) {
    return (
      <div className="card-panel p-6">
        <h2 className="font-serif-display text-xl font-semibold text-foreground">
          Notes coming soon
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Revision notes for {courseTitle} have not been published yet. Check back soon — every note
          on Grade Explorer stays free.
        </p>
      </div>
    );
  }

  if (query.isLoading) {
    return (
      <div aria-busy="true" aria-live="polite">
        <p className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
          <span
            className="h-4 w-4 animate-spin rounded-full border-2 border-border border-t-primary"
            aria-hidden="true"
          />
          Loading topics…
        </p>
        <TopicSkeleton />
      </div>
    );
  }

  if (query.isError) {
    return (
      <ErrorPanel
        message={notesErrorMessage(query.error)}
        onRetry={() => void query.refetch()}
        retrying={query.isFetching}
      />
    );
  }

  const manifest = query.data;
  const topics = manifest?.topics ?? [];

  if (topics.length === 0) {
    return (
      <div className="card-panel p-6">
        <h2 className="font-serif-display text-xl font-semibold text-foreground">No topics yet</h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          No topics have been published for {courseTitle} yet. New notes will appear here as soon as
          they are added.
        </p>
      </div>
    );
  }

  const boardLabel = [manifest?.board, manifest?.qualification, manifest?.subject]
    .filter(Boolean)
    .join(" · ");
  const chapters = groupNoteTopics(topics);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p>
          <span className="font-semibold text-foreground">{topics.length}</span>{" "}
          {chapters ? (topics.length === 1 ? "note" : "notes") : topics.length === 1 ? "topic" : "topics"}{" "}
          {chapters ? "across" : "in"}{" "}
          {chapters ? `${chapters.length} ${chapters.length === 1 ? "chapter" : "chapters"} in ` : ""}
          {sectionTitle}
          {boardLabel ? <span> · {boardLabel}</span> : null}
        </p>
        {manifest?.spec && <span className="chip font-mono-num">Spec {manifest.spec}</span>}
      </div>
      {chapters ? (
        <div className="space-y-5">
          {chapters.map((chapter, chapterIndex) => (
            <section
              key={`${chapter.code}-${chapter.title}-${chapterIndex}`}
              className="card-panel overflow-hidden"
            >
              <header className="flex items-start gap-3 border-b border-border bg-[#eff6ff] px-4 py-4 sm:px-5">
                {chapter.code ? (
                  <span className="chip font-mono-num shrink-0">{chapter.code}</span>
                ) : (
                  <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <h2 className="font-serif-display text-lg font-semibold leading-tight text-foreground sm:text-xl">
                    {chapter.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-muted-foreground">
                    {chapter.topics.length} {chapter.topics.length === 1 ? "topic" : "topics"} ·{" "}
                    {chapter.noteCount} {chapter.noteCount === 1 ? "note" : "notes"}
                  </p>
                </div>
              </header>
              <div>
                {chapter.topics.map((group, groupIndex) => (
                  <details
                    key={`${group.code}-${group.title}-${groupIndex}`}
                    className="group border-t border-border first:border-t-0"
                  >
                    <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted/50 sm:px-5 [&::-webkit-details-marker]:hidden">
                      <span className="chip font-mono-num min-w-0 max-w-[38%] whitespace-normal break-words text-left text-[11px] leading-snug sm:max-w-[240px]">
                        {group.code || "Topic"}
                      </span>
                      <span className="min-w-0 flex-1 leading-snug">{group.title}</span>
                      <span className="shrink-0 text-[11px] font-semibold text-muted-foreground">
                        {group.notes.length} {group.notes.length === 1 ? "note" : "notes"}
                      </span>
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
                        aria-hidden="true"
                      />
                    </summary>
                    <ul className="space-y-2 border-t border-border/60 bg-muted/20 px-4 py-3 sm:px-5">
                      {group.notes.map((note) => (
                        <li key={note.slug}>
                          <Link
                            to="/courses/$slug/$section/$topic/"
                            params={{
                              slug: courseSlug,
                              section: sectionSlug,
                              topic: note.slug,
                            }}
                            reloadDocument={Boolean(initialManifest)}
                            className="group/note flex items-start gap-3 rounded-lg border border-border bg-card p-3 transition-colors hover:border-primary/40 hover:bg-muted/40"
                          >
                            <span className="chip font-mono-num min-w-0 max-w-[38%] whitespace-normal break-words text-left text-[11px] leading-snug sm:max-w-[200px]">
                              {note.specCode || "Note"}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-semibold leading-snug text-foreground group-hover/note:text-primary">
                                {note.title}
                              </span>
                              {note.tier && (
                                <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wide text-primary/80">
                                  {note.tier}
                                </span>
                              )}
                              {note.description && (
                                <span className="mt-0.5 line-clamp-2 block text-xs text-muted-foreground">
                                  {note.description}
                                </span>
                              )}
                            </span>
                            <ChevronRight
                              className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover/note:translate-x-0.5 group-hover/note:text-primary"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <ol className="space-y-3">
          {topics.map((topic, index) => (
            <TopicRow
              key={topic.slug}
              courseSlug={courseSlug}
              sectionSlug={sectionSlug}
              topic={topic}
              index={index}
              reloadStatic={Boolean(initialManifest)}
            />
          ))}
        </ol>
      )}
      <p className="mt-5 text-xs text-muted-foreground">
        {chapters
          ? "Open a topic to see its notes. Notes are free to read and work on phones, tablets and computers."
          : "Tap a topic to read the note. Notes are free to read and work on phones, tablets and computers."}
      </p>
    </div>
  );
}
