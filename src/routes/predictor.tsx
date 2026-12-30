import { lazy, Suspense } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { breadcrumbJsonLd, pageHead } from "@/lib/seo";
import { BOUNDARY_BOARDS_TEXT, PREDICTION_YEAR } from "@/lib/site-stats";

const PredictorTool = lazy(() =>
  import("@/components/predictor/PredictorTool").then((module) => ({
    default: module.PredictorTool,
  })),
);

export const Route = createFileRoute("/predictor")({
  head: () =>
    pageHead({
      title: "GCSE & A-Level grade calculator: mark to grade",
      description: `Enter your raw mock mark and see what grade it would have achieved in published ${BOUNDARY_BOARDS_TEXT} GCSE and A-Level series, plus a ${PREDICTION_YEAR} projection.`,
      path: "/predictor",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Grade calculator", path: "/predictor" },
      ]),
    }),
  component: Predictor,
});

function Predictor() {
  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">Grade calculator</span>
          </nav>

          <p className="eyebrow mt-4">Mark-to-Grade Analysis</p>
          <h1 className="mt-3">Grade calculator</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Enter a raw mock mark to see the grade it would have achieved in each published
            examination series, alongside the projected threshold for {PREDICTION_YEAR}.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div
            role="status"
            aria-label="Loading grade calculator"
            className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6"
          >
            <div className="card-panel min-h-[280px] animate-pulse p-5 sm:p-6" />
            <div className="card-panel mt-5 min-h-[320px] animate-pulse" />
          </div>
        }
      >
        <PredictorTool embedded />
      </Suspense>
    </div>
  );
}
