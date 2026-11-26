import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ExternalLink, FileText } from "lucide-react";

import {
  ALEVEL_BOARD_SOURCES,
  ALEVEL_REVIEWED,
  ALEVEL_REPORT_EMAIL,
  loadALevelSubject,
  type ALevelDocumentKind,
  type ALevelPaper,
  type ALevelSubjectSummary,
  type ALevelSeries,
} from "@/lib/a-level-papers";

const DOCS: { key: ALevelDocumentKind; short: string; label: string }[] = [
  { key: "qp", short: "QP", label: "Question paper" },
  { key: "ms", short: "MS", label: "Mark scheme" },
  { key: "er", short: "ER", label: "Examiner report" },
];

export function ALevelSubjectPage({
  board,
  subject,
}: {
  board: string;
  subject: ALevelSubjectSummary;
}) {
  const query = useQuery({
    queryKey: ["a-level-papers", board, subject.slug],
    queryFn: () => loadALevelSubject(board, subject.slug),
    retry: false,
  });
  const data = query.data;
  const reportHref = `mailto:${ALEVEL_REPORT_EMAIL}?subject=${encodeURIComponent(
    `${board} A-Level ${subject.name} paper link correction`,
  )}`;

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
            <Link
              to="/courses/a-level/$board"
              params={{ board: board.toLowerCase() }}
              className="hover:text-primary"
            >
              {board}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{subject.name}</span>
          </nav>

          <p className="eyebrow mt-5">
            A-Level · {board} · {subject.name}
          </p>
          <h1 className="mt-2">{subject.name} A-Level past papers</h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Every published {board} series for {subject.name}, with the question paper, mark scheme
            and examiner report linked separately. Files open on {board}’s own site.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="chip">{subject.series} series</span>
            <span className="chip">{subject.papers} papers</span>
            <span className="chip">{subject.count.toLocaleString("en-GB")} PDFs</span>
            <span className="chip">Checked {ALEVEL_REVIEWED}</span>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/courses/a-level/$board"
            params={{ board: board.toLowerCase() }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All {board} A-Level subjects
          </Link>
          {data ? (
            <a
              href={board === "Edexcel" ? ALEVEL_BOARD_SOURCES[board] : data.page}
              target="_blank"
              rel="noopener noreferrer"
              className="link-accent inline-flex items-center gap-1.5 text-sm"
            >
              {board} official past papers
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>

        {query.isLoading ? (
          <div className="mt-6 space-y-3" aria-busy="true" aria-label="Loading papers">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-20 animate-pulse rounded-2xl border border-border bg-muted/40"
              />
            ))}
          </div>
        ) : null}

        {query.isError ? (
          <div className="mt-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
            <h2 className="text-lg font-bold">The paper list could not be loaded</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              This is usually temporary. You can open {board}’s official assessment resources
              directly, or refresh the page in a moment.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
              <a
                href={ALEVEL_BOARD_SOURCES[board]}
                target="_blank"
                rel="noopener noreferrer"
                className="link-accent inline-flex items-center gap-1.5"
              >
                Open {board} resources
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a href={reportHref} className="text-muted-foreground hover:text-primary">
                Report a missing link
              </a>
            </div>
          </div>
        ) : null}

        {data ? (
          <>
            {data.specs.length > 1 ? (
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="font-semibold uppercase tracking-[0.12em]">Specifications</span>
                {data.specs.map((spec) => (
                  <span key={spec.code} className="chip" title={spec.label}>
                    {spec.code.toUpperCase()}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="mt-5 space-y-3">
              {data.series.map((series, index) => (
                <SeriesCard
                  key={series.id}
                  series={series}
                  board={board}
                  subject={subject.name}
                  defaultOpen={index === 0}
                  showSpec={data.specs.length > 1}
                />
              ))}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
              Official links checked {ALEVEL_REVIEWED}. {board} publishes these documents; Grade
              Explorer does not host or alter them. Spotted a broken or missing link?{" "}
              <a href={reportHref} className="font-semibold text-primary hover:underline">
                Tell us which subject and series
              </a>
              .
            </p>
          </>
        ) : null}
      </main>
    </div>
  );
}

function SeriesCard({
  series,
  board,
  subject,
  defaultOpen,
  showSpec,
}: {
  series: ALevelSeries;
  board: string;
  subject: string;
  defaultOpen: boolean;
  showSpec: boolean;
}) {
  return (
    <details open={defaultOpen} className="group card-panel overflow-hidden">
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 px-4 py-3.5 transition-colors hover:bg-muted/40 [&::-webkit-details-marker]:hidden">
        <Chevron />
        <span className="font-bold">{series.label}</span>
        <span className="text-xs text-muted-foreground">
          {series.papers.length} paper{series.papers.length === 1 ? "" : "s"}
        </span>
        {defaultOpen ? <span className="chip ml-auto">Latest</span> : null}
      </summary>
      <div className="border-t border-border">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-muted/50 text-[11px] uppercase tracking-[0.1em] text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-semibold">
                  Paper
                </th>
                {DOCS.map((doc) => (
                  <th key={doc.key} scope="col" className="px-3 py-2.5 font-semibold">
                    {doc.short}
                    <span className="ml-1 font-normal normal-case tracking-normal text-muted-foreground/80">
                      {doc.label}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {series.papers.map((paper) => (
                <tr key={`${paper.spec}-${paper.code}`} className="align-middle">
                  <th scope="row" className="px-4 py-3 font-medium">
                    <span className="flex flex-wrap items-center gap-2">
                      {paper.label}
                      {showSpec ? (
                        <span className="rounded-full border border-border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                          {paper.spec.toUpperCase()}
                        </span>
                      ) : null}
                    </span>
                  </th>
                  {DOCS.map((doc) => (
                    <td key={doc.key} className="px-3 py-2.5">
                      <DocLink
                        paper={paper}
                        docKey={doc.key}
                        short={doc.short}
                        label={doc.label}
                        board={board}
                        subject={subject}
                        series={series.label}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  );
}

function Chevron() {
  return (
    <svg
      className="series-chevron h-4 w-4 shrink-0 text-muted-foreground transition-transform"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="m5 7.5 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DocLink({
  paper,
  docKey,
  short,
  label,
  board,
  subject,
  series,
}: {
  paper: ALevelPaper;
  docKey: ALevelDocumentKind;
  short: string;
  label: string;
  board: string;
  subject: string;
  series: string;
}) {
  const href = paper[docKey];
  if (!href) {
    return (
      <span
        className="inline-flex rounded-full border border-dashed border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground/70"
        title={`${board} has not published ${label.toLowerCase()} for ${subject} ${paper.label}, ${series}`}
      >
        —
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={`${label} — ${board} A-Level ${subject}, ${paper.label}, ${series}`}
      aria-label={`${label} — ${board} A-Level ${subject}, ${paper.label}, ${series} (opens PDF)`}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-semibold transition-colors hover:border-primary hover:bg-accent hover:text-primary"
    >
      <FileText className="h-3 w-3" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">{short}</span>
    </a>
  );
}
