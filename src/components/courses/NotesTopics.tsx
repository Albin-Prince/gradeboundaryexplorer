import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { BookOpen, ChevronRight, RefreshCw, Search, X } from "lucide-react";
import { groupNoteTopics, type NoteChapter, type NoteTopic } from "@/lib/notes";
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

function matchesQuery(query: string, ...values: (string | undefined)[]): boolean {
  if (!query) return true;
  const haystack = values.filter(Boolean).join(" ").toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((term) => haystack.includes(term));
}

function NoteLink({
  courseSlug,
  sectionSlug,
  note,
  reloadStatic,
}: {
  courseSlug: string;
  sectionSlug: string;
  note: NoteTopic;
  reloadStatic: boolean;
}) {
  return (
    <li>
      <Link
        to="/courses/$slug/$section/$topic/"
        params={{
          slug: courseSlug,
          section: sectionSlug,
          topic: note.slug,
        }}
        reloadDocument={reloadStatic}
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

function filterChapters(chapters: NoteChapter[], query: string): NoteChapter[] {
  if (!query) return chapters;
  const out: NoteChapter[] = [];
  for (const chapter of chapters) {
    const chapterMatches = matchesQuery(query, chapter.code, chapter.title);
    const topics = chapter.topics
      .map((group) => {
        const groupMatches =
          chapterMatches || matchesQuery(query, group.code, group.title, chapter.title);
        const notes = groupMatches
          ? group.notes
          : group.notes.filter((note) =>
              matchesQuery(
                query,
                note.specCode,
                note.title,
                note.tier,
                note.description,
                note.topicTitle,
                note.chapterTitle,
              ),
            );
        return notes.length ? { ...group, notes } : null;
      })
      .filter((group): group is NoteChapter["topics"][number] => Boolean(group));
    if (topics.length) {
      out.push({
        ...chapter,
        topics,
        noteCount: topics.reduce((total, group) => total + group.notes.length, 0),
      });
    }
  }
  return out;
}

export function NotesTopics({
  courseSlug,
  sectionSlug,
  courseTitle,
  sectionTitle,
  repoPath,
}: NotesTopicsProps) {
  const [query, setQuery] = useState("");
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
  // The static list page embeds a snapshot of the manifest at build time. Show
  // it at once as the fallback, then refetch the live manifest through
  // /api/notes so a new gbe-notes commit appears without a rebuild. The runtime
  // copy wins when it arrives.
  const queryResult = useQuery({
    ...options,
    ...(initialManifest ? { initialData: initialManifest, initialDataUpdatedAt: 0 } : {}),
    enabled: Boolean(repoPath) && typeof window !== "undefined",
  });

  const manifest = queryResult.data ?? initialManifest;
  const topics = useMemo(() => manifest?.topics ?? [], [manifest]);
  const allChapters = useMemo(() => groupNoteTopics(topics), [topics]);
  const trimmedQuery = query.trim();
  const chapters = useMemo(
    () => (allChapters ? filterChapters(allChapters, trimmedQuery) : null),
    [allChapters, trimmedQuery],
  );
  const matchedNotes = useMemo(() => {
    if (!trimmedQuery) return topics;
    return topics.filter((topic) =>
      matchesQuery(
        trimmedQuery,
        topic.specCode,
        topic.title,
        topic.tier,
        topic.description,
        topic.topicTitle,
        topic.chapterTitle,
      ),
    );
  }, [topics, trimmedQuery]);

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

  if (queryResult.isLoading) {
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

  if (queryResult.isError && !manifest) {
    return (
      <ErrorPanel
        message={notesErrorMessage(queryResult.error)}
        onRetry={() => void queryResult.refetch()}
        retrying={queryResult.isFetching}
      />
    );
  }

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

  const reloadStatic = Boolean(initialManifest);
  const boardLabel = [manifest?.board, manifest?.qualification, manifest?.subject]
    .filter(Boolean)
    .join(" · ");
  const visibleNotes = chapters
    ? chapters.reduce((total, chapter) => total + chapter.noteCount, 0)
    : matchedNotes.length;
  const nothingMatches = trimmedQuery !== "" && visibleNotes === 0;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p>
          <span className="font-semibold text-foreground">{topics.length}</span>{" "}
          {chapters
            ? topics.length === 1
              ? "note"
              : "notes"
            : topics.length === 1
              ? "topic"
              : "topics"}{" "}
          {chapters ? "across" : "in"}{" "}
          {chapters
            ? `${allChapters?.length ?? 0} ${allChapters?.length === 1 ? "chapter" : "chapters"} in `
            : ""}
          {sectionTitle}
          {boardLabel ? <span> · {boardLabel}</span> : null}
        </p>
        {manifest?.spec && <span className="chip font-mono-num">Spec {manifest.spec}</span>}
      </div>

      <div className="card-panel mb-5 p-3 sm:p-4">
        <label
          htmlFor="notes-search"
          className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
        >
          Search this course
        </label>
        <div className="relative mt-1.5">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="notes-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics or spec codes, e.g. 4.1 or energy"
            autoComplete="off"
            className="h-11 w-full rounded-lg border border-violet-200 bg-white pl-9 pr-10 text-sm text-foreground shadow-sm placeholder:text-muted-foreground focus:border-violet-500"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-1.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-violet-50 hover:text-violet-900"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <p aria-live="polite" className="mt-2 text-xs text-muted-foreground">
          {trimmedQuery ? (
            <>
              <span className="font-semibold text-foreground">{visibleNotes}</span> of{" "}
              {topics.length} notes match “{trimmedQuery}”
            </>
          ) : (
            "Filter the notes in this course by word, topic or spec code."
          )}
        </p>
      </div>

      {nothingMatches ? (
        <div className="card-panel p-6 text-center">
          <h2 className="font-serif-display text-xl font-semibold text-foreground">
            No notes match that search
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
            Try a different word or spec code, or clear the search to see all {topics.length} notes.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-sm mt-4"
            onClick={() => setQuery("")}
          >
            Clear search
          </button>
        </div>
      ) : chapters ? (
        <div className="space-y-5">
          {!trimmedQuery && allChapters && allChapters.length > 1 ? (
            <nav aria-label="Chapters in this course" className="card-panel p-3 sm:p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Jump to a chapter
              </p>
              <ul className="mt-2 flex list-none flex-wrap gap-1.5 p-0">
                {allChapters.map((chapter, index) => (
                  <li key={`${chapter.code}-${chapter.title}-${index}`}>
                    <a
                      href={`#chapter-${index + 1}`}
                      className="chip min-h-8 border-violet-200 bg-white text-[12.5px] font-semibold text-violet-900 hover:border-violet-400 hover:bg-violet-50"
                    >
                      {chapter.code ? `${chapter.code} ` : ""}
                      {chapter.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
          {chapters.map((chapter) => {
            const chapterIndex = allChapters
              ? allChapters.findIndex(
                  (item) => item.code === chapter.code && item.title === chapter.title,
                )
              : -1;
            const anchor = `chapter-${chapterIndex + 1}`;
            return (
              <section
                key={`${chapter.code}-${chapter.title}`}
                id={anchor}
                aria-label={`${chapter.code ? chapter.code + " " : ""}${chapter.title}`}
                className="card-panel scroll-mt-24 overflow-hidden"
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
                      open={trimmedQuery ? true : undefined}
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
                          <NoteLink
                            key={note.slug}
                            courseSlug={courseSlug}
                            sectionSlug={sectionSlug}
                            note={note}
                            reloadStatic={reloadStatic}
                          />
                        ))}
                      </ul>
                    </details>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <ol className="space-y-3">
          {matchedNotes.map((topic, index) => (
            <TopicRow
              key={topic.slug}
              courseSlug={courseSlug}
              sectionSlug={sectionSlug}
              topic={topic}
              index={index}
              reloadStatic={reloadStatic}
            />
          ))}
        </ol>
      )}
      <p className="mt-5 text-xs text-muted-foreground">
        {chapters && !nothingMatches
          ? "Open a topic to see its notes. Notes are free to read and work on phones, tablets and computers."
          : "Tap a topic to read the note. Notes are free to read and work on phones, tablets and computers."}
      </p>
    </div>
  );
}
