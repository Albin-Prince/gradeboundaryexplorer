import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink, FileText } from "lucide-react";

import {
  ALEVEL_BOARDS,
  ALEVEL_BOARD_SOURCES,
  ALEVEL_REVIEWED,
  ALEVEL_REPORT_EMAIL,
} from "@/lib/a-level-papers";

const totalSubjects = ALEVEL_BOARDS.reduce((total, board) => total + board.subjects.length, 0);
const totalDocuments = ALEVEL_BOARDS.reduce(
  (total, board) => total + board.subjects.reduce((sum, subject) => sum + subject.count, 0),
  0,
);

export function ALevelHub() {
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
            <span className="font-medium text-foreground">A-Level</span>
          </nav>

          <p className="eyebrow mt-5">A-Level · Official paper links</p>
          <h1 className="mt-2">A-Level past papers</h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Question papers, mark schemes and examiner reports for every A-Level subject we cover,
            linked to the exam board’s own PDFs. Pick a board, then your subject.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip">{ALEVEL_BOARDS.length} exam boards</span>
            <span className="chip">{totalSubjects} subjects</span>
            <span className="chip">{totalDocuments.toLocaleString("en-GB")} official PDFs</span>
          </div>
          <div className="mt-6 max-w-2xl rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-foreground">
            <strong>A-Level grade boundaries are still being expanded.</strong> AQA covers 2019 and
            2022–2025; Edexcel and OCR currently cover 2019. You can compare those series in the{' '}
            <Link
              to="/explorer"
              search={{ qual: "A-Level" }}
              className="font-semibold text-primary underline underline-offset-4"
            >
              boundary explorer
            </Link>
            {' '}and choose A-Level there. Official papers are complete below.
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl space-y-10 px-4 py-10 sm:px-6">
        <section>
          <h2 className="section-title">Choose your exam board</h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            AQA, Edexcel and OCR each publish their own papers. Links open the board’s PDF in a new
            tab — we do not host or copy the files.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {ALEVEL_BOARDS.map((board) => {
              const documents = board.subjects.reduce((sum, subject) => sum + subject.count, 0);
              const series = board.subjects.reduce((sum, subject) => sum + subject.series, 0);
              return (
                <Link
                  key={board.name}
                  to="/courses/a-level/$board"
                  params={{ board: board.name.toLowerCase() }}
                  className="card-panel card-hover group flex h-full flex-col gap-4 p-6"
                >
                  <span className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eef2fe] text-base font-bold text-[#265bf6]">
                      {board.name[0]}
                    </span>
                    <span className="text-xl font-extrabold tracking-tight">{board.name}</span>
                  </span>
                  <span className="block text-sm text-muted-foreground">
                    {board.subjects.length} A-Level subjects · {documents.toLocaleString("en-GB")}{" "}
                    official documents across {series} series
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Browse subjects
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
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
            <h2 className="text-lg font-bold">Question papers, mark schemes and reports</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Every subject page groups documents by exam series. Each row links the question paper,
              mark scheme and examiner report separately, so you can open only the paper you need.
              Where a board has not published a document, the row says so rather than linking a
              substitute.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Question paper", short: "QP" },
                { label: "Mark scheme", short: "MS" },
                { label: "Examiner report", short: "ER" },
              ].map((doc) => (
                <div
                  key={doc.short}
                  className="flex items-center gap-2 rounded-xl border border-border bg-muted/30 px-3 py-2.5 text-sm"
                >
                  <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span className="font-semibold">{doc.short}</span>
                  <span className="text-muted-foreground">{doc.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="card-panel p-6">
            <h2 className="text-lg font-bold">Official sources</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Links point to the board’s assessment-resources pages. We check the library against
              those pages and record the date here.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Checked {ALEVEL_REVIEWED}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {ALEVEL_BOARDS.map((board) => (
                <li key={board.name}>
                  <a
                    href={ALEVEL_BOARD_SOURCES[board.name]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline"
                  >
                    {board.name} past papers
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${ALEVEL_REPORT_EMAIL}?subject=${encodeURIComponent("A-Level paper link correction")}`}
              className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
            >
              Report a broken or missing link
            </a>
          </aside>
        </section>

        <section>
          <h2 className="section-title">Jump to a subject</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Popular A-Level subjects across the three boards. Every subject is also listed on its
            board page.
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
                  to="/courses/a-level/$board/$subject"
                  params={{
                    board: match.board.toLowerCase(),
                    subject: match.subject.slug,
                  }}
                  className="chip transition-colors hover:border-primary hover:text-primary"
                >
                  {name}
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
