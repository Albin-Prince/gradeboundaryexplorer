import { createFileRoute, Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Info,
  Minus,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";

import { useSession } from "@/hooks/useSession";
import { subjectLabel } from "@/lib/catalog";
import { DATA } from "@/lib/grade-utils";
import { listMocks } from "@/lib/mocks.functions";
import {
  MAX_HOURS_PER_WEEK,
  MIN_HOURS_PER_WEEK,
  buildStudyPlan,
  daysUntil,
  formatDateKey,
  formatDaysFromToday,
  makeSubjectId,
  notesLinkForSubject,
  notesTierOptionsForSubject,
  plannerSubjectLabel,
  readGuestMocks,
  type PlannerMockInput,
  type PlannerWeakTopic,
} from "@/lib/planner";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { computeWeakTopics } from "@/lib/topics";
import { usePlanner } from "@/components/planner/usePlanner";
import { ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";

export const Route = createFileRoute("/planner")({
  head: () =>
    pageHead({
      title: "Study planner and exam countdown",
      description:
        "Build a week-by-week study plan from your exam dates, subjects, weekly hours and weakest topics. Works without an account, then syncs when you sign in.",
      path: "/planner",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study planner", path: "/planner" },
      ]),
    }),
  component: PlannerRoutePage,
});

function PlannerRoutePage() {
  return <PlannerScreen />;
}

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

export function PlannerScreen({ variant = "default" }: { variant?: "default" | "study-tool" }) {
  const isStudyTool = variant === "study-tool";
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
    queryKey: ["planner-mocks"],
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
      {isStudyTool ? (
        <ToolHero
          eyebrow="Study tools"
          title="Revision planner"
          current="Revision planner"
          lede="Set your exam dates and weekly study hours to get a week-by-week revision plan. Each study block links to a matching revision topic note, or to subject notes when only the course index is known — free, and it works without an account."
        />
      ) : (
        <section className="hero-surface">
          <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
            <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                Home
              </Link>
              <span aria-hidden="true"> / </span>
              <span className="font-medium text-foreground">Study planner</span>
            </nav>
            <p className="eyebrow mt-4">Revision planning</p>
            <h1 className="mt-3">Study planner</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Add your subjects, exam dates and weekly study hours. We turn your weak topics and
              days left into a simple week-by-week revision plan — free, and it works without an
              account.
            </p>
          </div>
        </section>
      )}

      <div
        className={`mx-auto w-full ${isStudyTool ? "max-w-7xl" : "max-w-6xl"} space-y-6 px-4 py-8 sm:px-6`}
      >
        {isStudyTool ? <ToolSubnav current="revision-planner" /> : null}
        {!ready ? (
          <div className="card-panel space-y-3 p-5" aria-busy="true" aria-label="Loading planner">
            <div className="h-5 w-48 animate-pulse rounded bg-muted" />
            <div className="h-11 w-full animate-pulse rounded bg-muted" />
            <div className="h-11 w-2/3 animate-pulse rounded bg-muted" />
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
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

            <section className="card-panel p-4 sm:p-6" aria-labelledby="planner-setup-heading">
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

            <section className="card-panel p-4 sm:p-6" aria-labelledby="planner-subjects-heading">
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
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div className="min-w-0">
                  <h2 id="planner-plan-heading" className="section-title">
                    Your week-by-week plan
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {weakTopics.length > 0
                      ? "Weak topics from your mock results come first in each subject."
                      : `Log mock results in ${isStudyTool ? "the mock tracker" : "My progress"} to focus the plan on your weakest topics.`}{" "}
                    Use the notes link on each block to open the matching topic note, or subject
                    notes when only the course index is known (for example on a weak-topic paper
                    link).
                  </p>
                </div>
                {plan.weeks.length > 0 ? (
                  <span className="font-mono-num shrink-0 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs font-semibold text-foreground">
                    {plan.weeks.length} week{plan.weeks.length === 1 ? "" : "s"} · {plan.totalHours}
                    h
                  </span>
                ) : null}
              </div>

              {plan.note ? (
                <p className="flex items-start gap-2 rounded-md border border-border bg-muted/50 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 break-words">{plan.note}</span>
                </p>
              ) : null}

              {plan.weeks.length === 0 ? (
                <div className="card-panel p-5 sm:p-8">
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
                            href={isStudyTool ? "/study-tools/mock-tracker/" : "/mocks/"}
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
              ) : (
                <ol className="space-y-3">
                  {plan.weeks.map((week) => (
                    <li key={week.weekNumber} className="min-w-0">
                      <article className="card-panel overflow-hidden">
                        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/30 px-4 py-3">
                          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <h3 className="text-sm font-bold text-foreground">
                              Week {week.weekNumber}
                            </h3>
                            <span className="text-xs text-muted-foreground">
                              {formatDateKey(week.startDate)} – {formatDateKey(week.endDate)}
                            </span>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {week.totalHours}h study
                          </span>
                        </header>

                        {week.exams.length > 0 ? (
                          <div className="border-b border-border bg-blue-50/60 px-4 py-2.5">
                            <ul className="space-y-1.5">
                              {week.exams.map((exam) => (
                                <li
                                  key={exam.subjectId}
                                  className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#1e40af]"
                                >
                                  <CalendarDays
                                    className="h-3.5 w-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                  <span className="min-w-0 break-words">{exam.label}</span>
                                  <span className="rounded-full border border-blue-200 bg-white px-2 py-0.5 text-[11px] font-bold">
                                    {exam.daysLeft === 0
                                      ? "Exam today"
                                      : exam.daysLeft === 1
                                        ? "Exam tomorrow"
                                        : `Exam in ${exam.daysLeft} days`}{" "}
                                    · {formatDateKey(exam.examDate)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}

                        {week.blocks.length === 0 ? (
                          <p className="px-4 py-4 text-sm text-muted-foreground">
                            No active subjects this week.
                          </p>
                        ) : (
                          <ul className="divide-y divide-border">
                            {week.blocks.map((block, index) => (
                              <li
                                key={`${block.subjectId}-${block.topic}-${index}`}
                                className="flex flex-wrap items-start justify-between gap-2 px-4 py-3"
                              >
                                <div className="min-w-0 flex-1 basis-56">
                                  <p className="break-words text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                                    {block.label}
                                  </p>
                                  <p className="mt-1 break-words text-sm font-medium text-foreground">
                                    {block.topic}
                                    {block.weak && block.percent != null ? (
                                      <span className="ml-2 inline-flex whitespace-nowrap rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 align-middle text-[10px] font-bold text-amber-800">
                                        {Math.round(block.percent)}% mock avg
                                      </span>
                                    ) : null}
                                  </p>
                                </div>
                                <div className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-2">
                                  <span className="font-mono-num rounded-md border border-border bg-muted/40 px-2 py-1 text-xs font-semibold text-foreground">
                                    {block.hours}h
                                  </span>
                                  {block.notesHref ? (
                                    <a
                                      href={block.notesHref}
                                      aria-label={
                                        block.notesKind === "topic"
                                          ? `Open topic notes for ${block.label}: ${block.topic}`
                                          : `Open subject notes for ${block.label}`
                                      }
                                      className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-violet-200 bg-violet-50/70 px-2.5 text-xs font-semibold text-violet-900 transition-colors hover:border-violet-400 hover:bg-violet-50 sm:min-h-9"
                                    >
                                      <BookOpen
                                        className="h-3.5 w-3.5 shrink-0"
                                        aria-hidden="true"
                                      />
                                      {block.notesKind === "topic"
                                        ? "Topic notes"
                                        : "Subject notes"}
                                    </a>
                                  ) : (
                                    <span className="inline-flex min-h-11 items-center text-xs text-muted-foreground sm:min-h-9">
                                      No notes yet
                                    </span>
                                  )}
                                  <a
                                    href={block.topicHref}
                                    className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#1e40af] hover:underline"
                                  >
                                    {block.weak ? "Practise" : "Past papers"}
                                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                  </a>
                                </div>
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
