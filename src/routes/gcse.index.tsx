import { createFileRoute, Link } from "@tanstack/react-router";

import { DATA } from "@/lib/grade-utils";
import { boardSlug, listBoards, listSubjects } from "@/lib/subjects";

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
      { property: "og:url", content: "https://gradeboundaryexplorer.com/gcse" },
    ],
    links: [{ rel: "canonical", href: "https://gradeboundaryexplorer.com/gcse" }],
  }),
  component: GcseBoardsPage,
});

/** First and last series a board published across all of its GCSE subjects. */
function seriesRange(board: string): { first: number; last: number } | null {
  const years = new Set<number>();
  for (const subject of listSubjects(board)) {
    const data = DATA.GCSE[board][subject];
    for (const tier of data.tiers ?? []) {
      for (const year of Object.keys(data.years?.[tier] ?? {})) years.add(Number(year));
    }
  }
  const sorted = [...years].filter(Number.isFinite).sort((a, b) => a - b);
  return sorted.length > 0 ? { first: sorted[0], last: sorted[sorted.length - 1] } : null;
}

function GcseBoardsPage() {
  const boards = listBoards();

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        <Link to="/" className="hover:underline">Home</Link>
        <span aria-hidden="true"> / </span>
        <span>GCSE</span>
      </nav>

      <header className="mt-4">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">GCSE grade boundaries</h1>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Every published June series from 2017 to 2026, taken from the boards' own grade-boundary
          documents. Pick a board to see its subjects.
        </p>
      </header>

      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {boards.map((board) => {
          const subjects = listSubjects(board);
          const range = seriesRange(board);
          return (
            <li key={board}>
              <Link
                to="/gcse/$board"
                params={{ board: boardSlug(board) }}
                className="flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:bg-accent"
              >
                <span className="text-lg font-semibold">{board}</span>
                <span className="mt-1 text-sm text-muted-foreground">
                  {subjects.length} subjects
                  {range ? ` · ${range.first}–${range.last}` : ""}
                </span>
                <span className="mt-3 text-sm font-medium text-foreground">Browse {board} subjects →</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="mt-8 rounded-xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Not sure where to start?</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          The explorer compares boundaries across subjects and boards, and the calculator turns a mock
          mark into the grade it would have earned.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm">
          <Link
            to="/explorer"
            className="inline-flex items-center rounded-md bg-primary px-3 py-2 font-medium text-primary-foreground hover:bg-primary/90"
          >
            Open the explorer
          </Link>
          <Link
            to="/predictor"
            className="inline-flex items-center rounded-md border border-border px-3 py-2 font-medium hover:bg-accent"
          >
            Predict my grades
          </Link>
        </div>
      </section>
    </main>
  );
}
