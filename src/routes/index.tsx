import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { DATA, GRADE_COLORS, GCSE_GRADES, A_GRADES, predict } from "@/lib/grade-utils";
import { listPagesPublic, isAdmin } from "@/lib/pages.functions";
import { isOwner } from "@/lib/admin-users.functions";
import { supabase } from "@/integrations/supabase/client";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UK Grade Boundary Explorer" },
      { name: "description", content: "Explore UK exam grade boundaries with historical data, 2026 predictions, paper-by-paper breakdown, and a mock grade predictor." },
    ],
  }),
  component: Explorer,
});

function Explorer() {
  const [qual, setQual] = useState("");
  const [board, setBoard] = useState("");
  const [subject, setSubject] = useState("");
  const [tier, setTier] = useState("");
  const [paper, setPaper] = useState("Overall");
  const [showPct, setShowPct] = useState(false);
  const [session, setSession] = useState<any>(null);

  const [isAdminOrOwner, setIsAdminOrOwner] = useState(false);

  const listPages = useServerFn(listPagesPublic);
  const pagesQ = useQuery({ queryKey: ["pages"], queryFn: () => listPages() });
  const checkAdmin = useServerFn(isAdmin);
  const checkOwner = useServerFn(isOwner);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) { setIsAdminOrOwner(false); return; }
    let cancelled = false;
    (async () => {
      try {
        const [a, o] = await Promise.all([checkAdmin(), checkOwner()]);
        if (!cancelled) setIsAdminOrOwner(a.isAdmin || o.isOwner);
      } catch {
        if (!cancelled) setIsAdminOrOwner(false);
      }
    })();
    return () => { cancelled = true; };
  }, [session]);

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

  // Note: paper-level data not in dataset yet; only "Overall" has real numbers.
  const papers = ["Overall", "Paper 1", "Paper 2", "Paper 3"];

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg)] text-[var(--text-main)]">
      <aside className="z-10 flex w-[320px] flex-col bg-[var(--sidebar-bg)] p-6 text-[var(--sidebar-fg)] shadow">
        <div className="mb-4 flex items-center justify-between border-b-2 border-[var(--sidebar-border)] pb-2.5">
          <h2 className="text-2xl font-semibold">UK Boundaries</h2>
          <ThemeToggle />
        </div>

        <div className="mb-4 flex flex-wrap gap-2 text-xs">
          <Link to="/predictor" className="rounded-md bg-[var(--sidebar-hover)] px-3 py-1.5 hover:opacity-80">🔮 Predictor</Link>
          {session
            ? <Link to="/mocks" className="rounded-md bg-[var(--sidebar-hover)] px-3 py-1.5 hover:opacity-80">📈 My Mocks</Link>
            : <Link to="/auth" className="rounded-md bg-blue-600 px-3 py-1.5 text-white hover:bg-blue-700">Sign in</Link>}
        </div>

        <Field label="Qualification"><Select value={qual} onChange={setQual} options={quals} /></Field>
        <Field label="Exam Board"><Select value={board} onChange={setBoard} options={boards} disabled={!qual} /></Field>
        <Field label="Subject"><Select value={subject} onChange={setSubject} options={subjects} disabled={!board} /></Field>
        <Field label="Tier / Option"><Select value={tier} onChange={setTier} options={tiers} disabled={!subject} /></Field>
        <Field label="Paper">
          <Select value={paper} onChange={setPaper} options={papers} disabled={!showing} />
        </Field>

        <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm text-[var(--sidebar-fg)]">
          <input type="checkbox" checked={showPct} onChange={(e) => setShowPct(e.target.checked)} />
          Show as % of max mark
        </label>

        {pagesQ.data && pagesQ.data.length > 0 && (
          <div className="mt-6 border-t border-[var(--sidebar-border)] pt-4">
            <div className="mb-2 text-xs uppercase tracking-widest text-[var(--sidebar-muted)]">Pages</div>
            <ul className="space-y-1">
              {pagesQ.data.map((p: any) => (
                <li key={p.slug}>
                  <Link to="/p/$slug" params={{ slug: p.slug }} className="block rounded px-2 py-1 text-sm hover:bg-[var(--sidebar-hover)]">{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto pt-6 text-xs leading-relaxed text-[var(--sidebar-muted)]">
          Data sourced from official AQA grade boundary publications (2019, 2022–2025). For reference only.
          {isAdminOrOwner && (
            <div className="mt-3"><Link to="/admin" className="hover:text-[var(--sidebar-fg)]">Admin →</Link></div>
          )}
        </div>
      </aside>

      <main className="relative flex-grow overflow-y-auto p-10">
        {!showing ? (
          <div className="mt-24 text-center text-[var(--text-muted)]">
            <h1 className="mb-2 text-5xl">📊</h1>
            <h2 className="text-2xl font-semibold text-[var(--text-main)]">Grade Boundary Explorer</h2>
            <p className="mt-2">Select options on the left to begin.</p>
          </div>
        ) : (
          <>
            <h1 className="mb-2 text-3xl font-bold">{subject} <span className="font-normal text-[var(--text-muted)]">({board} {tier})</span></h1>
            <p className="mb-6 text-sm text-[var(--text-muted)]">
              View: <strong>{paper}</strong>
              {paper !== "Overall" && <span className="ml-2 text-amber-500">— per-paper data not yet imported, showing overall</span>}
            </p>

            {pred && (
              <Card>
                <h3 className="mt-0 mb-2 text-lg font-semibold">🔮 2026 Boundary Prediction</h3>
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
                <div className="flex h-[250px] items-end justify-around border-b-2 border-[var(--border)] pt-5">
                  {gradeOrder.map((g) => {
                    const v = pred[g];
                    const h = v != null ? Math.min(100, (v / maxMark) * 100) : 0;
                    return (
                      <div key={g} className="flex max-w-[60px] flex-1 flex-col items-center">
                        <div className="flex h-full w-full items-end justify-center">
                          <div className="w-[70%] rounded-t transition-all duration-700" style={{ height: `${h}%`, background: GRADE_COLORS[g] || "#ccc", minHeight: "2px" }} />
                        </div>
                        <div className="mt-2 text-sm font-bold">{g}</div>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-2 text-center text-xs text-[var(--text-muted)]">Height relative to Max Mark ({maxMark})</p>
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
    <div className="mb-4">
      <label className="mb-2 block text-xs uppercase tracking-widest text-[var(--sidebar-muted)]">{label}</label>
      {children}
    </div>
  );
}

function Select({ value, onChange, options, disabled }: { value: string; onChange: (v: string) => void; options: string[]; disabled?: boolean }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled}
      className="w-full cursor-pointer rounded-md border border-[var(--sidebar-border)] bg-[var(--sidebar-hover)] p-3 text-base text-[var(--sidebar-fg)] outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50">
      <option value="">Select...</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow">{children}</div>;
}
