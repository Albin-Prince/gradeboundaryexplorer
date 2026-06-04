import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import DATA_RAW from "@/data/explorer.json";
import { loadPages, type CustomPage } from "@/lib/pages-store";

type Boundaries = { [grade: string]: number | null };
type SubjectData = {
  tiers: string[];
  max_mark: { [tier: string]: number };
  years: { [tier: string]: { [year: string]: Boundaries } };
};
type Dataset = {
  [qual: string]: { [board: string]: { [subject: string]: SubjectData } };
};

const DATA = DATA_RAW as Dataset;

const COLORS: Record<string, string> = {
  "9": "#2ecc71", "8": "#27ae60", "7": "#16a085", "6": "#2980b9", "5": "#3498db",
  "4": "#8e44ad", "3": "#f39c12", "2": "#d35400", "1": "#c0392b",
  "A*": "#27ae60", A: "#16a085", B: "#2980b9", C: "#3498db", D: "#f39c12", E: "#d35400",
};

const GCSE_GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];
const A_GRADES = ["A*", "A", "B", "C", "D", "E"];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UK Grade Boundary Explorer" },
      {
        name: "description",
        content:
          "Explore AQA GCSE and A-Level grade boundaries from 2019–2025 with historical tables, 2026 predictions, and visual comparisons.",
      },
    ],
  }),
  component: Explorer,
});

function predict(yearsObj: { [year: string]: Boundaries }): Boundaries | null {
  const validYears = Object.keys(yearsObj)
    .map(Number)
    .filter((y) => yearsObj[String(y)] != null)
    .sort((a, b) => a - b);
  if (validYears.length < 2) return null;

  const latest = String(validYears[validYears.length - 1]);
  const grades = Object.keys(yearsObj[latest]);
  const result: Boundaries = {};

  grades.forEach((g) => {
    const points: { x: number; y: number }[] = [];
    validYears.forEach((y) => {
      const v = yearsObj[String(y)]?.[g];
      if (v != null) {
        const weight = y >= 2023 ? 3 : 1;
        for (let i = 0; i < weight; i++) points.push({ x: y, y: v });
      }
    });
    if (points.length >= 2) {
      const n = points.length;
      const sumX = points.reduce((a, b) => a + b.x, 0);
      const sumY = points.reduce((a, b) => a + b.y, 0);
      const sumXY = points.reduce((a, b) => a + b.x * b.y, 0);
      const sumXX = points.reduce((a, b) => a + b.x * b.x, 0);
      const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
      const intercept = (sumY - slope * sumX) / n;
      result[g] = Math.round(slope * 2026 + intercept);
    } else {
      result[g] = null;
    }
  });
  return result;
}

function Explorer() {
  const [qual, setQual] = useState("");
  const [board, setBoard] = useState("");
  const [subject, setSubject] = useState("");
  const [tier, setTier] = useState("");
  const [customPages, setCustomPages] = useState<CustomPage[]>([]);

  useEffect(() => setCustomPages(loadPages()), []);

  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjData: SubjectData | null =
    qual && board && subject ? DATA[qual][board][subject] : null;
  const tiers = subjData ? subjData.tiers : [];

  useEffect(() => {
    setBoard("");
    setSubject("");
    setTier("");
  }, [qual]);
  useEffect(() => {
    setSubject("");
    setTier("");
  }, [board]);
  useEffect(() => {
    setTier(subjData && subjData.tiers.length === 1 ? subjData.tiers[0] : "");
  }, [subject]); // eslint-disable-line

  const showing = subjData && tier && subjData.years[tier];
  const gradeOrder = qual === "GCSE" ? GCSE_GRADES : A_GRADES;
  const yearsData = showing ? subjData!.years[tier] : null;
  const maxMark = showing ? subjData!.max_mark[tier] : 0;
  const pred = useMemo(
    () => (yearsData ? predict(yearsData) : null),
    [yearsData],
  );
  const sortedYears = useMemo(
    () =>
      yearsData
        ? Object.keys(yearsData)
            .map(Number)
            .sort((a, b) => b - a)
        : [],
    [yearsData],
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg)] text-[var(--text-main)] font-sans">
      <aside className="z-10 flex w-[320px] flex-col bg-[var(--sidebar-bg)] p-6 text-white shadow-[4px_0_10px_rgba(0,0,0,0.1)]">
        <h2 className="mb-4 border-b-2 border-[#4a5568] pb-2.5 text-2xl font-semibold">
          UK Boundaries
        </h2>

        <Field label="Qualification">
          <Select value={qual} onChange={setQual} options={quals} />
        </Field>
        <Field label="Exam Board">
          <Select value={board} onChange={setBoard} options={boards} disabled={!qual} />
        </Field>
        <Field label="Subject">
          <Select
            value={subject}
            onChange={setSubject}
            options={subjects}
            disabled={!board}
          />
        </Field>
        <Field label="Tier / Option">
          <Select value={tier} onChange={setTier} options={tiers} disabled={!subject} />
        </Field>

        {customPages.length > 0 && (
          <div className="mt-6 border-t border-[#4a5568] pt-4">
            <div className="mb-2 text-xs uppercase tracking-widest text-[#a0aec0]">Pages</div>
            <ul className="space-y-1">
              {customPages.map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/p/$slug"
                    params={{ slug: p.slug }}
                    className="block rounded px-2 py-1 text-sm text-white hover:bg-[#2d3748]"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto pt-6 text-xs leading-relaxed text-[#718096]">
          Data sourced from official AQA grade boundary publications (2019, 2022–2025).
          For reference only — always verify against AQA.
          <div className="mt-3">
            <Link to="/admin" className="text-[#a0aec0] hover:text-white">
              Admin →
            </Link>
          </div>
        </div>
      </aside>

      <main className="relative flex-grow overflow-y-auto p-10">
        {!showing ? (
          <div className="mt-24 text-center text-[var(--text-muted)]">
            <h1 className="mb-2 text-5xl">📊</h1>
            <h2 className="text-2xl font-semibold text-[var(--text-main)]">
              Grade Boundary Explorer
            </h2>
            <p className="mt-2">
              Select options on the left to begin exploring historical data and 2026
              predictions.
            </p>
          </div>
        ) : (
          <>
            <h1 className="mb-6 text-3xl font-bold">
              {subject}{" "}
              <span className="font-normal text-[var(--text-muted)]">
                ({board} {tier})
              </span>
            </h1>

            {pred && (
              <Card>
                <h3 className="mt-0 mb-2 text-lg font-semibold">
                  🔮 2026 Boundary Prediction
                </h3>
                <div className="mt-4 grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))" }}>
                  {gradeOrder.map((g) => (
                    <div
                      key={g}
                      className="rounded-lg border border-[var(--border)] bg-[#f8fafc] p-3 text-center"
                    >
                      <div
                        className="mb-1 inline-block rounded-full px-3 py-1 text-sm font-bold text-white"
                        style={{ background: COLORS[g] || "#718096" }}
                      >
                        {g}
                      </div>
                      <div className="text-xl font-bold">{pred[g] ?? "—"}</div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            <Card>
              <h3 className="mt-0 mb-2 text-lg font-semibold">Historical Marks</h3>
              <p className="mb-3 text-sm text-[var(--text-muted)]">
                Max mark: <strong>{maxMark}</strong>
              </p>
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="border-b-2 border-[var(--border)] bg-[#edf2f7] p-3 text-left text-sm font-medium text-[var(--text-muted)]">
                      Year
                    </th>
                    {gradeOrder.map((g) => (
                      <th
                        key={g}
                        className="border-b-2 border-[var(--border)] bg-[#edf2f7] p-3 text-left text-sm font-medium text-[var(--text-muted)]"
                      >
                        {g}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedYears.map((yr) => {
                    const marks = yearsData![String(yr)];
                    return (
                      <tr key={yr}>
                        <td className="border-b border-[var(--border)] p-3 font-semibold text-[var(--primary-dark)]">
                          {yr}
                        </td>
                        {gradeOrder.map((g) => (
                          <td
                            key={g}
                            className="border-b border-[var(--border)] p-3 text-sm"
                          >
                            {marks && marks[g] != null ? marks[g] : "—"}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Card>

            {pred && (
              <Card>
                <h3 className="mt-0 mb-4 text-lg font-semibold">
                  Visual Comparison (Predicted 2026)
                </h3>
                <div className="flex h-[250px] items-end justify-around border-b-2 border-[var(--border)] pt-5">
                  {gradeOrder.map((g) => {
                    const v = pred[g];
                    const h = v != null ? Math.min(100, (v / maxMark) * 100) : 0;
                    return (
                      <div
                        key={g}
                        className="flex max-w-[60px] flex-1 flex-col items-center"
                      >
                        <div className="flex h-full w-full items-end justify-center">
                          <div
                            className="w-[70%] rounded-t transition-all duration-700"
                            style={{
                              height: `${h}%`,
                              background: COLORS[g] || "#ccc",
                              minHeight: "2px",
                            }}
                          />
                        </div>
                        <div className="mt-2 text-sm font-bold">{g}</div>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-2 text-center text-xs text-[var(--text-muted)]">
                  Height relative to Max Mark ({maxMark})
                </p>
              </Card>
            )}
          </>
        )}
      </main>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <label className="mb-2 block text-xs uppercase tracking-widest text-[#a0aec0]">
        {label}
      </label>
      {children}
    </div>
  );
}

function Select({
  value,
  onChange,
  options,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  disabled?: boolean;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="w-full cursor-pointer rounded-md border border-[#4a5568] bg-[#2d3748] p-3 text-base text-white outline-none transition-colors focus:border-[var(--primary)] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <option value="">Select...</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-1px_rgba(0,0,0,0.06)]">
      {children}
    </div>
  );
}
