import { lazy, Suspense } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { subjectLabel } from "@/lib/catalog";
import { deriveGcseSubjectView } from "@/lib/gcse-subject-view";
import type { SubjectData } from "@/lib/grade-utils";
import { breadcrumbJsonLd, clipText, gcseSubjectMeta, pageHead, type JsonLd } from "@/lib/seo";
import { DATA_CHECKED } from "@/lib/site";
import { boardSlug, subjectSlug } from "@/lib/subject-urls";

const GcseSubjectBody = lazy(() =>
  import("@/components/gcse/GcseSubjectBody").then((module) => ({
    default: module.GcseSubjectBody,
  })),
);
const PaperOnlyHub = lazy(() =>
  import("@/components/hub/PaperOnlyHub").then((module) => ({
    default: module.PaperOnlyHub,
  })),
);

export const Route = createFileRoute("/gcse/$board/$subject")({
  validateSearch: (search: Record<string, unknown>) => ({
    tier: typeof search.tier === "string" ? search.tier : undefined,
    option: typeof search.option === "string" ? search.option : undefined,
  }),
  loader: async ({ params }) => {
    const { resolveHub } = await import("@/lib/subjects");
    const resolved = resolveHub(params.board, params.subject);
    if (!resolved) throw notFound();
    return resolved;
  },
  head: ({ loaderData }) => {
    const fallbackPath = "/gcse";
    const fallback = pageHead({
      title: "GCSE grade boundaries by board and subject",
      description:
        "Browse AQA, Edexcel and OCR GCSE grade boundaries by board and subject, with every published series and a free mark-to-grade calculator.",
      path: fallbackPath,
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "GCSE", path: fallbackPath },
      ]),
    });
    if (!loaderData) return fallback;
    const { board, subject, data } = loaderData;
    const name = subjectLabel(board, subject);
    const path = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}`;
    const crumbs = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "GCSE", path: "/gcse" },
      { name: board, path: `/gcse/${boardSlug(board)}` },
      { name, path },
    ]);
    if (!data) {
      const meta = gcseSubjectMeta({ board, name, paperOnly: true });
      return pageHead({ ...meta, path, jsonLd: crumbs });
    }
    // Same latest-series choice as the static page: Higher (or first tier) first.
    const tiers = Array.isArray(data.tiers) ? data.tiers : [];
    const dataTier = tiers.includes("Higher") ? "Higher" : tiers[0];
    const years = Object.keys(data.years?.[dataTier] ?? {})
      .map(Number)
      .filter(Number.isFinite)
      .sort((a, b) => b - a);
    const latestYear = years[0];
    const meta = gcseSubjectMeta({ board, name, latestYear });
    const latestBoundaries =
      (dataTier && latestYear != null ? data.years?.[dataTier]?.[String(latestYear)] : null) ?? {};
    const maxMark =
      (dataTier && latestYear != null
        ? (data.year_max?.[dataTier]?.[String(latestYear)] ?? data.max_mark?.[dataTier])
        : 0) ?? 0;
    const tierLabel = dataTier === "Higher" ? "Higher" : dataTier || "Foundation";
    const faq: JsonLd = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          q: `What is the grade 7 boundary for ${board} GCSE ${name} in ${latestYear}?`,
          a:
            latestBoundaries?.["7"] != null
              ? `${latestBoundaries["7"]} out of ${maxMark} marks on the ${tierLabel} tier.`
              : `This subject does not award grade 7 on the ${tierLabel} tier.`,
        },
        {
          q: `What mark is a grade 4 in ${board} GCSE ${name}?`,
          a:
            latestBoundaries?.["4"] != null
              ? `${latestBoundaries["4"]} out of ${maxMark} marks in ${latestYear}.`
              : `Grade 4 is not awarded on the ${tierLabel} tier for this subject.`,
        },
        {
          q: "Are these grade boundaries official?",
          a: `Yes. They are taken from ${board}’s published grade-boundary documents and checked on ${DATA_CHECKED}. The official ${board} document remains the authority.`,
        },
      ].map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: clipText(item.a, 500) },
      })),
    };
    return pageHead({ ...meta, path, jsonLd: [crumbs, faq] });
  },
  component: SubjectHubPage,
});

function SubjectHubPage() {
  const { board, subject, data } = Route.useLoaderData();
  const subjectPath = `/gcse/${boardSlug(board)}/${subjectSlug(subject)}/`;
  // A paper-only subject (Combined Science) has no boundary data; the two
  // views are separate components so each keeps a stable hook order.
  if (!data) {
    return (
      <Suspense
        fallback={
          <div
            role="status"
            aria-label="Loading subject papers"
            className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6"
          >
            <div className="card-panel min-h-[60vh] animate-pulse p-6" />
          </div>
        }
      >
        <PaperOnlyHub board={board} subject={subject} backPath={subjectPath} />
      </Suspense>
    );
  }
  return <BoundaryHubPage board={board} subject={subject} data={data} />;
}

function BoundaryHubPage({
  board,
  subject,
  data,
}: {
  board: string;
  subject: string;
  data: SubjectData;
}) {
  const search = Route.useSearch();
  const { name, theme, science, tier, years, latest, maxMark, otherTotals, successors } =
    deriveGcseSubjectView({
      board,
      subject,
      data,
      searchTier: search.tier,
      searchOption: search.option,
    });

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link to="/gcse/" className="hover:text-primary">
              GCSE
            </Link>
            <span aria-hidden="true"> / </span>
            <Link
              to="/gcse/$board/"
              params={{ board: boardSlug(board) }}
              className="hover:text-primary"
            >
              {board}
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{name}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${theme.badge}`}>
              {board} GCSE
            </span>
            <span className="chip font-mono-num">{science ? tier : `${tier} tier`}</span>
            {maxMark ? <span className="chip font-mono-num">Max {maxMark} marks</span> : null}
          </div>

          <h1 className="mt-3 max-w-4xl">
            {board} GCSE {name} grade boundaries
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {latest != null
              ? `Every published series from ${years[years.length - 1]} to ${latest}, sourced from ${board} and checked against the official documents.`
              : science
                ? `No ${tier} grade boundaries for ${board} GCSE ${name} yet. Pick another tier to see the boundaries we hold.`
                : "Grade boundaries will appear here once the board publishes them."}
            {maxMark
              ? ` The ${latest ?? "latest"} series is marked out of ${maxMark}${
                  otherTotals.length > 0
                    ? `; earlier series on a different total are marked above their year (${otherTotals.join(", ")}).`
                    : "."
                }`
              : ""}
          </p>

          {successors.map((successor) => (
            <p key={successor.name} className="mt-2 text-sm text-muted-foreground">
              From {successor.from} this subject is examined as{" "}
              <Link
                to="/gcse/$board/$subject/"
                params={{ board: boardSlug(board), subject: subjectSlug(successor.name) }}
                search={{ tier, option: undefined }}
                className="font-semibold text-primary hover:underline"
              >
                {subjectLabel(board, successor.name)}
              </Link>
              .
            </p>
          ))}
        </div>
      </section>
      <Suspense
        fallback={
          <div
            role="status"
            aria-label="Loading boundaries, calculator and papers"
            className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10"
          >
            <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
              <div className="card-panel hidden min-h-[420px] animate-pulse p-4 lg:block" />
              <div className="card-panel min-h-[520px] animate-pulse" />
            </div>
          </div>
        }
      >
        <GcseSubjectBody board={board} subject={subject} data={data} />
      </Suspense>
    </div>
  );
}
