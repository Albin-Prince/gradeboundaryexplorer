import { useMemo, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";

import PAPER_COUNTS from "@/data/paper-counts.json";
import { boardTheme } from "@/lib/board-theme";
import { DATA, type SubjectData } from "@/lib/grade-utils";
import { isPaperOnly, listBoards, listSubjects, resolveBoard, subjectLabel } from "@/lib/catalog";
import { breadcrumbJsonLd, gcseBoardMeta, pageHead } from "@/lib/seo";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

const COUNTS = PAPER_COUNTS as Record<string, number>;

export const Route = createFileRoute("/gcse/$board/")({
  loader: ({ params }) => {
    const board = resolveBoard(params.board);
    if (!board) throw notFound();
    return { board, subjects: listSubjects(board) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return pageHead({
        title: "GCSE grade boundaries by board and subject",
        description:
          "Browse AQA, Edexcel and OCR GCSE grade boundaries by board and subject, with every published series and a free mark-to-grade calculator.",
        path: "/gcse",
        jsonLd: breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "GCSE", path: "/gcse" },
        ]),
      });
    }
    const { board, subjects } = loaderData;
    const meta = gcseBoardMeta(board, subjects.length);
    return pageHead({
      ...meta,
      path: `/gcse/${boardSlug(board)}`,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "GCSE", path: "/gcse" },
        { name: board, path: `/gcse/${boardSlug(board)}` },
      ]),
    });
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
  const theme = boardTheme(board);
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
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/gcse/" className="hover:text-primary">
              GCSE
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{board}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}>
              {board}
            </span>
            <span className="text-xs text-muted-foreground">{theme.fullName}</span>
          </div>

          <h1 className="mt-2">{board} GCSE grade boundaries</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="font-mono-num font-medium text-foreground">{subjects.length}</span>{" "}
            subjects · published boundaries, mark calculators, and linked paper archives
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <h2 className="section-title">All {board} subjects</h2>
          <div className="relative w-full sm:w-80">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Filter ${subjects.length} ${board} subjects…`}
              aria-label="Filter subjects"
              className="w-full rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="mt-6 rounded-md border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
            No {board} subject matches “{query}”.
          </p>
        ) : (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((subject) => {
              const info = data[subject] ? summarise(data[subject]) : { series: 0, latest: null };
              const label = subjectLabel(board, subject);
              const papers = COUNTS[`${board}|${subject}`] ?? 0;
              return (
                <li key={subject}>
                  <Link
                    to="/gcse/$board/$subject/"
                    params={{ board: boardSlug(board), subject: subjectSlug(subject) }}
                    search={{ tier: undefined, option: undefined }}
                    className="card-panel card-hover group flex h-full items-center justify-between gap-3 px-4 py-3.5"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-snug text-foreground group-hover:text-primary">
                        {label}
                      </span>
                      <span className="font-mono-num mt-1 block text-xs text-muted-foreground">
                        {info.series > 0
                          ? `${info.series} series · latest ${info.latest}`
                          : isPaperOnly(board, subject)
                            ? "Past papers only"
                            : "No published series"}
                        {papers > 0 ? ` · ${papers} docs` : ""}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <section className="card-panel mt-10 flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <h2 className="font-serif-display text-lg font-semibold">Other awarding bodies</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Switch board or compare the same specification side by side.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {others.map((name) => (
              <Link
                key={name}
                to="/gcse/$board/"
                params={{ board: boardSlug(name) }}
                className="btn btn-outline btn-sm"
              >
                {name}
              </Link>
            ))}
            <Link to="/explorer/" className="btn btn-primary btn-sm">
              Compare boundaries
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
