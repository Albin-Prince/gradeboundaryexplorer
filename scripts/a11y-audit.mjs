/**
 * Live accessibility audit with axe-core in a real Chrome browser.
 *
 * Usage:
 *   node scripts/a11y-audit.mjs [--base https://gradeboundaryexplorer.pages.dev] [--json]
 *
 * Audits 10 page types at 390px and 1280px in light and dark colour schemes,
 * including colour contrast, plus a keyboard focus-visibility pass on the home
 * page and a note page. Exits non-zero when serious/critical violations or
 * missing visible focus rings are found.
 */
import fs from "node:fs";
import { chromium } from "playwright-core";
import axe from "axe-core";

const args = process.argv.slice(2);
function argValue(name, fallback) {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
}
const BASE = argValue("--base", "https://gradeboundaryexplorer.pages.dev").replace(/\/$/, "");
const JSON_OUT = args.includes("--json");

const PAGES = [
  { name: "home", path: "/" },
  { name: "GCSE hub", path: "/gcse/" },
  { name: "GCSE subject", path: "/gcse/aqa/biology/" },
  { name: "GCSE calculator", path: "/gcse/aqa/biology/calculator/" },
  { name: "courses hub", path: "/courses/" },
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

const NOTE_PAGE =
  "/courses/aqa-maths-higher/study-notes/8300-h-n1-order-positive-and-negative-integers-decimal/";
const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "desktop-1280", width: 1280, height: 900 },
];
const SCHEMES = ["light", "dark"];

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return undefined;
}

const executablePath = chromePath();
if (!executablePath) {
  console.error("No Chrome/Edge executable found. Set CHROME_PATH.");
  process.exit(2);
}

const axeSource = axe.source;
const browser = await chromium.launch({ executablePath, headless: true });
const results = [];
const focusChecks = [];

async function runAxe(page) {
  await page.addScriptTag({ content: axeSource });
  return page.evaluate(async () => {
    // eslint-disable-next-line no-undef
    return await window.axe.run(document, {
      runOnly: {
        type: "tag",
        values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"],
      },
    });
  });
}

function slimViolations(violations) {
  return violations
    .filter((violation) => violation.impact === "serious" || violation.impact === "critical")
    .map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.slice(0, 4).map((node) => ({
        target: node.target.join(" "),
        summary: node.failureSummary?.split("\n").slice(0, 3).join(" "),
      })),
    }));
}

async function dismissOnboarding(page) {
  const skip = page.getByRole("button", { name: /skip for now/i }).first();
  try {
    await skip.waitFor({ state: "visible", timeout: 700 });
    await skip.click({ timeout: 2000 });
    await page.waitForTimeout(250);
  } catch {
    // No onboarding dialog for this visit.
  }
}

async function auditPage(page, meta) {
  await page.goto(`${BASE}${meta.path}`, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForSelector("h1", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(500);
  await dismissOnboarding(page);
  await page.waitForTimeout(250);
  const audit = await runAxe(page);
  const serious = slimViolations(audit.violations);
  const allViolations = audit.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    count: v.nodes.length,
  }));
  results.push({
    ...meta,
    viewport: meta.viewport,
    scheme: meta.scheme,
    serious,
    allViolations,
  });
}

async function focusPass(page, label, meta) {
  await page.goto(`${BASE}${meta.path}`, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForSelector("h1", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(600);
  await dismissOnboarding(page);
  await page.waitForTimeout(200);
  const seen = [];
  for (let i = 0; i < 18; i += 1) {
    await page.keyboard.press("Tab");
    await page.waitForTimeout(40);
    const state = await page.evaluate(() => {
      const active = document.activeElement;
      if (!active || active === document.body)
        return { tag: "BODY", text: "", visible: false, focusable: false };
      const style = window.getComputedStyle(active);
      const outlineWidth = parseFloat(style.outlineWidth || "0");
      const hasOutline = style.outlineStyle !== "none" && outlineWidth >= 1;
      const hasShadow = style.boxShadow && style.boxShadow !== "none";
      const rect = active.getBoundingClientRect();
      return {
        tag: active.tagName,
        text: (
          active.innerText ||
          active.getAttribute("aria-label") ||
          active.getAttribute("href") ||
          ""
        )
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 60),
        visible: Boolean(hasOutline || hasShadow),
        focusable:
          style.visibility !== "hidden" &&
          style.display !== "none" &&
          rect.width > 0 &&
          rect.height > 0,
      };
    });
    seen.push(state);
  }
  // Ignore a BODY step from Tab presses before the page receives focus, but
  // still fail if no real focus target is reached at all.
  const realSteps = seen.filter((item) => item.tag !== "BODY");
  const failures = realSteps.filter((item) => !item.focusable || !item.visible);
  if (realSteps.length === 0 && seen.length > 0) failures.push(seen[0]);
  focusChecks.push({ label, ...meta, steps: seen.length, failures, sample: seen.slice(0, 8) });
}

try {
  for (const viewport of VIEWPORTS) {
    for (const scheme of SCHEMES) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        colorScheme: scheme,
        // The production CSP blocks inline scripts; bypass it only so the test
        // harness can inject axe-core into the page.
        bypassCSP: true,
      });
      const page = await context.newPage();
      // First audit the home page as a new visitor sees it, with the onboarding
      // dialog open, then skip onboarding so the 10 page types are audited
      // without a modal masking their content.
      await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForSelector("h1", { timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(700);
      const skipButton = page.getByRole("button", { name: /skip for now/i }).first();
      let hasDialog = false;
      try {
        await skipButton.waitFor({ state: "visible", timeout: 900 });
        hasDialog = true;
      } catch {
        hasDialog = false;
      }
      if (hasDialog) {
        const audit = await runAxe(page);
        const serious = slimViolations(audit.violations);
        results.push({
          name: "home with onboarding dialog",
          path: "/",
          viewport: viewport.name,
          scheme,
          serious,
          allViolations: audit.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            count: v.nodes.length,
          })),
        });
        await dismissOnboarding(page);
      }
      for (const item of PAGES) {
        await auditPage(page, { ...item, viewport: viewport.name, scheme });
      }
      if (scheme === "light" || viewport.name === "mobile-390") {
        await focusPass(page, "home", { path: "/", viewport: viewport.name, scheme });
        await focusPass(page, "note page", { path: NOTE_PAGE, viewport: viewport.name, scheme });
      }
      await context.close();
    }
  }
} finally {
  await browser.close();
}

const seriousTotal = results.reduce((sum, item) => sum + item.serious.length, 0);
const focusFailures = focusChecks.reduce((sum, item) => sum + item.failures.length, 0);
const summary = {
  base: BASE,
  pages: PAGES.length,
  viewports: VIEWPORTS.length,
  schemes: SCHEMES.length,
  runs: results.length,
  seriousViolations: seriousTotal,
  focusChecks: focusChecks.length,
  focusFailures,
};

if (JSON_OUT) {
  console.log(JSON.stringify({ summary, results, focusChecks }, null, 2));
} else {
  console.log(summary);
  for (const item of results) {
    if (item.serious.length === 0) continue;
    console.log(`\n${item.viewport} ${item.scheme} ${item.name} ${item.path}`);
    for (const violation of item.serious) {
      console.log(`  [${violation.impact}] ${violation.id}: ${violation.help}`);
      for (const node of violation.nodes) console.log(`    ${node.target} — ${node.summary}`);
    }
  }
  for (const check of focusChecks) {
    if (check.failures.length === 0) continue;
    console.log(`\nFocus fail: ${check.label} ${check.viewport} ${check.scheme} (${check.path})`);
    for (const failure of check.failures.slice(0, 10)) console.log(" ", failure);
  }
}

if (seriousTotal > 0 || focusFailures > 0) process.exitCode = 1;
