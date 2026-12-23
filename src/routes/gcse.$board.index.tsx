import { useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";

import { DATA, type SubjectData } from "@/lib/grade-utils";
import PAPER_COUNTS from "@/data/paper-counts.json";
import { isPaperOnly, listBoards, listSubjects, resolveBoard, subjectLabel } from "@/lib/catalog";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";
import { SITE_URL } from "@/lib/site";

const SITE = SITE_URL;
const COUNTS = PAPER_COUNTS as Record<string, number>;

export const Route = createFileRoute("/gcse/$board/")({
  loader: ({ params }) => {
    const board = resolveBoard(params.board);
    if (!board) throw notFound();
    return { board, subjects: listSubjects(board) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "GCSE grade boundaries | Grade Explorer" }] };
    const { board, subjects } = loaderData;
    const title = `${board} GCSE grade boundaries — every subject | Grade Explorer`;
    const description = `${board} GCSE grade boundaries for ${subjects.length} subjects, every published series, plus a mark-to-grade calculator for each.`;
    const url = `${SITE}/gcse/${boardSlug(board)}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: BoardPage,
});

/** Distinct series and the latest one across every tier of a subject. */
function summarise(data: SubjectData): { series: number; latest: number | null } {
  const years = new Set<number>();
  for (const tier of data.tiers ?? []) {
    for (const year of Object.keys(data.years?.[tier] ?? {})) years.add(Number(year));
  }
  const sorted = [...years].filter(Number.isFinite).sort((a, b) => a - b);
  return { series: sorted.length, latest: sorted.length > 0 ? sorted[sorted.length - 1] : null };
}

function BoardPage() {
  const { board, subjects } = Route.useLoaderData();
  const others = listBoards().filter((name) => name !== board);
  const data = DATA.GCSE[board] ?? {};
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return subjects;
    return subjects.filter((subject) => {
      const label = subjectLabel(board, subject);
      return label.toLowerCase().includes(needle) || subject.toLowerCase().includes(needle);
    });
  }, [board, query, subjects]);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/gcse" className="hover:text-primary">
              GCSE
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{board}</span>
          </nav>

          <div className="mt-4">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {board} GCSE grade boundaries
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {subjects.length} subjects · boundaries for every series {board} published
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="section-title">All {board} subjects</h2>
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a subject…"
              aria-label="Filter subjects"
              className="w-full rounded-full border border-input bg-card py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
            No {board} subject matches “{query}”.
          </p>
        ) : (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((subject) => {
              const info = data[subject] ? summarise(data[subject]) : { series: 0, latest: null };
              const label = subjectLabel(board, subject);
              return (
                <li key={subject}>
                  <Link
                    to="/gcse/$board/$subject"
                    params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                    search={{ tier: undefined, option: undefined }}
                    className="group flex h-full items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-colors hover:border-primary/40 hover:bg-accent"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-snug">{label}</span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {info.series > 0
                          ? `${info.series} series · latest ${info.latest}`
                          : isPaperOnly(board, subject)
                            ? `Past papers only${(COUNTS[`${board}|${subject}`] ?? 0) > 0 ? ` · ${COUNTS[`${board}|${subject}`]} docs` : ""}`
                            : "No published series"}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <section className="card-panel mt-10 flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h2 className="text-lg font-extrabold">Other boards</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Compare the same subject across AQA, Edexcel and OCR.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {others.map((name) => (
              <Link
                key={name}
                to="/gcse/$board"
                params={{ board: boardSlug(name) }}
                className="btn btn-outline btn-sm"
              >
                {name}
              </Link>
            ))}
            <Link to="/explorer" className="btn btn-outline btn-sm">
              Compare boundaries
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
