import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState, type MouseEvent } from "react";
import { ArrowUpRight, ChevronDown, ListFilter, Search } from "lucide-react";

import {
  defaultOpenReleaseId,
  filterRoadmapReleases,
  formatRoadmapDate,
  parseRoadmapHash,
  ROADMAP_ENTRIES,
  ROADMAP_RELEASES,
  ROADMAP_TAG_CLASSES,
  ROADMAP_TAG_LABELS,
  ROADMAP_TAGS,
  ROADMAP_UPDATED,
  roadmapCounts,
  type RoadmapFilter,
  type RoadmapTag,
} from "@/lib/roadmap";
import { pageHead } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

const REPO_URL = "https://github.com/Albin-Prince/gradeboundaryexplorer";
const FILTERS: RoadmapFilter[] = ["all", ...ROADMAP_TAGS];
const NEWEST_RELEASE_ID = defaultOpenReleaseId();
const TOTAL_PARTS = ROADMAP_RELEASES.reduce((total, release) => total + release.partCount, 0);

export const Route = createFileRoute("/roadmap")({
  head: () =>
    pageHead({
      title: `Roadmap — every change to Grade Explorer | ${SITE_NAME}`,
      description:
        "The public roadmap for Grade Explorer: release milestones and numbered parts covering features, grade boundary data, past-paper libraries, study tools and revision notes from the first commit to now.",
      path: "/roadmap",
    }),
  component: RoadmapPage,
});

function filterLabel(filter: RoadmapFilter): string {
  return filter === "all" ? "All updates" : ROADMAP_TAG_LABELS[filter];
}

function TagBadge({ tag }: { tag: RoadmapTag }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${ROADMAP_TAG_CLASSES[tag]}`}
    >
      {ROADMAP_TAG_LABELS[tag]}
    </span>
  );
}

function updateLabel(count: number): string {
  return `${count} ${count === 1 ? "update" : "updates"}`;
}

function RoadmapPage() {
  const [filter, setFilter] = useState<RoadmapFilter>("all");
  const [query, setQuery] = useState("");
  const [openReleases, setOpenReleases] = useState<Set<string>>(
    () => new Set(NEWEST_RELEASE_ID ? [NEWEST_RELEASE_ID] : []),
  );
  const [openParts, setOpenParts] = useState<Set<string>>(() => new Set());

  const counts = roadmapCounts();
  const visibleReleases = useMemo(
    () => filterRoadmapReleases(ROADMAP_RELEASES, filter, query),
    [filter, query],
  );
  const isFiltering = filter !== "all" || query.trim().length > 0;
  const visibleEntryCount = visibleReleases.reduce(
    (total, release) => total + release.entryCount,
    0,
  );

  const applySearchAndFilter = useCallback((nextFilter: RoadmapFilter, nextQuery: string) => {
    setFilter(nextFilter);
    setQuery(nextQuery);
    const active = nextFilter !== "all" || nextQuery.trim().length > 0;
    if (!active) {
      setOpenReleases(new Set(NEWEST_RELEASE_ID ? [NEWEST_RELEASE_ID] : []));
      setOpenParts(new Set());
      return;
    }
    const matches = filterRoadmapReleases(ROADMAP_RELEASES, nextFilter, nextQuery);
    setOpenReleases(
      new Set([
        ...(NEWEST_RELEASE_ID ? [NEWEST_RELEASE_ID] : []),
        ...matches.map((release) => release.id),
      ]),
    );
    setOpenParts(new Set(matches.flatMap((release) => release.parts.map((part) => part.id))));
  }, []);

  const openAnchor = useCallback((hash: string, scroll = true) => {
    const target = parseRoadmapHash(hash);
    if (!target) return false;
    setFilter("all");
    setQuery("");
    setOpenReleases(new Set([...(NEWEST_RELEASE_ID ? [NEWEST_RELEASE_ID] : []), target.releaseId]));
    setOpenParts(new Set(target.partId ? [target.partId] : []));
    if (scroll && typeof window !== "undefined") {
      window.setTimeout(() => {
        const element = document.getElementById(target.partId ?? target.releaseId);
        if (!element) return;
        // Jump straight to the anchor even if the page's CSS prefers smooth scrolling.
        const root = document.documentElement;
        const previousBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        element.scrollIntoView({ block: "start" });
        root.style.scrollBehavior = previousBehavior;
      }, 80);
    }
    return true;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleHashChange = () => {
      openAnchor(window.location.hash, true);
    };
    if (window.location.hash) handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("popstate", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("popstate", handleHashChange);
    };
  }, [openAnchor]);

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const hash = `#${id}`;
    if (window.location.hash !== hash) {
      window.history.pushState(null, "", hash);
    }
    openAnchor(hash, true);
  };

  const toggleRelease = (id: string) => {
    setOpenReleases((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const togglePart = (id: string) => {
    setOpenParts((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    setOpenReleases(new Set(visibleReleases.map((release) => release.id)));
    setOpenParts(
      new Set(visibleReleases.flatMap((release) => release.parts.map((part) => part.id))),
    );
  };

  const collapseAll = () => {
    setOpenReleases(new Set());
    setOpenParts(new Set());
  };

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">Roadmap</span>
          </nav>
          <p className="eyebrow mt-4">Public roadmap</p>
          <h1 className="mt-3">Roadmap</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Every milestone in Grade Explorer, oldest first. Open a release to see its numbered
            parts, from the first build and board data to the latest revision notes. The site stays
            free, with no paywall and no ads.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            {ROADMAP_RELEASES.length} releases · {TOTAL_PARTS} parts · {ROADMAP_ENTRIES.length}{" "}
            updates · last updated {formatRoadmapDate(ROADMAP_UPDATED)}
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <section aria-label="Roadmap controls" className="card-panel p-4 sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <label className="relative block min-w-0 flex-1">
              <span className="sr-only">Search roadmap releases and parts</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => applySearchAndFilter(filter, event.target.value)}
                placeholder="Search releases, subjects, boards and fixes"
                className="min-h-10 w-full rounded-full border border-border bg-background py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card focus:outline-none"
                data-roadmap-search
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="min-h-9 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                Expand all
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="min-h-9 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                Collapse all
              </button>
            </div>
          </div>

          <div
            className="mt-4 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter roadmap updates by type"
          >
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <ListFilter className="h-4 w-4" aria-hidden="true" />
              Filter
            </span>
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => applySearchAndFilter(item, query)}
                  className={`min-h-9 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {filterLabel(item)}
                  <span className={`ml-1.5 text-xs ${active ? "opacity-80" : "opacity-65"}`}>
                    {counts[item]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
            {isFiltering ? (
              <>
                Showing <span className="font-semibold text-foreground">{visibleEntryCount}</span>{" "}
                {visibleEntryCount === 1 ? "update" : "updates"} in{" "}
                <span className="font-semibold text-foreground">{visibleReleases.length}</span>{" "}
                {visibleReleases.length === 1 ? "release" : "releases"}
                {filter === "all" ? "" : ` tagged ${ROADMAP_TAG_LABELS[filter]}`}
                {query.trim() ? ` for “${query.trim()}”` : ""}. Matching releases and parts are
                open.
              </>
            ) : (
              <>
                Showing all{" "}
                <span className="font-semibold text-foreground">{ROADMAP_RELEASES.length}</span>{" "}
                releases, oldest first. Open a release to see its parts, or open a part to see every
                update.
              </>
            )}
          </p>
        </section>

        {visibleReleases.length === 0 ? (
          <div className="card-panel mt-6 p-6 text-center">
            <p className="font-semibold text-foreground">No roadmap updates match your search.</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try a subject, board or update type, or clear the filters.
            </p>
            <button
              type="button"
              onClick={() => applySearchAndFilter("all", "")}
              className="mt-4 inline-flex min-h-9 items-center rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-primary/40"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4" data-roadmap-timeline>
            {visibleReleases.map((release) => {
              const isOpen = openReleases.has(release.id);
              const partsId = `parts-${release.id}`;
              return (
                <article
                  key={release.id}
                  id={release.id}
                  data-roadmap-version={release.version}
                  className="card-panel scroll-mt-28 overflow-hidden"
                >
                  <div className="relative flex items-start gap-2 p-4 sm:gap-3 sm:p-5">
                    <span className="font-mono-num inline-flex min-h-9 shrink-0 items-center rounded-lg border border-blue-200 bg-blue-50 px-2.5 text-sm font-semibold text-blue-900">
                      {release.version}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h2 className="font-serif-display text-lg font-semibold leading-snug text-foreground sm:text-xl">
                        <button
                          type="button"
                          onClick={() => toggleRelease(release.id)}
                          aria-expanded={isOpen}
                          aria-controls={isOpen ? partsId : undefined}
                          className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-primary/50"
                        >
                          {release.title}
                        </button>
                      </h2>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        <time dateTime={release.date}>{formatRoadmapDate(release.date)}</time>
                        <span aria-hidden="true">·</span>
                        <span>
                          {release.partCount} {release.partCount === 1 ? "part" : "parts"}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{updateLabel(release.entryCount)}</span>
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {release.summary}
                      </p>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                    <a
                      href={`#${release.id}`}
                      onClick={(event) => handleAnchorClick(event, release.id)}
                      aria-label={`Link to release ${release.version}`}
                      title={`Link to #${release.id}`}
                      className="font-mono-num relative z-10 mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      #
                    </a>
                  </div>

                  {isOpen && (
                    <div
                      id={partsId}
                      className="border-t border-border bg-background/60 p-4 sm:p-5"
                    >
                      <ol className="space-y-3">
                        {release.parts.map((part) => {
                          const partOpen = openParts.has(part.id);
                          const entriesId = `entries-${part.id}`;
                          return (
                            <li
                              key={part.id}
                              id={part.id}
                              data-roadmap-part={part.number}
                              className="scroll-mt-28 rounded-xl border border-border bg-card"
                            >
                              <div className="relative flex items-start gap-2 p-3 sm:gap-3 sm:p-4">
                                <span className="font-mono-num mt-0.5 shrink-0 rounded-md bg-muted px-2 py-0.5 text-xs font-semibold text-foreground">
                                  {part.number}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-[15px]">
                                    <button
                                      type="button"
                                      onClick={() => togglePart(part.id)}
                                      aria-expanded={partOpen}
                                      aria-controls={partOpen ? entriesId : undefined}
                                      className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-primary/50"
                                    >
                                      {part.title}
                                    </button>
                                  </h3>
                                  <p className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                    <span className="mr-1 text-xs text-muted-foreground">
                                      {updateLabel(part.entries.length)}
                                    </span>
                                    {part.tags.map((tag) => (
                                      <TagBadge key={tag} tag={tag} />
                                    ))}
                                  </p>
                                </div>
                                <ChevronDown
                                  className={`mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                                    partOpen ? "rotate-180" : ""
                                  }`}
                                  aria-hidden="true"
                                />
                                <a
                                  href={`#${part.id}`}
                                  onClick={(event) => handleAnchorClick(event, part.id)}
                                  aria-label={`Link to part ${part.number}`}
                                  title={`Link to #${part.id}`}
                                  className="font-mono-num relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                                >
                                  #
                                </a>
                              </div>

                              {partOpen && (
                                <div
                                  id={entriesId}
                                  className="border-t border-border px-3 pb-3 pt-3 sm:px-4 sm:pb-4"
                                >
                                  <ol className="space-y-3">
                                    {part.entries.map((entry, index) => (
                                      <li
                                        key={`${entry.date}-${entry.title}-${index}`}
                                        data-roadmap-tag={entry.tag}
                                        className="rounded-lg border border-border/80 bg-background/70 p-3 sm:p-4"
                                      >
                                        <article className="flex flex-col gap-2">
                                          <div className="flex flex-wrap items-center gap-2">
                                            <TagBadge tag={entry.tag} />
                                            <time
                                              dateTime={entry.date}
                                              className="text-xs text-muted-foreground"
                                            >
                                              {formatRoadmapDate(entry.date)}
                                            </time>
                                          </div>
                                          <h4 className="text-[15px] font-semibold leading-snug text-foreground">
                                            {entry.title}
                                          </h4>
                                          <p className="text-sm leading-relaxed text-muted-foreground">
                                            {entry.description}
                                          </p>
                                          {entry.commits && entry.commits.length > 0 && (
                                            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                                              {entry.commits.map((hash) => (
                                                <a
                                                  key={hash}
                                                  href={`${REPO_URL}/commit/${encodeURIComponent(hash)}`}
                                                  target="_blank"
                                                  rel="noreferrer"
                                                  className="font-mono-num inline-flex items-center gap-1 text-primary hover:underline"
                                                >
                                                  {hash.slice(0, 7)}
                                                  <ArrowUpRight
                                                    className="h-3 w-3"
                                                    aria-hidden="true"
                                                  />
                                                  <span className="sr-only">commit on GitHub</span>
                                                </a>
                                              ))}
                                            </p>
                                          )}
                                        </article>
                                      </li>
                                    ))}
                                  </ol>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
