import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Info } from "lucide-react";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { STUDY_TOOLS } from "@/lib/nav-data";
import { TIMETABLE_SERIES } from "@/lib/site-stats";
import { StudyToolIcon } from "@/components/study-tools/StudyToolIcon";
import { ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";

export const Route = createFileRoute("/study-tools/")({
  head: () =>
    pageHead({
      title: "Free GCSE & A-Level study tools",
      description: `Free study tools: grade boundary lookup, what-mark-do-I-need reverse calculator, grade converters, ${TIMETABLE_SERIES} exam timetable, revision planner and private mock tracker.`,
      path: "/study-tools",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
      ]),
    }),
  component: StudyToolsPage,
});

function StudyToolsPage() {
  return (
    <div>
      <ToolHero
        eyebrow="Study tools"
        title="Study tools"
        lede="Small, fast helpers built on the same official grade boundaries as the rest of Grade Explorer. Everything is free, needs no account and shows no ads. Pick a tool to start."
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <ToolSubnav current="hub" />

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STUDY_TOOLS.map((tool) => (
            <a
              key={tool.id}
              href={tool.to}
              className="group card-panel card-hover flex h-full min-w-0 flex-col border-violet-100 p-5 transition-colors hover:border-violet-300 focus-visible:border-violet-400 focus-visible:outline-none"
            >
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-800">
                  <StudyToolIcon id={tool.id} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-serif-display text-xl font-semibold text-violet-950 group-hover:text-violet-800">
                      {tool.title}
                    </h2>
                    {tool.badge ? (
                      <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-violet-700">
                        {tool.badge}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {tool.blurb}
                  </p>
                </div>
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-violet-800">
                Open tool{" "}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              {tool.id === "exam-timetable" ? (
                <div className="mt-2 flex flex-wrap gap-2 text-xs">
                  <a
                    href="/study-tools/exam-timetable/calendar/"
                    className="inline-flex items-center gap-1 rounded-md border border-violet-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-violet-800 transition-colors hover:bg-violet-50"
                  >
                    Month grid calendar
                  </a>
                  <a
                    href="/study-tools/exam-timetable/list/"
                    className="inline-flex items-center gap-1 rounded-md border border-violet-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-violet-800 transition-colors hover:bg-violet-50"
                  >
                    Plain text list
                  </a>
                </div>
              ) : null}
            </a>
          ))}
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <div className="card-panel border-violet-100 p-5">
            <h2 className="font-serif-display text-xl font-semibold text-violet-950">
              Revision notes and past papers
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Every helper works alongside the revision library: topic notes for GCSE subjects and
              official past papers, mark schemes and examiner reports by board.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="/study-notes/" className="btn btn-primary btn-sm">
                Browse study notes
              </a>
              <a href="/courses/" className="btn btn-outline btn-sm">
                Past papers
              </a>
            </div>
          </div>
          <div className="card-panel border-violet-100 bg-violet-50/40 p-5">

            <div className="mt-4">
              <a href="/study-tools/revision-planner/" className="btn btn-outline btn-sm">
                Open revision planner
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
