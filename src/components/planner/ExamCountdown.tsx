import { useId, useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";

import {
  dateKeyToLocalDate,
  daysUntil,
  formatDateKey,
  plannerSubjectLabel,
  toDateKey,
  type PlannerSubject,
} from "@/lib/planner";
import { usePlanner } from "./usePlanner";

type UpcomingExam = {
  subject: PlannerSubject;
  days: number;
};

function countdownPillClass(days: number): string {
  if (days <= 3) return "border-[#fecaca] bg-[#fef2f2] text-[#b91c1c]";
  if (days <= 7) return "border-amber-200 bg-amber-50 text-amber-800";
  return "border-blue-200 bg-blue-50 text-[#1e40af]";
}

function countdownText(days: number): string {
  if (days === 0) return "Today";
  if (days === 1) return "Tomorrow";
  return `${days} days to go`;
}

/**
 * Compact countdown to every upcoming exam the user has dated.
 * Renders nothing when no exam dates are set.
 *
 * By default it reads the shared planner hook (local storage + signed-in
 * account metadata). Pass `entries` to render a supplied list instead.
 */
export function ExamCountdown({
  entries,
  now,
  className = "",
}: {
  entries?: PlannerSubject[];
  now?: Date;
  className?: string;
} = {}) {
  const planner = usePlanner();
  const headingId = useId();
  const usingHook = entries === undefined;
  const list = entries ?? planner.data.subjects;
  const todayKey = toDateKey(now ?? new Date());

  const exams = useMemo<UpcomingExam[]>(() => {
    const reference = dateKeyToLocalDate(todayKey) ?? new Date();
    const rows: UpcomingExam[] = [];
    for (const subject of list) {
      const days = daysUntil(subject.examDate, reference);
      if (days == null || days < 0) continue;
      rows.push({ subject, days });
    }
    rows.sort(
      (a, b) =>
        a.days - b.days ||
        a.subject.subject.localeCompare(b.subject.subject) ||
        a.subject.board.localeCompare(b.subject.board),
    );
    return rows;
  }, [list, todayKey]);

  if (usingHook && !planner.ready) return null;
  if (exams.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className={`card-panel border-l-4 border-l-[#1e40af] p-4 sm:p-5 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <CalendarDays className="h-4 w-4 shrink-0 text-[#1e40af]" aria-hidden="true" />
          <h2 id={headingId} className="text-sm font-bold uppercase tracking-wider text-[#0f172a]">
            Exam countdown
          </h2>
        </div>
        <Link
          to="/study-tools/revision-planner/"
          className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#1e40af] hover:underline"
        >
          Open study planner
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {exams.map(({ subject, days }) => (
          <li
            key={subject.id}
            className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5"
          >
            <span className="min-w-0 flex-1">
              <span className="block break-words text-sm font-semibold text-[#0f172a]">
                {plannerSubjectLabel(subject)}
              </span>
              <span className="block text-[11px] text-[#475569]">
                {formatDateKey(subject.examDate)}
              </span>
            </span>
            <span
              className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-bold ${countdownPillClass(days)}`}
            >
              {countdownText(days)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
