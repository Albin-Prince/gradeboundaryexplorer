import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { DATA } from "@/lib/grade-utils";
import { boardSlug, listBoards, listSubjects } from "@/lib/subjects";
import { SITE_URL } from "@/lib/site";
import { GCSE_YEAR_RANGE } from "@/lib/gcse-years";

const TITLE = "GCSE grade boundaries by board and subject | Grade Explorer";
const DESCRIPTION =
  "Browse GCSE grade boundaries for AQA, Edexcel and OCR — every subject, every published June series, taken from the boards' official documents.";

export const Route = createFileRoute("/gcse/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/gcse` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/gcse` }],
  }),
  component: GcseBoardsPage,
});

/** First and last series a board published across all of its GCSE subjects. */
function seriesRange(board: string): { first: number; last: number } | null {
  const years = new Set<number>();
  for (const subject of listSubjects(board)) {
    // Paper-only subjects (Combined Science) have no boundary years to count.
    const data = DATA.GCSE[board]?.[subject];
    if (!data) continue;
    for (const tier of data.tiers ?? []) {
      for (const year of Object.keys(data.years?.[tier] ?? {})) years.add(Number(year));
    }
  }
  const sorted = [...years].filter(Number.isFinite).sort((a, b) => a - b);
  return sorted.length > 0 ? { first: sorted[0], last: sorted[sorted.length - 1] } : null;
}

function GcseBoardsPage() {
  const boards = listBoards();
  const totalSubjects = boards.reduce((n, board) => n + listSubjects(board).length, 0);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">GCSE</span>
          </nav>

          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            GCSE grade boundaries
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every published June series from {GCSE_YEAR_RANGE}, taken from the boards' own
            grade-boundary documents. Pick a board to see its subjects.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="chip">{boards.length} exam boards</span>
            <span className="chip">{totalSubjects} subjects</span>
            <span className="chip">{GCSE_YEAR_RANGE} series</span>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
        <ul className="grid gap-4 sm:grid-cols-3">
          {boards.map((board) => {
            const subjects = listSubjects(board);
            const range = seriesRange(board);
            return (
              <li key={board}>
                <Link
                  to="/gcse/$board"
                  params={{ board: boardSlug(board) }}
                  className="card-panel card-hover flex h-full flex-col p-6"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-base font-extrabold text-primary">
                    {board[0]}
                  </span>
                  <h2 className="mt-4 text-xl font-extrabold">{board}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {subjects.length} subjects
                    {range ? ` · ${range.first}–${range.last}` : ""}
                  </p>
                  <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                    Browse {board} subjects
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <section className="card-panel mt-10 flex flex-wrap items-center justify-between gap-5 p-6">
          <div className="max-w-2xl">
            <h2 className="text-xl font-extrabold">Not sure where to start?</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Compare boundaries across subjects and boards, or use the grade calculator to turn a
              mock mark into the grade it would have earned in every series.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/explorer" className="btn btn-primary btn-sm">
              Compare boundaries
            </Link>
            <Link to="/predictor" className="btn btn-outline btn-sm">
              Open the grade calculator
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
