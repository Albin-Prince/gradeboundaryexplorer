import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Search } from "lucide-react";

import {
  ALEVEL_BOARD_SOURCES,
  ALEVEL_REVIEWED,
  ALEVEL_REPORT_EMAIL,
  type ALevelBoard,
} from "@/lib/a-level-papers";
import { boardTheme } from "@/lib/board-theme";

export function ALevelBoardPage({ board }: { board: ALevelBoard }) {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const subjects = useMemo(
    () =>
      needle
        ? board.subjects.filter((subject) => subject.name.toLowerCase().includes(needle))
        : board.subjects,
    [board.subjects, needle],
  );
  const documents = board.subjects.reduce((sum, subject) => sum + subject.count, 0);
  const series = board.subjects.reduce((sum, subject) => sum + subject.series, 0);
  const theme = boardTheme(board.name);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/" className="hover:text-primary">
              Past papers
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/a-level/" className="hover:text-primary">
              A-Level
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{board.name}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}>
              {board.name}
            </span>
            <span className="text-xs text-muted-foreground">A-Level · {theme.fullName}</span>
          </div>

          <h1 className="mt-2">{board.name} A-Level past papers</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            <span className="font-mono-num font-medium text-foreground">
              {board.subjects.length}
            </span>{" "}
            subjects,{" "}
            <span className="font-mono-num font-medium text-foreground">
              {documents.toLocaleString("en-GB")}
            </span>{" "}
            official documents, and{" "}
            <span className="font-mono-num font-medium text-foreground">{series}</span> exam series.
            Paper links open {board.name}&rsquo;s official PDFs directly.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="chip font-mono-num">{board.subjects.length} subjects</span>
            <span className="chip font-mono-num">{documents.toLocaleString("en-GB")} PDFs</span>
            <span className="chip font-mono-num">Checked {ALEVEL_REVIEWED}</span>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 className="section-title">All {board.name} A-Level subjects</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Select a subject to view its series, question papers, mark schemes, and examiner
              reports.
            </p>
          </div>
          <div className="relative w-full sm:w-80">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Filter ${board.name} A-Level subjects…`}
              aria-label="Filter A-Level subjects"
              className="w-full rounded-md border border-input bg-card py-2 pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>
        </div>

        {subjects.length === 0 ? (
          <p className="mt-6 rounded-md border border-dashed border-border bg-card p-6 text-sm text-muted-foreground">
            No {board.name} A-Level subject matches “{query}”.
          </p>
        ) : (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <li key={subject.slug}>
                <Link
                  to="/courses/a-level/$board/$subject/"
                  params={{ board: board.name.toLowerCase(), subject: subject.slug }}
                  className="card-panel card-hover group flex h-full items-center justify-between gap-3 p-4"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground group-hover:text-primary">
                      {subject.name}
                    </span>
                    <span className="font-mono-num mt-1 block text-xs text-muted-foreground">
                      {subject.series} series · {subject.papers} papers ·{" "}
                      {subject.count.toLocaleString("en-GB")} PDFs
                    </span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-6 text-sm">
          <a
            href={ALEVEL_BOARD_SOURCES[board.name]}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent inline-flex items-center gap-1.5"
          >
            All {board.name} past papers
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${ALEVEL_REPORT_EMAIL}?subject=${encodeURIComponent(`${board.name} A-Level paper link correction`)}`}
            className="text-muted-foreground hover:text-primary"
          >
            Report a broken or missing link
          </a>
        </div>
      </div>
    </div>
  );
}
