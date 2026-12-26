import { createFileRoute } from "@tanstack/react-router";

import { QualificationHub } from "@/components/courses/QualificationHub";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/courses/gcse/")({
  head: () =>
    pageHead({
      title: "GCSE past papers and notes — AQA, Edexcel and OCR | Grade Explorer",
      description:
        "GCSE grade boundaries, mark-to-grade converters and official past papers for AQA, Edexcel and OCR subjects. Combined Science pages show paired 9-9 to 1-1 boundaries alongside past papers; 2026 GCSE written papers are not public yet.",
      path: "/courses/gcse",
    }),
  component: QualificationHub,
});
