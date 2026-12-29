import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { notesIndexGroups, notesShortcuts } from "@/lib/nav-data";

export const Route = createFileRoute("/study-notes/")({
  head: () =>
    pageHead({
      title: "GCSE & A-Level revision notes by subject",
      description:
        "Free GCSE and A-level revision notes for Maths, Sciences, English, Languages, Humanities and more. Topic-by-topic notes with worked examples, no paywall and no ads.",
      path: "/study-notes",
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Study notes", path: "/study-notes" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "GCSE and A-Level revision notes by subject",
          description:
            "Free GCSE and A-level revision notes for Maths, Sciences, English, Languages, Humanities and more.",
          url: `${SITE_URL}/study-notes/`,
        },
      ],
    }),
  component: StudyNotesPage,
});

const GROUPS = notesIndexGroups();
const SHORTCUTS = notesShortcuts(GROUPS);
const TOTAL_COURSES = GROUPS.reduce((total, group) => total + group.courseCount, 0);
const TOTAL_SUBJECTS = GROUPS.reduce((total, group) => total + group.subjects.length, 0);

function StudyNotesPage() {
  return (
    <div>
      <section className="hero-surface border-b border-violet-100">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <p className="eyebrow">Revision notes</p>
          <h1 className="mt-3">Study Notes</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Free GCSE and A-level revision notes, written topic by topic with clear explanations and
            worked examples. A-level notes are grouped into chapters and expandable topics. Choose a
            subject group or jump straight to a subject. No paywall and no ads.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="chip font-mono-num">{TOTAL_COURSES} courses</span>
            <span className="chip font-mono-num">{TOTAL_SUBJECTS} subjects</span>
            <span className="chip">GCSE &amp; A-Level · AQA, Edexcel, OCR and more</span>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <nav aria-label="Subject groups" className="flex flex-wrap gap-2">
          {GROUPS.map((group) => (
            <a
              key={group.id}
              href={`#group-${group.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-violet-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-violet-800 transition-colors hover:border-violet-300 hover:bg-violet-50"
            >
              {group.label}
              <span className="font-mono-num rounded bg-violet-50 px-1.5 py-0.5 text-[11px] font-bold text-violet-700">
                {group.courseCount}
              </span>
            </a>
          ))}
        </nav>

        <div className="mt-5 rounded-xl border border-violet-100 bg-violet-50/40 p-4">
          <p className="font-serif-display text-[11.5px] font-bold uppercase tracking-[0.13em] text-violet-700">
            Most used subjects
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {SHORTCUTS.map((shortcut) => (
              <a
                key={shortcut.href}
                href={shortcut.href}
                className="inline-flex items-center rounded-lg border border-violet-200 bg-white px-2.5 py-1 text-[12.5px] font-medium text-slate-700 transition-colors hover:border-violet-300 hover:bg-violet-50 hover:text-violet-900"
              >
                {shortcut.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-10">
          {GROUPS.filter((group) => group.subjects.length > 0).map((group) => (
            <section
              key={group.id}
              id={`group-${group.id}`}
              className="scroll-mt-28"
              aria-labelledby={`group-title-${group.id}`}
            >
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-violet-100 pb-3">
                <div>
                  <p className="eyebrow">Subject group</p>
                  <h2
                    id={`group-title-${group.id}`}
                    className="font-serif-display mt-1 text-3xl font-semibold text-violet-950"
                  >
                    {group.label}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{group.blurb}</p>
                </div>
                <p className="font-mono-num text-xs font-semibold text-violet-700">
                  {group.subjects.length} subjects · {group.courseCount} courses
                </p>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {group.subjects.map((subject) => (
                  <section
                    key={subject.slug}
                    id={`subject-${subject.slug}`}
                    className="card-panel scroll-mt-28 min-w-0 p-4"
                    aria-labelledby={`subject-title-${subject.slug}`}
                  >
                    <h3
                      id={`subject-title-${subject.slug}`}
                      className="font-serif-display flex items-center gap-2 text-lg font-semibold text-violet-950"
                    >
                      <BookOpen className="h-4 w-4 shrink-0 text-violet-600" aria-hidden="true" />
                      {subject.label}
                    </h3>
                    <ul className="mt-2 space-y-1">
                      {subject.courses.map((course) => (
                        <li key={course.courseSlug}>
                          <a
                            href={course.href}
                            className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-[13px] font-medium text-slate-700 transition-colors hover:bg-violet-50 hover:text-violet-900"
                          >
                            <span className="min-w-0 break-words">{course.title}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-violet-500" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-violet-100 bg-white p-5">
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-violet-950">
              Ready to practise?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Test yourself with official past papers, mark schemes and examiner reports, or check
              what mark you need for your target grade.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="/courses/" className="btn btn-primary btn-sm">
              Past papers
            </a>
            <a href="/study-tools/" className="btn btn-outline btn-sm">
              Study tools
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
