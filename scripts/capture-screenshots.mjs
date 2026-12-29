import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const base = (process.argv[2] || "https://gradeboundaryexplorer.pages.dev").replace(/\/$/, "");
const outDir = path.resolve(".cache/final-shots");
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const results = [];
for (const [name, width, height] of [
  ["home-390", 390, 844],
  ["home-1280", 1280, 900],
]) {
  const context = await browser.newContext({
    viewport: { width, height },
    colorScheme: "light",
  });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  await page.goto(`${base}/`, {
    waitUntil: "domcontentloaded",
    timeout: 45000,
  });
  await page.waitForSelector("h1", { timeout: 20000 });
  await page.waitForTimeout(700);
  const skip = page.getByRole("button", { name: /skip for now/i }).first();
  let skipped = false;
  try {
    await skip.waitFor({ state: "visible", timeout: 1200 });
    await skip.click();
    skipped = true;
  } catch {
    skipped = false;
  }
  await page.waitForTimeout(900);
  const state = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector("h1")?.innerText?.replace(/\s+/g, " ").trim() || "",
    scripts: [...document.querySelectorAll("script[src]")].map((s) => s.getAttribute("src")),
    resources: performance
      .getEntriesByType("resource")
      .map((r) => r.name)
      .filter((n) => /assets\/index-.*\.js/.test(n)),
    innerWidth: window.innerWidth,
    innerHeight: window.innerHeight,
    scrollWidth: document.documentElement.scrollWidth,
    scrollHeight: document.documentElement.scrollHeight,
    dialogOpen: Boolean(document.querySelector('[role="dialog"]')),
  }));
  const file = path.join(outDir, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  const stat = fs.statSync(file);
  results.push({ name, file, width, height, skipped, bytes: stat.size, errors, ...state });
  await context.close();
}
await browser.close();
console.log(JSON.stringify(results, null, 2));
