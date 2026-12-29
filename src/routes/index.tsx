import { createFileRoute, Link } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useState } from "react";
import { ArrowRight, BookOpen, Check } from "lucide-react";

import { GCSE_YEAR_RANGE } from "@/lib/gcse-years";
import { breadcrumbJsonLd, organizationJsonLd, pageHead, websiteJsonLd } from "@/lib/seo";
import { DATA_CHECKED, SITE_NAME } from "@/lib/site";
import {
  ALL_BOARDS,
  ALL_BOARDS_TEXT,
  ALEVEL_BOUNDARY_SUBJECT_COUNT,
  BOUNDARY_BOARDS,
  BOUNDARY_BOARDS_TEXT,
  GCSE_BOUNDARY_SUBJECT_COUNT,
  HOME_DESCRIPTION,
} from "@/lib/site-stats";
import { SearchField } from "@/components/SubjectSearch";

// Below-the-fold home sections (tool cards, planner countdown, onboarding
// subjects, board grids) load after the hero paints or on first interaction so
// they do not sit on the LCP critical path.
const HomeBelowFold = lazy(() => import("@/components/home/HomeBelowFold"));
const HomeHighlightCard = lazy(() => import("@/components/home/HomeHighlightCard"));

// The worked-example card and below-fold sections are lazy chunks. Load them
// on the first interaction or after 3.5 seconds so their code stays off the
// LCP critical path while skeletons reserve their space (CLS stays 0).
function useDeferredReady(delay = 3500): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setReady(true);
    };
    const timer = window.setTimeout(enable, delay);
    window.addEventListener("pointerdown", enable);
    window.addEventListener("pointermove", enable);
    window.addEventListener("keydown", enable);
    window.addEventListener("touchstart", enable);
    window.addEventListener("wheel", enable, { passive: true });
    window.addEventListener("scroll", enable, { passive: true });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("pointermove", enable);
      window.removeEventListener("keydown", enable);
      window.removeEventListener("touchstart", enable);
      window.removeEventListener("wheel", enable);
      window.removeEventListener("scroll", enable);
    };
  }, [ready, delay]);

  return ready;
}

function DeferredHighlightCard() {
  const ready = useDeferredReady();
  const skeleton = (
    <>
      <div
        aria-hidden="true"
        className="card-panel min-h-[432px] border-l-4 border-l-slate-200 p-5 sm:p-6"
      >
        <div className="h-5 w-36 animate-pulse rounded bg-slate-100" />
        <div className="mt-5 h-7 w-48 animate-pulse rounded bg-slate-100" />
        <div className="mt-4 h-16 animate-pulse rounded-md bg-slate-100" />
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="h-16 animate-pulse rounded-md bg-slate-100" />
          ))}
        </div>
      </div>
      <span role="status" className="sr-only">
        Loading reference snapshot…
      </span>
    </>
  );
  if (!ready) return skeleton;
  return (
    <Suspense fallback={skeleton}>
      <HomeHighlightCard />
    </Suspense>
  );
}

function DeferredBelowFold() {
  const ready = useDeferredReady();
  // Reserve space below the hero so the footer does not jump up into view
  // (and then down again) while the below-fold chunk loads.
  const placeholder = <div aria-hidden="true" className="min-h-[85vh]" />;
  if (!ready) return placeholder;
  return (
    <Suspense fallback={placeholder}>
      <HomeBelowFold />
    </Suspense>
  );
}

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Grade Explorer: GCSE & A-Level grade boundaries",
      description: HOME_DESCRIPTION,
      path: "/",
      jsonLd: [
        organizationJsonLd(),
        websiteJsonLd(),
        breadcrumbJsonLd([{ name: "Home", path: "/" }]),
      ],
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pb-14 lg:pt-11">
          <div>
            <span className="eyebrow">
              <Check className="h-3.5 w-3.5 text-[#1e40af]" aria-hidden="true" />
              Official Exam Board Archive · GCSE &amp; A-Level
            </span>
            <h1 className="mt-4 text-[2.2rem] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0f172a] sm:text-5xl">
              Verified grade boundaries, past papers &amp; mark analysis.
            </h1>

            <div className="mt-4 rounded-xl border border-[#bfdbfe] bg-white/95 p-3 shadow-sm sm:mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#1e40af]">
                  Start here · 6 weeks to go?
                </p>
                <p className="text-xs font-semibold text-[#0f172a]">
                  Your next step: pick your board and subject
                </p>
              </div>
              <ol className="mt-2.5 grid grid-cols-2 gap-2">
                <li>
                  <Link
                    to="/explorer/"
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-[#1e40af] bg-[#1e40af] px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1e3a8a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40af] focus-visible:ring-offset-2"
                  >
                    <span className="font-mono-num grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/20 text-[11px] font-bold">
                      1
                    </span>
                    <span className="min-w-0">Pick board &amp; subject</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/study-tools/boundary-lookup/"
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-2 text-xs font-semibold text-[#0f172a] transition-colors hover:border-[#1e40af] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40af] focus-visible:ring-offset-2"
                  >
                    <span className="font-mono-num grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#dbeafe] text-[11px] font-bold text-[#1e40af]">
                      2
                    </span>
                    <span className="min-w-0">Check boundaries</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/courses/"
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-2 text-xs font-semibold text-[#0f172a] transition-colors hover:border-[#1e40af] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40af] focus-visible:ring-offset-2"
                  >
                    <span className="font-mono-num grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#dbeafe] text-[11px] font-bold text-[#1e40af]">
                      3
                    </span>
                    <span className="min-w-0">Open past papers</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/study-notes/"
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-2 text-xs font-semibold text-[#0f172a] transition-colors hover:border-[#1e40af] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e40af] focus-visible:ring-offset-2"
                  >
                    <span className="font-mono-num grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#dbeafe] text-[11px] font-bold text-[#1e40af]">
                      4
                    </span>
                    <span className="min-w-0">Revise with notes</span>
                  </Link>
                </li>
              </ol>
            </div>

            <p className="mt-4 max-w-xl text-[15.5px] leading-7 text-[#475569]">
              Grade boundaries compiled from {BOUNDARY_BOARDS_TEXT} releases for GCSE and A-Level,
              plus official past papers and revision notes for all {ALL_BOARDS.length} exam boards (
              {ALL_BOARDS_TEXT}). Look up historical thresholds, convert mock marks, and open
              official papers by series.
            </p>

            <div className="mt-6 max-w-xl">
              <SearchField
                variant="prominent"
                placeholder="Search any GCSE or A-Level subject, board, or spec (e.g. Maths, J277)…"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Link to="/gcse/" className="btn btn-primary">
                Browse GCSE boundaries
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/explorer/" search={{ qual: "A-Level" }} className="btn btn-outline">
                A-Level boundaries
              </Link>
              <Link to="/courses/" className="btn btn-outline">
                <BookOpen className="h-4 w-4 text-[#475569]" aria-hidden="true" />
                Past papers
              </Link>
            </div>

            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#475569]">
              <span className="font-mono-num font-medium text-[#0f172a]">
                {ALL_BOARDS.length} exam boards
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">
                {GCSE_BOUNDARY_SUBJECT_COUNT} GCSE boundary entries
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">
                {ALEVEL_BOUNDARY_SUBJECT_COUNT} A-Level boundary entries
              </span>
              <span aria-hidden="true">·</span>
              <span>GCSE {GCSE_YEAR_RANGE}</span>
              <span aria-hidden="true">·</span>
              <span>Checked {DATA_CHECKED}</span>
            </p>
          </div>

          <DeferredHighlightCard />
        </div>
      </section>
      <DeferredBelowFold />
    </div>
  );
}
