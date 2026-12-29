import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { ArrowUpRight, Check, ChevronDown, Clock, Flag, ListFilter, Search } from "lucide-react";

import {
  computeRoadGeometry,
  currentRoadmapReleaseId,
  filterRoadmapReleases,
  formatRoadmapDate,
  parseRoadmapHash,
  resolveRoadStopId,
  ROADMAP_ENTRIES,
  ROADMAP_RELEASES,
  ROADMAP_TAG_CLASSES,
  ROADMAP_TAG_LABELS,
  ROADMAP_TAGS,
  ROADMAP_UPDATED,
  roadmapCounts,
  roadmapStopState,
  type RoadGeometry,
  type RoadmapFilter,
  type RoadmapTag,
} from "@/lib/roadmap";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { SITE_NAME } from "@/lib/site";

const REPO_URL = "https://github.com/Albin-Prince/gradeboundaryexplorer";
const FILTERS: RoadmapFilter[] = ["all", ...ROADMAP_TAGS];
const CURRENT_STOP_ID = currentRoadmapReleaseId();
const PLANNED_STOP_COUNT = ROADMAP_RELEASES.filter(
  (release) => release.status === "planned",
).length;
const TOTAL_PARTS = ROADMAP_RELEASES.reduce((total, release) => total + release.partCount, 0);

type RoadStyle = CSSProperties & {
  "--road-top": string;
  "--road-length": string;
  "--road-fill": string;
};

const EMPTY_ROAD: RoadGeometry = { top: 0, length: 0, fill: 0 };

export const Route = createFileRoute("/roadmap")({
  head: () =>
    pageHead({
      title: "Roadmap: every change to Grade Explorer",
      description:
        "The public roadmap for Grade Explorer: milestones with grouped GCSE and A-level notes stops, and earlier releases from the first commit to now.",
      path: "/roadmap",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Roadmap", path: "/roadmap" },
      ]),
    }),
  component: RoadmapPage,
});

function filterLabel(filter: RoadmapFilter): string {
  return filter === "all" ? "All updates" : ROADMAP_TAG_LABELS[filter];
}

function updateLabel(count: number): string {
  return `${count} ${count === 1 ? "update" : "updates"}`;
}

function partNoun(subjectGroups: boolean | undefined, count: number): string {
  if (subjectGroups) return count === 1 ? "subject" : "subjects";
  return count === 1 ? "part" : "parts";
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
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

function RoadmapPage() {
  const [filter, setFilter] = useState<RoadmapFilter>("all");
  const [query, setQuery] = useState("");
  const [openReleases, setOpenReleases] = useState<Set<string>>(
    () => new Set(CURRENT_STOP_ID ? [CURRENT_STOP_ID] : []),
  );
  const [openParts, setOpenParts] = useState<Set<string>>(() => new Set());
  const [activeStopId, setActiveStopId] = useState<string | null>(CURRENT_STOP_ID);
  const [roadGeometry, setRoadGeometry] = useState<RoadGeometry>(EMPTY_ROAD);
  const roadRef = useRef<HTMLDivElement | null>(null);
  const scrollTimerRef = useRef<number | null>(null);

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
  const activeStop = useMemo(
    () => resolveRoadStopId(activeStopId, visibleReleases),
    [activeStopId, visibleReleases],
  );

  const scrollToId = useCallback((id: string) => {
    if (typeof window === "undefined") return;
    if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    const scroll = (allowRetry: boolean) => {
      const element = document.getElementById(id);
      if (!element) {
        if (allowRetry) {
          scrollTimerRef.current = window.setTimeout(() => scroll(false), 140);
        } else {
          scrollTimerRef.current = null;
        }
        return;
      }
      scrollTimerRef.current = null;
      element.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    };
    scrollTimerRef.current = window.setTimeout(() => scroll(true), 110);
  }, []);

  useEffect(
    () => () => {
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    },
    [],
  );

  const measureRoad = useCallback(() => {
    const road = roadRef.current;
    if (!road || visibleReleases.length === 0) {
      setRoadGeometry((previous) =>
        previous.top === 0 && previous.length === 0 && previous.fill === 0 ? previous : EMPTY_ROAD,
      );
      return;
    }
    const firstId = visibleReleases[0].id;
    const lastId = visibleReleases[visibleReleases.length - 1].id;
    const firstNode = road.querySelector<HTMLElement>(`[data-road-node="${firstId}"]`);
    const lastNode = road.querySelector<HTMLElement>(`[data-road-node="${lastId}"]`);
    if (!firstNode || !lastNode) return;
    const roadRect = road.getBoundingClientRect();
    const centerFor = (node: HTMLElement) => {
      const rect = node.getBoundingClientRect();
      return rect.top - roadRect.top + rect.height / 2;
    };
    const activeNode = activeStop
      ? road.querySelector<HTMLElement>(`[data-road-node="${activeStop}"]`)
      : null;
    const next = computeRoadGeometry({
      firstCenter: centerFor(firstNode),
      lastCenter: centerFor(lastNode),
      activeCenter: activeNode ? centerFor(activeNode) : null,
      single: firstId === lastId,
    });
    setRoadGeometry((previous) =>
      previous.top === next.top && previous.length === next.length && previous.fill === next.fill
        ? previous
        : next,
    );
  }, [activeStop, visibleReleases]);

  useEffect(() => {
    measureRoad();
    const timer = window.setTimeout(measureRoad, 180);
    return () => window.clearTimeout(timer);
  }, [measureRoad, openReleases, openParts]);

  useEffect(() => {
    const road = roadRef.current;
    if (!road) return;
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measureRoad()) : null;
    observer?.observe(road);
    window.addEventListener("resize", measureRoad);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measureRoad);
    };
  }, [measureRoad, visibleReleases.length]);

  const applySearchAndFilter = useCallback((nextFilter: RoadmapFilter, nextQuery: string) => {
    setFilter(nextFilter);
    setQuery(nextQuery);
    const active = nextFilter !== "all" || nextQuery.trim().length > 0;
    if (!active) {
      setOpenReleases(new Set(CURRENT_STOP_ID ? [CURRENT_STOP_ID] : []));
      setOpenParts(new Set());
      setActiveStopId(CURRENT_STOP_ID);
      return;
    }
    const matches = filterRoadmapReleases(ROADMAP_RELEASES, nextFilter, nextQuery);
    setOpenReleases(new Set(matches.map((release) => release.id)));
    setOpenParts(new Set(matches.flatMap((release) => release.parts.map((part) => part.id))));
    setActiveStopId(resolveRoadStopId(null, matches));
  }, []);

  const openAnchor = useCallback(
    (hash: string) => {
      const target = parseRoadmapHash(hash);
      if (!target) return false;
      setFilter("all");
      setQuery("");
      setOpenReleases(new Set([target.releaseId]));
      setOpenParts(new Set(target.partId ? [target.partId] : []));
      setActiveStopId(target.releaseId);
      scrollToId(target.partId ?? target.releaseId);
      return true;
    },
    [scrollToId],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleHashChange = () => {
      openAnchor(window.location.hash);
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
    openAnchor(hash);
  };

  const toggleRelease = (releaseId: string) => {
    const willOpen = !openReleases.has(releaseId);
    setActiveStopId(releaseId);
    setOpenReleases((previous) => {
      const next = new Set(previous);
      if (next.has(releaseId)) next.delete(releaseId);
      else next.add(releaseId);
      return next;
    });
    if (willOpen) scrollToId(releaseId);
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
    setActiveStopId(resolveRoadStopId(null, visibleReleases));
  };

  const collapseAll = () => {
    setOpenReleases(new Set());
    setOpenParts(new Set());
    setActiveStopId(resolveRoadStopId(null, visibleReleases));
  };

  const roadProgress =
    roadGeometry.length > 0 ? Math.round((roadGeometry.fill / roadGeometry.length) * 100) : 0;
  const roadStyle: RoadStyle = {
    "--road-top": `${roadGeometry.top}px`,
    "--road-length": `${roadGeometry.length}px`,
    "--road-fill": `${roadGeometry.fill}px`,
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
            Follow the road through every milestone in Grade Explorer, from the first build at the
            top to the current point at the bottom. GCSE and A-level notes are grouped into stops:
            open a stop to see its subjects, then open a subject to see its boards and notes.
            A-level notes add chapters and expandable topics. The site stays free, with no paywall
            and no ads.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            {ROADMAP_RELEASES.length} stops · {TOTAL_PARTS} subjects and parts ·{" "}
            {ROADMAP_ENTRIES.length} updates · last updated {formatRoadmapDate(ROADMAP_UPDATED)}
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <section aria-label="Roadmap controls" className="card-panel p-4 sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <label className="relative block min-w-0 flex-1">
              <span className="sr-only">Search roadmap stops, subjects, boards and fixes</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => applySearchAndFilter(filter, event.target.value)}
                placeholder="Search stops, subjects, boards and fixes"
                className="min-h-10 w-full rounded-full border border-border bg-background py-2 pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50"
                data-roadmap-search
              />
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="min-h-9 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-violet-400 hover:text-foreground"
              >
                Expand all
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="min-h-9 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-violet-400 hover:text-foreground"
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
                      ? "border-violet-700 bg-violet-700 text-white"
                      : "border-border bg-card text-muted-foreground hover:border-violet-400 hover:text-foreground"
                  }`}
                >
                  {filterLabel(item)}
                  <span
                    className={`ml-1.5 text-xs ${active ? "text-violet-100" : "text-muted-foreground"}`}
                  >
                    {counts[item]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">
            {isFiltering ? (
              visibleEntryCount === 0 && visibleReleases.length > 0 ? (
                <>
                  Showing{" "}
                  <span className="font-semibold text-foreground">{visibleReleases.length}</span>{" "}
                  {visibleReleases.length === 1 ? "stop" : "stops"} for “{query.trim()}”. No updates
                  yet; matching stops are open.
                </>
              ) : (
                <>
                  Showing <span className="font-semibold text-foreground">{visibleEntryCount}</span>{" "}
                  {visibleEntryCount === 1 ? "update" : "updates"} in{" "}
                  <span className="font-semibold text-foreground">{visibleReleases.length}</span>{" "}
                  {visibleReleases.length === 1 ? "stop" : "stops"}
                  {filter === "all" ? "" : ` tagged ${ROADMAP_TAG_LABELS[filter]}`}
                  {query.trim() ? ` for “${query.trim()}”` : ""}. Matching stops and parts are open.
                </>
              )
            ) : (
              <>
                Showing all{" "}
                <span className="font-semibold text-foreground">{ROADMAP_RELEASES.length}</span>{" "}
                stops on the road, oldest first ({ROADMAP_RELEASES.length - PLANNED_STOP_COUNT}{" "}
                shipped{PLANNED_STOP_COUNT ? `, ${PLANNED_STOP_COUNT} planned` : ""}). Open a notes
                stop to see its subjects, then open a subject to see its boards and notes.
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
              className="mt-4 inline-flex min-h-9 items-center rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-violet-400"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <details className="card-panel mt-6 p-4 sm:p-5">
              <summary className="cursor-pointer text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50">
                Road map as a text list
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                The visual road runs oldest first from the first build to the current point and
                planned stops. The same stops and statuses are listed here.
              </p>
              <ol className="mt-3 space-y-2 text-sm leading-relaxed text-foreground">
                {visibleReleases.map((release) => {
                  const state = roadmapStopState(release.id, ROADMAP_RELEASES);
                  const status =
                    state === "current"
                      ? "Current point"
                      : state === "planned"
                        ? "Planned, not started yet"
                        : "Done";
                  return (
                    <li key={`text-${release.id}`}>
                      <span className="font-semibold">
                        {release.version} · {release.title}
                      </span>{" "}
                      <span className="text-muted-foreground">
                        — {status}
                        {state === "planned" ? "" : ` · ${formatRoadmapDate(release.date)}`} ·{" "}
                        {release.partCount} {partNoun(release.subjectGroups, release.partCount)} ·{" "}
                        {updateLabel(release.entryCount)}. {release.summary}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </details>
            <div
              ref={roadRef}
              className="roadmap-road mt-6"
              style={roadStyle}
              data-roadmap-timeline
              data-roadmap-road
              data-road-active-stop={activeStop ?? undefined}
              data-road-progress={roadProgress}
            >
              <div className="roadmap-rail" aria-hidden="true">
                <div className="roadmap-rail-fill" />
              </div>
              <ol className="roadmap-stops" aria-label="Roadmap stops, oldest first">
                {visibleReleases.map((release) => {
                  const isOpen = openReleases.has(release.id);
                  const isActive = activeStop === release.id;
                  const state = roadmapStopState(release.id, ROADMAP_RELEASES);
                  const isCurrent = state === "current";
                  const isPlanned = state === "planned";
                  const partsId = `parts-${release.id}`;
                  return (
                    <li
                      key={release.id}
                      className={`roadmap-stop ${
                        isCurrent
                          ? "roadmap-stop--current"
                          : isPlanned
                            ? "roadmap-stop--planned"
                            : "roadmap-stop--done"
                      } ${isActive ? "roadmap-stop--active" : ""}`}
                      data-roadmap-stop="true"
                      data-roadmap-state={state}
                      data-roadmap-active={isActive ? "true" : undefined}
                      aria-current={isActive ? "step" : undefined}
                    >
                      <span
                        className="roadmap-stop-node"
                        data-road-node={release.id}
                        aria-hidden="true"
                      >
                        {isCurrent ? <Flag /> : isPlanned ? <Clock /> : <Check />}
                      </span>
                      <article
                        id={release.id}
                        data-roadmap-version={release.version}
                        data-roadmap-open={isOpen ? "true" : "false"}
                        className={`roadmap-sign ${
                          isCurrent
                            ? "roadmap-sign--current"
                            : isPlanned
                              ? "roadmap-sign--planned"
                              : "roadmap-sign--done"
                        } ${isOpen ? "roadmap-sign--open" : ""} ${
                          isActive ? "roadmap-sign--active" : ""
                        }`}
                      >
                        <div className="roadmap-sign-head">
                          <div className="roadmap-sign-main">
                            <div className="roadmap-sign-topline">
                              <span className="roadmap-version-badge">{release.version}</span>
                              {isCurrent ? (
                                <span className="roadmap-status roadmap-status--current">
                                  <Flag aria-hidden="true" />
                                  Current point
                                </span>
                              ) : isPlanned ? (
                                <span className="roadmap-status roadmap-status--planned">
                                  <Clock aria-hidden="true" />
                                  Not started yet
                                </span>
                              ) : (
                                <span className="roadmap-status roadmap-status--done">
                                  <Check aria-hidden="true" />
                                  Done
                                </span>
                              )}
                            </div>
                            <h2 className="roadmap-sign-title">
                              <button
                                type="button"
                                onClick={() => toggleRelease(release.id)}
                                aria-expanded={isOpen}
                                aria-controls={isOpen ? partsId : undefined}
                                className="roadmap-stop-toggle"
                              >
                                <span className="sr-only">Stop {release.version}: </span>
                                {release.title}
                              </button>
                            </h2>
                            <p className="roadmap-sign-meta">
                              {isPlanned ? (
                                <>
                                  <span>Planned stop</span>
                                  <span aria-hidden="true">·</span>
                                  <span>Not started yet</span>
                                </>
                              ) : (
                                <>
                                  <time dateTime={release.date}>
                                    {formatRoadmapDate(release.date)}
                                  </time>
                                  <span aria-hidden="true">·</span>
                                  <span>
                                    {release.partCount}{" "}
                                    {partNoun(release.subjectGroups, release.partCount)}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{updateLabel(release.entryCount)}</span>
                                </>
                              )}
                            </p>
                            <p className="roadmap-sign-summary">{release.summary}</p>
                          </div>
                          <div className="roadmap-sign-controls">
                            <ChevronDown
                              className={`roadmap-chevron ${isOpen ? "roadmap-chevron--open" : ""}`}
                              aria-hidden="true"
                            />
                            <a
                              href={`#${release.id}`}
                              onClick={(event) => handleAnchorClick(event, release.id)}
                              aria-label={`Link to stop ${release.version}`}
                              title={`Link to #${release.id}`}
                              className="roadmap-anchor pressable"
                            >
                              #
                            </a>
                          </div>
                        </div>

                        {isOpen && (
                          <div id={partsId} className="roadmap-parts">
                            {isPlanned ? (
                              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm leading-relaxed text-muted-foreground">
                                <p className="font-semibold text-foreground">
                                  {release.title} are planned but not started yet.
                                </p>
                                <p className="mt-1">
                                  Subject sets, boards and notes will appear here when this stop
                                  starts.
                                </p>
                              </div>
                            ) : (
                              <ol className="space-y-3">
                                {release.parts.map((part) => {
                                  const partOpen = openParts.has(part.id);
                                  const entriesId = `entries-${part.id}`;
                                  return (
                                    <li
                                      key={part.id}
                                      id={part.id}
                                      data-roadmap-part={part.number}
                                      className="scroll-mt-28 overflow-hidden rounded-xl border border-border bg-card"
                                    >
                                      <div className="relative flex items-start gap-2 p-3 sm:gap-3 sm:p-4">
                                        <span className="font-mono-num mt-0.5 shrink-0 rounded-md border border-violet-200 bg-violet-50 px-2 py-0.5 text-xs font-semibold text-violet-900">
                                          {part.number}
                                        </span>
                                        <div className="min-w-0 flex-1">
                                          <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-[15px]">
                                            <button
                                              type="button"
                                              onClick={() => togglePart(part.id)}
                                              aria-expanded={partOpen}
                                              aria-controls={partOpen ? entriesId : undefined}
                                              className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-violet-500/50"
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
                                          className={`roadmap-part-chevron mt-0.5 h-4 w-4 shrink-0 text-violet-600 transition-transform ${
                                            partOpen ? "rotate-180" : ""
                                          }`}
                                          aria-hidden="true"
                                        />
                                        <a
                                          href={`#${part.id}`}
                                          onClick={(event) => handleAnchorClick(event, part.id)}
                                          aria-label={`Link to ${release.subjectGroups ? "subject" : "part"} ${part.number}`}
                                          title={`Link to #${part.id}`}
                                          className="pressable font-mono-num relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-sm text-muted-foreground transition-colors hover:border-violet-300 hover:text-violet-700"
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
                                                          <span className="sr-only">
                                                            commit on GitHub
                                                          </span>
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
                            )}
                          </div>
                        )}
                      </article>
                    </li>
                  );
                })}
              </ol>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
