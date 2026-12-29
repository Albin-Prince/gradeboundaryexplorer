import { useId, useMemo } from "react";
import { ArrowRight, TrendingDown } from "lucide-react";

import { computeWeakTopics, type MockTopicInput, type WeakTopic } from "@/lib/topics";

const PERCENT_TONE = (percent: number) => {
  if (percent < 50) return "border-red-200 bg-red-50 text-red-700";
  if (percent < 65) return "border-amber-200 bg-amber-50 text-amber-800";
  return "border-emerald-200 bg-emerald-50 text-emerald-700";
};

export function WeakTopicsPanel({
  mocks,
  extraTags,
  limit = 5,
  title = "Weakest topics",
}: {
  mocks: MockTopicInput[];
  extraTags?: Record<string, string> | null;
  limit?: number;
  title?: string;
}) {
  const headingId = useId();
  const weak = useMemo(() => computeWeakTopics(mocks, extraTags), [mocks, extraTags]);
  const shown = weak.slice(0, Math.max(1, limit));

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-lg border border-[#e2e8f0] bg-white p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md border border-[#e2e8f0] bg-[#f8fafc] text-[#1e40af]">
            <TrendingDown className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id={headingId}
              className="text-sm font-bold uppercase tracking-wider text-[#0f172a]"
            >
              {title}
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
              Weakest topics first, from your mock results. Open a topic to revise the papers that
              cover it.
            </p>
          </div>
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="mt-4 rounded-md border border-dashed border-[#cbd5e1] bg-[#f8fafc] px-3 py-4 text-sm text-[#475569]">
          Log a mock result for a seeded subject, such as GCSE Maths or A-Level Biology, to see your
          weakest topics here.
        </p>
      ) : (
        <ol className="mt-4 space-y-2">
          {shown.map((item: WeakTopic) => (
            <li key={`${item.qual}|${item.board}|${item.subject}|${item.tier}|${item.topic}`}>
              <a
                href={item.href}
                className="group flex min-h-11 items-center justify-between gap-3 rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5 transition-colors hover:border-[#94a3b8] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
              >
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-[#0f172a] group-hover:text-[#1e40af]">
                    {item.topic}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[#475569]">
                    {item.subject} · {item.qual} · {item.board}
                    {item.tier ? ` · ${item.tier}` : ""} · {item.attempts} attempt
                    {item.attempts === 1 ? "" : "s"}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span
                    className={`rounded-full border px-2 py-0.5 text-xs font-bold tabular-nums ${PERCENT_TONE(item.percent)}`}
                  >
                    {item.percent}%
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[#475569] transition-transform group-hover:translate-x-0.5 group-hover:text-[#1e40af]"
                    aria-hidden="true"
                  />
                </span>
                <span className="sr-only"> Open papers covering {item.topic}</span>
              </a>
            </li>
          ))}
        </ol>
      )}
      {shown.length > 0 ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e8f0] pt-3">
          <p className="text-[11px] leading-relaxed text-[#475569]">
            The revision planner puts these weak topics first when it builds your week.
          </p>
          <a
            href="/study-tools/revision-planner/"
            className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#1e40af] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e40af]"
          >
            Open revision planner
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      ) : null}
    </section>
  );
}
