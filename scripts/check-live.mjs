import fs from "node:fs";
import { chromium } from "playwright-core";

const BASE = (process.argv[2] || "https://gradeboundaryexplorer.pages.dev").replace(/\/$/, "");
const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const outDir = ".cache/live";
fs.mkdirSync(outDir, { recursive: true });

const PAGES = [
  ["home", "/"],
  ["gcse-hub", "/gcse/"],
  ["gcse-subject", "/gcse/aqa/biology/"],
  ["gcse-calculator", "/gcse/aqa/biology/calculator/"],
  ["past-papers-board", "/courses/gcse/aqa/"],
  ["alevel-subject", "/courses/a-level/aqa/biology/"],
  ["note-list", "/courses/aqa-maths-higher/study-notes/"],
  [
    "note-page",
    "/courses/aqa-maths-higher/study-notes/8300-h-n1-order-positive-and-negative-integers-decimal/",
  ],
  ["study-tools", "/study-tools/"],
  ["roadmap", "/roadmap/"],
];
const NOTE_PATH = PAGES.find(([name]) => name === "note-page")[1];
const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

async function dismissOnboarding(page) {
  const skip = page.getByRole("button", { name: /skip for now/i }).first();
  try {
    await skip.waitFor({ state: "visible", timeout: 700 });
    await skip.click({ timeout: 2000 });
    await page.waitForTimeout(300);
  } catch {
    // No onboarding dialog for this visit.
  }
}

async function inspect(page, name, pathname, viewport) {
  const errors = [];
  const consoleListener = (msg) => {
    if (msg.type() === "error") errors.push(`console: ${msg.text().slice(0, 200)}`);
  };
  const pageErrorListener = (err) => errors.push(`pageerror: ${String(err).slice(0, 200)}`);
  page.on("console", consoleListener);
  page.on("pageerror", pageErrorListener);
  let response;
  try {
    response = await page.goto(`${BASE}${pathname}`, {
      waitUntil: "domcontentloaded",
      timeout: 45000,
    });
    await page.waitForSelector("h1", { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(700);
    await dismissOnboarding(page);
    await page.waitForTimeout(350);
  } catch (error) {
    errors.push(`navigation: ${String(error).slice(0, 200)}`);
  }
  const data = await page.evaluate(() => {
    const text = (selector, attr = "content") =>
      document.querySelector(selector)?.getAttribute(attr)?.trim() || "";
    const ld = [];
    let invalidLd = 0;
    for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
      try {
        const parsed = JSON.parse(script.textContent || "");
        for (const item of Array.isArray(parsed) ? parsed : [parsed]) {
          if (item?.["@graph"]) for (const node of item["@graph"]) ld.push(node["@type"]);
          else if (item?.["@type"]) ld.push(item["@type"]);
        }
      } catch {
        invalidLd += 1;
      }
    }
    return {
      title: document.title,
      description: text('meta[name="description"]'),
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") || "",
      ogTitle: text('meta[property="og:title"]'),
      ogDescription: text('meta[property="og:description"]'),
      ogImage: text('meta[property="og:image"]'),
      twitterCard: text('meta[name="twitter:card"]'),
      twitterTitle: text('meta[name="twitter:title"]'),
      ld,
      invalidLd,
      h1Count: document.querySelectorAll("h1").length,
      h1: document.querySelector("h1")?.innerText?.replace(/\s+/g, " ").trim().slice(0, 100) || "",
      h1Visible: Boolean(document.querySelector("h1")?.getBoundingClientRect().height),
      mainCount: document.querySelectorAll("main").length,
      navCount: document.querySelectorAll("nav").length,
      footerCount: document.querySelectorAll("footer").length,
      imagesMissingAlt: document.querySelectorAll("img:not([alt])").length,
      imagesEmptyAlt: [...document.querySelectorAll('img[alt=""]')].filter(
        (img) => img.getAttribute("aria-hidden") !== "true" && !img.closest("[aria-hidden='true']"),
      ).length,
      headings: [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")]
        .slice(0, 40)
        .map((h) => Number(h.tagName.slice(1))),
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      staticHeadLeft: Boolean(document.querySelector("script[data-static-head]")),
    };
  });
  page.off("console", consoleListener);
  page.off("pageerror", pageErrorListener);
  const canonicalBase = "https://gradeboundaryexplorer.pages.dev";
  const expected =
    pathname === "/" ? `${canonicalBase}/` : `${canonicalBase}${pathname.replace(/\/$/, "")}/`;
  const issues = [];
  if (!response || response.status() !== 200) issues.push(`status ${response?.status()}`);
  if (errors.length) issues.push(...errors);
  if (!data.h1Visible || data.h1Count !== 1) issues.push(`h1 count/visible ${data.h1Count}`);
  if (data.mainCount !== 1) issues.push(`main count ${data.mainCount}`);
  if (data.title.length > 60) issues.push(`title ${data.title.length} chars`);
  if (!data.title) issues.push("missing title");
  if (data.description.length > 155) issues.push(`description ${data.description.length} chars`);
  if (data.canonical !== expected) issues.push(`canonical ${data.canonical} != ${expected}`);
  if (!data.ogTitle || data.ogTitle !== data.title) issues.push("og:title mismatch");
  if (!data.ogDescription || data.ogDescription !== data.description)
    issues.push("og:description mismatch");
  if (!data.ogImage) issues.push("og:image missing");
  if (!data.twitterCard || !data.twitterTitle) issues.push("twitter tags missing");
  if (data.invalidLd) issues.push("invalid JSON-LD");
  if (data.ld.length === 0) issues.push("no JSON-LD");
  if (!data.ld.includes("BreadcrumbList")) issues.push("no BreadcrumbList");
  if (data.imagesMissingAlt > 0) issues.push(`${data.imagesMissingAlt} img missing alt`);
  if (data.overflowX) issues.push(`overflow-x ${data.scrollWidth}>${data.innerWidth}`);
  const skips = [];
  for (let i = 1; i < data.headings.length; i += 1) {
    if (data.headings[i] > data.headings[i - 1] + 1)
      skips.push(`${data.headings[i - 1]}->${data.headings[i]}`);
  }
  return { name, path: pathname, viewport: viewport.name, issues, headingSkips: skips, data };
}

async function tabPass(page, base, label, pathname, viewport) {
  await page.goto(`${BASE}${pathname}`, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForSelector("h1", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(500);
  await dismissOnboarding(page);
  await page.waitForTimeout(250);
  const steps = [];
  const uniqueKeys = new Set();
  let consecutiveSame = 0;
  let lastKey = "";
  for (let i = 0; i < 160; i += 1) {
    await page.keyboard.press("Tab");
    await page.waitForTimeout(70);
    const state = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body || el === document.documentElement) {
        return { tag: "BODY", text: "", visible: false, focusable: false };
      }
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const hasOutline =
        style.outlineStyle !== "none" && parseFloat(style.outlineWidth || "0") >= 1;
      const hasShadow = style.boxShadow && style.boxShadow !== "none";
      const focusable =
        style.visibility !== "hidden" &&
        style.display !== "none" &&
        rect.width > 0 &&
        rect.height > 0;
      return {
        tag: el.tagName,
        role: el.getAttribute("role") || "",
        text: (el.innerText || el.getAttribute("aria-label") || el.getAttribute("href") || "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 60),
        visible: Boolean(hasOutline || hasShadow),
        focusable,
      };
    });
    if (state.tag === "BODY" && steps.some((s) => s.tag !== "BODY")) break;
    const key = `${state.tag}:${state.text}`;
    if (key === lastKey) consecutiveSame += 1;
    else consecutiveSame = 0;
    lastKey = key;
    uniqueKeys.add(key);
    steps.push({ ...state, consecutiveSame });
  }
  const bodySteps = steps.filter((s) => s.tag === "BODY").length;
  const realSteps = steps.filter((s) => s.tag !== "BODY");
  const failures = realSteps.filter((s) => !s.focusable || !s.visible);
  const trap =
    steps.some((s) => s.consecutiveSame >= 2) || (realSteps.length >= 20 && uniqueKeys.size < 6);
  return {
    label,
    path: pathname,
    viewport: viewport.name,
    tabs: steps.length,
    focused: realSteps.length,
    uniqueFocused: uniqueKeys.size,
    bodySteps,
    trap,
    failures: failures.slice(0, 8),
    sequence: realSteps.slice(0, 16).map((s) => `${s.tag} ${s.text}`),
  };
}

const browser = await chromium.launch({ executablePath: chrome, headless: true });
const results = [];
const tabResults = [];
for (const viewport of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: "light",
  });
  const page = await context.newPage();
  for (const [name, pathname] of PAGES) {
    const result = await inspect(page, name, pathname, viewport);
    results.push(result);
    console.log(
      `${viewport.name.padEnd(7)} ${name.padEnd(18)} ${result.issues.length ? "ISSUES: " + result.issues.join("; ") : "ok"}${result.headingSkips.length ? " (heading skips " + result.headingSkips.join(",") + ")" : ""}`,
    );
  }
  // One screenshot at each required width, of the home page after load.
  await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForSelector("h1", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(1200);
  await dismissOnboarding(page);
  await page.waitForTimeout(600);
  const shot = `${outDir}/home-${viewport.width}.png`;
  await page.screenshot({ path: shot, fullPage: false });
  console.log(`screenshot ${shot}`);
  // Keyboard tab pass on home and the sample note page.
  const tabPage = await context.newPage();
  tabResults.push(await tabPass(tabPage, BASE, "home", "/", viewport));
  tabResults.push(await tabPass(tabPage, BASE, "note", NOTE_PATH, viewport));
  await tabPage.close();
  await context.close();
}
await browser.close();

for (const pass of tabResults) {
  console.log(
    `tab ${pass.label} ${pass.viewport}: focused=${pass.focused}/${pass.tabs}, unique=${pass.uniqueFocused}, body=${pass.bodySteps}, trap=${pass.trap}, failures=${pass.failures.length}`,
  );
  if (pass.failures.length) console.log("  failures:", JSON.stringify(pass.failures));
}
const summary = {
  base: BASE,
  pagesChecked: results.length,
  failedPages: results.filter((r) => r.issues.length > 0).length,
  failedTabPasses: tabResults.filter((t) => t.trap || t.failures.length > 0).length,
  headingSkips: results
    .filter((r) => r.headingSkips.length > 0)
    .map((r) => ({ name: r.name, skips: r.headingSkips })),
  results,
  tabResults,
};
fs.writeFileSync(`${outDir}/result.json`, JSON.stringify(summary, null, 2));
console.log(
  `pages checked: ${summary.pagesChecked}, failed pages: ${summary.failedPages}, failed tab passes: ${summary.failedTabPasses}`,
);
if (summary.failedPages > 0 || summary.failedTabPasses > 0) process.exitCode = 1;
