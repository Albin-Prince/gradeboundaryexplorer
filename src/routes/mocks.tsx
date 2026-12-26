import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Undo2, WifiOff, X } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { DATA, GRADE_COLORS, gradeForMark } from "@/lib/grade-utils";
import { subjectLabel } from "@/lib/catalog";
import {
  displayTier,
  isGcseScience,
  scienceTierChoices,
  scienceTierGapNote,
  tierBoundaryData,
} from "@/lib/science-tiers";
import { useSession } from "@/hooks/useSession";
import { checkSuspended } from "@/lib/admin-users.functions";
import { getTermsStatus } from "@/lib/terms.functions";
import { rememberTermsNext } from "@/lib/terms";
import { pageHead } from "@/lib/seo";
import { academicYearOf, isTestEntry } from "@/lib/mocks-utils";
import {
  listPinned,
  addPinned,
  removePinned,
  listMocks,
  addMock,
  updateMock,
  deleteMock,
} from "@/lib/mocks.functions";
import {
  AddMockForm,
  AddTestForm,
  BulkImport,
  ConfirmDeleteDialog,
  EditResultDialog,
  MockProgress,
  MocksLoadError,
  MocksSkeleton,
  OnboardingChecklist,
  TestProgress,
  type MockEntry,
  type PinnedSubject,
} from "@/components/mocks/tracker";

function toMarkRecord(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, raw] of Object.entries(value)) {
    if (typeof raw === "number" && Number.isFinite(raw)) out[key] = raw;
  }
  return out;
}

export const Route = createFileRoute("/mocks")({
  head: () =>
    pageHead({
      title: "My progress — mocks, papers and tests | Grade Explorer",
      description:
        "Track full mocks, individual papers and class tests by subject. See percentages, compare Paper 1 with Paper 2, and check the grade your latest mock would have earned against real boundaries.",
      path: "/mocks",
    }),
  component: MocksPage,
});

function MocksPage() {
  const session = useSession();
  // `undefined` is "still asking Supabase", not "signed out". Rendering the
  // sample dashboard here is what used to flash for returning users.
  if (session === undefined) return <MocksSkeleton />;
  if (!session) return <SignedOutMocks />;
  return <SignedInMocks />;
}

function SignedInMocks() {
  const navigate = useNavigate();
  const check = useServerFn(checkSuspended);
  const termsFn = useServerFn(getTermsStatus);
  const status = useQuery({
    queryKey: ["suspension"],
    queryFn: () => check(),
    retry: false,
    staleTime: 30_000,
  });
  const terms = useQuery({
    queryKey: ["terms-status"],
    queryFn: () => termsFn(),
    retry: false,
    staleTime: 30_000,
  });

  useEffect(() => {
    if (!status.data || status.data.suspended) return;
    if (terms.data && !terms.data.accepted) {
      if (typeof window !== "undefined") {
        rememberTermsNext(window.location.pathname + window.location.search + window.location.hash);
      }
      navigate({ to: "/p/$slug/", params: { slug: "terms-and-privacy" }, replace: true });
    }
  }, [status.data, terms.data, navigate]);

  if (status.isPending) return <MocksSkeleton />;
  if (status.data?.suspended) {
    const until = status.data.suspendedUntil
      ? new Date(status.data.suspendedUntil).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "further notice";
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6">
          <h1 className="text-xl font-bold tracking-tight">Your account is suspended</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Your saved work remains safe. Adding or editing mocks, papers and tests is paused until{" "}
            <strong className="text-foreground">{until}</strong>.
          </p>
          <Link to="/" className="btn btn-primary mt-5 inline-flex">
            Back to Grade Explorer
          </Link>
        </div>
      </div>
    );
  }
  if (terms.isPending) return <MocksSkeleton />;
  if (terms.isError) {
    return (
      <div className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6">
        <div role="alert" className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6">
          <h1 className="text-xl font-bold tracking-tight">We could not check your terms status</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Your saved work is safe. Check your connection and try again before opening your
            tracker.
          </p>
          <button
            type="button"
            onClick={() => terms.refetch()}
            className="btn btn-primary mt-5 inline-flex"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }
  if (terms.data && !terms.data.accepted) return <MocksSkeleton />;
  return <MocksTracker />;
}

const SAMPLE_MARKS = [142, 166, 192];

const SAMPLE_TESTS = [
  { name: "Algebra test", topic: "Quadratics and factorising", mark: 34, max: 40 },
  { name: "Trigonometry test", topic: "Sine and cosine rules", mark: 21, max: 30 },
  { name: "Probability test", topic: "Tree diagrams", mark: 18, max: 25 },
];

function SignedOutMocks() {
  const maths = DATA.GCSE?.AQA?.Mathematics;
  const years = maths ? Object.keys(maths.years.Higher ?? {}).sort() : [];
  const latestYear = years[years.length - 1] ?? "2026";
  const boundaries = (maths?.years.Higher?.[latestYear] ?? {}) as Record<string, number | null>;
  const maxMark = maths?.max_mark.Higher ?? 240;

  return (
    <div className="pb-20">
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <p className="eyebrow">Academic Progress Ledger</p>
          <h1 className="mt-3">My progress</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Record full mocks, single papers, and class tests by subject. Inspect percentages and
            compare your latest score against published exam board boundaries.
          </p>
        </div>
      </section>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <section className="card-panel overflow-hidden">
          <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border bg-[#f8fafc] px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-serif-display text-lg font-semibold tracking-tight">
                AQA GCSE Mathematics · Higher
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Sample ledger · {latestYear} boundaries ·{" "}
                <span className="font-mono-num">out of {maxMark}</span>
              </p>
            </div>
            <span className="chip font-mono uppercase tracking-wider">Sample</span>
          </header>

          <div>
            <div className="flex items-center justify-between bg-muted/40 px-5 py-2.5 sm:px-6">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Mocks
              </h3>
              <span className="font-mono-num text-xs text-muted-foreground">
                {SAMPLE_MARKS.length}
              </span>
            </div>
            <ul>
              {SAMPLE_MARKS.map((sample, index) => {
                const grade = gradeForMark(sample, boundaries, "GCSE");
                return (
                  <li
                    key={sample}
                    className="flex items-center gap-3 border-t border-border px-5 py-3 sm:px-6"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">Mock {index + 1}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        Full mock · <span className="font-mono-num">out of {maxMark}</span>
                      </p>
                    </div>
                    <p className="font-mono-num shrink-0 text-sm">
                      <span className="font-semibold">
                        {sample}/{maxMark}
                      </span>
                      <span className="ml-2 text-muted-foreground">
                        {Math.round((sample / maxMark) * 100)}%
                      </span>
                    </p>
                    <span
                      className="font-mono-num grid h-7 min-w-7 place-items-center rounded px-1.5 text-xs font-bold text-white"
                      style={{ background: GRADE_COLORS[grade] ?? "var(--primary)" }}
                    >
                      {grade}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-t border-border">
            <div className="flex items-center justify-between bg-muted/40 px-5 py-2.5 sm:px-6">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Tests
              </h3>
              <span className="font-mono-num text-xs text-muted-foreground">
                {SAMPLE_TESTS.length}
              </span>
            </div>
            <ul>
              {SAMPLE_TESTS.map((test) => (
                <li
                  key={test.name}
                  className="flex items-center gap-3 border-t border-border px-5 py-3 sm:px-6"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{test.name}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">{test.topic}</p>
                  </div>
                  <p className="font-mono-num shrink-0 text-sm">
                    <span className="font-semibold">
                      {test.mark}/{test.max}
                    </span>
                    <span className="ml-2 text-muted-foreground">
                      {Math.round((test.mark / test.max) * 100)}%
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-border px-5 py-4 sm:px-6">
            <Link to="/auth/" search={{ next: "/mocks/" }} className="btn btn-primary btn-sm">
              Sign in to save your progress
            </Link>
            <Link to="/predictor/" className="link-accent text-xs">
              Calculate a grade first
            </Link>
          </div>
          <p className="border-t border-border bg-[#f8fafc] px-5 py-3 text-xs leading-relaxed text-muted-foreground sm:px-6">
            An account is only required to persist personal mock records. Grade boundaries and the
            calculator are open without sign-in.
          </p>
        </section>
      </div>
    </div>
  );
}

function MocksTracker() {
  const qc = useQueryClient();
  const pinnedFn = useServerFn(listPinned);
  const mocksFn = useServerFn(listMocks);
  const addPinFn = useServerFn(addPinned);
  const rmPinFn = useServerFn(removePinned);
  const addMockFn = useServerFn(addMock);
  const editMockFn = useServerFn(updateMock);
  const rmMockFn = useServerFn(deleteMock);

  const pinned = useQuery({ queryKey: ["pinned"], queryFn: () => pinnedFn() });
  const mocks = useQuery({ queryKey: ["mocks"], queryFn: () => mocksFn() });

  // Pin form
  const [qual, setQual] = useState("");
  const [board, setBoard] = useState("");
  const [subject, setSubject] = useState("");
  const [tier, setTier] = useState("");
  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjectOptions = Object.fromEntries(
    subjects.map((item) => [item, qual === "GCSE" ? subjectLabel(board, item) : item]),
  );
  const subjData = qual && board && subject ? DATA[qual][board][subject] : null;
  const science = Boolean(subjData && isGcseScience(qual, subject));
  const view = subjData ? tierBoundaryData(qual, subject, subjData) : null;
  const choices = science ? scienceTierChoices(subject, view) : [];
  const tiers = subjData ? (science ? choices.map((choice) => choice.value) : subjData.tiers) : [];
  const tierLabels = science
    ? Object.fromEntries(choices.map((choice) => [choice.value, choice.label]))
    : undefined;
  const selectedTierName = science && tier ? displayTier(qual, subject, tier) : "";
  const pinTierGap =
    science && tier && view && Object.keys(view.years?.[selectedTierName] ?? {}).length === 0
      ? selectedTierName
      : "";

  const allMocks = useMemo(() => (mocks.data ?? []) as unknown as MockEntry[], [mocks.data]);
  const mockCount = allMocks.filter((entry) => !isTestEntry(entry)).length;
  const testCount = allMocks.filter(isTestEntry).length;
  const [logTab, setLogTab] = useState<"mock" | "test">("mock");
  const [showAllPins, setShowAllPins] = useState(false);
  const pinList = (pinned.data ?? []) as unknown as PinnedSubject[];
  const visiblePins = showAllPins ? pinList : pinList.slice(0, 3);

  const logRef = useRef<HTMLElement | null>(null);
  const [presetPinId, setPresetPinId] = useState("");
  const [presetNonce, setPresetNonce] = useState(0);
  const [logError, setLogError] = useState("");
  const [pinError, setPinError] = useState("");
  const [editing, setEditing] = useState<MockEntry | null>(null);
  const [deleting, setDeleting] = useState<MockEntry | null>(null);
  const [yearFilter, setYearFilter] = useState("all");
  const [lastDeleted, setLastDeleted] = useState<MockEntry | null>(null);
  const [undoError, setUndoError] = useState("");
  const [isOffline, setIsOffline] = useState(
    () => typeof navigator !== "undefined" && navigator.onLine === false,
  );

  useEffect(() => {
    function updateOnline() {
      setIsOffline(typeof navigator !== "undefined" && navigator.onLine === false);
    }
    window.addEventListener("online", updateOnline);
    window.addEventListener("offline", updateOnline);
    return () => {
      window.removeEventListener("online", updateOnline);
      window.removeEventListener("offline", updateOnline);
    };
  }, []);

  useEffect(() => {
    if (!lastDeleted) return;
    const timer = setTimeout(() => setLastDeleted(null), 10000);
    return () => clearTimeout(timer);
  }, [lastDeleted]);

  const yearOptions = useMemo(() => {
    const years = new Set<string>();
    for (const entry of allMocks) years.add(academicYearOf(entry.mock_date ?? ""));
    return [...years]
      .filter((year) => year !== "Unknown")
      .sort()
      .reverse();
  }, [allMocks]);
  const existingKeys = useMemo(
    () =>
      allMocks.map((entry) => ({
        id: entry.id,
        mock_label: entry.mock_label,
        mock_date: entry.mock_date,
      })),
    [allMocks],
  );

  // A failed request is not an empty tracker. Falling through would render
  // "No mocks yet" over data that is still safely stored on the account.
  if (pinned.isError || mocks.isError) {
    const failed =
      pinned.isError && mocks.isError
        ? "subjects and results"
        : pinned.isError
          ? "subjects"
          : "results";
    return (
      <MocksLoadError
        message={`We couldn't load your saved ${failed}.`}
        retrying={pinned.isFetching || mocks.isFetching}
        onRetry={() => {
          if (pinned.isError) void pinned.refetch();
          if (mocks.isError) void mocks.refetch();
        }}
      />
    );
  }

  // The session is known, but the saved subjects and results are still on the
  // wire. "No mocks yet" here would read as data loss, so keep the skeleton.
  if (pinned.isPending || mocks.isPending) return <MocksSkeleton />;

  async function pin() {
    const t = tier || (tiers.length === 1 ? tiers[0] : "");
    if (!qual || !board || !subject || !t) return;
    setPinError("");
    try {
      await addPinFn({ data: { qual, board, subject, tier: t } });
      setSubject("");
      setTier("");
      qc.invalidateQueries({ queryKey: ["pinned"] });
    } catch {
      setPinError("Could not add this subject. Check your connection and try again.");
    }
  }

  /** Opens the log form on this subject and brings it into view. */
  async function startLog(entry: MockEntry, tab: "mock" | "test") {
    setLogTab(tab);
    // Results outlive pins: a saved subject can be removed from the pin list
    // while its results remain. In that case pin it again first, otherwise the
    // form would keep an unrelated default subject selected and save the new
    // result against the wrong subject.
    const match = pinList.find(
      (item) =>
        item.qual === entry.qual &&
        item.board === entry.board &&
        item.subject === entry.subject &&
        item.tier === entry.tier,
    );
    let pinId = match?.id;
    if (!pinId) {
      try {
        const created = await addPinFn({
          data: {
            qual: entry.qual,
            board: entry.board,
            subject: entry.subject,
            tier: entry.tier,
          },
        });
        pinId = created?.id;
        await qc.invalidateQueries({ queryKey: ["pinned"] });
      } catch {
        setLogError("That subject could not be pinned again. Refresh and try once more.");
        return;
      }
    }
    if (!pinId) {
      setLogError("That subject could not be prepared for a new result.");
      return;
    }
    setLogError("");
    setPresetPinId(pinId);
    setPresetNonce((value) => value + 1);
    requestAnimationFrame(() => {
      logRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  async function confirmDelete(entry: MockEntry) {
    if (!entry.id) return;
    await rmMockFn({ data: { id: entry.id } });
    setLastDeleted(entry);
    setUndoError("");
    await qc.invalidateQueries({ queryKey: ["mocks"] });
  }

  async function undoDelete() {
    if (!lastDeleted) return;
    setUndoError("");
    try {
      await addMockFn({
        data: {
          qual: lastDeleted.qual,
          board: lastDeleted.board,
          subject: lastDeleted.subject,
          tier: lastDeleted.tier,
          mock_label: String(lastDeleted.mock_label ?? "Restored result").slice(0, 50),
          mock_color:
            typeof lastDeleted.mock_color === "string" &&
            /^#[0-9a-fA-F]{6}$/.test(lastDeleted.mock_color)
              ? lastDeleted.mock_color
              : "#3b82f6",
          mock_date: lastDeleted.mock_date,
          marks: toMarkRecord(lastDeleted.marks),
          max_marks: toMarkRecord(lastDeleted.max_marks),
          notes: lastDeleted.notes ?? undefined,
        },
      });
      setLastDeleted(null);
      await qc.invalidateQueries({ queryKey: ["mocks"] });
    } catch {
      setUndoError("Could not restore that result. Check your connection and try again.");
    }
  }

  async function saveEdit(payload: {
    mock_label: string;
    mock_date: string;
    marks: Record<string, number>;
    max_marks: Record<string, number>;
    notes?: string;
  }) {
    if (!editing?.id) return;
    await editMockFn({
      data: {
        id: editing.id,
        mock_color: editing.mock_color ?? "#3b82f6",
        ...payload,
      },
    });
    await qc.invalidateQueries({ queryKey: ["mocks"] });
  }

  return (
    <div className="pb-20">
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <p className="eyebrow">Academic Progress Ledger</p>
          <h1 className="mt-3">My progress</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Every mock, single paper, and class test in one ledger — tracked as percentages against
            published exam board grade boundaries.
          </p>
        </div>
      </section>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        <section className="card-panel p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold">Subjects</h2>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                Pin a subject once, then log any number of mocks and tests against it.
              </p>
            </div>
            {pinList.length ? (
              <ul className="flex flex-wrap gap-1.5">
                {visiblePins.map((p) => (
                  <li
                    key={p.id}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] py-1 pl-2.5 pr-1 text-[11px]"
                    title={
                      p.board + " · " + p.qual + " · " + displayTier(p.qual, p.subject, p.tier)
                    }
                  >
                    <span className="font-medium">{subjectLabel(p.board, p.subject)}</span>
                    <span className="text-[var(--text-muted)]">
                      · {p.board} · {displayTier(p.qual, p.subject, p.tier)}
                    </span>
                    <button
                      onClick={async () => {
                        setPinError("");
                        try {
                          await rmPinFn({ data: { id: p.id } });
                          qc.invalidateQueries({ queryKey: ["pinned"] });
                        } catch {
                          setPinError(
                            "Could not stop tracking " +
                              subjectLabel(p.board, p.subject) +
                              ". Nothing was removed — try again.",
                          );
                        }
                      }}
                      aria-label={"Stop tracking " + subjectLabel(p.board, p.subject)}
                      className="rounded-full p-0.5 text-[var(--text-muted)] transition hover:bg-red-500/10 hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </li>
                ))}
                {pinList.length > 3 ? (
                  <li>
                    <button
                      onClick={() => setShowAllPins((value) => !value)}
                      className="rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--text-muted)] transition hover:bg-[var(--table-head-bg)] hover:text-[var(--text-main)]"
                    >
                      {showAllPins ? "Show less" : "+" + (pinList.length - 3) + " more"}
                    </button>
                  </li>
                ) : null}
              </ul>
            ) : (
              <span className="text-xs text-[var(--text-muted)]">No subjects yet</span>
            )}
          </div>
          {pinError ? (
            <p
              role="alert"
              className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-600"
            >
              {pinError}
            </p>
          ) : null}
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
            <Sel
              label="Qualification"
              value={qual}
              onChange={(v) => {
                setQual(v);
                setBoard("");
                setSubject("");
                setTier("");
              }}
              options={quals}
            />
            <Sel
              label="Board"
              value={board}
              onChange={(v) => {
                setBoard(v);
                setSubject("");
                setTier("");
              }}
              options={boards}
              disabled={!qual}
            />
            <Sel
              label="Subject"
              value={subject}
              onChange={(v) => {
                setSubject(v);
                setTier("");
              }}
              options={subjects}
              labels={subjectOptions}
              disabled={!board}
            />
            <Sel
              label="Tier"
              value={tier}
              onChange={setTier}
              options={tiers}
              labels={tierLabels}
              disabled={!subjData || tiers.length <= 1}
            />
            <button
              onClick={pin}
              disabled={!subject || (!tier && tiers.length > 1)}
              className="h-10 self-end rounded-lg bg-[var(--primary)] px-4 text-sm font-semibold text-[var(--primary-foreground)] transition hover:opacity-90 disabled:opacity-50"
            >
              Add subject
            </button>
          </div>
          {pinTierGap ? (
            <p className="mt-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
              No {pinTierGap} grade boundaries yet. {scienceTierGapNote(pinTierGap, subject)} You
              can still add this subject; mock grades will show ? until boundaries are added.
            </p>
          ) : null}
        </section>

        <section
          ref={logRef}
          id="log-result"
          className="scroll-mt-24 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold">Log a result</h2>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                Mocks and papers are graded against real boundaries. Tests are tracked separately.
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-[var(--table-head-bg)] p-1">
              <button
                onClick={() => setLogTab("mock")}
                className={
                  "rounded-md px-3 py-1.5 text-xs font-medium transition " +
                  (logTab === "mock"
                    ? "bg-[var(--card-bg)] text-[var(--text-main)] shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]")
                }
              >
                Mock / paper
              </button>
              <button
                onClick={() => setLogTab("test")}
                className={
                  "rounded-md px-3 py-1.5 text-xs font-medium transition " +
                  (logTab === "test"
                    ? "bg-[var(--card-bg)] text-[var(--text-main)] shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]")
                }
              >
                Test
              </button>
            </div>
          </div>
          {logError ? (
            <p
              role="alert"
              className="mt-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-600"
            >
              {logError}
            </p>
          ) : null}
          <div className="mt-4">
            {logTab === "mock" ? (
              <AddMockForm
                embedded
                pinned={pinList}
                onAdded={() => qc.invalidateQueries({ queryKey: ["mocks"] })}
                addMockFn={addMockFn}
                mockCount={mockCount}
                presetPinId={presetPinId}
                presetNonce={presetNonce}
                existing={existingKeys}
              />
            ) : (
              <AddTestForm
                embedded
                pinned={pinList}
                onAdded={() => qc.invalidateQueries({ queryKey: ["mocks"] })}
                addMockFn={addMockFn}
                testCount={testCount}
                presetPinId={presetPinId}
                presetNonce={presetNonce}
                existing={existingKeys}
              />
            )}
          </div>
        </section>

        {isOffline ? (
          <p
            role="alert"
            className="flex items-center gap-2 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-700 dark:text-amber-300"
          >
            <WifiOff className="h-4 w-4" />
            You are offline. New results will fail to save until you reconnect — nothing is lost,
            just try again once you are back online.
          </p>
        ) : null}

        {lastDeleted ? (
          <div
            role="status"
            className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] px-4 py-3"
          >
            <p className="text-xs">
              Deleted <strong>{lastDeleted.mock_label}</strong>. You have a few seconds to bring it
              back.
            </p>
            <button
              type="button"
              onClick={undoDelete}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-[var(--primary-foreground)]"
            >
              <Undo2 className="h-3.5 w-3.5" /> Undo delete
            </button>
            <button
              type="button"
              onClick={() => setLastDeleted(null)}
              className="text-xs text-[var(--text-muted)] underline-offset-4 hover:underline"
            >
              Dismiss
            </button>
            {undoError ? (
              <p role="alert" className="w-full text-xs text-red-500">
                {undoError}
              </p>
            ) : null}
          </div>
        ) : null}

        <OnboardingChecklist
          pinnedCount={pinList.length}
          mockCount={mockCount}
          testCount={testCount}
        />

        {yearOptions.length > 1 ? (
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
              Academic year
              <select
                value={yearFilter}
                onChange={(event) => setYearFilter(event.target.value)}
                aria-label="Filter by academic year"
                className="rounded-full border border-[var(--border)] bg-[var(--card-bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-main)] outline-none focus:border-[var(--primary)]"
              >
                <option value="all">All years</option>
                {yearOptions.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </label>
            {yearFilter !== "all" ? (
              <span className="text-[11px] text-[var(--text-muted)]">
                Showing results sat in {yearFilter}.
              </span>
            ) : null}
          </div>
        ) : null}

        <BulkImport
          pinned={pinList}
          addMockFn={addMockFn}
          onAdded={() => qc.invalidateQueries({ queryKey: ["mocks"] })}
        />

        <MockProgress
          mocks={allMocks}
          yearFilter={yearFilter}
          onDelete={(entry) => setDeleting(entry)}
          onEdit={(entry) => setEditing(entry)}
          onLogResult={(entry) => startLog(entry, "mock")}
        />
        <TestProgress
          mocks={allMocks}
          yearFilter={yearFilter}
          onDelete={(entry) => setDeleting(entry)}
          onEdit={(entry) => setEditing(entry)}
          onLogResult={(entry) => startLog(entry, "test")}
        />
      </div>

      {editing ? (
        <EditResultDialog
          key={editing.id ?? "editing"}
          entry={editing}
          existing={existingKeys}
          onClose={() => setEditing(null)}
          onSave={saveEdit}
        />
      ) : null}

      {deleting ? (
        <ConfirmDeleteDialog
          key={deleting.id ?? "deleting"}
          entry={deleting}
          onClose={() => setDeleting(null)}
          onDelete={() => confirmDelete(deleting)}
        />
      ) : null}
    </div>
  );
}

function Sel({
  label,
  value,
  onChange,
  options,
  labels,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  labels?: Record<string, string>;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-[11px] font-medium text-[var(--text-muted)]">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 text-sm text-[var(--text-main)] outline-none transition focus:border-[var(--primary)] disabled:opacity-50"
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {labels?.[o] ?? o}
          </option>
        ))}
      </select>
    </div>
  );
}
