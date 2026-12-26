import { createFileRoute } from "@tanstack/react-router";

import { QualificationHub } from "@/components/courses/QualificationHub";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/courses/gcse/")({
  head: () =>
    pageHead({
      title: "GCSE past papers and notes — AQA, Edexcel and OCR | Grade Explorer",
      description:
        "GCSE grade boundaries, mark-to-grade converters and official past papers for AQA, Edexcel and OCR subjects. Combined Science past papers are included; paired-grade boundaries and 2026 GCSE papers are not included yet.",
      path: "/courses/gcse",
    }),
  component: QualificationHub,
});
