import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { AlertTriangle, CalendarDays, Clock, ExternalLink, RotateCcw, Search } from "lucide-react";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import {
  ALL_VALUE,
  TIMETABLES,
  UNTIERED_VALUE,
  boardChoices,
  countDateGroups,
  dateBounds,
  filterExams,
  formatCheckedDate,
  formatExamDate,
  getStatusLabel,
  groupExamsByDate,
  qualificationOptions,
  subjectOptions,
  summariseTimetables,
  tierLabel,
  tierOptions,
  type TimetableFilters,
} from "@/lib/exam-timetable";
import { InfoNote, ToolCard, ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";

export const Route = createFileRoute("/study-tools/exam-timetable")({
  head: () =>
    pageHead({
      title: "Summer 2027 exam timetable: GCSE & A-Level",
      description:
        "Search official Summer 2027 GCSE and A-Level exam dates for AQA, Edexcel, OCR, WJEC, Eduqas and CCEA. Filter by board, subject, tier and date. Dates come only from each board's own timetable PDF.",
      path: "/study-tools/exam-timetable",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
        { name: "Exam timetable", path: "/study-tools/exam-timetable" },
      ]),
    }),
  component: ExamTimetablePage,
});

const selectClass =
  "min-h-11 w-full rounded-md border border-input bg-background px-3 text-base font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm";
const inputClass =
  "min-h-11 w-full rounded-md border border-input bg-background px-3 text-base text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm";

function untieredAvailable(board: string, qualification: string, subject: string): boolean {
  return TIMETABLES.some(
    (item) =>
      (!board || item.board === board) &&
      item.exams.some(
        (exam) =>
          (!qualification || exam.qualification === qualification) &&
          (!subject || exam.subject === subject) &&
          !exam.tier,
      ),
  );
}

function keepTier(value: string, board: string, qualification: string, subject: string): string {
  if (!value) return "";
  if (value === UNTIERED_VALUE) {
    return untieredAvailable(board, qualification, subject) ? value : "";
  }
  return tierOptions(TIMETABLES, { board, qualification, subject }).includes(value) ? value : "";
}

function ExamTimetablePage() {
  const summary = summariseTimetables();
  const [board, setBoard] = useState(ALL_VALUE);
  const [qualification, setQualification] = useState(ALL_VALUE);
  const [subject, setSubject] = useState(ALL_VALUE);
  const [tier, setTier] = useState(ALL_VALUE);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [query, setQuery] = useState("");

  const qualifications = useMemo(() => qualificationOptions(TIMETABLES, { board }), [board]);
  const subjects = useMemo(
    () => subjectOptions(TIMETABLES, { board, qualification }),
    [board, qualification],
  );
  const namedTiers = useMemo(
    () => tierOptions(TIMETABLES, { board, qualification, subject }),
    [board, qualification, subject],
  );
  const hasUntiered = useMemo(
    () => untieredAvailable(board, qualification, subject),
    [board, qualification, subject],
  );
  const bounds = useMemo(
    () => dateBounds(TIMETABLES, { board, qualification, subject, tier }),
    [board, qualification, subject, tier],
  );

  const filters: TimetableFilters = {
    board,
    qualification,
    subject,
    tier,
    fromDate,
    toDate,
    query,
  };
  const rows = useMemo(
    () => filterExams(TIMETABLES, filters),
    [board, qualification, subject, tier, fromDate, toDate, query],
  );
  const groups = useMemo(() => groupExamsByDate(rows), [rows]);
  const selectedBoard = TIMETABLES.find((item) => item.board === board) ?? null;
  const selectedUnpublished = selectedBoard?.status === "not_published";
  const hasFilters = Boolean(
    board || qualification || subject || tier || fromDate || toDate || query.trim(),
  );
  const tierFilterVisible = namedTiers.length > 0 || hasUntiered || Boolean(tier);

  function clearDatesIfOutside(
    nextBoard: string,
    nextQual: string,
    nextSubject: string,
    nextTier: string,
  ) {
    const nextBounds = dateBounds(TIMETABLES, {
      board: nextBoard,
      qualification: nextQual,
      subject: nextSubject,
      tier: nextTier,
    });
    if (!nextBounds.min) {
      if (fromDate) setFromDate("");
      if (toDate) setToDate("");
      return;
    }
    if (fromDate && fromDate < nextBounds.min) setFromDate("");
    if (toDate && toDate > nextBounds.max) setToDate("");
  }

  function changeBoard(nextBoard: string) {
    const nextQual =
      qualification &&
      qualificationOptions(TIMETABLES, { board: nextBoard }).includes(qualification)
        ? qualification
        : "";
    const nextSubject =
      subject &&
      subjectOptions(TIMETABLES, { board: nextBoard, qualification: nextQual }).includes(subject)
        ? subject
        : "";
    const nextTier = keepTier(tier, nextBoard, nextQual, nextSubject);
    setBoard(nextBoard);
    setQualification(nextQual);
    setSubject(nextSubject);
    setTier(nextTier);
    clearDatesIfOutside(nextBoard, nextQual, nextSubject, nextTier);
  }

  function changeQualification(nextQual: string) {
    const nextSubject =
      subject && subjectOptions(TIMETABLES, { board, qualification: nextQual }).includes(subject)
        ? subject
        : "";
    const nextTier = keepTier(tier, board, nextQual, nextSubject);
    setQualification(nextQual);
    setSubject(nextSubject);
    setTier(nextTier);
    clearDatesIfOutside(board, nextQual, nextSubject, nextTier);
  }

  function changeSubject(nextSubject: string) {
    const nextTier = keepTier(tier, board, qualification, nextSubject);
    setSubject(nextSubject);
    setTier(nextTier);
    clearDatesIfOutside(board, qualification, nextSubject, nextTier);
  }

  function resetFilters() {
    setBoard(ALL_VALUE);
    setQualification(ALL_VALUE);
    setSubject(ALL_VALUE);
    setTier(ALL_VALUE);
    setFromDate("");
    setToDate("");
    setQuery("");
  }

  return (
    <div>
      <ToolHero
        eyebrow="Exam timetable"
        title="Summer 2027 exam timetable"
        lede="Find official GCSE and A-Level exam dates for AQA, Edexcel, OCR, WJEC, Eduqas and CCEA. Filter by board, subject, tier and date. Every date comes from the board's own timetable."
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

        <ToolCard className="mt-4">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-violet-100 pb-3">
            <div>
              <h2 className="font-serif-display text-xl font-semibold text-violet-950">
                Board coverage
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                We only list dates we can read from a board's official timetable. A board with no
                published timetable shows that plainly instead of estimated dates.
              </p>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasFilters}
              className="pressable inline-flex min-h-10 items-center gap-1.5 rounded-md border border-violet-200 bg-white px-3 text-xs font-semibold text-violet-800 transition-colors hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear filters
            </button>
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {boardChoices().map((item) => (
              <li
                key={item.board}
                className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-violet-100 bg-violet-50/40 px-3 py-2"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-violet-950">
                    {item.board}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {item.status === "published"
                      ? `${item.count.toLocaleString("en-GB")} exams`
                      : `Checked ${formatCheckedDate(item.checkedAt)}`}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                    item.status === "published"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-amber-300 bg-amber-50 text-amber-900"
                  }`}
                >
                  {getStatusLabel(item.status)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <InfoNote>
              <strong>Qualification scope.</strong> AQA and OCR rows cover GCSE and A-Level papers
              only; AS-only rows and Cambridge Nationals are excluded. WJEC, Eduqas and CCEA include
              AS units inside the A-Level rows. The qualification filter matches the labels stored
              from each board timetable, so check the board notes for AS unit details.
            </InfoNote>
          </div>
        </ToolCard>

        {TIMETABLES.filter((item) => item.status !== "published").map((item) => (
          <div
            key={item.board}
            role="status"
            className="mt-4 flex flex-col gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3.5 text-sm text-amber-950 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="flex min-w-0 items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-semibold">
                  {item.board} Summer 2027 timetable is {getStatusLabel(item.status).toLowerCase()}.
                </p>
                <p className="mt-0.5 text-xs leading-relaxed">
                  Checked {formatCheckedDate(item.checkedAt)}. No {item.board} rows are shown
                  because the board has not published an official Summer 2027 timetable on its site.
                </p>
                {item.sourcePage ? (
                  <a
                    href={item.sourcePage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-amber-950 underline decoration-amber-500 underline-offset-2 hover:text-amber-800"
                  >
                    Check the official {item.board} timetable page
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ))}

        <ToolCard className="mt-5">
          <h2 className="font-serif-display text-xl font-semibold text-violet-950">Filter exams</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0">
              <label
                htmlFor="timetable-board"
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                Board
              </label>
              <select
                id="timetable-board"
                value={board}
                onChange={(event) => changeBoard(event.target.value)}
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
                htmlFor="timetable-qualification"
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                Qualification
              </label>
              <select
                id="timetable-qualification"
                value={qualification}
                onChange={(event) => changeQualification(event.target.value)}
                disabled={qualifications.length === 0}
                className={`${selectClass} disabled:cursor-not-allowed disabled:opacity-55`}
              >
                <option value={ALL_VALUE}>GCSE and A-Level</option>
                {qualifications.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="timetable-subject"
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                Subject
              </label>
              <select
                id="timetable-subject"
                value={subject}
                onChange={(event) => changeSubject(event.target.value)}
                disabled={subjects.length === 0}
                className={`${selectClass} disabled:cursor-not-allowed disabled:opacity-55`}
              >
                <option value={ALL_VALUE}>
                  {subjects.length === 0 ? "No subjects for this board" : "All subjects"}
                </option>
                {subjects.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor="timetable-search"
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                Search subject, paper or code
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  id="timetable-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="e.g. Biology, Paper 1, 8461"
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>

            {tierFilterVisible ? (
              <div className="min-w-0">
                <label
                  htmlFor="timetable-tier"
                  className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                >
                  Tier
                </label>
                <select
                  id="timetable-tier"
                  value={tier}
                  onChange={(event) => setTier(event.target.value)}
                  className={selectClass}
                >
                  <option value={ALL_VALUE}>All tiers</option>
                  {namedTiers.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                  {hasUntiered || tier === UNTIERED_VALUE ? (
                    <option value={UNTIERED_VALUE}>Untiered</option>
                  ) : null}
                </select>
              </div>
            ) : null}

            <div className="min-w-0">
              <label
                htmlFor="timetable-from-date"
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                From date
              </label>
              <input
                id="timetable-from-date"
                type="date"
                value={fromDate}
                min={bounds.min || undefined}
                max={bounds.max || undefined}
                onChange={(event) => setFromDate(event.target.value)}
                disabled={!bounds.min}
                className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-55`}
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor="timetable-to-date"
                className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
              >
                To date
              </label>
              <input
                id="timetable-to-date"
                type="date"
                value={toDate}
                min={bounds.min || undefined}
                max={bounds.max || undefined}
                onChange={(event) => setToDate(event.target.value)}
                disabled={!bounds.min}
                className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-55`}
              />
            </div>

            <div className="flex items-end sm:col-span-2 lg:col-span-2">
              <p className="text-xs leading-relaxed text-muted-foreground">
                Pick the same date in both boxes for one day. Leave a box blank to keep that end
                open. All dates are ISO dates taken from the board timetable.
              </p>
            </div>
          </div>
          <div className="mt-3">
            <InfoNote>
              Filters search only the rows stored from each board's official Summer 2027 timetable
              PDF or spreadsheet. Nothing is estimated, guessed or copied from a third party. For the
              full per-subject list, open the official source PDF on the board's site.{" "}
              {selectedBoard ? (
                <>
                  Selected board: {selectedBoard.board} —{" "}
                  {selectedBoard.status === "published"
                    ? "official Summer 2027 timetable checked " +
                      formatCheckedDate(selectedBoard.checkedAt) +
                      "."
                    : "not published by the board; no rows shown."}
                </>
              ) : (
                <>All boards: dates checked {formatCheckedDate(summary.checkedAt)}.</>
              )}
            </InfoNote>
          </div>
        </ToolCard>

        <ToolCard className="mt-5">
          {selectedUnpublished && selectedBoard ? (
            <div role="status">
              <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
                No {selectedBoard.board} Summer 2027 timetable is published
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                We checked the board's own site on {formatCheckedDate(selectedBoard.checkedAt)}. The
                Summer 2027 rows come from Pearson's final Summer 2027 timetable PDFs and spreadsheets.
              </p>
              {selectedBoard.sourcePage ? (
                <a
                  href={selectedBoard.sourcePage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-4 inline-flex min-h-11 items-center gap-1.5 px-4 text-sm"
                >
                  Official {selectedBoard.board} exam timetables
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              <details className="mt-4 rounded-lg border border-border bg-muted/20 p-3 text-xs leading-relaxed text-muted-foreground">
                <summary className="cursor-pointer font-semibold text-foreground">
                  What we checked
                </summary>
                <p className="mt-2 break-words">{selectedBoard.notes}</p>
              </details>
            </div>
          ) : rows.length === 0 ? (
            <div role="status">
              <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
                No exams match these filters
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                {fromDate && toDate && fromDate > toDate
                  ? "The From date is after the To date. Swap the dates or clear one of them."
                  : "Try another subject, tier or date range. Only official Summer 2027 rows are listed."}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn btn-outline mt-4 inline-flex min-h-11 items-center gap-1.5 px-4 text-sm"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset all filters
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-violet-100 pb-3">
                <div>
                  <h2 className="font-serif-display text-2xl font-semibold text-violet-950">
                    Exam dates
                  </h2>
                  <p
                    className="mt-1 text-xs text-muted-foreground"
                    role="status"
                    aria-live="polite"
                  >
                    Showing {rows.length.toLocaleString("en-GB")} exam{rows.length === 1 ? "" : "s"} across{" "}
                    {countDateGroups(rows).toLocaleString("en-GB")} date
                    {countDateGroups(rows) === 1 ? "" : "s"}
                    {selectedBoard ? ` · ${selectedBoard.board}` : ""}
                    {fromDate || toDate
                      ? ` from ${fromDate ? formatExamDate(fromDate) : "…"} to ${toDate ? formatExamDate(toDate) : "…"}`
                      : ""}
                    {rows.length === 0 && !selectedUnpublished ? " · No exams match these filters." : ""}
                  </p>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  Dates from official board Summer 2027 timetables
                </span>
              </div>

              <div className="mt-4 space-y-4">
                {groups.map((group) => {
                  const headingId = `exam-date-${group.date}`;
                  return (
                    <section key={group.date} aria-labelledby={headingId}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg bg-violet-50 px-3 py-2">
                        <h3
                          id={headingId}
                          className="min-w-0 break-words font-serif-display text-base font-semibold text-violet-950"
                        >
                          {group.label}
                        </h3>
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-violet-700">
                          {group.exams.length} exam{group.exams.length === 1 ? "" : "s"}
                        </span>
                      </div>
                      <ul className="mt-1.5 divide-y divide-border overflow-hidden rounded-lg border border-border">
                        {group.exams.map((exam) => (
                          <li key={exam.id} className="min-w-0 px-3 py-3">
                            <div className="flex min-w-0 flex-wrap items-start gap-x-3 gap-y-1.5">
                              <span
                                className={`inline-flex w-11 shrink-0 justify-center rounded-md border px-1.5 py-0.5 text-[11px] font-bold ${
                                  exam.session === "AM"
                                    ? "border-sky-200 bg-sky-50 text-sky-900"
                                    : "border-amber-200 bg-amber-50 text-amber-900"
                                }`}
                              >
                                {exam.session || "—"}
                              </span>
                              <div className="min-w-0 flex-1 basis-52">
                                <p className="break-words text-sm font-semibold text-foreground">
                                  {exam.subject}
                                </p>
                                <p className="mt-0.5 break-words text-xs leading-relaxed text-muted-foreground">
                                  {exam.component}
                                </p>
                                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-muted-foreground">
                                  <span className="font-mono-num rounded border border-border bg-muted/40 px-1.5 py-0.5 font-semibold text-foreground">
                                    {exam.code}
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <Clock className="h-3 w-3" aria-hidden="true" />
                                    {exam.duration}
                                  </span>
                                  <span>{exam.qualification}</span>
                                  <span>{exam.board}</span>
                                  {exam.tier ? (
                                    <span className="rounded-full border border-violet-200 bg-violet-50 px-1.5 py-0.5 font-semibold text-violet-800">
                                      {tierLabel(exam.tier)}
                                    </span>
                                  ) : null}
                                </div>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
            </>
          )}
        </ToolCard>

        <section
          className="card-panel mt-5 min-w-0 p-5 sm:p-6"
          aria-labelledby="timetable-sources-heading"
        >
          <h2
            id="timetable-sources-heading"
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
                        <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                      </a>
                    ))
                  ) : (
                    <span className="text-xs text-muted-foreground">
                      No official link recorded.
                    </span>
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
