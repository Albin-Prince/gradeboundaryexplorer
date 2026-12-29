import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Info,
  Minus,
  Plus,
  Printer,
  RefreshCw,
  Trash2,
} from "lucide-react";

import { useSession } from "@/hooks/useSession";
import { subjectLabel } from "@/lib/catalog";
import { DATA } from "@/lib/grade-utils";
import { listMocks } from "@/lib/mocks.functions";
import { downloadTextFile } from "@/lib/mocks-utils";
import {
  MAX_HOURS_PER_WEEK,
  MIN_HOURS_PER_WEEK,
  daysUntil,
  formatDateKey,
  formatDaysFromToday,
  makeSubjectId,
  plannerSubjectLabel,
  readGuestMocks,
  type PlannerMockInput,
  type PlannerWeakTopic,
} from "@/lib/planner";
import {
  buildStudyPlan,
  notesLinkForSubject,
  notesTierOptionsForSubject,
  planToCsv,
} from "@/lib/planner-plan";
import { computeWeakTopics } from "@/lib/topics";
import { usePlanner } from "@/components/planner/usePlanner";
import { PlanWeekCard } from "@/components/planner/PlanWeekCard";
import { ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";

const QUAL_ORDER = ["GCSE", "A-Level"];
const BOARD_ORDER = ["AQA", "Edexcel", "OCR"];
const POPULAR_SUBJECTS = [
  "Mathematics",
  "English Language",
  "English Literature",
  "Biology",
  "Chemistry",
  "Physics",
  "Combined Science: Trilogy",
  "Combined Science: Synergy",
  "History",
  "Geography",
  "Computer Science",
  "Psychology",
  "Business",
  "Economics",
  "French",
  "Spanish",
  "German",
];

const selectClass =
  "min-h-11 w-full rounded-md border border-input bg-background px-3 text-base font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm";
const dateInputClass =
  "min-h-11 w-full rounded-md border border-input bg-background px-3 text-base text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 sm:w-auto sm:text-sm";

function qualRank(qual: string): number {
  const index = QUAL_ORDER.findIndex((item) => item === qual);
  return index === -1 ? 99 : index;
}

function boardsForQual(qual: string): string[] {
  const boards = Object.keys(DATA[qual] ?? {});
  const rank = (board: string) => {
    const index = BOARD_ORDER.findIndex((item) => item.toLowerCase() === board.toLowerCase());
    return index === -1 ? 99 : index;
  };
  return boards.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}

function subjectRank(name: string): number {
  const base = name.toLowerCase();
  const index = POPULAR_SUBJECTS.findIndex(
    (item) =>
      base === item.toLowerCase() ||
      base.startsWith(item.toLowerCase() + " ") ||
      base.startsWith(item.toLowerCase() + " ("),
  );
  return index === -1 ? 999 : index;
}

function subjectsFor(qual: string, board: string): string[] {
  const names = qual && board ? Object.keys(DATA[qual]?.[board] ?? {}) : [];
  return names.sort((a, b) => subjectRank(a) - subjectRank(b) || a.localeCompare(b));
}

function defaultValueSubject(qual: string, board: string): string {
  const names = subjectsFor(qual, board);
  return names[0] ?? "";
}

function subjectDisplayName(qual: string, board: string, name: string): string {
  return qual === "GCSE" ? subjectLabel(board, name) : name;
}

function toNumberRecord(value: unknown): Record<string, number> | null {
  let raw = value;
  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const out: Record<string, number> = {};
  for (const [key, entry] of Object.entries(raw)) {
    if (typeof entry === "number" && Number.isFinite(entry)) out[key] = entry;
  }
  return out;
}

function toMockInputs(rows: unknown): PlannerMockInput[] {
  if (!Array.isArray(rows)) return [];
  const out: PlannerMockInput[] = [];
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    const item = row as Record<string, unknown>;
    if (
      typeof item.qual !== "string" ||
      typeof item.board !== "string" ||
      typeof item.subject !== "string"
    ) {
      continue;
    }
    out.push({
      qual: item.qual,
      board: item.board,
      subject: item.subject,
      tier: typeof item.tier === "string" ? item.tier : "",
      mock_date: typeof item.mock_date === "string" ? item.mock_date : null,
      mock_label: typeof item.mock_label === "string" ? item.mock_label : null,
      marks: toNumberRecord(item.marks),
      max_marks: toNumberRecord(item.max_marks),
    });
  }
  return out;
}

export function PlannerScreen({ embedded = false }: { embedded?: boolean } = {}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const session = useSession();
  const { data, ready, signedIn, syncState, syncMessage, save } = usePlanner();
  const listMocksFn = useServerFn(listMocks);

  const qualOptions = useMemo(() => {
    const quals = Object.keys(DATA);
    return quals.sort((a, b) => qualRank(a) - qualRank(b) || a.localeCompare(b));
  }, []);

  const [qual, setQual] = useState("GCSE");
  const [board, setBoard] = useState("AQA");
  const [subject, setSubject] = useState("Mathematics");
  const [tier, setTier] = useState("");
  const [examDate, setExamDate] = useState("");
  const [addNotice, setAddNotice] = useState("");
  const [hoursDraft, setHoursDraft] = useState(String(data.hoursPerWeek));
  const [weekNumber, setWeekNumber] = useState(1);
  const [showAllWeeks, setShowAllWeeks] = useState(false);

  useEffect(() => {
    document.body.classList.add("planner-print-page");
    return () => document.body.classList.remove("planner-print-page");
  }, []);

  const boardOptions = useMemo(() => boardsForQual(qual), [qual]);
  const subjectOptions = useMemo(() => subjectsFor(qual, board), [qual, board]);
  const tierOptions = useMemo(
    () => notesTierOptionsForSubject({ qual, board, subject }),
    [board, qual, subject],
  );

  // Keep the selected subject valid after qualification or board changes.
  useEffect(() => {
    if (boardOptions.length > 0 && !boardOptions.includes(board)) {
      const nextBoard = boardOptions[0];
      setBoard(nextBoard);
      setSubject(defaultValueSubject(qual, nextBoard));
      return;
    }
    if (subjectOptions.length > 0 && !subjectOptions.includes(subject)) {
      setSubject(subjectOptions[0]);
    }
  }, [board, boardOptions, qual, subject, subjectOptions]);

  // Pick an explicit tier when the subject has separate Foundation/Higher notes.
  useEffect(() => {
    if (tierOptions.length === 0) {
      if (tier !== "") setTier("");
      return;
    }
    if (!tierOptions.includes(tier)) setTier(tierOptions[0]);
  }, [tier, tierOptions]);

  useEffect(() => {
    if (ready) setHoursDraft(String(data.hoursPerWeek));
  }, [data.hoursPerWeek, ready]);

  // Weak topics come from guest mocks on this device, or the signed-in account's results.
  const accountMocks = useQuery({
    queryKey: ["planner-mocks", session?.user?.id ?? "anonymous"],
    queryFn: async () => toMockInputs(await listMocksFn()),
    enabled: Boolean(session?.user),
    retry: false,
    staleTime: 60_000,
  });
  const [guestMocks, setGuestMocks] = useState<PlannerMockInput[]>([]);
  useEffect(() => {
    if (ready) setGuestMocks(readGuestMocks());
  }, [ready]);

  const mocks = useMemo(() => {
    const account = accountMocks.data ?? [];
    return account.length > 0 ? account : guestMocks;
  }, [accountMocks.data, guestMocks]);

  const weakTopics = useMemo<PlannerWeakTopic[]>(() => {
    if (mocks.length === 0) return [];
    try {
      return computeWeakTopics(mocks);
    } catch {
      return [];
    }
  }, [mocks]);

  const plan = useMemo(() => buildStudyPlan(data, weakTopics), [data, weakTopics]);
  const totalWeeks = plan.weeks.length;
  const activeWeekNumber = totalWeeks > 0 ? Math.min(Math.max(1, weekNumber), totalWeeks) : 1;
  const activeWeek = plan.weeks[activeWeekNumber - 1] ?? null;
  const planWeakTopicCount = useMemo(() => {
    const seen = new Set<string>();
    for (const week of plan.weeks) {
      for (const block of week.blocks) {
        if (block.weak) seen.add(`${block.subjectId}\u0000${block.topic}`);
      }
    }
    return seen.size;
  }, [plan]);

  useEffect(() => {
    setWeekNumber((current) => Math.min(Math.max(1, current), Math.max(1, plan.weeks.length)));
  }, [plan.weeks.length]);

  function goToWeek(next: number) {
    setShowAllWeeks(false);
    setWeekNumber(Math.min(Math.max(1, next), Math.max(1, totalWeeks)));
  }

  function downloadPlan() {
    downloadTextFile("revision-plan.csv", planToCsv(plan), "text/csv");
  }

  function onQualChange(nextQual: string) {
    const nextBoard = boardsForQual(nextQual)[0] ?? "";
    setQual(nextQual);
    setBoard(nextBoard);
    setSubject(defaultValueSubject(nextQual, nextBoard));
    setExamDate("");
    setAddNotice("");
  }

  function onBoardChange(nextBoard: string) {
    setBoard(nextBoard);
    setSubject(defaultValueSubject(qual, nextBoard));
    setExamDate("");
    setAddNotice("");
  }

  function addSubject() {
    if (!qual || !board || !subject) return;
    const chosenTier = tierOptions.includes(tier) ? tier : "";
    const id = makeSubjectId(qual, board, subject, chosenTier);
    const existing = data.subjects.find((item) => item.id === id);
    if (!existing && data.subjects.length >= 30) {
      setAddNotice("You can add up to 30 subjects.");
      return;
    }
    if (existing && !examDate) {
      setAddNotice("That subject is already in your planner.");
      return;
    }
    if (existing) {
      setAddNotice("Subject already added — its exam date was updated.");
    } else if (examDate) {
      setAddNotice("Subject added with its exam date.");
    } else {
      setAddNotice("Subject added. Set its exam date to start the countdown.");
    }
    save((current) => {
      const already = current.subjects.some((item) => item.id === id);
      if (already) {
        return {
          ...current,
          subjects: current.subjects.map((item) =>
            item.id === id ? { ...item, examDate: examDate || item.examDate } : item,
          ),
        };
      }
      return {
        ...current,
        subjects: [
          ...current.subjects,
          chosenTier
            ? { id, qual, board, subject, tier: chosenTier, examDate }
            : { id, qual, board, subject, examDate },
        ],
      };
    });
    setExamDate("");
  }

  function updateExamDate(id: string, value: string) {
    save((current) => ({
      ...current,
      subjects: current.subjects.map((item) =>
        item.id === id ? { ...item, examDate: value } : item,
      ),
    }));
  }

  function removeSubject(id: string) {
    setAddNotice("");
    save((current) => ({
      ...current,
      subjects: current.subjects.filter((item) => item.id !== id),
    }));
  }

  function setHours(next: number) {
    const clamped = Math.min(MAX_HOURS_PER_WEEK, Math.max(MIN_HOURS_PER_WEEK, Math.round(next)));
    setHoursDraft(String(clamped));
    if (clamped === data.hoursPerWeek) return;
    save((current) => ({ ...current, hoursPerWeek: clamped }));
  }

  function adjustHours(delta: number) {
    const parsed = Number(hoursDraft);
    const base = Number.isFinite(parsed) && hoursDraft.trim() !== "" ? parsed : data.hoursPerWeek;
    setHours(base + delta);
  }

  function commitHours() {
    const trimmed = hoursDraft.trim();
    const parsed = Number(trimmed);
    if (!trimmed || !Number.isFinite(parsed)) {
      setHoursDraft(String(data.hoursPerWeek));
      return;
    }
    setHours(parsed);
  }

  function updateHoursDraft(value: string) {
    setHoursDraft(value);
    const parsed = Number(value);
    if (
      value.trim() !== "" &&
      Number.isFinite(parsed) &&
      parsed >= MIN_HOURS_PER_WEEK &&
      parsed <= MAX_HOURS_PER_WEEK &&
      Math.round(parsed) === parsed &&
      parsed !== data.hoursPerWeek
    ) {
      save((current) => ({ ...current, hoursPerWeek: parsed }));
    }
  }

  const syncIcon =
    signedIn && syncState === "synced" ? (
      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-700" aria-hidden="true" />
    ) : signedIn && syncState === "syncing" ? (
      <RefreshCw className="h-3.5 w-3.5 shrink-0 animate-spin text-primary" aria-hidden="true" />
    ) : (
      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    );

  return (
    <div className="min-w-0">
      <style>{`
        @media print {
          body.planner-print-page #root > div > :not(main) { display: none !important; }
          body.planner-print-page main { display: block !important; }
          body.planner-print-page [role="dialog"] { display: none !important; }
          @page { margin: 14mm; }
        }
      `}</style>
      {embedded ? null : (
        <div className="print:hidden">
          <ToolHero
            eyebrow="Study tools"
            title="Revision planner"
            current="Revision planner"
            lede="Set your exam dates and weekly study hours to get a week-by-week revision plan. Each study block links to a matching revision topic note, or to subject notes when only the course index is known — free, and it works without an account."
          />
        </div>
      )}

      <div
        className={embedded ? "space-y-6" : "mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6"}
      >
        {embedded ? null : (
          <div className="print:hidden">
            <ToolSubnav current="revision-planner" />
          </div>
        )}
        {!ready ? (
          <div className="card-panel space-y-3 p-5" aria-busy="true" aria-label="Loading planner">
            <div className="h-5 w-48 animate-pulse rounded bg-muted" />
            <div className="h-11 w-full animate-pulse rounded bg-muted" />
            <div className="h-11 w-2/3 animate-pulse rounded bg-muted" />
          </div>
        ) : (
          <>
            <div className="hidden print:block">
              <h1 className="font-serif-display text-2xl font-semibold text-foreground">
                Revision plan
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {data.subjects.length} subject{data.subjects.length === 1 ? "" : "s"} ·{" "}
                {data.hoursPerWeek} hours per week · {totalWeeks} week{totalWeeks === 1 ? "" : "s"}
                {weakTopics.length > 0
                  ? ` · weak topics from ${mocks.length} mock result${mocks.length === 1 ? "" : "s"}`
                  : ""}
              </p>
              {plan.note ? <p className="mt-1 text-xs text-muted-foreground">{plan.note}</p> : null}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs print:hidden">
              <p
                className="inline-flex min-w-0 items-center gap-1.5 text-muted-foreground"
                aria-live="polite"
              >
                {syncIcon}
                <span className="min-w-0 break-words">{syncMessage}</span>
              </p>
              {signedIn ? null : (
                <Link
                  to="/auth/"
                  search={{ mode: "signup", next: pathname }}
                  className="inline-flex min-h-11 items-center gap-1 font-semibold text-[#1e40af] hover:underline"
                >
                  Sign in to sync your plan
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>

            <section
              className="card-panel p-4 sm:p-6 print:hidden"
              aria-labelledby="planner-setup-heading"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 id="planner-setup-heading" className="text-base font-bold text-foreground">
                    Add a subject and exam date
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Pick a course, then set each exam date. You can add as many subjects as you
                    like.
                  </p>
                </div>
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  <label htmlFor="planner-hours" className="text-sm font-semibold text-foreground">
                    Study hours per week
                  </label>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustHours(-1)}
                      disabled={data.hoursPerWeek <= MIN_HOURS_PER_WEEK}
                      aria-label="Decrease weekly study hours"
                      className="grid h-11 w-11 place-items-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <input
                      id="planner-hours"
                      type="number"
                      inputMode="numeric"
                      min={MIN_HOURS_PER_WEEK}
                      max={MAX_HOURS_PER_WEEK}
                      step={1}
                      value={hoursDraft}
                      onChange={(event) => updateHoursDraft(event.target.value)}
                      onBlur={commitHours}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") event.currentTarget.blur();
                      }}
                      className="h-11 w-20 rounded-md border border-input bg-background px-2 text-center text-base font-semibold tabular-nums text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => adjustHours(1)}
                      disabled={data.hoursPerWeek >= MAX_HOURS_PER_WEEK}
                      aria-label="Increase weekly study hours"
                      className="grid h-11 w-11 place-items-center rounded-md border border-border bg-background text-foreground transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div
                className={`mt-4 grid gap-3 sm:grid-cols-2 ${tierOptions.length > 0 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}
              >
                <div className="min-w-0">
                  <label
                    htmlFor="planner-qual"
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    Qualification
                  </label>
                  <select
                    id="planner-qual"
                    value={qual}
                    onChange={(event) => onQualChange(event.target.value)}
                    className={selectClass}
                  >
                    {qualOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="planner-board"
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    Board
                  </label>
                  <select
                    id="planner-board"
                    value={board}
                    onChange={(event) => onBoardChange(event.target.value)}
                    className={selectClass}
                  >
                    {boardOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="min-w-0 sm:col-span-2 lg:col-span-1">
                  <label
                    htmlFor="planner-subject"
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    Subject
                  </label>
                  <select
                    id="planner-subject"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    className={selectClass}
                  >
                    {subjectOptions.map((item) => (
                      <option key={item} value={item}>
                        {subjectDisplayName(qual, board, item)}
                      </option>
                    ))}
                  </select>
                </div>
                {tierOptions.length > 0 ? (
                  <div className="min-w-0">
                    <label
                      htmlFor="planner-tier"
                      className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                    >
                      Tier
                    </label>
                    <select
                      id="planner-tier"
                      value={tier}
                      onChange={(event) => {
                        setTier(event.target.value);
                        setAddNotice("");
                      }}
                      className={selectClass}
                    >
                      {tierOptions.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
                <div className="min-w-0">
                  <label
                    htmlFor="planner-exam-date"
                    className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    Exam date
                  </label>
                  <input
                    id="planner-exam-date"
                    type="date"
                    value={examDate}
                    onChange={(event) => {
                      setExamDate(event.target.value);
                      setAddNotice("");
                    }}
                    className={selectClass}
                  />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={addSubject}
                  className="btn btn-primary inline-flex min-h-11 w-full items-center justify-center gap-1.5 px-4 text-sm sm:w-auto"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add to planner
                </button>
                {addNotice ? (
                  <p className="min-w-0 break-words text-xs text-muted-foreground" role="status">
                    {addNotice}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Leave the date blank to add a subject first and date it later.
                  </p>
                )}
              </div>
            </section>

            <section
              className="card-panel p-4 sm:p-6 print:hidden"
              aria-labelledby="planner-subjects-heading"
            >
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div className="min-w-0">
                  <h2 id="planner-subjects-heading" className="text-base font-bold text-foreground">
                    Your subjects and exam dates
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {data.subjects.length === 0
                      ? "No subjects yet."
                      : `${data.subjects.length} subject${data.subjects.length === 1 ? "" : "s"}. Exam dates drive the countdown and weekly plan.`}
                  </p>
                </div>
                {plan.nextExam ? (
                  <p className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1e40af]">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 break-words">
                      Next exam: {plan.nextExam.label} ·{" "}
                      {plan.nextExam.daysLeft === 0
                        ? "today"
                        : plan.nextExam.daysLeft === 1
                          ? "tomorrow"
                          : `in ${plan.nextExam.daysLeft} days`}
                    </span>
                  </p>
                ) : null}
              </div>

              {data.subjects.length === 0 ? (
                <p className="mt-4 rounded-md border border-dashed border-border px-4 py-5 text-sm text-muted-foreground">
                  Add a subject above to get started. Everything you add stays on this device unless
                  you sign in to sync it.
                </p>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {data.subjects.map((item) => {
                    const notes = notesLinkForSubject(item);
                    const days = item.examDate ? daysUntil(item.examDate) : null;
                    const dateNote = !item.examDate
                      ? "No exam date set yet"
                      : days == null
                        ? formatDateKey(item.examDate)
                        : days < 0
                          ? `${formatDateKey(item.examDate)} · passed`
                          : `${formatDateKey(item.examDate)} · ${formatDaysFromToday(days)}`;
                    return (
                      <li key={item.id} className="rounded-lg border border-border bg-muted/20 p-3">
                        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                          <div className="min-w-0 flex-1 basis-52">
                            <p className="break-words text-sm font-semibold text-foreground">
                              {plannerSubjectLabel(item)}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">{dateNote}</p>
                          </div>
                          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
                            {notes ? (
                              <a
                                href={notes.href}
                                title={`Open notes: ${notes.title}`}
                                aria-label={`Open notes for ${plannerSubjectLabel(item)}`}
                                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-violet-200 bg-violet-50/70 px-2.5 text-xs font-semibold text-violet-900 transition-colors hover:border-violet-400 hover:bg-violet-50 sm:min-h-9"
                              >
                                <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                Open notes
                              </a>
                            ) : (
                              <span className="inline-flex min-h-11 items-center px-1 text-xs text-muted-foreground sm:min-h-9">
                                No notes yet
                              </span>
                            )}
                            <label className="min-w-0 flex-1 sm:flex-none">
                              <span className="sr-only">
                                Exam date for {plannerSubjectLabel(item)}
                              </span>
                              <input
                                type="date"
                                value={item.examDate}
                                onChange={(event) => updateExamDate(item.id, event.target.value)}
                                className={dateInputClass}
                              />
                            </label>
                            <button
                              type="button"
                              onClick={() => removeSubject(item.id)}
                              aria-label={`Remove ${plannerSubjectLabel(item)}`}
                              title="Remove subject"
                              className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            <section className="min-w-0 space-y-3" aria-labelledby="planner-plan-heading">
              <div className="flex flex-wrap items-end justify-between gap-3 print:hidden">
                <div className="min-w-0">
                  <h2 id="planner-plan-heading" className="section-title">
                    Your revision plan
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    Built from your exam dates, weekly study hours and weak topics from your mock
                    results. Choose one week at a time, or print or download the full plan.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {plan.weeks.length > 0 ? (
                    <span className="font-mono-num shrink-0 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-semibold text-foreground">
                      {plan.weeks.length} week{plan.weeks.length === 1 ? "" : "s"} ·{" "}
                      {plan.totalHours}h
                    </span>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn btn-outline btn-sm inline-flex min-h-10 items-center gap-1.5"
                  >
                    <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Print plan
                  </button>
                  <button
                    type="button"
                    onClick={downloadPlan}
                    disabled={plan.weeks.length === 0}
                    className="btn btn-outline btn-sm inline-flex min-h-10 items-center gap-1.5 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Download plan
                  </button>
                </div>
              </div>

              <div
                role="status"
                className={`flex flex-wrap items-start justify-between gap-3 rounded-md border px-3.5 py-3 text-xs leading-relaxed print:hidden ${
                  planWeakTopicCount > 0
                    ? "border-emerald-200 bg-emerald-50/70 text-emerald-900"
                    : weakTopics.length > 0
                      ? "border-amber-200 bg-amber-50/70 text-amber-900"
                      : "border-border bg-muted/40 text-muted-foreground"
                }`}
              >
                <p className="min-w-0 flex-1 break-words">
                  {planWeakTopicCount > 0 ? (
                    <>
                      <strong className="font-semibold">
                        Using {planWeakTopicCount} weak topic
                        {planWeakTopicCount === 1 ? "" : "s"} from {mocks.length} mock result
                        {mocks.length === 1 ? "" : "s"}.
                      </strong>{" "}
                      Weakest topics come first in each subject.
                    </>
                  ) : weakTopics.length > 0 ? (
                    <>
                      <strong className="font-semibold">
                        Found {weakTopics.length} weak topic{weakTopics.length === 1 ? "" : "s"} in
                        your mock results.
                      </strong>{" "}
                      None match the subjects in your plan yet. Add those subjects above, or log a
                      mock for a planned subject in the mock tracker.
                    </>
                  ) : (
                    <>
                      <strong className="font-semibold">No mock results yet.</strong> Log mocks in
                      the mock tracker to put your weakest topics first in this plan.
                    </>
                  )}
                </p>
                <a
                  href="/study-tools/mock-tracker/"
                  className="inline-flex min-h-11 shrink-0 items-center gap-1 font-semibold text-[#1e40af] hover:underline sm:min-h-0"
                >
                  Open mock tracker
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {plan.note ? (
                <p className="flex items-start gap-2 rounded-md border border-border bg-muted/50 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground print:hidden">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 break-words">{plan.note}</span>
                </p>
              ) : null}

              {plan.weeks.length === 0 ? (
                <>
                  <div className="card-panel p-5 sm:p-8 print:hidden">
                    <div className="flex items-start gap-3">
                      <BookOpen
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#1e40af]"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h3 className="font-serif-display text-lg font-semibold text-foreground">
                          {data.subjects.length === 0
                            ? "Add your first subject to build a plan"
                            : "No upcoming exams in the plan"}
                        </h3>
                        <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                          {data.subjects.length === 0
                            ? "Choose a qualification, board, subject and exam date above. Your plan appears here straight away and saves on this device."
                            : "Set a future exam date, or add another subject with a date, to rebuild your week-by-week plan."}
                        </p>
                        {data.subjects.length === 0 ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            <a
                              href="/study-tools/mock-tracker/"
                              className="btn btn-outline btn-sm min-h-10"
                            >
                              Log a mock result
                            </a>
                            <Link to="/explorer/" className="btn btn-outline btn-sm min-h-10">
                              Browse grade boundaries
                            </Link>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  <p className="hidden text-sm text-muted-foreground print:block">
                    {data.subjects.length === 0
                      ? "No subjects in the plan yet."
                      : "No upcoming exams in the plan. Update an exam date to rebuild it."}
                  </p>
                </>
              ) : (
                <>
                  {totalWeeks > 1 ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/20 p-3 print:hidden">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => goToWeek(activeWeekNumber - 1)}
                          disabled={activeWeekNumber <= 1}
                          aria-label="Previous week"
                          className="inline-flex min-h-11 items-center gap-1 rounded-md border border-border bg-background px-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-9"
                        >
                          <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span className="hidden sm:inline">Previous</span>
                        </button>
                        <label className="flex min-w-0 items-center gap-2 text-xs font-medium text-muted-foreground">
                          <span className="shrink-0">Week</span>
                          <select
                            value={activeWeekNumber}
                            onChange={(event) => goToWeek(Number(event.target.value))}
                            aria-label="Choose week"
                            className="min-h-11 min-w-0 max-w-full rounded-md border border-input bg-background px-2.5 text-xs font-medium text-foreground outline-none transition focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/40 sm:min-h-9"
                          >
                            {plan.weeks.map((week) => (
                              <option key={week.weekNumber} value={week.weekNumber}>
                                Week {week.weekNumber} · {formatDateKey(week.startDate)}
                              </option>
                            ))}
                          </select>
                        </label>
                        <button
                          type="button"
                          onClick={() => goToWeek(activeWeekNumber + 1)}
                          disabled={activeWeekNumber >= totalWeeks}
                          aria-label="Next week"
                          className="inline-flex min-h-11 items-center gap-1 rounded-md border border-border bg-background px-2.5 text-xs font-semibold text-foreground transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-9"
                        >
                          <span className="hidden sm:inline">Next</span>
                          <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAllWeeks((value) => !value)}
                        aria-pressed={showAllWeeks}
                        className="inline-flex min-h-11 items-center rounded-md border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary sm:min-h-9"
                      >
                        {showAllWeeks ? "Show one week" : `Show all ${totalWeeks} weeks`}
                      </button>
                    </div>
                  ) : null}
                  <p className="sr-only" role="status">
                    {showAllWeeks
                      ? `Showing all ${totalWeeks} week${totalWeeks === 1 ? "" : "s"}`
                      : `Showing week ${activeWeekNumber} of ${totalWeeks}`}
                  </p>
                  <ol className="space-y-3">
                    {plan.weeks.map((week) => (
                      <PlanWeekCard
                        key={week.weekNumber}
                        week={week}
                        visible={showAllWeeks || week.weekNumber === activeWeekNumber}
                      />
                    ))}
                  </ol>
                </>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
