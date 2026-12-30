import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays, Download } from "lucide-react";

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

export const Route = createFileRoute("/study-tools/exam-timetable/calendar")({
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
      title: "Summer 2027 exam timetable — calendar view",
      description:
        "See the official Summer 2027 GCSE and A-Level exam dates as a month grid. Filter by board and move month to month. Dates come only from each board's own timetable PDF.",
      path: "/study-tools/exam-timetable/calendar",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
        { name: "Exam timetable", path: "/study-tools/exam-timetable" },
        { name: "Calendar view", path: "/study-tools/exam-timetable/calendar" },
      ]),
    });
  },
  component: CalendarViewPage,
});

const selectClass =
  "min-h-11 w-full rounded-md border border-input bg-background px-3 text-base font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm";

function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function monthSelectValue(year: number, month: number): string {
  return `${year}-${pad(month + 1)}`;
}

function parseMonthSelect(value: string): { year: number; month: number } | null {
  const parts = value.split("-");
  if (parts.length !== 2) return null;
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  if (!Number.isFinite(year) || !Number.isFinite(month)) return null;
  return { year, month };
}

function monthLabel(year: number, month: number): string {
  return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(
    new Date(Date.UTC(year, month, 1)),
  );
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

function firstWeekday(year: number, month: number): number {
  // Monday = 0 .. Sunday = 6, matching the grid below.
  return ((new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7);
}

const WEEKDAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function ExamChip({ exam }: { exam: (typeof TIMETABLES)[number]["exams"][number] }) {
  const sessionClass =
    exam.session === "AM"
      ? "border-sky-200 bg-sky-50 text-sky-900"
      : "border-amber-200 bg-amber-50 text-amber-900";

  return (
    <span
      className={`inline-flex min-h-7 max-w-full flex-shrink-0 flex-col rounded border px-1 py-0.5 text-[10px] leading-tight font-medium ${sessionClass}`}
      title={`${exam.subject} · ${exam.component} · ${exam.code} · ${exam.session}`}
    >
      <span className="font-semibold leading-none">{exam.subject}</span>
      <span className="truncate leading-none opacity-80">{exam.code}</span>
      <span className="opacity-70">{exam.session}</span>
    </span>
  );
}

function CalendarMonth({
  year,
  month,
  exams,
}: {
  year: number;
  month: number;
  exams: (typeof TIMETABLES)[number]["exams"][number][];
}) {
  const days = daysInMonth(year, month);
  const startDay = firstWeekday(year, month);
  const columns = Array.from({ length: days + startDay }, (_, i) => {
    if (i < startDay) return null;
    return i - startDay + 1;
  });

  // Index exams by day-of-month.
  const byDay = new Map<number, (typeof TIMETABLES)[number]["exams"][number][]>();
  for (const exam of exams) {
    if (!/^(\d{4})-(\d{2})-(\d{2})$/.test(exam.date)) continue;
    const [, ey, em] = exam.date.split("-").map(Number) as [number, number, number];
    if (ey === year && em === month + 1) {
      const day = new Date(Date.UTC(year, month, 1)).getUTCDate();
      // No-op; we handle below.
    }
  }
  for (const exam of exams) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(exam.date);
    if (!match) continue;
    const [ey, em, ed] = [match[1], Number(match[2]), Number(match[3])];
    if (ey === String(year) && em === month + 1) {
      const list = byDay.get(ed) ?? [];
      list.push(exam);
      byDay.set(ed, list);
    }
  }

  return (
    <div className="min-w-0">
      <div
        className="mb-2 grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        aria-hidden="true"
      >
        {WEEKDAY_LABELS.map((label) => (
          <div key={label} className="py-1">
            {label}
          </div>
        ))}
      </div>
      <div
        className="min-w-0 rounded-lg border border-border bg-white"
        role="grid"
        aria-label={`${monthLabel(year, month)} exam calendar`}
      >
        {Array.from({ length: Math.ceil((days + startDay) / 7) }).map((_, weekIndex) => (
          <div key={weekIndex} className="grid grid-cols-7 gap-1" role="row">
            {Array.from({ length: 7 }).map((_, dayIndex) => {
              const flatIndex = weekIndex * 7 + dayIndex;
              const dayOfMonth = columns[flatIndex];
              if (dayOfMonth === undefined || dayOfMonth === null) {
                return <div key={flatIndex} className="py-2" role="gridcell" />;
              }
              const dayExams = byDay.get(dayOfMonth) ?? [];
              const isToday =
                dayOfMonth === new Date().getUTCDate() &&
                month === new Date().getUTCMonth() &&
                year === new Date().getUTCFullYear();

              return (
                <div
                  key={flatIndex}
                  className={`min-w-0 rounded-md border ${isToday ? "border-violet-300 bg-violet-50" : "border-border bg-white"} p-0.5 ${dayExams.length === 0 ? "py-2" : "py-1"}`}
                  role="gridcell"
                  aria-label={`${dayOfMonth} ${monthLabel(year, month)}${dayExams.length > 0 ? `, ${dayExams.length} exam(s)` : ""}`}
                >
                  <div
                    className={`flex items-center justify-between rounded-t px-1 py-0.5 text-[11px] font-semibold ${isToday ? "bg-violet-100 text-violet-950" : "bg-border text-muted-foreground"}`}
                  >
                    {dayOfMonth}
                  </div>
                  <div className="min-w-0 flex flex-wrap gap-0.5 overflow-hidden">
                    {dayExams.slice(0, 4).map((exam) => (
                      <ExamChip key={exam.id} exam={exam} />
                    ))}
                    {dayExams.length > 4 ? (
                      <span className="rounded border border-dashed px-0.5 text-[10px] leading-tight text-muted-foreground">
                        +{dayExams.length - 4}
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {exams.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">
          No exams in {monthLabel(year, month)} for the selected board.
        </p>
      ) : (
        <p className="mt-2 text-xs text-muted-foreground">
          Showing {exams.length} exam{exams.length === 1 ? "" : "s"} in{" "}
          {monthLabel(year, month)}.
        </p>
      )}
    </div>
  );
}

function CalendarViewPage() {
  const summary = summariseTimetables();
  const [board, setBoard] = useState(ALL_VALUE);

  // Month selector state: start at the earliest exam month across all boards,
  // falling back to the current month.
  const firstDate = useMemo(() => {
    let min = "";
    for (const item of TIMETABLES) {
      for (const exam of item.exams) {
        if (!min || exam.date < min) min = exam.date;
      }
    }
    return min;
  }, []);

  const initial = useMemo(() => {
    if (firstDate && /^(\d{4})-(\d{2})-/.test(firstDate)) {
      const [y, m] = firstDate.split("-").map(Number) as [number, number];
      return { year: y, month: m - 1 };
    }
    const now = new Date();
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() };
  }, [firstDate]);

  const [chosenYear, setChosenYear] = useState(initial.year);
  const [chosenMonth, setChosenMonth] = useState(initial.month);

  const exams = useMemo(() => filterExams(TIMETABLES, { board }), [board]);
  const visibleExams = useMemo(
    () => exams.filter((exam) => {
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

  function monthValue(): string {
    return monthSelectValue(chosenYear, chosenMonth);
  }

  function setMonthByValue(value: string) {
    const parsed = parseMonthSelect(value);
    if (!parsed) return;
    setChosenYear(parsed.year);
    setChosenMonth(parsed.month);
  }

  function previousMonth() {
    let y = chosenYear;
    let m = chosenMonth - 1;
    if (m < 0) {
      m = 11;
      y -= 1;
    }
    // Clamp to a year that has data when possible.
    if (!yearOptions.includes(y) && yearOptions.length > 0) {
      y = yearOptions[0];
      m = 11;
    }
    setChosenYear(y);
    setChosenMonth(m);
  }

  function nextMonth() {
    let y = chosenYear;
    let m = chosenMonth + 1;
    if (m > 11) {
      m = 0;
      y += 1;
    }
    if (!yearOptions.includes(y) && yearOptions.length > 0) {
      y = yearOptions[yearOptions.length - 1];
      m = 0;
    }
    setChosenYear(y);
    setChosenMonth(m);
  }

  const selectedBoard = TIMETABLES.find((item) => item.board === board) ?? null;
  const selectedUnpublished = selectedBoard?.status === "not_published";

  return (
    <div>
      <ToolHero
        eyebrow="Exam timetable"
        title="Summer 2027 exam timetable — calendar"
        lede="View the official Summer 2027 GCSE and A-Level exam dates as a month grid. Filter by board, move month to month, and tap any day to see the exams on it. Every date comes from the board's own timetable."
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
              htmlFor="calendar-board"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              Board
            </label>
            <select
              id="calendar-board"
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
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-0">
              <label
                htmlFor="calendar-month"
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                Month
              </label>
              <select
                id="calendar-month"
                value={monthValue()}
                onChange={(event) => setMonthByValue(event.target.value)}
                className={selectClass}
              >
                {yearOptions.map((year) =>
                  monthOptions.map((month) => (
                    <option key={`${year}-${month}`} value={monthSelectValue(year, month)}>
                      {monthLabel(year, month)}
                    </option>
                  )),
                )}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={previousMonth}
                className="pressable inline-flex min-h-10 items-center gap-1 rounded-md border border-violet-200 bg-white px-3 text-xs font-semibold text-violet-800 transition-colors hover:bg-violet-50"
                aria-label="Previous month"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <span className="text-sm font-semibold text-violet-950 min-w-0 flex-1 text-center sm:text-left">
                {monthLabel(chosenYear, chosenMonth)}
              </span>
              <button
                type="button"
                onClick={nextMonth}
                className="pressable inline-flex min-h-10 items-center gap-1 rounded-md border border-violet-200 bg-white px-3 text-xs font-semibold text-violet-800 transition-colors hover:bg-violet-50"
                aria-label="Next month"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {selectedUnpublished && selectedBoard ? (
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
          <h2 className="font-serif-display text-xl font-semibold text-violet-950">
            {monthLabel(chosenYear, chosenMonth)}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Each cell shows the exams on that day for the selected board. AM exams are in blue, PM
            exams in amber. A board with no published timetable shows no rows for any month.
          </p>
          <div className="mt-4">
            <CalendarMonth year={chosenYear} month={chosenMonth} exams={visibleExams} />
          </div>
          <div className="mt-3">
            <InfoNote>
              <strong>How this is built.</strong> The calendar reads the same Summer 2027 exam rows as the
              main timetable page — one row per paper, per session, per board. It does not estimate,
              guess or copy dates from a third party. For the full paper-level detail, open the main
              timetable page or the official source PDF on the board's site.
            </InfoNote>
          </div>
          {selectedBoard && selectedBoard.status === "published" && visibleExams.length > 0 ? (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => downloadIcs(selectedBoard.board, chosenYear, chosenMonth, visibleExams)}
                className="btn btn-primary inline-flex min-h-11 items-center gap-1.5 px-4 text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download .ics — {monthLabel(chosenYear, chosenMonth)}
                {` (${selectedBoard.board})`}
              </button>
              <span className="text-xs text-muted-foreground">
                One calendar file per board and month. Times are defaults (AM 09:00 / PM 13:00) because the board timetable data records only the date and session, not a clock time.
              </span>
            </div>
          ) : visibleExams.length === 0 ? (
            <div className="mt-4 text-xs text-muted-foreground">
              No exams to export for the selected board and month.
            </div>
          ) : null}
        </ToolCard>

        <section
          className="card-panel mt-5 min-w-0 p-5 sm:p-6"
          aria-labelledby="calendar-sources-heading"
        >
          <h2
            id="calendar-sources-heading"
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
