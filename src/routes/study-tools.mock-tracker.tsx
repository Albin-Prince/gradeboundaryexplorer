import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { InfoNote, ToolHero, ToolSubnav } from "@/components/study-tools/ToolShell";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

const MockTrackerPage = lazy(() =>
  import("@/components/mocks/MockTrackerPage").then((module) => ({
    default: module.MockTrackerPage,
  })),
);

export const Route = createFileRoute("/study-tools/mock-tracker")({
  head: () =>
    pageHead({
      title: "Mock exam tracker: private mock results",
      description:
        "Record mock exam results per subject and see them against current grade boundaries. Sign in to keep results private in your account with Supabase row-level security.",
      path: "/study-tools/mock-tracker",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Study tools", path: "/study-tools" },
        { name: "Mock exam tracker", path: "/study-tools/mock-tracker" },
      ]),
    }),
  component: StudyMockTrackerPage,
});

function StudyMockTrackerPage() {
  return (
    <div>
      <ToolHero
        eyebrow="Study tools"
        title="Mock exam tracker"
        lede="Record mock results by subject, track the trend across mocks, see an estimated real grade against current boundaries, find your weakest topics and export your own results as CSV. Free, with no ads."
        current="Mock exam tracker"
      />
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <ToolSubnav current="mock-tracker" />
        <div className="mt-6">
          <InfoNote>
            <strong>Your results are private.</strong> When you are signed in, mock results and
            subjects are saved to your own account and protected by Supabase row-level security:
            only you can read, add, edit or delete your rows. Signed-out visitors can still try the
            tracker, but those results stay only in this browser on this device. Sign in to keep
            them safe across devices.
          </InfoNote>
        </div>
        <div className="mt-6">
          <Suspense
            fallback={
              <div
                role="status"
                aria-label="Loading mock tracker"
                className="card-panel min-h-[60vh] animate-pulse p-6"
              />
            }
          >
            <MockTrackerPage signInHref="/study-tools/mock-tracker/" showHero={false} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
