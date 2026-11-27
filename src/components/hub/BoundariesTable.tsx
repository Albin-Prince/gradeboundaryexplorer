import { GRADE_COLORS, type SubjectData } from "@/lib/grade-utils";
import { availableGrades, boundarySource, sortedYears } from "@/lib/subjects";
import { seriesSource, seriesSourceLabel } from "@/lib/series-sources";

type Props = { qual: string; board: string; data: SubjectData; tier: string; option?: string };

export function BoundariesTable({ qual, board, data, tier, option }: Props) {
  const years = sortedYears(data, tier, option);
  const grades = availableGrades(qual, data, tier, option);
  const source = boundarySource(data, tier, option);
  // A few specifications changed total mid-series; label the year instead of
  // implying every column is out of the same mark.
  const yearTotals = option ? {} : (data.year_max?.[tier] ?? {});
  const latest = years[0];

  if (years.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border bg-card p-5 text-sm text-muted-foreground">
        No boundaries recorded for this tier yet.
      </p>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">
            {tier} grade boundaries by year{option ? " for route " + option : ""}
          </caption>
          <thead>
            <tr className="bg-surface">
              <th
                scope="col"
                className="sticky left-0 z-10 bg-surface px-4 py-3 text-left text-xs font-bold uppercase tracking-wide text-muted-foreground"
              >
                Grade
              </th>
              {years.map((year) => (
                <th
                  key={year}
                  scope="col"
                  className={`px-4 py-3 text-right text-sm font-bold tabular-nums ${
                    year === latest ? "text-primary" : "text-foreground"
                  }`}
                >
                  {year}
                  {yearTotals[String(year)] != null &&
                    yearTotals[String(year)] !== source.maxMark && (
                      <span className="block text-[11px] font-medium text-muted-foreground">
                        out of {yearTotals[String(year)]}
                      </span>
                    )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grades.map((grade) => (
              <tr
                key={grade}
                className="border-t border-border/70 transition-colors hover:bg-muted/60"
              >
                <th
                  scope="row"
                  className="sticky left-0 z-10 bg-card px-4 py-2.5 text-left font-semibold"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: GRADE_COLORS[grade] ?? "#6b7280" }}
                      aria-hidden="true"
                    />
                    {grade}
                  </span>
                </th>
                {years.map((year) => {
                  const value = source.years[String(year)]?.[grade];
                  return (
                    <td
                      key={year}
                      className={`px-4 py-2.5 text-right tabular-nums ${
                        year === latest
                          ? "bg-accent/60 font-semibold text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {value == null ? "—" : value}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-border bg-surface/60">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-surface px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-muted-foreground"
              >
                Official PDF
              </th>
              {years.map((year) => {
                const url = seriesSource(board, year);
                return (
                  <td key={year} className="px-4 py-2.5 text-right text-xs">
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={seriesSourceLabel(board, year) + " PDF"}
                        className="font-semibold text-primary underline-offset-2 hover:underline"
                      >
                        PDF ↗
                      </a>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                );
              })}
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
