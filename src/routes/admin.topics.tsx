import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, Plus, Save, Tag, Trash2 } from "lucide-react";

import A_LEVEL_INDEX from "@/data/a-level-papers-index.json";
import PAPERS from "@/data/papers.json";
import { useAdminAccess } from "@/hooks/useAdminAccess";
import {
  deletePaperTopic,
  listPaperTopics,
  upsertPaperTopic,
  type PaperTopicRow,
} from "@/lib/topics.functions";
import { getPaperTopic, PAPER_TOPICS_MIGRATION, splitTopics } from "@/lib/topics";

type Qual = "GCSE" | "A-Level";
type PaperRow = {
  code: string;
  label: string;
  topic?: string | null;
  questionTopics?: Record<string, string> | null;
};
type SeriesRow = { id: string; label: string; year?: number; papers: PaperRow[] };
type GcseData = Record<string, Record<string, { papers?: SeriesRow[] }>>;
type AlIndex = {
  boards: Record<string, { subjects: { name: string; slug: string; papers?: number }[] }>;
};
type AlPage = { subject: string; series?: SeriesRow[] };

const GCSE_DATA = PAPERS as unknown as GcseData;
const AL_INDEX = A_LEVEL_INDEX as unknown as AlIndex;

const field =
  "min-h-10 w-full rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-3 py-2 text-sm text-[var(--text-main)] outline-none focus:border-[#1e40af]";
const labelClass = "block text-xs font-semibold text-[var(--text-muted)]";
const buttonPrimary =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg bg-[#1e40af] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50";
const buttonGhost =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-semibold text-[var(--text-main)] transition-colors hover:bg-[var(--muted)] disabled:cursor-not-allowed disabled:opacity-50";

function errorText(error: unknown): string {
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }
  return "Could not save this topic tag. Try again.";
}

function rowKey(row: PaperRow, duplicates: Set<string>): string {
  const key = duplicates.has(row.code) ? `${row.code} — ${row.label}` : row.code;
  return key.slice(0, 200);
}

export const Route = createFileRoute("/admin/topics")({
  head: () => ({
    meta: [
      { title: "Topic Tags Admin — Grade Explorer" },
      {
        name: "description",
        content: "Tag past paper rows and questions with specification topics.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: TopicsAdmin,
});

function TopicsAdmin() {
  const { session, checking, admin } = useAdminAccess();
  const navigate = useNavigate();

  if (checking || session === undefined) {
    return (
      <div className="grid min-h-screen place-items-center bg-[var(--bg)] text-[var(--text-main)]">
        Loading…
      </div>
    );
  }
  if (!admin) {
    return (
      <div className="grid min-h-screen place-items-center bg-[var(--bg)] px-4 text-[var(--text-main)]">
        <div className="text-center">
          <h1 className="text-xl font-bold">Admin access required</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Sign in with an administrator account to edit topic tags.
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/auth/" })}
            className={`${buttonPrimary} mt-4`}
          >
            Sign in
          </button>
        </div>
      </div>
    );
  }
  return <TopicsAdminInner />;
}

function TopicsAdminInner() {
  const qc = useQueryClient();
  const listFn = useServerFn(listPaperTopics);
  const upsertFn = useServerFn(upsertPaperTopic);
  const deleteFn = useServerFn(deletePaperTopic);
  const topicsQuery = useQuery({ queryKey: ["paper-topics"], queryFn: () => listFn() });

  const [qual, setQual] = useState<Qual>("GCSE");
  const [board, setBoard] = useState("AQA");
  const [subjectName, setSubjectName] = useState("Mathematics");
  const [seriesId, setSeriesId] = useState("");
  const [paperCode, setPaperCode] = useState("");
  const [alPage, setAlPage] = useState<AlPage | null>(null);
  const [alLoading, setAlLoading] = useState(false);
  const [alError, setAlError] = useState("");

  const [paperTopic, setPaperTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [questionTopic, setQuestionTopic] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const boardList = useMemo(
    () => (qual === "GCSE" ? Object.keys(GCSE_DATA).sort() : Object.keys(AL_INDEX.boards).sort()),
    [qual],
  );
  const subjectList = useMemo(() => {
    if (qual === "GCSE") return Object.keys(GCSE_DATA[board] ?? {}).sort();
    return (AL_INDEX.boards[board]?.subjects ?? []).map((item) => item.name).sort();
  }, [qual, board]);

  const alSlug = useMemo(() => {
    if (qual !== "A-Level") return "";
    return AL_INDEX.boards[board]?.subjects.find((item) => item.name === subjectName)?.slug ?? "";
  }, [qual, board, subjectName]);

  // Keep the selected board/subject valid when the qualification changes.
  useEffect(() => {
    if (!boardList.includes(board)) setBoard(boardList[0] ?? "");
  }, [boardList, board]);
  useEffect(() => {
    if (!subjectList.includes(subjectName)) setSubjectName(subjectList[0] ?? "");
  }, [subjectList, subjectName]);

  // Load A-Level rows on demand (one small JSON file per subject).
  useEffect(() => {
    setAlPage(null);
    setAlError("");
    if (qual !== "A-Level" || !alSlug) return;
    let alive = true;
    setAlLoading(true);
    fetch(`/data/a-level/${board.toLowerCase()}/${alSlug}.json`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Could not load papers"))))
      .then((data: AlPage) => {
        if (alive) setAlPage(data);
      })
      .catch(() => {
        if (alive) setAlError("The A-Level paper list could not be loaded.");
      })
      .finally(() => {
        if (alive) setAlLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [qual, board, alSlug]);

  const series = useMemo<SeriesRow[]>(() => {
    if (qual === "GCSE") return GCSE_DATA[board]?.[subjectName]?.papers ?? [];
    return alPage?.series ?? [];
  }, [qual, board, subjectName, alPage]);

  useEffect(() => {
    if (!series.some((item) => item.id === seriesId)) {
      setSeriesId(series[0]?.id ?? "");
      setPaperCode("");
    }
  }, [series, seriesId]);

  const selectedSeries = useMemo(
    () => series.find((item) => item.id === seriesId) ?? series[0] ?? null,
    [series, seriesId],
  );
  const paperRows = useMemo(() => selectedSeries?.papers ?? [], [selectedSeries]);
  const duplicates = useMemo(() => {
    const counts = new Map<string, number>();
    for (const row of paperRows) counts.set(row.code, (counts.get(row.code) ?? 0) + 1);
    return new Set([...counts.entries()].filter(([, count]) => count > 1).map(([code]) => code));
  }, [paperRows]);
  const rowKeys = useMemo(
    () => paperRows.map((row) => rowKey(row, duplicates)),
    [paperRows, duplicates],
  );

  useEffect(() => {
    if (!rowKeys.includes(paperCode)) setPaperCode(rowKeys[0] ?? "");
  }, [rowKeys, paperCode]);

  const selectedRow =
    paperRows.find((row, index) => rowKeys[index] === paperCode) ?? paperRows[0] ?? null;
  const list = topicsQuery.data;
  const available = list?.available ?? false;
  const saved = useMemo<PaperTopicRow[]>(() => list?.rows ?? [], [list]);

  const savedForPaper = useMemo(
    () =>
      saved.filter(
        (row) =>
          row.qual === qual &&
          row.board === board &&
          row.subject === subjectName &&
          row.series_id === selectedSeries?.id &&
          row.paper_code === paperCode,
      ),
    [saved, qual, board, subjectName, selectedSeries?.id, paperCode],
  );
  const savedPaper = savedForPaper.find((row) => row.question === "") ?? null;
  const savedQuestions = savedForPaper.filter((row) => row.question !== "");
  const overrides = useMemo(() => {
    const map: Record<string, string> = {};
    for (const row of savedForPaper) {
      const base = `${row.qual}|${row.board}|${row.subject}|${row.series_id}|${row.paper_code}`;
      map[row.question ? `${base}|${row.question}` : base] = row.topic;
    }
    return map;
  }, [savedForPaper]);

  const seedTopic = useMemo(() => {
    if (!selectedRow) return "";
    const fromRow = splitTopics(selectedRow.topic).join("; ");
    if (fromRow) return fromRow;
    return (
      getPaperTopic({
        qual,
        board,
        subject: subjectName,
        code: selectedRow.code,
        label: selectedRow.label,
        seriesId: selectedSeries?.id ?? "",
        overrides,
      }) ?? ""
    );
  }, [selectedRow, qual, board, subjectName, selectedSeries?.id, overrides]);

  const savedPaperId = savedPaper?.id ?? "";
  const savedPaperTopic = savedPaper?.topic ?? "";
  useEffect(() => {
    setPaperTopic(savedPaperTopic || seedTopic || "");
    setError("");
    setNotice("");
  }, [
    qual,
    board,
    subjectName,
    selectedSeries?.id,
    paperCode,
    savedPaperId,
    savedPaperTopic,
    seedTopic,
  ]);

  async function saveTag(questionValue: string, topicValue: string) {
    if (!selectedRow || !selectedSeries || !available) return;
    const topic = topicValue.replace(/\s+/g, " ").trim();
    if (!topic) {
      setError("Add at least one topic before saving.");
      return;
    }
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await upsertFn({
        data: {
          qual,
          board,
          subject: subjectName,
          tier: "",
          series_id: selectedSeries.id,
          paper_code: paperCode,
          question: questionValue,
          topic,
        },
      });
      await qc.invalidateQueries({ queryKey: ["paper-topics"] });
      setNotice(
        questionValue
          ? `Saved ${questionValue} topic.`
          : "Saved paper topic override. Other series keep the seeded topics.",
      );
      if (questionValue) {
        setQuestion("");
        setQuestionTopic("");
      }
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  async function removeTag(row: PaperTopicRow) {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await deleteFn({ data: { id: row.id } });
      await qc.invalidateQueries({ queryKey: ["paper-topics"] });
      setNotice(row.question ? `Removed ${row.question} topic.` : "Removed paper topic override.");
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] pb-16 text-[var(--text-main)]">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        <Link
          to="/admin/"
          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-main)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Admin dashboard
        </Link>

        <header className="mt-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1e40af]">
              Admin editor
            </p>
            <h1 className="mt-1 text-2xl font-bold">Topic tags</h1>
            <p className="mt-1 max-w-2xl text-sm text-[var(--text-muted)]">
              Seeded topics come from board specification topic lists. Save an override to tag a
              paper row or an individual question; overrides are public and take priority over the
              seed.
            </p>
          </div>
          <Link
            to="/admin/courses/"
            className="inline-flex min-h-10 items-center rounded-lg border border-[var(--border)] px-3 text-sm font-semibold hover:bg-[var(--muted)]"
          >
            Paper courses
          </Link>
        </header>

        {list && !list.available ? (
          <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            <p className="font-semibold">Topic overrides table not available yet</p>
            <p className="mt-1 text-xs leading-relaxed">
              Seeded topics still show below. To enable saving overrides, apply{" "}
              <code className="font-mono">supabase/migrations/{PAPER_TOPICS_MIGRATION}</code> to the
              project database.
            </p>
          </div>
        ) : null}
        {topicsQuery.isError ? (
          <div className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800">
            {errorText(topicsQuery.error)}
          </div>
        ) : null}

        <section className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
            <Tag className="h-4 w-4 text-[#1e40af]" aria-hidden="true" />
            Find a paper
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="space-y-1.5">
              <span className={labelClass}>Qualification</span>
              <select
                className={field}
                value={qual}
                onChange={(event) => {
                  const next = event.target.value as Qual;
                  setQual(next);
                  setSeriesId("");
                  setPaperCode("");
                }}
              >
                <option value="GCSE">GCSE</option>
                <option value="A-Level">A-Level</option>
              </select>
            </label>
            <label className="space-y-1.5">
              <span className={labelClass}>Board</span>
              <select
                className={field}
                value={board}
                onChange={(event) => {
                  setBoard(event.target.value);
                  setSeriesId("");
                  setPaperCode("");
                }}
              >
                {boardList.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1.5">
              <span className={labelClass}>Subject</span>
              <select
                className={field}
                value={subjectName}
                onChange={(event) => {
                  setSubjectName(event.target.value);
                  setSeriesId("");
                  setPaperCode("");
                }}
              >
                {subjectList.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1.5">
              <span className={labelClass}>Series</span>
              <select
                className={field}
                value={selectedSeries?.id ?? ""}
                disabled={series.length === 0}
                onChange={(event) => {
                  setSeriesId(event.target.value);
                  setPaperCode("");
                }}
              >
                {series.length === 0 ? <option value="">No series found</option> : null}
                {series.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1.5 sm:col-span-2">
              <span className={labelClass}>Paper row</span>
              <select
                className={field}
                value={paperCode}
                disabled={paperRows.length === 0}
                onChange={(event) => setPaperCode(event.target.value)}
              >
                {paperRows.length === 0 ? <option value="">No paper rows found</option> : null}
                {paperRows.map((row, index) => (
                  <option key={`${row.code}-${row.label}-${index}`} value={rowKeys[index]}>
                    {row.label} ({row.code})
                  </option>
                ))}
              </select>
            </label>
          </div>
          {alLoading ? (
            <p className="mt-3 text-xs text-[var(--text-muted)]">Loading A-Level papers…</p>
          ) : null}
          {alError ? <p className="mt-3 text-xs text-red-700">{alError}</p> : null}
        </section>

        {selectedRow && selectedSeries ? (
          <section className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h2 className="text-base font-bold">
                  {selectedRow.label}{" "}
                  <span className="font-mono text-xs font-normal text-[var(--text-muted)]">
                    {selectedRow.code}
                  </span>
                </h2>
                <p className="mt-0.5 break-words text-xs text-[var(--text-muted)]">
                  {qual} · {board} · {subjectName} · {selectedSeries.label}
                </p>
              </div>
              {savedPaper ? (
                <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-[#1e40af]">
                  Admin override saved
                </span>
              ) : (
                <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                  Seeded / default topics
                </span>
              )}
            </div>

            <div className="mt-4">
              <p className={labelClass}>Seeded topic list</p>
              {seedTopic ? (
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {splitTopics(seedTopic).map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full border border-[var(--border)] bg-[var(--muted)] px-2.5 py-1 text-xs"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  No seeded topics for this subject yet. Add an override below.
                </p>
              )}
            </div>

            <form
              className="mt-5 space-y-2 border-t border-[var(--border)] pt-4"
              onSubmit={(event) => {
                event.preventDefault();
                void saveTag("", paperTopic);
              }}
            >
              <label className="block space-y-1.5">
                <span className={labelClass}>Paper topic (semicolon-separated)</span>
                <textarea
                  className={`${field} min-h-20 resize-y`}
                  value={paperTopic}
                  onChange={(event) => setPaperTopic(event.target.value)}
                  placeholder="e.g. Cell biology; Organisation"
                  rows={2}
                  disabled={!available || busy}
                />
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <button type="submit" className={buttonPrimary} disabled={!available || busy}>
                  <Save className="h-4 w-4" aria-hidden="true" />
                  {savedPaper ? "Update paper topic" : "Save paper topic"}
                </button>
                {savedPaper ? (
                  <button
                    type="button"
                    className={buttonGhost}
                    disabled={busy}
                    onClick={() => void removeTag(savedPaper)}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Remove override
                  </button>
                ) : null}
                {!available ? (
                  <span className="text-xs text-[var(--text-muted)]">
                    Read-only until the migration is applied.
                  </span>
                ) : null}
              </div>
            </form>

            <div className="mt-5 border-t border-[var(--border)] pt-4">
              <h3 className="text-sm font-bold">Question-level topics</h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                Use this when question-level data exists. Question labels are stored as typed (for
                example Q1 or 1(a)).
              </p>

              {savedQuestions.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {savedQuestions.map((row) => (
                    <li
                      key={row.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--muted)]/40 px-3 py-2"
                    >
                      <span className="min-w-0 text-sm">
                        <span className="font-mono font-semibold">{row.question}</span>
                        <span className="ml-2 break-words">{row.topic}</span>
                      </span>
                      <button
                        type="button"
                        className="inline-flex min-h-9 items-center gap-1 rounded-md border border-[var(--border)] px-2.5 text-xs font-semibold hover:bg-[var(--muted)] disabled:opacity-50"
                        disabled={busy}
                        onClick={() => void removeTag(row)}
                        aria-label={`Remove ${row.question} topic`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs text-[var(--text-muted)]">No question tags saved yet.</p>
              )}

              <form
                className="mt-3 grid gap-2 sm:grid-cols-[140px_minmax(0,1fr)_auto] sm:items-end"
                onSubmit={(event) => {
                  event.preventDefault();
                  const q = question.trim().toUpperCase();
                  if (!q) {
                    setError("Add a question label, for example Q1.");
                    return;
                  }
                  void saveTag(q, questionTopic);
                }}
              >
                <label className="space-y-1.5">
                  <span className={labelClass}>Question</span>
                  <input
                    className={field}
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    placeholder="Q1"
                    disabled={!available || busy}
                  />
                </label>
                <label className="space-y-1.5">
                  <span className={labelClass}>Question topic</span>
                  <input
                    className={field}
                    value={questionTopic}
                    onChange={(event) => setQuestionTopic(event.target.value)}
                    placeholder="e.g. Cell biology"
                    disabled={!available || busy}
                  />
                </label>
                <button type="submit" className={buttonPrimary} disabled={!available || busy}>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Save question tag
                </button>
              </form>
            </div>

            {error ? (
              <p
                role="alert"
                className="mt-3 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800"
              >
                {error}
              </p>
            ) : null}
            {notice ? (
              <p
                role="status"
                className="mt-3 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-800"
              >
                {notice}
              </p>
            ) : null}
          </section>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-[var(--border)] bg-[var(--card-bg)] p-6 text-center text-sm text-[var(--text-muted)]">
            {alLoading
              ? "Loading papers…"
              : "Choose a qualification, board, subject and paper row."}
          </div>
        )}
      </div>
    </div>
  );
}
