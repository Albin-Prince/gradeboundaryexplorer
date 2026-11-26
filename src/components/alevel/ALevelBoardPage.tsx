import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, Search } from "lucide-react";

import {
  ALEVEL_BOARD_SOURCES,
  ALEVEL_REVIEWED,
  ALEVEL_REPORT_EMAIL,
  type ALevelBoard,
} from "@/lib/a-level-papers";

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

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses" className="hover:text-primary">
              Past papers
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/courses/a-level" className="hover:text-primary">
              A-Level
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{board.name}</span>
          </nav>

          <p className="eyebrow mt-5">A-Level · {board.name}</p>
          <h1 className="mt-2">{board.name} A-Level past papers</h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {board.subjects.length} subjects, {documents.toLocaleString("en-GB")} official documents
            and {series} exam series. Every paper links to {board.name}’s own PDF.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip">{board.subjects.length} subjects</span>
            <span className="chip">{documents.toLocaleString("en-GB")} PDFs</span>
            <span className="chip">Checked {ALEVEL_REVIEWED}</span>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="section-title">All {board.name} A-Level subjects</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Pick a subject to see every series, question paper, mark scheme and examiner report.
            </p>
          </div>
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
              aria-label="Filter A-Level subjects"
              className="w-full rounded-full border border-input bg-card py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>

        {subjects.length === 0 ? (
          <p className="mt-6 rounded-xl border border-dashed border-border p-6 text-sm text-muted-foreground">
            No {board.name} A-Level subject matches “{query}”.
          </p>
        ) : (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <li key={subject.slug}>
                <Link
                  to="/courses/a-level/$board/$subject"
                  params={{ board: board.name.toLowerCase(), subject: subject.slug }}
                  className="card-panel card-hover flex h-full items-center justify-between gap-3 p-4"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{subject.name}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {subject.series} series · {subject.papers} papers ·{" "}
                      {subject.count.toLocaleString("en-GB")} PDFs
                    </span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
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
      </main>
    </div>
  );
}
