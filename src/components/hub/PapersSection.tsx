import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, FileText } from "lucide-react";

import { useServerFn } from "@tanstack/react-start";
import { getSubjectPapers } from "@/lib/papers.functions";
import { countDocuments, type PaperEntry, type SubjectPapers } from "@/lib/papers";
import { lastViewedBase } from "@/lib/viewer-memory";
import MISSING_RESOURCES_RAW from "@/data/missing-paper-resources.json";

type MissingResource = { sample: string; official: string };
const MISSING_RESOURCES = MISSING_RESOURCES_RAW as unknown as Record<
  string,
  Record<string, MissingResource>
>;

/** Documents shown as a pill on each paper row. Reports belong to the series. */
const PAPER_DOCS = [
  { key: "qp", label: "Question paper", short: "QP" },
  { key: "ms", label: "Mark scheme", short: "MS" },
] as const;

const FIRST_VISIBLE = 4;

const baseOf = (subject: string, seriesLabel: string, paperLabel: string) =>
  `${subject} · ${seriesLabel} · ${paperLabel}`;

export function PapersSection({
  board,
  subject,
  subjectName,
  backPath,
}: {
  board: string;
  subject: string;
  subjectName?: string;
  backPath: string;
}) {
  const displaySubject = subjectName ?? subject;
  const missingResource = MISSING_RESOURCES[board]?.[subject];
  const fetchPapers = useServerFn(getSubjectPapers);
  const [data, setData] = useState<SubjectPapers | null>(null);
  const [open, setOpen] = useState<string[]>([]);
  const [visible, setVisible] = useState(FIRST_VISIBLE);
  const [lastBase, setLastBase] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    fetchPapers({ data: { board, subject } })
      .then((papers) => {
        if (!alive || !papers) return;
        setData(papers);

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
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [board, subject, displaySubject, fetchPapers]);

  if (!data) {
    return missingResource ? (
      <MissingPapers resource={missingResource} name={displaySubject} />
    ) : null;
  }

  const total = countDocuments(data);
  if (total === 0) {
    return missingResource ? (
      <MissingPapers resource={missingResource} name={displaySubject} />
    ) : null;
  }
  const series = data.papers.slice(0, visible);

  function toggle(id: string) {
    setOpen((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <section aria-labelledby="papers-heading" className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="papers-heading" className="section-title">
            Past papers, mark schemes & examiner reports
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            {total.toLocaleString("en-GB")} official {board} documents across {data.papers.length}{" "}
            series, opened in the viewer here. Files stay on {board}'s own servers.
          </p>
          {board === "Edexcel" && (
            <p className="mt-1 max-w-2xl text-xs text-muted-foreground">
              Pearson keeps its newest series (2025–26) behind a secure login, so the links above
              are the public copies.
            </p>
          )}
        </div>
        <a
          href={data.page}
          target="_blank"
          rel="noopener noreferrer"
          className="link-accent shrink-0 text-sm"
        >
          All {board} resources ↗
        </a>
      </div>

      <div className="mt-4 space-y-3">
        {series.map((row, index) => {
          const expanded = open.includes(row.id);
          const papers = row.papers.filter((paper) => paper.qp || paper.ms);
          const report = row.papers.find((paper) => paper.er);
          return (
            <div
              key={row.id}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <div className="flex flex-wrap items-center gap-2 px-4 py-2">
                <button
                  type="button"
                  onClick={() => toggle(row.id)}
                  aria-expanded={expanded}
                  className="flex min-w-0 flex-1 items-center gap-2.5 py-1.5 text-left transition-colors hover:text-primary"
                >
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                      expanded ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate font-bold">{row.label}</span>
                  {index === 0 && <span className="chip shrink-0">Latest</span>}
                  {papers.length > 0 && (
                    <span className="ml-auto shrink-0 pl-2 text-xs text-muted-foreground">
                      {papers.length} paper{papers.length === 1 ? "" : "s"}
                    </span>
                  )}
                </button>

                {report && (
                  <DocLink
                    paper={report}
                    docs={{
                      qp: row.papers.find((paper) => paper.qp)?.qp ?? null,
                      ms: row.papers.find((paper) => paper.ms)?.ms ?? null,
                      er: report.er,
                    }}
                    docKey="er"
                    label="Examiner report"
                    short="ER"
                    board={board}
                    base={`${displaySubject} · ${row.label}`}
                    backPath={backPath}
                    emphasis
                  />
                )}
              </div>

              {expanded && (
                <ul className="divide-y divide-border border-t border-border">
                  {papers.length === 0 && (
                    <li className="px-4 py-2.5 text-sm text-muted-foreground">
                      No question paper or mark scheme published for this series.
                    </li>
                  )}
                  {papers.map((paper) => {
                    const base = baseOf(displaySubject, row.label, paper.label);
                    const isLast = base === lastBase;
                    return (
                      <li
                        key={paper.code}
                        className="flex flex-col gap-1.5 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span className="text-sm font-medium">{paper.label}</span>
                          {isLast && <span className="chip shrink-0">Last opened</span>}
                        </span>
                        <span className="flex flex-wrap gap-1.5">
                          {PAPER_DOCS.filter((doc) => Boolean(paper[doc.key])).map((doc) => (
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
                        </span>
                      </li>
                    );
                  })}
                </ul>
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

function MissingPapers({ resource, name }: { resource: MissingResource; name: string }) {
  return (
    <section aria-labelledby="papers-heading" className="mt-12">
      <h2 id="papers-heading" className="section-title">
        Past papers, mark schemes &amp; examiner reports
      </h2>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
        Pearson has not published public question papers, mark schemes or examiner reports for this{" "}
        {name} specification yet. The first examined series is 2026, and Pearson currently keeps
        those materials behind its secure login.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={resource.sample}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Sample assessment materials (PDF) ↗
        </a>
        <a
          href={resource.official}
          target="_blank"
          rel="noopener noreferrer"
          className="link-accent text-sm"
        >
          Official Pearson qualification page ↗
        </a>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        The sample materials are official Pearson PDFs, not past papers. Public QP, MS and ER links
        will appear here when Pearson releases them.
      </p>
    </section>
  );
}

function DocLink({
  paper,
  docs,
  docKey,
  label,
  short,
  board,
  base,
  backPath,
  emphasis = false,
}: {
  paper: PaperEntry;
  docs?: { qp?: string | null; ms?: string | null; er?: string | null };
  docKey: "qp" | "ms" | "er";
  label: string;
  short: string;
  board: string;
  base: string;
  backPath: string;
  emphasis?: boolean;
}) {
  const trio = docs ?? paper;
  const url = trio[docKey];
  if (!url) {
    return (
      <span
        className="inline-flex items-center rounded-full border border-dashed border-border px-2.5 py-1 text-[11px] font-medium text-muted-foreground/70"
        title={`${board} has not published an ${label.toLowerCase()} for this paper`}
      >
        {short} n/a
      </span>
    );
  }

  return (
    <Link
      to="/viewer"
      search={{
        src: url,
        title: `${base} · ${label}`,
        base,
        doc: docKey,
        qp: trio.qp ?? undefined,
        ms: trio.ms ?? undefined,
        er: trio.er ?? undefined,
        back: backPath,
      }}
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors hover:border-primary hover:bg-accent hover:text-primary ${
        emphasis ? "border-primary/40 bg-accent/60 text-primary" : "border-border text-foreground"
      }`}
      title={`${label} — ${base}`}
    >
      <FileText className="h-3 w-3" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">{short}</span>
    </Link>
  );
}
