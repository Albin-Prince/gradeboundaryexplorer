import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { DATA, gradeForMark, gradesFor, predict, GRADE_COLORS, PREDICTION_YEAR } from "@/lib/grade-utils";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/predictor")({
  head: () => ({
    meta: [
      { title: "Mock Grade Predictor — Grade Explorer" },
      {
        name: "description",
        content:
          "Enter your raw mock mark and see what grade it would have achieved in every published AQA, Edexcel and OCR series, plus a 2027 projection.",
      },
    ],
  }),
  component: Predictor,
});

function Predictor() {
  const [qual, setQual] = useState("");
  const [board, setBoard] = useState("");
  const [subject, setSubject] = useState("");
  const [tier, setTier] = useState("");
  const [mark, setMark] = useState<number | "">("");

  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjData = qual && board && subject ? DATA[qual][board][subject] : null;
  const tiers = subjData ? subjData.tiers : [];
  const effectiveTier = tier || (tiers.length === 1 ? tiers[0] : "");
  const yearsData = subjData && effectiveTier ? subjData.years[effectiveTier] : null;
  const maxMark = subjData && effectiveTier ? subjData.max_mark[effectiveTier] : 0;
  const yearMax = subjData?.year_max ?? {};

  const chartData = useMemo(() => {
    if (!yearsData || mark === "" || !qual) return [];
    const years = Object.keys(yearsData)
      .map(Number)
      .sort((a, b) => a - b);
    // A series can be marked out of a different total (2022 in most subjects).
    // Comparing a /480 mark with a /96 table would always read as a top grade,
    // so convert it to the series total and say so next to the row.
    const rowFor = (label: string, boundaries: Record<string, number | null>, seriesMax: number) => {
      const comparable =
        seriesMax > 0 && maxMark > 0 ? Math.round((Number(mark) / maxMark) * seriesMax) : Number(mark);
      const g = gradeForMark(comparable, boundaries, qual);
      return {
        year: label,
        grade: g,
        value: Math.max(1, gradesFor(qual).length - gradesFor(qual).indexOf(g)),
        color: GRADE_COLORS[g] || "#6b7280",
        seriesMax,
        converted: seriesMax !== maxMark ? comparable : null,
      };
    };

    const rows = years.map((y) =>
      rowFor(String(y), yearsData[String(y)] ?? {}, Number(yearMax[String(y)] ?? maxMark)),
    );
    const pred = predict(yearsData, { maxMark });
    if (pred) rows.push(rowFor(`${PREDICTION_YEAR}*`, pred, maxMark));
    return rows;
  }, [yearsData, mark, qual, maxMark, yearMax]);

  const rescaled = chartData.filter((row) => row.converted !== null);

  // Tallest bar is the top grade, so every bar is a share of it.
  const tallest = chartData.reduce((max, row) => Math.max(max, row.value), 1);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      <header className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--card-bg)] p-4">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-[var(--text-muted)] hover:underline">
            ← Explorer
          </Link>
          <h1 className="text-xl font-bold">Mock Grade Predictor</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/mocks" className="text-sm text-blue-500 hover:underline">
            My mocks
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-6">
        <div className="grid gap-4 md:grid-cols-5">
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
            disabled={!board}
          />
          <Sel
            label="Tier"
            value={tier}
            onChange={setTier}
            options={tiers}
            disabled={!subjData || tiers.length <= 1}
          />
          <div>
            <label className="mb-1 block text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Your mark
            </label>
            <input
              type="number"
              min={0}
              max={maxMark || 999}
              value={mark}
              onChange={(e) => setMark(e.target.value === "" ? "" : Number(e.target.value))}
              className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)]"
              placeholder={maxMark ? `/ ${maxMark}` : "—"}
            />
          </div>
        </div>

        {yearsData && mark !== "" && (
          <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
            <h2 className="mb-1 text-lg font-semibold">
              {mark} / {maxMark} → grade by series
            </h2>
            <p className="mb-4 text-sm text-[var(--text-muted)]">
              {PREDICTION_YEAR} is projected from the historical trend (marked *)
            </p>

            <div
              className="flex h-56 items-end gap-2"
              role="img"
              aria-label={`Grade by series for ${mark} of ${maxMark}`}
            >
              {chartData.map((d) => (
                <div key={d.year} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-xs font-semibold" style={{ color: d.color }}>
                    {d.grade}
                  </span>
                  <div
                    className="w-full rounded-t-md"
                    style={{
                      height: `${Math.max(6, Math.round((d.value / tallest) * 100))}%`,
                      background: d.color,
                    }}
                  />
                  <span className="text-[11px] text-[var(--text-muted)]">{d.year}</span>
                </div>
              ))}
            </div>

            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              {chartData.map((d) => (
                <li
                  key={d.year}
                  className="flex items-center justify-between rounded-lg border border-[var(--border)] px-3 py-2"
                >
                  <span className="text-[var(--text-muted)]">
                    {d.year}
                    {d.converted !== null ? (
                      <span className="ml-1 text-[11px]">({d.converted}/{d.seriesMax})</span>
                    ) : null}
                  </span>
                  <span className="font-semibold" style={{ color: d.color }}>
                    {d.grade}
                  </span>
                </li>
              ))}
            </ul>

            {rescaled.length > 0 ? (
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                {rescaled.map((row) => row.year).join(", ")} {rescaled.length === 1 ? "was" : "were"} marked
                out of a different total, so your mark was converted proportionally before comparing it with
                those boundaries.
              </p>
            ) : null}
          </div>
        )}

        {(!yearsData || mark === "") && (
          <p className="mt-10 text-center text-[var(--text-muted)]">
            Choose a subject and enter a mark to see the grade by series.
          </p>
        )}
      </main>
    </div>
  );
}

function Sel({
  label,
  value,
  onChange,
  options,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-xs uppercase tracking-widest text-[var(--text-muted)]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full rounded-md border border-[var(--border)] bg-[var(--card-bg)] p-3 text-[var(--text-main)] disabled:opacity-50"
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
