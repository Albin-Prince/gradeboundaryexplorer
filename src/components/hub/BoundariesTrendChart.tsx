import { useMemo } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  GRADE_COLORS,
  MIN_PREDICTION_YEARS,
  PREDICTION_YEAR,
  predict,
  rescaleYears,
  type SubjectData,
} from "@/lib/grade-utils";
import { availableGrades, boundarySource, sortedYears } from "@/lib/subjects";

type Props = {
  qual: string;
  data: SubjectData;
  tier: string;
  option?: string;
};

const KEY_GCSE = ["9", "7", "5", "4"];
const KEY_ALEVEL = ["A*", "A", "B", "C"];

export function BoundariesTrendChart({ qual, data, tier, option }: Props) {
  const source = useMemo(() => boundarySource(data, tier, option), [data, tier, option]);
  const years = useMemo(() => sortedYears(data, tier, option), [data, tier, option]);
  const grades = useMemo(() => {
    const awarded = availableGrades(qual, data, tier, option);
    const preferred = qual === "GCSE" ? KEY_GCSE : KEY_ALEVEL;
    const matched = preferred.filter((g) => awarded.includes(g));
    return matched.length > 0 ? matched : awarded.slice(0, 4);
  }, [qual, data, tier, option]);

  const maxMark = source.maxMark ?? 0;
  const scaled = useMemo(
    () => rescaleYears(source.years, maxMark, source.yearMax),
    [source.years, maxMark, source.yearMax],
  );
  const projection = useMemo(() => predict(scaled, { maxMark }), [scaled, maxMark]);

  const chartData = useMemo(() => {
    const asc = [...years].sort((a, b) => a - b);
    const rows = asc.map((year) => {
      const entry: Record<string, string | number | null> = { series: String(year) };
      for (const grade of grades) {
        entry[grade] = scaled[String(year)]?.[grade] ?? null;
      }
      return entry;
    });
    if (projection && asc.length >= MIN_PREDICTION_YEARS) {
      const projEntry: Record<string, string | number | null> = {
        series: `${PREDICTION_YEAR}*`,
      };
      for (const grade of grades) {
        projEntry[grade] = projection[grade] ?? null;
      }
      rows.push(projEntry);
    }
    return rows;
  }, [years, grades, scaled, projection]);

  if (years.length < 2 || grades.length === 0) return null;

  return (
    <section
      id="trend"
      aria-labelledby="trend-heading"
      className="card-panel scroll-mt-24 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="trend-heading" className="font-serif-display text-xl font-semibold">
            Longitudinal boundary trend
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Key grade thresholds across published series
            {maxMark ? ` (normalised to /${maxMark})` : ""}
            {projection ? ` with ${PREDICTION_YEAR}* weighted least-squares projection` : ""}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {grades.map((grade) => (
            <span key={grade} className="inline-flex items-center gap-1.5 font-medium">
              <span
                className="h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: GRADE_COLORS[grade] ?? "#64748b" }}
                aria-hidden="true"
              />
              Grade {grade}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 h-60 w-full" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis
              dataKey="series"
              tick={{ fill: "#475569", fontSize: 11 }}
              axisLine={{ stroke: "#cbd5e1" }}
              tickLine={false}
            />
            <YAxis
              domain={[0, maxMark > 0 ? maxMark : "auto"]}
              tick={{ fill: "#475569", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                borderColor: "#e2e8f0",
                borderRadius: "6px",
                fontSize: "12px",
                boxShadow: "0 4px 12px rgba(15,23,42,0.08)",
              }}
              formatter={(value: unknown, name: unknown) => [
                `${value}${maxMark ? ` / ${maxMark}` : ""}`,
                `Grade ${name}`,
              ]}
            />
            {grades.map((grade) => (
              <Line
                key={grade}
                type="monotone"
                dataKey={grade}
                stroke={GRADE_COLORS[grade] ?? "#1e40af"}
                strokeWidth={2}
                dot={{ r: 3.5, strokeWidth: 1.5, fill: "#ffffff" }}
                activeDot={{ r: 5 }}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {projection ? (
        <p className="mt-3 border-t border-border pt-2.5 text-[11px] leading-relaxed text-muted-foreground">
          * <strong>{PREDICTION_YEAR}</strong> values are statistical estimates computed via
          least-squares regression across {years.length} published series (weighted toward 2023+);
          not an official exam board figure.
        </p>
      ) : null}

      <details className="mt-4 rounded-md border border-border bg-background/60 px-3 py-2.5">
        <summary className="cursor-pointer text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
          View chart data as a table
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">
              Key grade boundaries by published series for {tier}
              {option ? ` route ${option}` : ""}
              {maxMark ? `, normalised to ${maxMark} marks` : ""}
            </caption>
            <thead>
              <tr className="border-b border-border">
                <th
                  scope="col"
                  className="px-2.5 py-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                >
                  Series
                </th>
                {grades.map((grade) => (
                  <th
                    key={grade}
                    scope="col"
                    className="px-2.5 py-2 text-right text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    Grade {grade}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {chartData.map((row) => (
                <tr key={String(row.series)}>
                  <th
                    scope="row"
                    className="font-mono-num px-2.5 py-2 font-semibold text-foreground"
                  >
                    {row.series}
                  </th>
                  {grades.map((grade) => {
                    const value = row[grade];
                    return (
                      <td
                        key={grade}
                        className="font-mono-num px-2.5 py-2 text-right text-muted-foreground"
                      >
                        {typeof value === "number" ? Math.round(value * 10) / 10 : "—"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
