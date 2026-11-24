import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { DATA, gradeForMark, gradesFor, predict, GRADE_COLORS, PREDICTION_YEAR } from "@/lib/grade-utils";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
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

  const chartData = useMemo(() => {
    if (!yearsData || mark === "" || !qual) return [];
    const years = Object.keys(yearsData)
      .map(Number)
      .sort((a, b) => a - b);
    const rows = years.map((y) => {
      const g = gradeForMark(Number(mark), yearsData[String(y)], qual);
      return {
        year: String(y),
        grade: g,
        value: Math.max(1, gradesFor(qual).length - gradesFor(qual).indexOf(g)),
        color: GRADE_COLORS[g] || "#6b7280",
      };
    });
    const pred = predict(yearsData, { maxMark });
    if (pred) {
      const g = gradeForMark(Number(mark), pred, qual);
      rows.push({
        year: `${PREDICTION_YEAR}*`,
        grade: g,
        value: Math.max(1, gradesFor(qual).length - gradesFor(qual).indexOf(g)),
        color: GRADE_COLORS[g] || "#6b7280",
      });
    }
    return rows;
  }, [yearsData, mark, qual, maxMark]);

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

            <div style={{ width: "100%", height: 320 }}>
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="year" stroke="var(--text-muted)" />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      background: "var(--card-bg)",
                      border: "1px solid var(--border)",
                    }}
                    formatter={(_v: any, _n: any, p: any) => [p.payload.grade, "Grade"]}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {chartData.map((d, i) => (
                      <Cell key={i} fill={d.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 md:grid-cols-8">
              {chartData.map((d) => (
                <div
                  key={d.year}
                  className="rounded-lg border border-[var(--border)] p-3 text-center"
                >
                  <div className="text-xs text-[var(--text-muted)]">{d.year}</div>
                  <div
                    className="mt-1 inline-block rounded-full px-3 py-1 text-sm font-bold text-white"
                    style={{ background: d.color }}
                  >
                    {d.grade}
                  </div>
                </div>
              ))}
            </div>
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
