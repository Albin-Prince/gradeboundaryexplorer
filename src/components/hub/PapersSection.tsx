import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, FileText, Headphones, RotateCw } from "lucide-react";

import { useServerFn } from "@tanstack/react-start";
import { ViewerPdfLink } from "@/components/viewer/ViewerPdfLink";
import { getSubjectPapers } from "@/lib/papers.functions";
import {
  countDocuments,
  docViewerLinks,
  documentLinkKind,
  materialLinkKind,
  materialLinks,
  seriesHeaderReport,
  seriesMaterials,
  type MaterialLink,
  type PaperDocKey,
  type PaperEntry,
  type SeriesMaterial,
  type SubjectPapers,
} from "@/lib/papers";
import { getPaperTopic, splitTopics, topicOverridesFromRows } from "@/lib/topics";
import { listPaperTopics } from "@/lib/topics.functions";
import { isScienceCourse, sciencePaperGroups, scienceTiersFor } from "@/lib/science-tiers";
import { lastViewedBase } from "@/lib/viewer-memory";
import MISSING_RESOURCES_RAW from "@/data/missing-paper-resources.json";

type MissingResource = {
  sample?: string;
  official: string;
  assessment?: string;
  note?: string;
};
const MISSING_RESOURCES = MISSING_RESOURCES_RAW as unknown as Record<
  string,
  Record<string, MissingResource>
>;

const BOARD_PAPER_PAGES: Record<string, { official: string; assessment: string }> = {
  AQA: {
    official: "https://www.aqa.org.uk/find-past-papers-and-mark-schemes",
    assessment: "https://www.aqa.org.uk/find-past-papers-and-mark-schemes",
  },
  Edexcel: {
    official: "https://qualifications.pearson.com/en/qualifications/edexcel-gcses.html",
    assessment:
      "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html",
  },
  OCR: {
    official: "https://www.ocr.org.uk/qualifications/past-paper-finder/",
    assessment: "https://www.ocr.org.uk/qualifications/past-paper-finder/",
  },

  WJEC: {
    official: "https://resources.wjec.co.uk/gcses/dance/past-papers/",
    assessment: "https://resources.wjec.co.uk/gcses/dance/past-papers/",
  },
  Eduqas: {
    official: "https://www.eduqas.co.uk/home/past-papers-and-mark-schemes/",
    assessment: "https://www.eduqas.co.uk/home/past-papers-and-mark-schemes/",
  },
  CCEA: {
    official: "https://ccea.org.uk/key-stage-4/gcse/subjects/gcse-statistics-2017",
    assessment: "https://ccea.org.uk/key-stage-4/gcse/subjects/gcse-statistics-2017",
  },
};

/** Documents shown as a pill on each row that has them. */
const ROW_DOCS = [
  { key: "qp", label: "Question paper", short: "QP" },
  { key: "ms", label: "Mark scheme", short: "MS" },
  { key: "er", label: "Examiner report", short: "ER" },
] as const;

const FIRST_VISIBLE = 4;

const baseOf = (subject: string, seriesLabel: string, paperLabel: string) =>
  `${subject} · ${seriesLabel} · ${paperLabel}`;

export function PapersSection({
  board,
  subject,
  subjectName,
  backPath,
  tiers,
}: {
  board: string;
  subject: string;
  subjectName?: string;
  backPath: string;
  tiers?: string[];
}) {
  const displaySubject = subjectName ?? subject;
  const science = isScienceCourse(subject);
  const groupTiers = tiers && tiers.length > 0 ? tiers : scienceTiersFor(subject);
  const groupTierText =
    groupTiers.length === 1
      ? groupTiers[0]
      : groupTiers.length === 2
        ? `${groupTiers[0]} and ${groupTiers[1]}`
        : `${groupTiers.slice(0, -1).join(", ")} and ${groupTiers[groupTiers.length - 1]}`;
  const missingResource = MISSING_RESOURCES[board]?.[subject];
  const fetchPapers = useServerFn(getSubjectPapers);
  const fetchTopics = useServerFn(listPaperTopics);
  const topicsQuery = useQuery({
    queryKey: ["paper-topics"],
    queryFn: () => fetchTopics(),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
  const topicOverrides = useMemo(
    () => topicOverridesFromRows(topicsQuery.data?.rows ?? []),
    [topicsQuery.data],
  );
  const [data, setData] = useState<SubjectPapers | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [open, setOpen] = useState<string[]>([]);
  const [visible, setVisible] = useState(FIRST_VISIBLE);
  const [lastBase, setLastBase] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setStatus("loading");
    setData(null);
    setVisible(FIRST_VISIBLE);
    setOpen([]);
    setLastBase(null);

    fetchPapers({ data: { board, subject } })
      .then((papers) => {
        if (!alive) return;
        setData(papers ?? null);
        setStatus("ready");
        if (!papers || countDocuments(papers) === 0) return;

        // Reopen the series and paper this subject was last read at.
        const remembered = lastViewedBase(`${displaySubject} · `);
        const base = remembered?.base ?? null;
        setLastBase(base);
        const index = base
          ? papers.papers.findIndex((series) =>
              series.papers.some(
                (paper) => baseOf(displaySubject, series.label, paper.label) === base,
              ),
            )
          : -1;
        if (index >= FIRST_VISIBLE) setVisible(index + 1);
        setOpen([index >= 0 ? papers.papers[index].id : papers.papers[0]?.id].filter(Boolean));
      })
      .catch(() => {
        if (alive) setStatus("error");
      });
    return () => {
      alive = false;
    };
  }, [board, subject, displaySubject, fetchPapers, attempt]);

  if (status === "loading") {
    return (
      <section aria-labelledby="papers-heading" className="scroll-mt-24 pt-2">
        <h2 id="papers-heading" className="section-title">
          Past papers, mark schemes &amp; examiner reports
        </h2>
        <p role="status" className="mt-1 text-sm text-muted-foreground">
          Loading official {board} papers for {displaySubject}…
        </p>
        <div className="mt-4 space-y-3" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-14 animate-pulse rounded-lg border border-border bg-card"
            />
          ))}
        </div>
      </section>
    );
  }

  if (status === "error") {
    return (
      <section aria-labelledby="papers-heading" className="scroll-mt-24 pt-2">
        <h2 id="papers-heading" className="section-title">
          Past papers, mark schemes &amp; examiner reports
        </h2>
        <div
          role="alert"
          className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm"
        >
          <p>
            The {board} paper list for {displaySubject} could not be loaded. Check your connection
            and try again.
          </p>
          <button
            type="button"
            onClick={() => setAttempt((value) => value + 1)}
            className="btn btn-outline btn-sm"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            Try again
          </button>
        </div>
        {missingResource ? (
          <MissingPapersContent board={board} resource={missingResource} name={displaySubject} />
        ) : null}
      </section>
    );
  }

  const total = countDocuments(data);
  if (!data || total === 0) {
    return (
      <section aria-labelledby="papers-heading" className="scroll-mt-24 pt-2">
        <h2 id="papers-heading" className="section-title">
          Past papers, mark schemes &amp; examiner reports
        </h2>
        <MissingPapersContent board={board} resource={missingResource} name={displaySubject} />
      </section>
    );
  }

  const series = data.papers.slice(0, visible);

  function toggle(id: string) {
    setOpen((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <section aria-labelledby="papers-heading" className="scroll-mt-24 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="papers-heading" className="section-title">
            Past papers, mark schemes &amp; examiner reports
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            <span className="font-mono-num font-medium text-foreground">
              {total.toLocaleString("en-GB")}
            </span>{" "}
            official {board} documents across{" "}
            <span className="font-mono-num font-medium text-foreground">{data.papers.length}</span>{" "}
            series. PDFs open in the split-pane viewer; listening audio, transcripts, speaking packs
            and teacher scripts open directly.
          </p>
          {board === "Edexcel" && (
            <p className="mt-1 max-w-2xl text-xs text-muted-foreground">
              Pearson keeps its newest series (2025–26) behind a secure login, so the links below
              are the public copies.
            </p>
          )}
          {science && (
            <p className="mt-1 max-w-2xl text-xs text-muted-foreground">
              Papers are grouped by tier: {groupTierText}. A tier with no papers for a series says
              so.
            </p>
          )}
        </div>
        <a
          href={data.page}
          target="_blank"
          rel="noopener noreferrer"
          className="link-accent shrink-0 text-xs"
        >
          All {board} resources ↗
        </a>
      </div>

      <div className="mt-4 space-y-2.5">
        {series.map((row, index) => {
          const expanded = open.includes(row.id);
          const paperRows = row.papers.filter(
            (paper) => paper.qp || paper.ms || materialLinks(paper).length > 0,
          );
          // Every report is listed on its own row, including report-only rows
          // such as the Edexcel Maths Chief examiner report and the extra AQA
          // History option reports. The header keeps one quick report link.
          const rows = row.papers.filter(
            (paper) => paper.qp || paper.ms || paper.er || materialLinks(paper).length > 0,
          );
          const report = seriesHeaderReport(row);
          const bundleLinks = seriesMaterials(row);
          const tierGroups = science ? sciencePaperGroups(subject, rows, groupTiers) : null;
          const panelId = `series-panel-${row.id}`;
          const renderPaper = (paper: PaperEntry) => {
            const base = baseOf(displaySubject, row.label, paper.label);
            const isLast = base === lastBase;
            const topicText =
              getPaperTopic({
                qual: "GCSE",
                board,
                subject,
                code: paper.code,
                label: paper.label,
                seriesId: row.id,
                overrides: topicOverrides,
              }) ??
              paper.topic ??
              null;
            const topicList = topicText ? splitTopics(topicText) : [];
            const extras = materialLinks(paper);
            return (
              <li
                key={paper.code + "|" + paper.label}
                className="flex flex-col gap-2 px-4 py-2.5 transition-colors hover:bg-[#f8fafc]/70 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <span className="flex min-w-0 flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{paper.label}</span>
                    {isLast && (
                      <span className="rounded border border-teal-200 bg-teal-50 px-1.5 py-0.5 text-[10px] font-semibold text-teal-800">
                        Last opened
                      </span>
                    )}
                  </span>
                  {topicList.length > 0 ? (
                    <span className="mt-1.5 flex flex-wrap gap-1" title={topicList.join("; ")}>
                      {topicList.slice(0, 3).map((topic) => (
                        <span
                          key={topic}
                          className="rounded border border-[#e2e8f0] bg-[#f8fafc] px-1.5 py-0.5 text-[10px] font-medium text-[#475569]"
                        >
                          {topic}
                        </span>
                      ))}
                      {topicList.length > 3 ? (
                        <span className="px-1 py-0.5 text-[10px] text-[#64748b]">
                          +{topicList.length - 3} more
                        </span>
                      ) : null}
                    </span>
                  ) : null}
                </div>
                <span className="flex flex-wrap gap-1.5">
                  {ROW_DOCS.filter((doc) => Boolean(paper[doc.key])).map((doc) => (
                    <DocLink
                      key={doc.key}
                      paper={paper}
                      docKey={doc.key}
                      label={doc.label}
                      short={doc.short}
                      board={board}
                      base={base}
                      backPath={backPath}
                    />
                  ))}
                  {extras.map((link) => (
                    <MaterialDocLink key={link.key} link={link} base={base} />
                  ))}
                </span>
              </li>
            );
          };
          return (
            <div
              key={row.id}
              className="overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <div className="flex flex-wrap items-center gap-2 bg-[#f8fafc] px-4 py-2">
                <button
                  type="button"
                  onClick={() => toggle(row.id)}
                  aria-expanded={expanded}
                  aria-controls={expanded ? panelId : undefined}
                  className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 py-1 text-left transition-colors hover:text-primary sm:min-h-0"
                >
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                      expanded ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate text-sm font-semibold text-foreground">
                    {row.label}
                  </span>
                  {index === 0 && (
                    <span className="rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                      Latest
                    </span>
                  )}
                  {paperRows.length > 0 && (
                    <span className="font-mono-num ml-auto shrink-0 pl-2 text-xs text-muted-foreground">
                      {paperRows.length} paper{paperRows.length === 1 ? "" : "s"}
                    </span>
                  )}
                </button>

                {report && (
                  <DocLink
                    paper={report}
                    docKey="er"
                    label="Examiner report"
                    short="ER"
                    board={board}
                    base={`${displaySubject} · ${row.label}`}
                    backPath={backPath}
                    emphasis
                  />
                )}
                {bundleLinks.map((item, bundleIndex) => (
                  <SeriesMaterialLink
                    key={`${row.id}-bundle-${bundleIndex}`}
                    item={item}
                    base={`${displaySubject} · ${row.label}`}
                  />
                ))}
              </div>

              {expanded && (
                <div id={panelId}>
                  {tierGroups && rows.length > 0 ? (
                    <div className="border-t border-border">
                      {tierGroups.map((group) => (
                        <div key={group.tier} className="border-b border-border last:border-b-0">
                          <div className="flex items-center justify-between gap-2 bg-[#f8fafc]/70 px-4 py-1.5">
                            <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                              {group.tier}
                            </h3>
                            <span className="font-mono-num text-[11px] text-muted-foreground">
                              {group.papers.length === 0
                                ? "No data yet"
                                : `${group.papers.length} paper${group.papers.length === 1 ? "" : "s"}`}
                            </span>
                          </div>
                          {group.papers.length === 0 ? (
                            <p className="px-4 py-3 text-sm text-muted-foreground">
                              No {group.tier} papers for this series yet.
                            </p>
                          ) : (
                            <ul className="divide-y divide-border border-t border-border">
                              {group.papers.map(renderPaper)}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="divide-y divide-border border-t border-border">
                      {paperRows.length === 0 && (
                        <li className="px-4 py-3 text-sm text-muted-foreground">
                          No question paper or mark scheme published for this series.
                        </li>
                      )}
                      {rows.map(renderPaper)}
                    </ul>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {data.papers.length > visible && (
          <button
            type="button"
            onClick={() => setVisible(data.papers.length)}
            className="btn btn-outline btn-sm"
          >
            Show all {data.papers.length} series
          </button>
        )}
      </div>
    </section>
  );
}

function MissingPapersContent({
  board,
  resource,
  name,
}: {
  board: string;
  resource?: MissingResource;
  name: string;
}) {
  const boardPages = BOARD_PAPER_PAGES[board] ?? BOARD_PAPER_PAGES.AQA;
  const assessment = resource?.assessment ?? boardPages.assessment;
  const official = resource?.official ?? boardPages.official;
  const note =
    resource?.note ??
    `We have not added verified public paper links for ${name} yet. Check the official ${board} page for the latest question papers, mark schemes and examiner reports.`;
  const hasSample = Boolean(resource?.sample);

  return (
    <div className="card-panel mt-4 p-5">
      <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{note}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {hasSample ? (
          <ViewerPdfLink
            url={resource!.sample!}
            label={`${name} sample assessment materials (PDF)`}
            className="btn btn-primary btn-sm"
          >
            Sample assessment materials (PDF) ↗
          </ViewerPdfLink>
        ) : (
          <a
            href={assessment}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            Official {board} assessment resources ↗
          </a>
        )}
        {hasSample || assessment !== official ? (
          <a
            href={assessment}
            target="_blank"
            rel="noopener noreferrer"
            className="link-accent text-xs"
          >
            {board === "Edexcel"
              ? "Past papers and course materials ↗"
              : `Official ${board} assessment page ↗`}
          </a>
        ) : null}
        <a
          href={official}
          target="_blank"
          rel="noopener noreferrer"
          className="link-accent text-xs"
        >
          {board === "Edexcel"
            ? "Official Pearson qualification page ↗"
            : `Official ${board} qualification page ↗`}
        </a>
      </div>
      {hasSample ? (
        <p className="mt-3 text-xs text-muted-foreground">
          The sample materials are official Pearson PDFs, not past papers. Public QP, MS and ER
          links will appear here when Pearson releases them.
        </p>
      ) : null}
    </div>
  );
}

/** Whole-series archives such as tier ZIP bundles and full sample documents. */
function SeriesMaterialLink({ item, base }: { item: SeriesMaterial; base: string }) {
  const kind = materialLinkKind(item.url);
  const isZip = kind === "zip";
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50/70 px-2.5 py-1 text-xs font-semibold text-sky-900 transition-colors hover:border-sky-500 hover:bg-sky-50 sm:min-h-0"
      title={`${item.label} — ${base}`}
      aria-label={`${item.label} — ${base} (${isZip ? "ZIP download" : "opens directly"})`}
    >
      <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{item.label}</span>
    </a>
  );
}

/** Language materials always open directly and never enter the PDF viewer. */
function MaterialDocLink({ link, base }: { link: MaterialLink; base: string }) {
  const kind = materialLinkKind(link.url);
  const isZip = kind === "zip";
  const title = `${link.label} — ${base}`;
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="pressable inline-flex min-h-11 items-center gap-1.5 rounded-md border border-sky-200 bg-sky-50/70 px-2.5 py-1 text-xs font-semibold text-sky-900 transition-colors hover:border-sky-500 hover:bg-sky-50 sm:min-h-0"
      title={title}
      aria-label={`${link.label} — ${base} (${kind === "audio" ? "opens audio directly" : isZip ? "ZIP download" : "opens directly"})`}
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
  label,
  short,
  board,
  base,
  backPath,
  emphasis = false,
}: {
  paper: PaperEntry;
  docKey: PaperDocKey;
  label: string;
  short: string;
  board: string;
  base: string;
  backPath: string;
  emphasis?: boolean;
}) {
  const links = docViewerLinks(paper, docKey);
  if (!links) {
    return (
      <span
        className="inline-flex items-center rounded-md border border-dashed border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground/70"
        title={`${board} has not published an ${label.toLowerCase()} for this paper`}
      >
        <span aria-hidden="true">{short} n/a</span>
        <span className="sr-only">{label} not published for this paper</span>
      </span>
    );
  }

  const kind = documentLinkKind(links.src);
  const zip = kind === "zip";
  const className = `inline-flex min-h-11 items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors sm:min-h-0 ${
    emphasis
      ? "border-primary/30 bg-accent text-primary hover:border-primary"
      : docKey === "ms"
        ? "border-teal-200 bg-teal-50/70 text-teal-800 hover:border-teal-500 hover:bg-teal-50"
        : "border-border bg-white text-foreground hover:border-primary hover:bg-accent hover:text-primary"
  }`;
  const title = zip ? `${label} (ZIP download) — ${base}` : `${label} — ${base}`;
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
        className={className}
        title={title}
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
        title: `${base} · ${label}`,
        base,
        back: backPath,
      }}
      className={className}
      title={title}
    >
      {body}
    </Link>
  );
}
