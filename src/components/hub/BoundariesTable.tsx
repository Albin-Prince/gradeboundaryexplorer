import { GRADE_COLORS, type SubjectData } from "@/lib/grade-utils";
import { availableGrades, sortedYears } from "@/lib/subjects";

type Props = { qual: string; data: SubjectData; tier: string };

export function BoundariesTable({ qual, data, tier }: Props) {
  const years = sortedYears(data, tier);
  const grades = availableGrades(qual, data, tier);

  if (years.length === 0) {
    return (
      <p className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
        No boundaries recorded for this tier yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{tier} grade boundaries by year</caption>
        <thead>
          <tr className="border-b border-border bg-muted/50">
            <th scope="col" className="sticky left-0 bg-muted/50 px-3 py-2 text-left font-medium">
              Grade
            </th>
            {years.map((year) => (
              <th key={year} scope="col" className="px-3 py-2 text-right font-medium tabular-nums">
                {year}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grades.map((grade) => (
            <tr key={grade} className="border-b border-border/60 last:border-0">
              <th scope="row" className="sticky left-0 bg-card px-3 py-2 text-left font-medium">
                <span
                  className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle"
                  style={{ backgroundColor: GRADE_COLORS[grade] ?? "#6b7280" }}
                  aria-hidden="true"
                />
                {grade}
              </th>
              {years.map((year) => {
                const value = data.years?.[tier]?.[String(year)]?.[grade];
                return (
                  <td key={year} className="px-3 py-2 text-right tabular-nums text-muted-foreground">
                    {value == null ? "—" : value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
