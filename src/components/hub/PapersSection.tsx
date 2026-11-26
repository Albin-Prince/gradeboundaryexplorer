import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, FileText } from "lucide-react";

import { useServerFn } from "@tanstack/react-start";
import { getSubjectPapers } from "@/lib/papers.functions";
import { countDocuments, type PaperEntry, type SubjectPapers } from "@/lib/papers";

const DOCS = [
  { key: "qp", label: "Question paper", short: "QP" },
  { key: "ms", label: "Mark scheme", short: "MS" },
  { key: "er", label: "Examiner report", short: "ER" },
] as const;

const FIRST_VISIBLE = 4;

export function PapersSection({
  board,
  subject,
  backPath,
}: {
  board: string;
  subject: string;
  backPath: string;
}) {
  const fetchPapers = useServerFn(getSubjectPapers);
  const [data, setData] = useState<SubjectPapers | null>(null);
  const [open, setOpen] = useState<string[]>([]);
  const [visible, setVisible] = useState(FIRST_VISIBLE);

  useEffect(() => {
    let alive = true;
    fetchPapers({ data: { board, subject } })
      .then((papers) => {
        if (!alive || !papers) return;
        setData(papers);
        setOpen(papers.papers[0] ? [papers.papers[0].id] : []);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [board, subject, fetchPapers]);

  if (!data) return null;

  const total = countDocuments(data);
  if (total === 0) return null;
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
            Past papers & mark schemes
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            {total.toLocaleString("en-GB")} official {board} documents across {data.papers.length}{" "}
            series, opened in the viewer here. Files stay on {board}'s own servers.
          </p>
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
            return (
              <div
                key={row.id}
                className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
              >
                <button
                  type="button"
                  onClick={() => toggle(row.id)}
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-muted/60"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate font-bold">{row.label}</span>
                    {index === 0 && <span className="chip shrink-0">Latest</span>}
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {row.papers.length} paper{row.papers.length === 1 ? "" : "s"}
                  </span>
                </button>

                {expanded && (
                  <ul className="divide-y divide-border border-t border-border">
                    {row.papers.map((paper) => (
                      <li
                        key={paper.code}
                        className="flex flex-col gap-1.5 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-2"
                      >
                        <span className="text-sm font-medium">{paper.label}</span>
                        <span className="flex flex-wrap gap-1.5">
                          {DOCS.map((doc) => (
                            <DocLink
                              key={doc.key}
                              paper={paper}
                              docKey={doc.key}
                              label={doc.label}
                              short={doc.short}
                              board={board}
                              base={`${subject} · ${row.label} · ${paper.label}`}
                              backPath={backPath}
                            />
                          ))}
                        </span>
                      </li>
                    ))}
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

function DocLink({
  paper,
  docKey,
  label,
  short,
  board,
  base,
  backPath,
}: {
  paper: PaperEntry;
  docKey: "qp" | "ms" | "er";
  label: string;
  short: string;
  board: string;
  base: string;
  backPath: string;
}) {
  const url = paper[docKey];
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
        qp: paper.qp ?? undefined,
        ms: paper.ms ?? undefined,
        er: paper.er ?? undefined,
        back: backPath,
      }}
      className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-foreground transition-colors hover:border-primary hover:bg-accent hover:text-primary"
      title={`${label} — ${base}`}
    >
      <FileText className="h-3 w-3" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">{short}</span>
    </Link>
  );
}
