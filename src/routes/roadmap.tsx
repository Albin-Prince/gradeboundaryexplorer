import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ListFilter } from "lucide-react";

import {
  filterRoadmapEntries,
  formatRoadmapDate,
  groupRoadmapByDate,
  ROADMAP_ENTRIES,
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

export const Route = createFileRoute("/roadmap")({
  head: () =>
    pageHead({
      title: `Roadmap — every change to Grade Explorer | ${SITE_NAME}`,
      description:
        "The public roadmap for Grade Explorer: every feature, data rebuild, fix, deploy, database change and set of revision notes from the first commit to now.",
      path: "/roadmap",
    }),
  component: RoadmapPage,
});

const FILTERS: RoadmapFilter[] = ["all", ...ROADMAP_TAGS];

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

function RoadmapPage() {
  const [filter, setFilter] = useState<RoadmapFilter>("all");
  const counts = roadmapCounts();
  const visible = filterRoadmapEntries(filter);
  const groups = groupRoadmapByDate(visible);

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
            Every change to Grade Explorer, from the first commit to today: new features, grade
            boundary and past-paper data, fixes, deploys, database changes and revision notes. The
            site stays free, with no paywall and no ads.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            {ROADMAP_ENTRIES.length} updates · last updated {formatRoadmapDate(ROADMAP_UPDATED)}
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
        <div
          className="flex flex-wrap items-center gap-2"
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
                onClick={() => setFilter(item)}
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
          Showing <span className="font-semibold text-foreground">{visible.length}</span>{" "}
          {visible.length === 1 ? "update" : "updates"}
          {filter === "all" ? "" : ` tagged ${ROADMAP_TAG_LABELS[filter]}`}.
        </p>

        <div className="mt-6 space-y-8">
          {groups.map((group) => (
            <section key={group.date} aria-labelledby={`roadmap-${group.date}`}>
              <div className="flex items-center gap-3">
                <h2
                  id={`roadmap-${group.date}`}
                  className="font-serif-display shrink-0 text-xl font-semibold text-foreground"
                >
                  {formatRoadmapDate(group.date)}
                </h2>
                <span className="h-px flex-1 bg-border" aria-hidden="true" />
              </div>
              <ol className="mt-4 space-y-3">
                {group.entries.map((entry, index) => (
                  <li
                    key={`${entry.date}-${entry.title}-${index}`}
                    className="card-panel p-4 sm:p-5"
                    data-roadmap-tag={entry.tag}
                  >
                    <article className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <TagBadge tag={entry.tag} />
                        <h3 className="text-base font-semibold leading-snug text-foreground">
                          {entry.title}
                        </h3>
                      </div>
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
                              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                              <span className="sr-only">commit on GitHub</span>
                            </a>
                          ))}
                        </p>
                      )}
                    </article>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
