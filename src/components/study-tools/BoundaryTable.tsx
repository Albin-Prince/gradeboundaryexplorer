import { GRADE_COLORS } from "@/lib/grade-utils";
import type { BoundaryRow } from "@/lib/study-tools";

export function GradeBadge({ grade, className = "" }: { grade: string; className?: string }) {
  return (
    <span
      className={`font-mono-num inline-grid h-7 min-w-7 place-items-center rounded-md px-1.5 text-xs font-bold text-white ${className}`}
      style={{ background: GRADE_COLORS[grade] ?? "#475569" }}
    >
      {grade}
    </span>
  );
}

export function pctLabel(pct: number | null): string {
  return pct == null ? "—" : `${pct.toFixed(1)}%`;
}

export function BoundaryTable({
  rows,
  highlightGrade,
  caption,
}: {
  rows: BoundaryRow[];
  highlightGrade?: string;
  caption?: string;
}) {
  if (rows.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No grade boundaries are recorded for this selection yet.
      </p>
    );
  }
  const maxMark = rows[0]?.maxMark ?? 0;
  return (
    <div className="min-w-0">
      {caption ? <p className="mb-2 text-xs text-muted-foreground">{caption}</p> : null}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[280px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-violet-100 text-[11px] font-bold uppercase tracking-wider text-violet-700">
              <th scope="col" className="py-2 pr-3">
                Grade
              </th>
              <th scope="col" className="py-2 pr-3">
                Minimum mark
              </th>
              <th scope="col" className="py-2">
                % of total
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const highlight = highlightGrade != null && row.grade === highlightGrade;
              return (
                <tr
                  key={row.grade}
                  className={`border-b border-slate-100 last:border-b-0 ${
                    highlight ? "bg-violet-50" : ""
                  }`}
                >
                  <td className="py-2 pr-3">
                    <GradeBadge grade={row.grade} />
                    {highlight ? (
                      <span className="ml-2 text-[11px] font-semibold text-violet-700">target</span>
                    ) : null}
                  </td>
                  <td className="font-mono-num py-2 pr-3 font-semibold text-slate-900">
                    {row.mark == null ? (
                      <span className="text-xs font-normal text-slate-500">Not awarded</span>
                    ) : (
                      <>
                        {row.mark}{" "}
                        <span className="text-xs font-normal text-slate-500">/ {maxMark}</span>
                      </>
                    )}
                  </td>
                  <td className="font-mono-num py-2 text-slate-700">{pctLabel(row.pct)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
