import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  DATA,
  GRADE_COLORS,
  MIN_PREDICTION_YEARS,
  PREDICTION_YEAR,
  gradesFor,
  predict,
} from "@/lib/grade-utils";
import GCSE_META from "@/data/gcse-meta.json";

const OPTION_AGGREGATES = new Set<string>(GCSE_META.optionAggregateSubjects ?? []);

const SOURCE_NOTE =
  "GCSE boundaries are imported from official AQA, Edexcel and OCR PDFs (June series). A-Level data is older and limited to the series listed.";

export const Route = createFileRoute("/explorer")({
  head: () => ({
    meta: [
      { title: "Compare grade boundaries — Grade Explorer" },
      {
        name: "description",
        content:
          "Compare verified AQA, Edexcel and OCR GCSE grade boundaries side by side, for every subject, tier and published series.",
      },
    ],
  }),
  component: ExplorerPage,
});

function ExplorerPage() {
  const [qual, setQual] = useState("");
  const [board, setBoard] = useState("");
  const [subject, setSubject] = useState("");
  const [tier, setTier] = useState("");
  const [showPct, setShowPct] = useState(false);

  const quals = Object.keys(DATA);
  const boards = qual && DATA[qual] ? Object.keys(DATA[qual]).sort() : [];
  const subjects =
    qual && board && DATA[qual]?.[board] ? Object.keys(DATA[qual][board]).sort() : [];
  const subjData = qual && board && subject ? (DATA[qual]?.[board]?.[subject] ?? null) : null;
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
  }, [subject, subjData]);

  const showing = Boolean(subjData && tier && subjData.years[tier]);
  const gradeOrder = qual ? gradesFor(qual) : [];
  const yearsData = showing ? subjData!.years[tier] : null;
  const maxMark = showing ? subjData!.max_mark[tier] : 0;
  const pred = useMemo(
    () => (yearsData ? predict(yearsData, { maxMark }) : null),
    [yearsData, maxMark],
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
  const gradeSeries = yearsData
    ? Object.values(yearsData).filter((row) => Object.values(row).some((value) => value != null))
        .length
    : 0;
  const isCombinedScience = subject.includes("Combined Science");
  const variesByOption = OPTION_AGGREGATES.has(`${board}::${subject}`);

  const fmt = (value: number | null | undefined) => {
    if (value == null) return "—";
    if (!showPct || !maxMark) return String(value);
    return `${Math.round((value / maxMark) * 100)}%`;
  };

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <span className="eyebrow">Compare</span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Compare grade boundaries
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            AQA, Edexcel and OCR — every subject, every tier and every published June series, side
            by side.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6">
        <section className="card-panel relative z-10 -mt-6 mb-6 grid gap-4 p-5 md:grid-cols-3 lg:grid-cols-5">
          <Field label="Qualification">
            <Select value={qual} onChange={setQual} options={quals} />
          </Field>
          <Field label="Exam Board">
            <Select value={board} onChange={setBoard} options={boards} disabled={!qual} />
          </Field>
          <Field label="Subject">
            <Select value={subject} onChange={setSubject} options={subjects} disabled={!board} />
          </Field>
          <Field label="Tier">
            <Select value={tier} onChange={setTier} options={tiers} disabled={!subject} />
          </Field>
          <label className="col-span-full mt-1 inline-flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showPct}
              onChange={(event) => setShowPct(event.target.checked)}
            />
            Show as % of max mark
          </label>
        </section>

        <div className="mb-4 rounded-lg border border-[var(--border)] bg-[var(--card-alt-bg)] p-3 text-sm text-[var(--text-muted)]">
          {SOURCE_NOTE}
        </div>

        {!showing ? (
          <div className="mt-20 text-center text-[var(--text-muted)]">
            <h2 className="text-2xl font-semibold text-[var(--text-main)]">
              Select options above to begin
            </h2>
            <p className="mt-2">
              GCSE covers every published June series from 2017 to 2026 (2020 and 2021 were
              cancelled), with AQA, Edexcel and OCR all included.
            </p>
            <p className="mt-1">
              Combined Science is listed as a single 9–1 ladder from the board’s double-award table.
            </p>
            <p className="mt-4">
              <Link to="/gcse" className="font-medium text-foreground underline underline-offset-2">
                Browse every subject by board
              </Link>
            </p>
          </div>
        ) : (
          <>
            <h2 className="mb-1 text-2xl font-bold">
              {subject}{" "}
              <span className="font-normal text-[var(--text-muted)]">
                ({board} {tier})
              </span>
            </h2>
            <p className="mb-4 text-sm text-[var(--text-muted)]">
              {gradeSeries} series available · max mark {maxMark} · grades 9–1
            </p>

            {isCombinedScience && (
              <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                Combined Science is a double award: the board publishes one 9–1 ladder out of{" "}
                {maxMark} for the two GCSEs, so paired grades (9-9 … 1-1) are not shown separately.
              </div>
            )}
            {variesByOption && (
              <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                This subject is examined in several optional routes. The boundaries shown are a
                published route near the middle of the range; individual options can differ by a few
                marks.
              </div>
            )}
            {qual === "A-Level" && (
              <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                A-Level has not been rebuilt from official PDFs yet: AQA covers 2019 and 2022–2025,
                while Edexcel and OCR only have 2019. No A-Level 2026 series is included.
              </div>
            )}

            {pred ? (
              <Card>
                <h3 className="mt-0 mb-1 text-lg font-semibold">
                  {PREDICTION_YEAR} boundary projection
                </h3>
                <p className="mb-4 text-sm text-[var(--text-muted)]">
                  Least-squares trend across {sortedYears.length} series, weighted towards 2023 and
                  later. A projection, not an official boundary.
                </p>
                <div
                  className="mt-4 grid gap-3"
                  style={{ gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))" }}
                >
                  {gradeOrder.map((grade) => (
                    <div
                      key={grade}
                      className="rounded-lg border border-[var(--border)] bg-[var(--card-alt-bg)] p-3 text-center"
                    >
                      <div
                        className="mb-1 inline-block rounded-full px-3 py-1 text-sm font-bold text-white"
                        style={{ background: GRADE_COLORS[grade] || "#718096" }}
                      >
                        {grade}
                      </div>
                      <div className="text-xl font-bold">{fmt(pred[grade])}</div>
                    </div>
                  ))}
                </div>
              </Card>
            ) : (
              <Card>
                <h3 className="mt-0 mb-1 text-lg font-semibold">
                  {PREDICTION_YEAR} boundary projection
                </h3>
                <p className="text-sm text-[var(--text-muted)]">
                  Needs at least {MIN_PREDICTION_YEARS} published series — this subject has{" "}
                  {gradeSeries}.
                </p>
              </Card>
            )}

            <Card>
              <h3 className="mt-0 mb-2 text-lg font-semibold">Historical boundaries</h3>
              <p className="mb-3 text-sm text-[var(--text-muted)]">
                Grade {gradeOrder[0]} is the top boundary. Max mark: <strong>{maxMark}</strong>.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left text-sm font-medium text-[var(--text-muted)]">
                        Series
                      </th>
                      {gradeOrder.map((grade) => (
                        <th
                          key={grade}
                          className="border-b-2 border-[var(--border)] bg-[var(--table-head-bg)] p-3 text-left text-sm font-medium text-[var(--text-muted)]"
                        >
                          {grade}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sortedYears.map((year) => {
                      const marks = yearsData![String(year)];
                      return (
                        <tr key={year}>
                          <td className="border-b border-[var(--border)] p-3 font-semibold">
                            {year}
                          </td>
                          {gradeOrder.map((grade) => (
                            <td key={grade} className="border-b border-[var(--border)] p-3 text-sm">
                              {marks?.[grade] != null ? fmt(marks[grade]) : "—"}
                            </td>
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
                <h3 className="mt-0 mb-4 text-lg font-semibold">
                  Projected {PREDICTION_YEAR} boundaries
                </h3>
                <div className="relative h-[280px] border-b-2 border-[var(--border)]">
                  <div className="absolute inset-0 flex items-end justify-around pb-7">
                    {gradeOrder.map((grade) => {
                      const value = pred[grade];
                      const height =
                        value != null && maxMark > 0 ? Math.round((value / maxMark) * 220) : 0;
                      const barHeight = Math.max(4, Math.min(220, height));
                      return (
                        <div
                          key={grade}
                          className="flex flex-col items-center"
                          style={{ width: "60px" }}
                        >
                          <div className="text-xs font-semibold text-[var(--text-muted)]">
                            {fmt(value)}
                          </div>
                          <div
                            className="mt-1 w-[70%] rounded-t transition-all duration-700"
                            style={{
                              height: `${barHeight}px`,
                              background: GRADE_COLORS[grade] || "#6b7280",
                            }}
                          />
                          <div className="mt-1 text-sm font-bold">{grade}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <p className="mt-2 text-center text-xs text-[var(--text-muted)]">
                  Height relative to max mark ({maxMark})
                </p>
              </Card>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-xs uppercase tracking-widest text-[var(--text-muted)]">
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
  onChange: (value: string) => void;
  options: string[];
  disabled?: boolean;
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
      className="w-full cursor-pointer rounded-md border border-[var(--border)] bg-[var(--card-alt-bg)] p-3 text-sm outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50"
    >
      <option value="">Select...</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow">
      {children}
    </div>
  );
}
