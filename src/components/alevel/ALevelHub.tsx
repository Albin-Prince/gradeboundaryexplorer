import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, FileText, Info } from "lucide-react";

import {
  ALEVEL_BOARDS,
  ALEVEL_BOARD_SOURCES,
  ALEVEL_REVIEWED,
  ALEVEL_REPORT_EMAIL,
} from "@/lib/a-level-papers";
import { boardTheme } from "@/lib/board-theme";
import { ALEVEL_LATEST_YEAR, ALEVEL_YEARS_LABEL, BOUNDARY_BOARDS_TEXT } from "@/lib/site-stats";

const totalSubjects = ALEVEL_BOARDS.reduce((total, board) => total + board.subjects.length, 0);
const totalDocuments = ALEVEL_BOARDS.reduce(
  (total, board) => total + board.subjects.reduce((sum, subject) => sum + subject.count, 0),
  0,
);

export function ALevelHub() {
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
            <span className="font-medium text-foreground">A-Level</span>
          </nav>

          <p className="eyebrow mt-4">A-Level · Official Paper Archive</p>
          <h1 className="mt-3">A-Level past papers</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Question papers, mark schemes, and examiner reports indexed across all A-Level
            specifications, linking directly to the awarding bodies&rsquo; official PDFs.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip font-mono-num">{ALEVEL_BOARDS.length} exam boards</span>
            <span className="chip font-mono-num">{totalSubjects} subjects</span>
            <span className="chip font-mono-num">
              {totalDocuments.toLocaleString("en-GB")} official PDFs
            </span>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link to="/explorer/" search={{ qual: "A-Level" }} className="btn btn-primary btn-sm">
              Open A-Level grade boundaries
            </Link>
            <span className="text-xs text-muted-foreground">
              {BOUNDARY_BOARDS_TEXT} · June {ALEVEL_YEARS_LABEL}
            </span>
          </div>
          <div className="mt-5 flex max-w-3xl items-start gap-3 rounded-md border border-border bg-card px-4 py-3 text-sm leading-6 text-foreground">
            <Info className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <strong>A-Level grade boundaries are rebuilt from official board PDFs.</strong>{" "}
              {BOUNDARY_BOARDS_TEXT} cover June {ALEVEL_YEARS_LABEL}, including option and route
              boundaries. OCR Art and Design has no published 2022 overall boundary, and OCR Law
              2019 (H415) is stored separately from H418 (2022–{ALEVEL_LATEST_YEAR}). Compare them
              in the{" "}
              <Link
                to="/explorer/"
                search={{ qual: "A-Level" }}
                className="font-semibold text-primary underline underline-offset-4"
              >
                boundary explorer
              </Link>
              .
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        <section>
          <div className="border-b border-border pb-3">
            <h2 className="section-title">Choose your exam board</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Links open the awarding body&rsquo;s official PDF directly; files are not altered or
              re-hosted.
            </p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {ALEVEL_BOARDS.map((board) => {
              const documents = board.subjects.reduce((sum, subject) => sum + subject.count, 0);
              const series = board.subjects.reduce((sum, subject) => sum + subject.series, 0);
              const theme = boardTheme(board.name);
              return (
                <Link
                  key={board.name}
                  to="/courses/a-level/$board/"
                  params={{ board: board.name.toLowerCase() }}
                  className={`card-panel card-hover group border-l-4 ${theme.borderAccent} flex h-full flex-col gap-3 p-6`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-md border text-sm font-bold ${theme.tile}`}
                    >
                      {board.name[0]}
                    </span>
                    <div>
                      <span className="font-serif-display block text-xl font-semibold text-foreground group-hover:text-primary">
                        {board.name}
                      </span>
                      <span className="block text-xs text-muted-foreground">{theme.fullName}</span>
                    </div>
                  </div>
                  <span className="font-mono-num block text-sm text-muted-foreground">
                    {board.subjects.length} subjects · {documents.toLocaleString("en-GB")} PDFs ·{" "}
                    {series} series
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-primary">
                    Browse subjects
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="card-panel p-6">
            <h2 className="font-serif-display text-lg font-semibold">
              Question papers, mark schemes and reports
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Every subject page groups documents by exam series. Each row links the question paper,
              mark scheme, and examiner report separately. Where a board has not published a
              document, the cell indicates unavailability rather than substituting another file.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Question paper", short: "QP" },
                { label: "Mark scheme", short: "MS" },
                { label: "Examiner report", short: "ER" },
              ].map((doc) => (
                <div
                  key={doc.short}
                  className="flex items-center gap-2 rounded-md border border-border bg-muted/40 px-3 py-2 text-sm"
                >
                  <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold">{doc.short}</span>
                  <span className="text-xs text-muted-foreground">{doc.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="card-panel p-6">
            <h2 className="font-serif-display text-lg font-semibold">Official sources</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Links point directly to each board&rsquo;s assessment-resources repository.
            </p>
            <p className="font-mono-num mt-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Checked {ALEVEL_REVIEWED}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {ALEVEL_BOARDS.map((board) => (
                <li key={board.name}>
                  <a
                    href={ALEVEL_BOARD_SOURCES[board.name]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
                  >
                    {board.name} past papers
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${ALEVEL_REPORT_EMAIL}?subject=${encodeURIComponent("A-Level paper link correction")}`}
              className="mt-4 inline-flex text-xs font-semibold text-primary hover:underline"
            >
              Report a broken or missing link
            </a>
          </aside>
        </section>

        <section>
          <h2 className="section-title">Jump to a subject</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Core A-Level specifications across {BOUNDARY_BOARDS_TEXT}.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Mathematics",
              "Biology",
              "Chemistry",
              "Physics",
              "History",
              "Psychology",
              "Economics",
              "English Literature",
            ].map((name) => {
              const match = ALEVEL_BOARDS.flatMap((board) =>
                board.subjects
                  .filter((subject) => subject.name === name)
                  .map((subject) => ({ board: board.name, subject })),
              )[0];
              if (!match) return null;
              return (
                <Link
                  key={name}
                  to="/courses/a-level/$board/$subject/"
                  params={{
                    board: match.board.toLowerCase(),
                    subject: match.subject.slug,
                  }}
                  className="chip transition-colors hover:border-primary hover:bg-accent hover:text-primary"
                >
                  {name}
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
