import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Info } from "lucide-react";

import {
  DATA,
  gradeForMark,
  gradesFor,
  predict,
  GRADE_COLORS,
  PREDICTION_YEAR,
} from "@/lib/grade-utils";
import { subjectLabel } from "@/lib/catalog";
import { GCSE_LATEST_YEAR } from "@/lib/gcse-years";

export const Route = createFileRoute("/predictor")({
  head: () => ({
    meta: [
      { title: "Grade calculator — Grade Explorer" },
      {
        name: "description",
        content:
          `Enter your raw mock mark and see what grade it would have achieved in every published AQA, Edexcel and OCR series, plus a ${PREDICTION_YEAR} projection.`,
      },
    ],
  }),
  component: Predictor,
});

type Row = {
  year: string;
  grade: string;
  boundary: number | null;
  seriesMax: number;
  pct: number;
  color: string;
  converted: number | null;
};

function Predictor() {
  const [qual, setQual] = useState("GCSE");
  const [board, setBoard] = useState("AQA");
  const [subject, setSubject] = useState("Mathematics");
  const [tier, setTier] = useState("Higher");
  const [mark, setMark] = useState<number | "">(142);
  const exampleBoundaries =
    DATA.GCSE?.AQA?.Mathematics?.years?.Higher?.[GCSE_LATEST_YEAR] ?? {};
  const exampleGrade = gradeForMark(142, exampleBoundaries, "GCSE");
  const [isExample, setIsExample] = useState(true);

  const quals = Object.keys(DATA);
  const boards = qual ? Object.keys(DATA[qual]) : [];
  const subjects = qual && board ? Object.keys(DATA[qual][board]) : [];
  const subjData = qual && board && subject ? DATA[qual][board][subject] : null;
  const tiers = subjData ? subjData.tiers : [];
  const effectiveTier = tier || (tiers.length === 1 ? tiers[0] : "");
  const yearsData = subjData && effectiveTier ? subjData.years[effectiveTier] : null;
  const maxMark = subjData && effectiveTier ? subjData.max_mark[effectiveTier] : 0;
  const name = qual === "GCSE" && board && subject ? subjectLabel(board, subject) : subject;
  const subjectOptions = Object.fromEntries(
    subjects.map((item) => [item, qual === "GCSE" ? subjectLabel(board, item) : item]),
  );
  // year_max is keyed by tier, then year: a series can be marked out of a different total.
  const yearMax = (effectiveTier && subjData?.year_max?.[effectiveTier]) || {};

  const rows = useMemo<Row[]>(() => {
    if (!yearsData || mark === "" || !qual) return [];
    const years = Object.keys(yearsData)
      .map(Number)
      .sort((a, b) => a - b);

    // A series can be marked out of a different total (2022 in most subjects).
    // Comparing a /480 mark with a /96 table would always read as a top grade,
    // so convert it to the series total and say so next to the row.
    const rowFor = (
      label: string,
      boundaries: Record<string, number | null>,
      seriesMax: number,
    ): Row => {
      const comparable =
        seriesMax > 0 && maxMark > 0
          ? Math.round((Number(mark) / maxMark) * seriesMax)
          : Number(mark);
      const grade = gradeForMark(comparable, boundaries, qual);
      const boundary = boundaries[grade] ?? null;
      return {
        year: label,
        grade,
        boundary,
        seriesMax,
        pct: boundary != null && seriesMax > 0 ? (boundary / seriesMax) * 100 : 0,
        color: GRADE_COLORS[grade] || "#6b7280",
        converted: seriesMax !== maxMark ? comparable : null,
      };
    };

    const out = years.map((y) =>
      rowFor(String(y), yearsData[String(y)] ?? {}, Number(yearMax[String(y)] ?? maxMark)),
    );
    const pred = predict(yearsData, { maxMark });
    if (pred) out.push(rowFor(`${PREDICTION_YEAR}*`, pred, maxMark));
    return out;
  }, [yearsData, mark, qual, maxMark, yearMax]);

  const rescaled = rows.filter((row) => row.converted !== null);
  const yourPct = maxMark > 0 ? Math.min(100, (Number(mark) / maxMark) * 100) : 0;
  const latest = rows.length > 0 ? rows[0].grade : null;
  const best = rows.reduce<string | null>((top, row) => {
    const order = gradesFor(qual || "GCSE");
    return top === null || order.indexOf(row.grade) < order.indexOf(top) ? row.grade : top;
  }, null);

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <span className="eyebrow">Mark to grade</span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Grade calculator
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Put your raw mock mark in and see the grade it would have earned in every published
            series. Boundaries move each year, so the same mark can be two grades apart.
          </p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6">
        {isExample ? (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm">
            <span>
              <strong>Example loaded:</strong> AQA GCSE Mathematics · Higher · 142/240 → grade{' '}
              {exampleGrade} in {GCSE_LATEST_YEAR}.
            </span>
            <button
              type="button"
              onClick={() => {
                setQual("");
                setBoard("");
                setSubject("");
                setTier("");
                setMark("");
                setIsExample(false);
              }}
              className="font-semibold text-foreground underline underline-offset-2"
            >
              Clear example
            </button>
          </div>
        ) : null}
        <div className="card-panel p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <Sel
              label="Qualification"
              value={qual}
              onChange={(v) => {
                setQual(v);
                setBoard("");
                setSubject("");
                setTier("");
                setIsExample(false);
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
                setIsExample(false);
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
                setIsExample(false);
              }}
              options={subjects}
              labels={subjectOptions}
              disabled={!board}
            />
            <Sel
              label="Tier"
              value={tier}
              onChange={(v) => {
                setTier(v);
                setIsExample(false);
              }}
              options={tiers}
              disabled={!subjData || tiers.length <= 1}
            />
            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                Your mark
              </label>
              <input
                type="number"
                min={0}
                max={maxMark || 999}
                value={mark}
                onChange={(e) => {
                  setMark(e.target.value === "" ? "" : Number(e.target.value));
                  setIsExample(false);
                }}
                placeholder={maxMark ? `/ ${maxMark}` : "—"}
                className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm font-semibold tabular-nums outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          {maxMark > 0 && effectiveTier ? (
            <p className="mt-3 text-xs text-muted-foreground">
              {name} · {board} · {effectiveTier} tier · latest series marked out of {maxMark}
            </p>
          ) : null}
        </div>

        {yearsData && mark !== "" ? (
          <div className="card-panel mt-6 p-5 sm:p-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  {mark} / {maxMark}
                  <span className="ml-2 text-base font-semibold text-muted-foreground">
                    → grade by series
                  </span>
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Bar height is the mark that earned that grade, as a share of the series total. The
                  blue line is your mark.
                </p>
              </div>
              <div className="flex gap-2">
                {[
                  { label: "Latest", grade: latest },
                  { label: "Best", grade: best },
                ].map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs font-semibold"
                  >
                    {item.label}
                    <span
                      className="grid h-5 w-5 place-items-center rounded-md text-[11px] font-extrabold text-white"
                      style={{ background: GRADE_COLORS[item.grade ?? ""] ?? "#6b7280" }}
                    >
                      {item.grade ?? "—"}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <div className="flex h-64 w-9 flex-col justify-between pb-0 text-right text-[10px] font-medium text-muted-foreground">
                {[100, 75, 50, 25, 0].map((tick) => (
                  <span key={tick}>{tick}%</span>
                ))}
              </div>

              <div className="min-w-0 flex-1">
                <div className="relative h-64">
                  {[0, 25, 50, 75, 100].map((tick) => (
                    <div
                      key={tick}
                      className="absolute inset-x-0 border-t border-dashed border-border"
                      style={{ bottom: `${tick}%` }}
                      aria-hidden="true"
                    />
                  ))}

                  {Number(mark) > 0 || mark === 0 ? (
                    <div
                      className="absolute inset-x-0 z-20 border-t-2 border-primary"
                      style={{ bottom: `${yourPct}%` }}
                    >
                      <span className="absolute -top-6 right-0 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
                        You {Math.round(yourPct)}%
                      </span>
                    </div>
                  ) : null}

                  <div className="absolute inset-0 flex items-end gap-1.5 sm:gap-2">
                    {rows.map((row) => (
                      <div
                        key={row.year}
                        className="flex h-full min-w-0 flex-1 flex-col justify-end"
                      >
                        {row.boundary == null && (
                          <span className="mb-0.5 text-center text-[10px] font-extrabold text-muted-foreground">
                            {row.grade}
                          </span>
                        )}
                        <div
                          className="relative w-full rounded-t-md transition-[height] duration-300"
                          style={{
                            height: `${Math.max(1.5, Math.min(100, row.pct))}%`,
                            background: row.color,
                            opacity: row.year.endsWith("*") ? 0.7 : 1,
                          }}
                          title={
                            row.boundary == null
                              ? `${row.year}: below the lowest grade`
                              : `${row.year}: ${row.boundary}/${row.seriesMax} marks for grade ${row.grade} (${Math.round(row.pct)}%)`
                          }
                        >
                          {row.boundary != null && row.pct > 14 && (
                            <span className="absolute inset-x-0 top-1 text-center text-[10px] font-extrabold text-white/95">
                              {row.grade}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-2 flex gap-1.5 sm:gap-2">
                  {rows.map((row) => (
                    <span
                      key={row.year}
                      className="flex-1 truncate text-center text-[11px] font-medium text-muted-foreground"
                      title={row.year}
                    >
                      <span className="sm:hidden">{row.year.slice(2)}</span>
                      <span className="hidden sm:inline">{row.year}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
              {rows.map((row) => (
                <li
                  key={row.year}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background px-3 py-2.5"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{row.year}</span>
                    <span className="text-[11px] tabular-nums text-muted-foreground">
                      {row.boundary == null
                        ? "below the lowest grade"
                        : `${row.boundary} / ${row.seriesMax}`}
                    </span>
                  </span>
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-extrabold text-white"
                    style={{ background: row.color }}
                  >
                    {row.grade}
                  </span>
                </li>
              ))}
            </ul>

            {rescaled.length > 0 ? (
              <p className="mt-4 flex items-start gap-2 rounded-xl bg-muted px-3 py-2.5 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {rescaled.map((row) => row.year).join(", ")}{" "}
                  {rescaled.length === 1 ? "was" : "were"} marked out of a different total, so your
                  mark was converted proportionally before comparing it with those boundaries.
                </span>
              </p>
            ) : null}
          </div>
        ) : (
          <div className="card-panel mt-6 flex flex-col items-start gap-4 p-8 sm:p-10">
            <h2 className="text-xl font-extrabold">Pick a subject to begin</h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              We hold the boundaries for every published series from AQA, Edexcel and OCR. Choose
              the subject you sat, type the mark from your mock, and the chart fills in.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/gcse" className="btn btn-primary btn-sm">
                Browse grade boundaries
              </Link>
              <Link to="/explorer" className="btn btn-outline btn-sm">
                Compare boundaries
              </Link>
            </div>
          </div>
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
  return (
    <div>
      <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-sm font-medium outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {labels?.[o] ?? o}
          </option>
        ))}
      </select>
    </div>
  );
}
