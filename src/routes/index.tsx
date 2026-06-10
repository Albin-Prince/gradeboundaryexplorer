import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { DATA, GRADE_COLORS, GCSE_GRADES, A_GRADES, predict } from "@/lib/grade-utils";
import { BarChart3, Sparkles, BookOpen, LineChart, TrendingUp } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grade Explorer — Exam revision tools for GCSE & A-Level" },
      { name: "description", content: "Explore UK exam grade boundaries with historical data, 2026 predictions, paper-by-paper breakdown, and a mock grade predictor." },
    ],
  }),
  component: HomePage,
});

const FEATURES = [
  { icon: BarChart3, title: "Grade Explorer", desc: "Browse historical grade boundaries for GCSE and A-Level across all major exam boards.", to: "#explorer" },
  { icon: Sparkles, title: "Mock Predictor", desc: "Enter your mock mark and see what grade it would have achieved in any year.", to: "/predictor" },
  { icon: BookOpen, title: "Courses & Past Papers", desc: "Revision notes, past papers, and mark schemes organised by subject.", to: "/courses" },
  { icon: LineChart, title: "My Mocks", desc: "Track your mock exam scores over time and spot your progress.", to: "/mocks" },
];

function HomePage() {
  const [showExplorer, setShowExplorer] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      {/* Hero */}
      <header className="border-b border-[var(--border)] bg-[var(--card-bg)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-600 text-sm font-bold text-white">G</span>
            <span className="text-lg font-bold">Grade Explorer</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/auth" className="text-sm text-blue-600 hover:underline">Sign in</Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* Hero section */}
        <section className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Ace your exams with confidence
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--text-muted)]">
            Grade boundaries, past papers, mock tracking, and predicted grades — 
            everything you need to know where you stand and what to aim for.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#explorer"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Explore grade boundaries
            </a>
            <Link
              to="/predictor"
              className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-6 py-3 font-semibold text-[var(--text-main)] hover:bg-[var(--card-alt-bg)]"
            >
              Try the predictor
            </Link>
          </div>
        </section>

        {/* Feature cards */}
        <section className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            const isAnchor = f.to.startsWith("#");
            return (
              <Link
                key={f.title}
                to={isAnchor ? "/" : f.to as any}
                hash={isAnchor ? f.to.slice(1) as any : undefined}
                className="group rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{f.desc}</p>
              </Link>
            );
          })}
        </section>

        {/* Explorer section (anchor target) */}
        <section id="explorer" className="scroll-mt-4">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Grade Boundary Explorer</h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Pick a qualification, board, subject and tier to see historical boundaries and a 2026 prediction.
              </p>
            </div>
            <ThemeToggle />
          </div>
          <ExplorerSection />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--card-bg)] py-8 text-center text-sm text-[var(--text-muted)]">
        <p>Grade Explorer — Free revision tools for UK students.</p>
      </footer>
    </div>
  );
}

/* ─── Explorer (existing functionality, extracted as a component) ─── */

function ExplorerSection() {
  const [qual, setQual] = useState("");
  const [board, setBoard] = useState("");
  const [subject, setSubject] = useState("");
  const [tier, setTier] = useState("");
  const [paper, setPaper] = useState("Overall");
  const [showPct, setShowPct] = useState(false);

  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjData = qual && board && subject ? DATA[qual][board][subject] : null;
  const tiers = subjData ? subjData.tiers : [];

  useEffect(() => { setBoard(""); setSubject(""); setTier(""); }, [qual]);
  useEffect(() => { setSubject(""); setTier(""); }, [board]);
  useEffect(() => { setTier(subjData && subjData.tiers.length === 1 ? subjData.tiers[0] : ""); }, [subject]); // eslint-disable-line

  const showing = subjData && tier && subjData.years[tier];
  const gradeOrder = qual === "GCSE" ? GCSE_GRADES : A_GRADES;
  const yearsData = showing ? subjData!.years[tier] : null;
  const maxMark = showing ? subjData!.max_mark[tier] : 0;
  const pred = useMemo(() => yearsData ? predict(yearsData) : null, [yearsData]);
  const sortedYears = useMemo(() => yearsData ? Object.keys(yearsData).map(Number).sort((a, b) => b - a) : [], [yearsData]);

  const fmt = (v: number | null | undefined) => {
    if (v == null) return "—";
    if (!showPct || !maxMark) return String(v);
    return `${Math.round((v / maxMark) * 100)}%`;
  };

  const papers = ["Overall", "Paper 1", "Paper 2", "Paper 3"];

  return (
    <div>
      <section className="mb-6 grid gap-4 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5 shadow md:grid-cols-3 lg:grid-cols-5">
        <Field label="Qualification"><Select value={qual} onChange={setQual} options={quals} /></Field>
        <Field label="Exam Board"><Select value={board} onChange={setBoard} options={boards} disabled={!qual} /></Field>
        <Field label="Subject"><Select value={subject} onChange={setSubject} options={subjects} disabled={!board} /></Field>
        <Field label="Tier"><Select value={tier} onChange={setTier} options={tiers} disabled={!subject} /></Field>
        <Field label="Paper"><Select value={paper} onChange={setPaper} options={papers} disabled={!showing} /></Field>
        <label className="col-span-full mt-1 inline-flex cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={showPct} onChange={(e) => setShowPct(e.target.checked)} />
          Show as % of max mark
        </label>
      </section>

      {!showing ? (
        <div className="flex flex-col items-center justify-center gap-4 py-20 text-[var(--text-muted)]">
          <TrendingUp className="h-12 w-12" />
          <h2 className="text-2xl font-semibold text-[var(--text-main)]">Select options above to begin</h2>
        </div>
      ) : (
        <>
          <h2 className="mb-4 text-2xl font-bold">
            {subject} <span className="font-normal text-[var(--text-muted)]">({board} {tier})</span>
          </h2>
          <p className="mb-6 text-sm text-[var(--text-muted)]">
            View: <strong>{paper}</strong>
            {paper !== "Overall" && <span className="ml-2 text-amber-500">— per-paper data not yet imported, showing overall</span>}
          </p>

          {pred && (
            <Card>
              <h3 className="mt-0 mb-2 text-lg font-semibold">2026 Boundary Prediction</h3>
              <div className="mt-4 grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))" }}>
                {gradeOrder.map((g) => (
                  <div key={g} className="rounded-lg border border-[var(--border)] bg-[var(--card-alt-bg)] p-3 text-center">
                    <div className="mb-1 inline-block rounded-full px-3 py-1 text-sm font-bold text-white" style={{ background: GRADE_COLORS[g] || "#718096" }}>{g}</div>
                    <div className="text-xl font-bold">{fmt(pred[g])}</div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <Card>
            <h3 className="mt-0 mb-2 text-lg font-semibold">Historical Marks</h3>
            <p className="mb-3 text-sm text-[var(--text-muted)]">Max mark: <strong>{maxMark}</strong></p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left text-sm font-medium text-[var(--text-muted)]">Year</th>
                    {gradeOrder.map((g) => (
                      <th key={g} className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left text-sm font-medium text-[var(--text-muted)]">{g}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedYears.map((yr) => {
                    const marks = yearsData![String(yr)];
                    return (
                      <tr key={yr}>
                        <td className="border-b border-[var(--border)] p-3 font-semibold">{yr}</td>
                        {gradeOrder.map((g) => (
                          <td key={g} className="border-b border-[var(--border)] p-3 text-sm">{marks && marks[g] != null ? fmt(marks[g]) : "—"}</td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          {pred && (
            <Card>
              <h3 className="mt-0 mb-4 text-lg font-semibold">Visual Comparison (Predicted 2026)</h3>
              <div className="relative h-[280px] border-b-2 border-[var(--border)]">
                <div className="absolute inset-0 flex items-end justify-around pb-7">
                  {gradeOrder.map((g) => {
                    const v = pred[g];
                    const pct = v != null && maxMark > 0 ? Math.round((v / maxMark) * 220) : 0;
                    const barH = Math.max(4, Math.min(220, pct));
                    return (
                      <div key={g} className="flex flex-col items-center" style={{ width: "60px" }}>
                        <div className="text-xs font-semibold text-[var(--text-muted)]">{fmt(v)}</div>
                        <div
                          className="mt-1 w-[70%] rounded-t transition-all duration-700"
                          style={{ height: `${barH}px`, background: GRADE_COLORS[g] || "#6b7280" }}
                        />
                        <div className="mt-1 text-sm font-bold">{g}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <p className="mt-2 text-center text-xs text-[var(--text-muted)]">Height relative to Max Mark ({maxMark})</p>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-widest text-[var(--text-muted)]">{label}</label>
      {children}
    </div>
  );
}

function Select({ value, onChange, options, disabled }: { value: string; onChange: (v: string) => void; options: string[]; disabled?: boolean }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled}
      className="w-full cursor-pointer rounded-md border border-[var(--border)] bg-[var(--card-alt-bg)] p-3 text-sm outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50">
      <option value="">Select...</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow">{children}</div>;
}