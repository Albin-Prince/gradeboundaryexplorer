// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import axe from "axe-core";

import { buildStaticHtml } from "../scripts/static-content.mjs";

const SHELL = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Grade Explorer</title></head><body><div id="root"></div></body></html>`;

const PAGE_TYPES: { name: string; path: string }[] = [
  { name: "home", path: "/" },
  { name: "GCSE hub", path: "/gcse/" },
  { name: "GCSE board", path: "/gcse/aqa/" },
  { name: "GCSE subject", path: "/gcse/aqa/biology/" },
  { name: "GCSE calculator", path: "/gcse/aqa/biology/calculator/" },
  { name: "courses hub", path: "/courses/" },
  { name: "GCSE courses board", path: "/courses/gcse/aqa/" },
  { name: "A-Level hub", path: "/courses/a-level/" },
  { name: "A-Level board", path: "/courses/a-level/aqa/" },
  { name: "A-Level subject", path: "/courses/a-level/aqa/biology/" },
  { name: "study notes hub", path: "/study-notes/" },
  {
    name: "note page",
    path: "/courses/aqa-maths-higher/study-notes/8300-h-n1-order-positive-and-negative-integers-decimal/",
  },
  { name: "study tools hub", path: "/study-tools/" },
  { name: "exam timetable", path: "/study-tools/exam-timetable/" },
  { name: "roadmap", path: "/roadmap/" },
];

function summarise(violations: axe.Result[]) {
  return violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(" ")),
  }));
}

describe("static page accessibility (axe-core)", () => {
  for (const pageType of PAGE_TYPES) {
    it(`${pageType.name} has no serious or critical axe violations`, async () => {
      const built = buildStaticHtml(SHELL, pageType.path);
      expect(built, `no static page for ${pageType.path}`).not.toBeNull();

      document.open();
      document.write(built!.html);
      document.close();

      const results = await axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"],
        },
        rules: {
          // jsdom has no layout engine, so colour contrast is checked by
          // scripts/a11y-audit.mjs in a real browser instead.
          "color-contrast": { enabled: false },
          // The static fallback is replaced by the hydrated app shell, so
          // landmark region coverage is checked on the live site.
          region: { enabled: false },
        },
      });

      const blocked = results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      );
      expect(blocked, JSON.stringify(summarise(blocked), null, 2)).toEqual([]);
    });
  }
});
