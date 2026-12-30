import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CalendarDays, Download } from "lucide-react";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import {
  buildIcsText,
  icsFilename,
} from "@/lib/ics-timetable";

function downloadIcs(board: string, year: number, month: number, exams: (typeof TIMETABLES)[number]["exams"][number][]) {
  const text = buildIcsText({ board, year, month, exams });
  const blob = new Blob([text], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const filename = icsFilename(board, year, month);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
import {
  ALL_VALUE,
  TIMETABLES,
  boardChoices,
  countDateGroups,
  filterExams,
  formatCheckedDate,
  formatExamDate,
  getStatusLabel,
  groupExamsByDate,
  summariseTimetables,
} from "@/lib/exam-timetable";
import { InfoNote, ToolCard, ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";

export const Route = createFileRoute("/study-tools/exam-timetable/list")({
  head: ({ matches }) => {
    // This route is nested under the exam timetable route, whose head also
    // emits a canonical link. TanStack Router concatenates parent and child
    // links without deduplicating rel="canonical", so drop the parent's
    // canonical here and let this page's own canonical link be the only one.
    for (const match of matches) {
      if (String(match.routeId) === "/study-tools/exam-timetable" && match.links) {
        match.links = match.links.filter((link) => link && link.rel !== "canonical");
      }
    }
    return pageHead({
      title: "Summer 2027 exam timetable — list view",
      description:
        "See the official Summer 2027 GCSE and A-Level exam dates as a plain text list. Filter by board and month. Dates come only from each board's own timetable PDF.",
      path: "/study-tools/exam-timetable/list",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
        { name: "Exam timetable", path: "/study-tools/exam-timetable" },
        { name: "List view", path: "/study-tools/exam-timetable/list" },
      ]),
    });
  },
  component: ListViewPage,
});

const selectClass =
  "min-h-11 w-full rounded-md border border-input bg-background px-3 text-base font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm";

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function yearMonthValue(year: number, month: number): string {
  return `${year}-${pad(month + 1)}`;
}

function parseYearMonth(value: string): { year: number; month: number } | null {
  const parts = value.split("-");
  if (parts.length !== 2) return null;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  if (!Number.isFinite(year) || !Number.isFinite(month)) return null;
  return { year, month };
}

function yearMonthLabel(year: number, month: number): string {
  return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(
    new Date(Date.UTC(year, month, 1)),
  );
}

function examRow(exam: (typeof TIMETABLES)[number]["exams"][number]) {
  return (
    <div className="grid gap-1.5 rounded-lg border border-border bg-white px-3 py-2.5 sm:grid-cols-12 sm:gap-x-4">
      <div className="sm:col-span-2">
        <span className="font-mono-num rounded border border-border bg-muted/40 px-1.5 py-0.5 text-xs font-semibold text-foreground">
          {exam.date}
        </span>
      </div>
      <div className="sm:col-span-1">
        <span
          className={`inline-flex min-h-7 w-11 justify-center rounded-md border px-1.5 py-0.5 text-[11px] font-bold ${
            exam.session === "AM"
              ? "border-sky-200 bg-sky-50 text-sky-900"
              : "border-amber-200 bg-amber-50 text-amber-900"
          }`}
        >
          {exam.session || "—"}
        </span>
      </div>
      <div className="sm:col-span-2">
        <p className="text-sm font-semibold text-foreground">{exam.subject}</p>
      </div>
      <div className="sm:col-span-3">
        <p className="text-xs leading-relaxed text-muted-foreground">{exam.component}</p>
      </div>
      <div className="sm:col-span-1">
        <span className="font-mono-num rounded border border-border bg-muted/40 px-1.5 py-0.5 text-xs font-semibold text-foreground">
          {exam.code}
        </span>
      </div>
      <div className="sm:col-span-1">
        <span className="text-xs text-muted-foreground">{exam.duration}</span>
      </div>
      <div className="sm:col-span-1">
        <span className="text-xs text-muted-foreground">{exam.qualification}</span>
      </div>
      <div className="sm:col-span-1">
        <span className="text-xs text-muted-foreground">{exam.board}</span>
      </div>
      {exam.tier ? (
        <div className="sm:col-span-1">
          <span className="rounded-full border border-violet-200 bg-violet-50 px-1.5 py-0.5 text-[11px] font-semibold text-violet-800">
            {exam.tier}
          </span>
        </div>
      ) : null}
    </div>
  );
}

function ListGroup({ date, exams }: { date: string; exams: (typeof TIMETABLES)[number]["exams"][number][] }) {
  return (
    <section aria-labelledby={`list-date-${date}`} className="mt-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg bg-violet-50 px-3 py-2">
        <h3
          id={`list-date-${date}`}
          className="min-w-0 break-words font-serif-display text-base font-semibold text-violet-950"
        >
          {formatExamDate(date, "long")}
        </h3>
        <span className="text-[11px] font-semibold uppercase tracking-wide text-violet-700">
          {exams.length} exam{exams.length === 1 ? "" : "s"}
        </span>
      </div>
      <div className="mt-2">
        {exams.map((exam) => (
          <div key={exam.id} className="min-w-0">
            {examRow(exam)}
          </div>
        ))}
      </div>
    </section>
  );
}

function ListViewPage() {
  const summary = summariseTimetables();
  const [board, setBoard] = useState(ALL_VALUE);

  // Month selector: start at the earliest exam month with data, else current month.
  const allDates = useMemo(() => {
    const ds = new Set<string>();
    for (const item of TIMETABLES) {
      for (const exam of item.exams) ds.add(exam.date);
    }
    return [...ds].sort();
  }, []);

  const initial = useMemo(() => {
    if (allDates.length > 0) {
      const [y, m] = allDates[0].split("-").map(Number) as [number, number];
      return { year: y, month: m - 1 };
    }
    const now = new Date();
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() };
  }, [allDates]);

  const [chosenYear, setChosenYear] = useState(initial.year);
  const [chosenMonth, setChosenMonth] = useState(initial.month);

  const exams = useMemo(() => filterExams(TIMETABLES, { board, fromDate: "", toDate: "", query: "" }), [
    board,
  ]);
  const selectedBoard = TIMETABLES.find((item) => item.board === board) ?? null;

  const visibleExams = useMemo(
    () =>
      exams.filter((exam) => {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(exam.date);
        if (!match) return false;
        const [, ey, em] = [match[1], Number(match[2]), Number(match[3])];
        return ey === chosenYear && em === chosenMonth + 1;
      }),
    [exams, chosenYear, chosenMonth],
  );

  const yearOptions = useMemo(() => {
    const ys = new Set<number>();
    for (const exam of exams) {
      const match = /^(\d{4})-/.exec(exam.date);
      if (match) ys.add(Number(match[1]));
    }
    if (ys.size === 0) {
      const now = new Date();
      ys.add(now.getUTCFullYear());
    }
    return [...ys].sort((a, b) => a - b);
  }, [exams]);

  const monthOptions = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  function yearMonthSelectValue() {
    return yearMonthValue(chosenYear, chosenMonth);
  }

  function setYearMonthByValue(value: string) {
    const parsed = parseYearMonth(value);
    if (!parsed) return;
    setChosenYear(parsed.year);
    setChosenMonth(parsed.month);
  }

  const groups = useMemo(() => groupExamsByDate(visibleExams), [visibleExams]);

  return (
    <div>
      <ToolHero
        eyebrow="Exam timetable"
        title="Summer 2027 exam timetable — list"
        lede="View the official Summer 2027 GCSE and A-Level exam dates as a plain text list. Filter by board and month, then read each paper in its own row. Every date comes from the board's own timetable."
        current="Exam timetable"
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <ToolSubnav current="exam-timetable" />

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {summary.series} · {summary.exams.toLocaleString("en-GB")} exams across{" "}
              {summary.publishedBoards} of {summary.boards} boards published
            </span>
          </span>
          <span>Official sources checked {formatCheckedDate(summary.checkedAt)}</span>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <label
              htmlFor="list-board"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              Board
            </label>
            <select
              id="list-board"
              value={board}
              onChange={(event) => setBoard(event.target.value)}
              className={selectClass}
            >
              <option value={ALL_VALUE}>All boards</option>
              {boardChoices().map((item) => (
                <option key={item.board} value={item.board}>
                  {item.board}
                  {item.status === "published"
                    ? ` (${item.count.toLocaleString("en-GB")})`
                    : " (not published)"}
                </option>
              ))}
            </select>
          </div>
          <div className="min-w-0">
            <label
              htmlFor="list-month"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              Month
            </label>
            <select
              id="list-month"
              value={yearMonthSelectValue()}
              onChange={(event) => setYearMonthByValue(event.target.value)}
              className={selectClass}
            >
              {yearOptions.map((year) =>
                monthOptions.map((month) => (
                  <option key={`${year}-${month}`} value={yearMonthValue(year, month)}>
                    {yearMonthLabel(year, month)}
                  </option>
                )),
              )}
            </select>
          </div>
        </div>

        {selectedBoard?.status === "not_published" ? (
          <div role="status" className="mt-4">
            <div className="flex flex-col gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3.5 text-sm text-amber-950 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex min-w-0 items-start gap-2.5">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 9v4m0 4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                <div className="min-w-0">
                  <p className="font-semibold">
                    {selectedBoard.board} Summer 2027 timetable is {getStatusLabel(selectedBoard.status).toLowerCase()}.
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed">
                    Checked {formatCheckedDate(selectedBoard.checkedAt)}. No {selectedBoard.board} rows
                    are shown because the board has not published an official Summer 2027 timetable.
                  </p>
                  {selectedBoard.sourcePage ? (
                    <a
                      href={selectedBoard.sourcePage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-950 underline decoration-amber-500 underline-offset-2 hover:text-amber-800"
                    >
                      Check the official {selectedBoard.board} timetable page
                      <svg className="h-3 w-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m4 0h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2Z" />
                      </svg>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <ToolCard className="mt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-violet-100 pb-3">
            <div>
              <h2 className="font-serif-display text-xl font-semibold text-violet-950">
                {yearMonthLabel(chosenYear, chosenMonth)}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground" role="status" aria-live="polite">
                Showing {visibleExams.length.toLocaleString("en-GB")} exam{visibleExams.length === 1 ? "" : "s"}{" "}
                {selectedBoard ? `· ${selectedBoard.board}` : ""}
              </p>
            </div>
            <span className="text-xs font-medium text-muted-foreground">
              Dates from official board Summer 2027 timetables
            </span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs leading-relaxed text-muted-foreground">
            <span>
              Showing {visibleExams.length.toLocaleString("en-GB")} exam{visibleExams.length === 1 ? "" : "s"}{" "}
              across {groups.length} date{groups.length === 1 ? "" : "s"}.
            </span>
            {selectedBoard ? (
              <span className="font-medium text-foreground">
                Board: {selectedBoard.board}
              </span>
            ) : (
              <span className="font-medium text-foreground">All boards</span>
            )}
          </div>
          <div className="mt-3">
            <InfoNote>
              <strong>How this is built.</strong> The list reads the same Summer 2027 exam rows as the
              main timetable page — one row per paper, per session, per board. It does not estimate,
              guess or copy dates from a third party. For the month grid view, open the calendar view.
              For the full paper-level detail, open the official source PDF on the board's site.
            </InfoNote>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => downloadIcs(selectedBoard?.board ?? "All boards", chosenYear, chosenMonth, visibleExams)}
              disabled={visibleExams.length === 0}
              className="btn btn-primary inline-flex min-h-11 items-center gap-1.5 px-4 text-sm disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download .ics — {yearMonthLabel(chosenYear, chosenMonth)}
              {selectedBoard ? ` (${selectedBoard.board})` : " (all boards)"}
            </button>
            <span className="text-xs text-muted-foreground">
              One calendar file per board and month. Times are defaults (AM 09:00 / PM 13:00) because the board timetable data records only the date and session, not a clock time.
            </span>
          </div>

          {groups.length === 0 ? (
            <div role="status" className="mt-3">
              <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
                No exams in {yearMonthLabel(chosenYear, chosenMonth)}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                There are no official Summer 2027 exam rows for the selected board in this month.
              </p>
            </div>
          ) : (
            <div className="min-w-0">
              {groups.map((group) => (
                <ListGroup key={group.date} date={group.date} exams={group.exams} />
              ))}
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs leading-relaxed text-muted-foreground">
            <span>
              Showing {visibleExams.length.toLocaleString("en-GB")} exam{visibleExams.length === 1 ? "" : "s"}{" "}
              across {groups.length} date{groups.length === 1 ? "" : "s"}.
            </span>
            {selectedBoard ? (
              <span className="font-medium text-foreground">
                Board: {selectedBoard.board}
              </span>
            ) : (
              <span className="font-medium text-foreground">All boards</span>
            )}
          </div>

          <div className="mt-3">
            <InfoNote>
              <strong>How this is built.</strong> The list reads the same Summer 2027 exam rows as the
              main timetable page — one row per paper, per session, per board. It does not estimate,
              guess or copy dates from a third party. For the month grid view, open the calendar view.
              For the full paper-level detail, open the official source PDF on the board's site.
            </InfoNote>
          </div>
        </ToolCard>

        <section
          className="card-panel mt-5 min-w-0 p-5 sm:p-6"
          aria-labelledby="list-sources-heading"
        >
          <h2
            id="list-sources-heading"
            className="font-serif-display text-xl font-semibold text-violet-950"
          >
            Official sources
          </h2>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            Each board's rows come from a timetable page, PDF or spreadsheet published by that board
            for Summer 2027. Sources were checked on {formatCheckedDate(summary.checkedAt)}. Open the
            official document to confirm a room, start time or late change.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TIMETABLES.map((item) => (
              <article
                key={item.board}
                className="min-w-0 rounded-xl border border-violet-100 bg-white p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif-display text-base font-semibold text-violet-950">
                    {item.board}
                  </h3>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      item.status === "published"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-amber-300 bg-amber-50 text-amber-900"
                    }`}
                  >
                    {getStatusLabel(item.status)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {item.series} · checked {formatCheckedDate(item.checkedAt)}
                  {item.status === "published"
                    ? ` · ${item.exams.length.toLocaleString("en-GB")} rows`
                    : " · no rows"}
                </p>
                <div className="mt-2 flex flex-col gap-1.5">
                  {item.sourceLinks.length > 0 ? (
                    item.sourceLinks.map((link) => (
                      <a
                        key={`${item.board}:${link.url}`}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1 break-words text-xs font-semibold text-violet-800 hover:text-violet-950 hover:underline"
                      >
                        <span className="min-w-0 break-words">{link.label}</span>
                        <svg className="h-3 w-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m4 0h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2Z" />
                        </svg>
                      </a>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">No official link recorded.</span>
                  )}
                </div>
                <details className="mt-2 text-[11px] leading-relaxed text-muted-foreground">
                  <summary className="cursor-pointer font-semibold text-foreground">
                    Notes and limits
                  </summary>
                  <p className="mt-1.5 break-words">{item.notes}</p>
                </details>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
