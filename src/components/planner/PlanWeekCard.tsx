import { ArrowRight, BookOpen, CalendarDays, Clock } from "lucide-react";

import { formatDateKey, type PlanWeek } from "@/lib/planner";

/**
 * One week of the revision plan, rendered inside the plan's ordered list.
 * The week hides on screen while another week is selected but still prints.
 */
export function PlanWeekCard({ week, visible }: { week: PlanWeek; visible: boolean }) {
  return (
    <li className={`min-w-0 ${visible ? "" : "hidden print:block"}`}>
      <article className="card-panel overflow-hidden break-inside-avoid">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/30 px-4 py-3">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h3 className="text-sm font-bold text-foreground">Week {week.weekNumber}</h3>
            <span className="text-xs text-muted-foreground">
              {formatDateKey(week.startDate)} – {formatDateKey(week.endDate)}
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-xs font-semibold text-foreground">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {week.totalHours}h study
          </span>
        </header>

        {week.exams.length > 0 ? (
          <div className="border-b border-border bg-blue-50/60 px-4 py-2.5">
            <ul className="space-y-1.5">
              {week.exams.map((exam) => (
                <li
                  key={exam.subjectId}
                  className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#1e40af]"
                >
                  <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 break-words">{exam.label}</span>
                  <span className="rounded-full border border-blue-200 bg-white px-2 py-0.5 text-[11px] font-bold">
                    {exam.daysLeft === 0
                      ? "Exam today"
                      : exam.daysLeft === 1
                        ? "Exam tomorrow"
                        : `Exam in ${exam.daysLeft} days`}{" "}
                    · {formatDateKey(exam.examDate)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {week.blocks.length === 0 ? (
          <p className="px-4 py-4 text-sm text-muted-foreground">No active subjects this week.</p>
        ) : (
          <ul className="divide-y divide-border">
            {week.blocks.map((block, index) => (
              <li
                key={`${block.subjectId}-${block.topic}-${index}`}
                className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
              >
                <div className="min-w-0 flex-1 sm:basis-56">
                  <p className="break-words text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {block.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-foreground">
                    {block.topic}
                    {block.weak && block.percent != null ? (
                      <span className="mt-1 inline-flex flex-wrap rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 align-middle text-[10px] font-bold text-amber-800 sm:ml-2 sm:mt-0">
                        Weak topic · {Math.round(block.percent)}% mock avg
                      </span>
                    ) : null}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:shrink-0 sm:justify-end">
                  <span className="font-mono-num rounded-md border border-border bg-muted/40 px-2 py-1 text-xs font-semibold text-foreground">
                    {block.hours}h
                  </span>
                  {block.notesHref ? (
                    <a
                      href={block.notesHref}
                      aria-label={
                        block.notesKind === "topic"
                          ? `Open topic notes for ${block.label}: ${block.topic}`
                          : `Open subject notes for ${block.label}`
                      }
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-violet-200 bg-violet-50/70 px-2.5 text-xs font-semibold text-violet-900 transition-colors hover:border-violet-400 hover:bg-violet-50 sm:min-h-9"
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {block.notesKind === "topic" ? "Topic notes" : "Subject notes"}
                    </a>
                  ) : (
                    <span className="inline-flex min-h-11 items-center text-xs text-muted-foreground sm:min-h-9">
                      No notes yet
                    </span>
                  )}
                  <a
                    href={block.topicHref}
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#1e40af] hover:underline"
                  >
                    {block.weak ? "Practise" : "Past papers"}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </article>
    </li>
  );
}
