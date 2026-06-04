import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import boundariesData from "@/data/boundaries.json";

type Record = {
  code: string;
  title: string;
  level: "A-Level" | "GCSE";
  year: number;
  maxMark: number;
  boundaries: { [grade: string]: number | null };
};

const ALL: Record[] = boundariesData as Record[];
const A_GRADES = ["A*", "A", "B", "C", "D", "E"];
const G_GRADES = ["9", "8", "7", "6", "5", "4", "3", "2", "1"];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AQA Grade Boundaries Explorer" },
      {
        name: "description",
        content:
          "Explore AQA GCSE and A-Level grade boundaries from 2019–2025. Search by subject, compare across years, and calculate grades from marks.",
      },
    ],
  }),
  component: Explorer,
});

function gradeForMark(rec: Record, mark: number): string {
  const grades = rec.level === "A-Level" ? A_GRADES : G_GRADES;
  for (const g of grades) {
    const b = rec.boundaries[g];
    if (b != null && mark >= b) return g;
  }
  return "U";
}

function Explorer() {
  const [level, setLevel] = useState<"All" | "A-Level" | "GCSE">("All");
  const [year, setYear] = useState<"All" | number>("All");
  const [q, setQ] = useState("");
  const [calcMark, setCalcMark] = useState<string>("");

  const years = useMemo(
    () => Array.from(new Set(ALL.map((r) => r.year))).sort((a, b) => b - a),
    [],
  );

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return ALL.filter((r) => {
      if (level !== "All" && r.level !== level) return false;
      if (year !== "All" && r.year !== year) return false;
      if (
        query &&
        !r.title.toLowerCase().includes(query) &&
        !r.code.toLowerCase().includes(query)
      )
        return false;
      return true;
    }).sort((a, b) => a.title.localeCompare(b.title) || b.year - a.year);
  }, [level, year, q]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            AQA · 2019 – 2025
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Grade Boundaries Explorer
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Search subject grade boundaries for AQA GCSE and A-Level
            qualifications. Filter by year, compare across series, and convert a
            raw mark into a grade.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid gap-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Search
            </label>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="e.g. Biology or 7402"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Level
            </label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as typeof level)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option>All</option>
              <option>A-Level</option>
              <option>GCSE</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Year
            </label>
            <select
              value={String(year)}
              onChange={(e) =>
                setYear(e.target.value === "All" ? "All" : Number(e.target.value))
              }
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="All">All</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">
              Your raw mark (optional)
            </label>
            <input
              value={calcMark}
              onChange={(e) => setCalcMark(e.target.value.replace(/[^0-9]/g, ""))}
              placeholder="e.g. 145"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        <p className="mt-4 text-sm text-muted-foreground">
          {filtered.length.toLocaleString()} result
          {filtered.length === 1 ? "" : "s"}
        </p>

        <div className="mt-3 space-y-4">
          {filtered.slice(0, 300).map((r, i) => (
            <BoundaryCard
              key={`${r.code}-${r.year}-${i}`}
              rec={r}
              mark={calcMark ? Number(calcMark) : null}
            />
          ))}
          {filtered.length > 300 && (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Showing first 300 of {filtered.length}. Refine your filters to see
              more.
            </p>
          )}
          {filtered.length === 0 && (
            <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
              No subjects match these filters.
            </div>
          )}
        </div>

        <footer className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          Data sourced from AQA published grade boundary documents. For
          reference only — always verify against official AQA publications.
        </footer>
      </main>
    </div>
  );
}

function BoundaryCard({ rec, mark }: { rec: Record; mark: number | null }) {
  const grades = rec.level === "A-Level" ? A_GRADES : G_GRADES;
  const validMark = mark != null && mark >= 0 && mark <= rec.maxMark ? mark : null;
  const earned = validMark != null ? gradeForMark(rec, validMark) : null;
  const pct = validMark != null ? Math.round((validMark / rec.maxMark) * 100) : null;

  return (
    <article className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border px-5 py-3">
        <div>
          <h2 className="text-base font-semibold text-foreground">
            {rec.title}
          </h2>
          <p className="text-xs text-muted-foreground">
            Code {rec.code} · Max mark {rec.maxMark}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
            {rec.level}
          </span>
          <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground">
            June {rec.year}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              {grades.map((g) => (
                <th key={g} className="px-3 py-2 text-center font-medium">
                  {g}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {grades.map((g) => {
                const v = rec.boundaries[g];
                const isEarned = earned === g;
                return (
                  <td
                    key={g}
                    className={
                      "px-3 py-3 text-center font-mono " +
                      (isEarned
                        ? "bg-primary text-primary-foreground font-bold"
                        : "text-foreground")
                    }
                  >
                    {v == null ? "—" : v}
                  </td>
                );
              })}
            </tr>
            <tr className="text-xs text-muted-foreground">
              {grades.map((g) => {
                const v = rec.boundaries[g];
                return (
                  <td key={g} className="px-3 pb-2 text-center">
                    {v == null ? "" : `${Math.round((v / rec.maxMark) * 100)}%`}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {validMark != null && (
        <div className="border-t border-border bg-muted/30 px-5 py-3 text-sm">
          <span className="text-muted-foreground">With </span>
          <span className="font-semibold text-foreground">
            {validMark}/{rec.maxMark} ({pct}%)
          </span>
          <span className="text-muted-foreground"> you'd get </span>
          <span className="rounded-md bg-primary px-2 py-0.5 font-bold text-primary-foreground">
            {earned}
          </span>
        </div>
      )}
    </article>
  );
}
