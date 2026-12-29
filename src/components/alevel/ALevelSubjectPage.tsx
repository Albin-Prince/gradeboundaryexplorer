import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ExternalLink, FileText, Headphones } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";

import {
  ALEVEL_BOARD_SOURCES,
  ALEVEL_REVIEWED,
  ALEVEL_REPORT_EMAIL,
  aLevelBoundaryExplorerPath,
  aLevelBoundarySubjects,
  aLevelStudyNotesCourse,
  aLevelSubjectPath,
  loadALevelSubject,
  type ALevelDocumentKind,
  type ALevelPaper,
  type ALevelSubjectSummary,
  type ALevelSeries,
} from "@/lib/a-level-papers";
import { boardTheme } from "@/lib/board-theme";
import {
  docViewerLinks,
  documentLinkKind,
  materialLinkKind,
  materialLinks,
  type MaterialLink,
} from "@/lib/papers";
import { getPaperTopic, splitTopics, topicOverridesFromRows } from "@/lib/topics";
import { listPaperTopics } from "@/lib/topics.functions";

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
  const theme = boardTheme(board);
  const boundarySubjects = aLevelBoundarySubjects(board, subject.slug);
  const studyNotesCourse = aLevelStudyNotesCourse(board, subject.slug);
  const reportHref = `mailto:${ALEVEL_REPORT_EMAIL}?subject=${encodeURIComponent(
    `${board} A-Level ${subject.name} paper link correction`,
  )}`;
  const fetchTopicOverrides = useServerFn(listPaperTopics);
  const topicQuery = useQuery({
    queryKey: ["paper-topics"],
    queryFn: () => fetchTopicOverrides(),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
  const topicOverrides = topicOverridesFromRows(topicQuery.data?.rows ?? []);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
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
            <Link
              to="/courses/a-level/$board/"
              params={{ board: board.toLowerCase() }}
              className="hover:text-primary"
            >
              {board}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{subject.name}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}>
              {board} A-Level
            </span>
            <span className="chip font-mono-num">{subject.series} series</span>
            <span className="chip font-mono-num">{subject.papers} papers</span>
            <span className="chip font-mono-num">{subject.count.toLocaleString("en-GB")} PDFs</span>
          </div>

          <h1 className="mt-3">{subject.name} A-Level past papers</h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Official {board} examination series indexed for {subject.name}, separating question
            papers, mark schemes, and examiner reports. PDFs open in the in-site viewer, with a
            direct link on {board}&rsquo;s repository.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Save My Exams-style sticky left specification rail */}
          <aside className="space-y-4 lg:sticky lg:top-20">
            <div className={`card-panel border-l-4 ${theme.borderAccent} p-4`}>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Specification
              </p>
              <p className="font-serif-display mt-1 text-lg font-semibold text-foreground">
                {subject.name}
              </p>
              <dl className="mt-3 space-y-2 border-t border-border pt-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Board</dt>
                  <dd className="font-semibold text-foreground">{board}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Series</dt>
                  <dd className="font-mono-num font-semibold text-foreground">{subject.series}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Documents</dt>
                  <dd className="font-mono-num font-semibold text-foreground">
                    {subject.count.toLocaleString("en-GB")}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-muted-foreground">Checked</dt>
                  <dd className="font-mono-num text-foreground">{ALEVEL_REVIEWED}</dd>
                </div>
              </dl>

              <div className="mt-4 space-y-2 border-t border-border pt-3 text-xs">
                <Link
                  to="/courses/a-level/$board/"
                  params={{ board: board.toLowerCase() }}
                  className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground hover:text-primary"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  All {board} A-Level subjects
                </Link>
                {data ? (
                  <a
                    href={board === "Edexcel" ? ALEVEL_BOARD_SOURCES[board] : data.page}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 font-semibold text-primary hover:underline"
                  >
                    {board} official archive
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            {data && data.series.length > 1 ? (
              <nav aria-label="Series navigation" className="card-panel hidden p-2 lg:block">
                <p className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Exam Series
                </p>
                <ul className="max-h-64 space-y-0.5 overflow-y-auto text-xs font-medium">
                  {data.series.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#series-${s.id}`}
                        className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
                      >
                        <span className="truncate">{s.label}</span>
                        <span className="font-mono-num text-[11px]">
                          {s.papers.length}
                          <span className="sr-only"> papers</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </aside>

          {/* Main content column */}
          <div className="min-w-0 space-y-5">
            {studyNotesCourse ? (
              <div className="card-panel border-l-4 border-l-emerald-600 p-4 text-sm leading-6">
                <p className="font-semibold text-foreground">Free course notes</p>
                <p className="mt-1 text-muted-foreground">
                  Revise {subject.name} with free {board} A-Level spec-point notes, organised by
                  chapter and topic.
                </p>
                <Link
                  to="/courses/$slug/$section/"
                  params={{ slug: studyNotesCourse, section: "study-notes" }}
                  className="btn btn-primary btn-sm mt-3"
                >
                  Open the {subject.name} course →
                </Link>
              </div>
            ) : null}

            {boundarySubjects.length > 0 ? (
              <div className="card-panel border-l-4 border-l-[#1e40af] p-4 text-sm leading-6">
                <p className="font-semibold text-foreground">A-Level grade boundaries</p>
                <p className="mt-1 text-muted-foreground">
                  {boundarySubjects.length === 1
                    ? `Inspect ${board} A-Level ${boundarySubjects[0]} grade boundaries and projections in the explorer:`
                    : `This subject's boundaries are published under several specification titles:`}
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {boundarySubjects.map((name) => (
                    <li key={name}>
                      <a
                        href={aLevelBoundaryExplorerPath(board, name)}
                        className="btn btn-outline btn-sm"
                      >
                        {name} boundaries →
                      </a>
                    </li>
                  ))}
                </ul>
                {board === "Edexcel" && subject.slug === "product-design" ? (
                  <p className="mt-2 text-xs text-muted-foreground">
                    Pearson lists the 9DT0 Product Design specification under “Design and
                    Technology” in its grade-boundary tables.
                  </p>
                ) : null}
              </div>
            ) : null}

            {query.isLoading ? (
              <div className="space-y-3" aria-busy="true" role="status">
                <span className="sr-only">Loading papers…</span>
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-16 animate-pulse rounded-lg border border-border bg-card"
                  />
                ))}
              </div>
            ) : null}

            {query.isError ? (
              <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-6">
                <h2 className="font-serif-display text-lg font-semibold">
                  The paper list could not be loaded
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  This is usually temporary. You can open {board}&rsquo;s official assessment
                  resources directly, or refresh the page in a moment.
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
                  <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <span className="font-semibold uppercase tracking-wider">Specifications</span>
                    {data.specs.map((spec) => (
                      <span key={spec.code} className="chip font-mono" title={spec.label}>
                        {spec.code.toUpperCase()}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="space-y-3">
                  {data.series.map((series, index) => (
                    <SeriesCard
                      key={series.id}
                      series={series}
                      board={board}
                      subject={subject.name}
                      backPath={aLevelSubjectPath(board, subject.slug)}
                      defaultOpen={index === 0}
                      showSpec={data.specs.length > 1}
                      topicOverrides={topicOverrides}
                    />
                  ))}
                </div>

                <p className="pt-2 text-xs leading-relaxed text-muted-foreground">
                  Official links checked {ALEVEL_REVIEWED}. {board} publishes these documents; Grade
                  Explorer does not host or alter them. Spotted a broken or missing link?{" "}
                  <a href={reportHref} className="font-semibold text-primary hover:underline">
                    Tell us which subject and series
                  </a>
                  .
                </p>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function SeriesCard({
  series,
  board,
  subject,
  backPath,
  defaultOpen,
  showSpec,
  topicOverrides,
}: {
  series: ALevelSeries;
  board: string;
  subject: string;
  backPath: string;
  defaultOpen: boolean;
  showSpec: boolean;
  topicOverrides: Record<string, string>;
}) {
  return (
    <details
      id={`series-${series.id}`}
      open={defaultOpen}
      className="group card-panel scroll-mt-24 overflow-hidden"
    >
      <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2.5 bg-[#f8fafc] px-4 py-3 transition-colors hover:bg-muted/60 [&::-webkit-details-marker]:hidden">
        <Chevron />
        <span className="text-sm font-semibold text-foreground">{series.label}</span>
        <span className="font-mono-num text-xs text-muted-foreground">
          {series.papers.length} paper{series.papers.length === 1 ? "" : "s"}
        </span>
        {defaultOpen ? (
          <span className="ml-auto rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
            Latest
          </span>
        ) : null}
      </summary>
      <div className="border-t border-border">
        <div
          className="overflow-x-auto"
          role="region"
          aria-label={`${board} A-Level ${subject} past papers for ${series.label}`}
          tabIndex={0}
        >
          <table className="w-full text-left text-sm sm:min-w-[620px]">
            <caption className="sr-only">
              {board} A-Level {subject} past papers, mark schemes and examiner reports for{" "}
              {series.label}
            </caption>
            <thead className="bg-[#f1f5f9] text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th scope="col" className="px-4 py-2 font-bold">
                  Paper
                </th>
                {DOCS.map((doc) => (
                  <th key={doc.key} scope="col" className="px-3 py-2 font-bold">
                    <span className="font-mono">{doc.short}</span>
                    <span className="sr-only sm:not-sr-only sm:ml-1.5 font-normal normal-case tracking-normal text-muted-foreground">
                      {doc.label}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {series.papers.map((paper) => {
                const topicText =
                  getPaperTopic({
                    qual: "A-Level",
                    board,
                    subject,
                    code: paper.code,
                    label: paper.label,
                    seriesId: series.id,
                    overrides: topicOverrides,
                  }) ??
                  paper.topic ??
                  null;
                const topicList = topicText ? splitTopics(topicText) : [];
                const extras = materialLinks(paper);
                return (
                  <tr
                    key={`${paper.spec}-${paper.code}`}
                    className="align-middle transition-colors hover:bg-[#f8fafc]/60"
                  >
                    <th scope="row" className="px-4 py-2.5 font-medium text-foreground">
                      <div className="flex flex-wrap items-center gap-2">
                        {paper.label}
                        {showSpec ? (
                          <span className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-muted-foreground">
                            {paper.spec.toUpperCase()}
                          </span>
                        ) : null}
                      </div>
                      {topicList.length > 0 ? (
                        <div
                          className="mt-1.5 flex flex-wrap gap-1 font-normal"
                          title={topicList.join("; ")}
                        >
                          {topicList.slice(0, 3).map((topic) => (
                            <span
                              key={topic}
                              className="rounded border border-border bg-muted/60 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground"
                            >
                              {topic}
                            </span>
                          ))}
                          {topicList.length > 3 ? (
                            <span className="px-1 py-0.5 text-[10px] text-muted-foreground">
                              +{topicList.length - 3} more
                            </span>
                          ) : null}
                        </div>
                      ) : null}
                      {extras.length > 0 ? (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {extras.map((link) => (
                            <MaterialDocLink
                              key={link.key}
                              link={link}
                              board={board}
                              subject={subject}
                              paperLabel={paper.label}
                              series={series.label}
                            />
                          ))}
                        </div>
                      ) : null}
                    </th>
                    {DOCS.map((doc) => (
                      <td key={doc.key} className="px-3 py-2">
                        <DocLink
                          paper={paper}
                          docKey={doc.key}
                          short={doc.short}
                          label={doc.label}
                          board={board}
                          subject={subject}
                          series={series.label}
                          backPath={backPath}
                        />
                      </td>
                    ))}
                  </tr>
                );
              })}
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

/** Official language materials: direct links only, never the PDF viewer. */
function MaterialDocLink({
  link,
  board,
  subject,
  paperLabel,
  series,
}: {
  link: MaterialLink;
  board: string;
  subject: string;
  paperLabel: string;
  series: string;
}) {
  const kind = materialLinkKind(link.url);
  const isZip = kind === "zip";
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      title={`${link.label} — ${board} A-Level ${subject}, ${paperLabel}, ${series}`}
      aria-label={`${link.label} — ${board} A-Level ${subject}, ${paperLabel}, ${series} (${kind === "audio" ? "opens audio directly" : isZip ? "ZIP download" : "opens directly"})`}
      className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50/70 px-2.5 py-1 text-xs font-semibold text-sky-900 transition-colors hover:border-sky-500 hover:bg-sky-50 sm:min-h-0"
    >
      {link.key === "audio" || link.key === "audioExtra" || link.key === "audioExtraAlt" ? (
        <Headphones className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{link.label}</span>
    </a>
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
  backPath,
}: {
  paper: ALevelPaper;
  docKey: ALevelDocumentKind;
  short: string;
  label: string;
  board: string;
  subject: string;
  series: string;
  backPath: string;
}) {
  const links = docViewerLinks(paper, docKey);
  if (!links) {
    return (
      <span
        className="inline-flex rounded-md border border-dashed border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground/70"
        title={`${board} has not published ${label.toLowerCase()} for ${subject} ${paper.label}, ${series}`}
      >
        <span aria-hidden="true">—</span>
        <span className="sr-only">
          {label} not published for {paper.label}, {series}
        </span>
      </span>
    );
  }
  const kind = documentLinkKind(links.src);
  const zip = kind === "zip";
  const base = `${board} A-Level ${subject} · ${series} · ${paper.label}`;
  const title = `${label}${zip ? " (ZIP download)" : ""} — ${board} A-Level ${subject}, ${paper.label}, ${series}`;
  const className = `pressable inline-flex min-h-11 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors sm:min-h-0 ${
    docKey === "ms"
      ? "border-teal-200 bg-teal-50/70 text-teal-800 hover:border-teal-500 hover:bg-teal-50"
      : "border-border bg-white text-foreground hover:border-primary hover:bg-accent hover:text-primary"
  }`;
  const body = (
    <>
      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="hidden sm:inline">
        {label}
        {zip ? " (ZIP)" : ""}
      </span>
      <span className="sm:hidden">
        {short}
        {zip ? " ZIP" : ""}
      </span>
      <span className="sr-only">
        {" "}
        — {base}
        {zip ? " (ZIP download)" : ""}
      </span>
      <span className="sr-only sm:hidden"> · {label}</span>
    </>
  );
  if (kind !== "viewer") {
    return (
      <a
        href={links.src}
        target="_blank"
        rel="noopener noreferrer"
        title={title}
        className={className}
      >
        {body}
      </a>
    );
  }
  return (
    <Link
      to="/viewer/"
      search={{
        ...links,
        title: `${base} · ${label}`.slice(0, 180),
        base,
        back: backPath,
      }}
      title={title}
      className={className}
    >
      {body}
    </Link>
  );
}
