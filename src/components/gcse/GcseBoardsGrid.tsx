import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { boardTheme } from "@/lib/board-theme";
import { DATA } from "@/lib/grade-utils";
import { boardSlug, listBoards, listSubjects } from "@/lib/subjects";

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

export function GcseBoardsGrid() {
  const boards = listBoards();
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
      <ul className="grid gap-4 sm:grid-cols-3">
        {boards.map((board) => {
          const subjects = listSubjects(board);
          const range = seriesRange(board);
          const theme = boardTheme(board);
          return (
            <li key={board}>
              <Link
                to="/gcse/$board/"
                params={{ board: boardSlug(board) }}
                className={`card-panel card-hover border-l-4 ${theme.borderAccent} flex h-full flex-col p-6`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-md border text-sm font-bold ${theme.tile}`}
                  >
                    {board[0]}
                  </span>
                  {range ? (
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[11px] font-semibold ${theme.badge}`}
                    >
                      {range.first}–{range.last}
                    </span>
                  ) : null}
                </div>
                <h2 className="font-serif-display mt-4 text-xl font-semibold">{board}</h2>
                <p className="text-xs text-muted-foreground">{theme.fullName}</p>
                <p className="font-mono-num mt-3 text-sm text-foreground">
                  {subjects.length} GCSE subjects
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
          <h2 className="font-serif-display text-xl font-semibold">
            Cross-board comparison &amp; mark conversion
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Compare boundaries side by side across boards and tiers, or use the grade calculator to
            convert a mock mark across every published series.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/explorer/" className="btn btn-primary btn-sm">
            Compare boundaries
          </Link>
          <Link to="/predictor/" className="btn btn-outline btn-sm">
            Open grade calculator
          </Link>
        </div>
      </section>
    </div>
  );
}
