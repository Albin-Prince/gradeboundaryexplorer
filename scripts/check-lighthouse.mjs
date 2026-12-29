import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const base = (process.argv[2] || "http://127.0.0.1:4173").replace(/\/$/, "");
const outDir = path.resolve(".cache/lighthouse");
fs.mkdirSync(outDir, { recursive: true });

const pages = [
  ["home", "/"],
  ["gcse-hub", "/gcse/"],
  ["gcse-subject", "/gcse/aqa/biology/"],
  ["gcse-calculator", "/gcse/aqa/biology/calculator/"],
  ["courses-hub", "/courses/"],
  ["alevel-subject", "/courses/a-level/aqa/biology/"],
  ["study-notes-hub", "/study-notes/"],
  [
    "note-page",
    "/courses/aqa-maths-higher/study-notes/8300-h-n1-order-positive-and-negative-integers-decimal/",
  ],
  ["study-tools", "/study-tools/"],
  ["exam-timetable", "/study-tools/exam-timetable/"],
  ["roadmap", "/roadmap/"],
];

const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const summary = [];
let failed = false;

for (const [name, pathname] of pages) {
  const out = path.join(outDir, `${name}.json`);
  const result = spawnSync(
    "npx",
    [
      "--yes",
      "lighthouse@12.8.2",
      `${base}${pathname}`,
      "--only-categories=accessibility",
      "--output=json",
      `--output-path=${out}`,
      "--chrome-flags=--headless=new --no-sandbox --disable-gpu",
      "--quiet",
    ],
    {
      shell: true,
      encoding: "utf8",
      env: { ...process.env, CHROME_PATH: chrome },
      timeout: 120000,
    },
  );
  if (!fs.existsSync(out)) {
    failed = true;
    summary.push({
      name,
      path: pathname,
      error: `no report (status ${result.status}): ${(result.stderr || "").slice(0, 300)}`,
    });
    continue;
  }
  const report = JSON.parse(fs.readFileSync(out, "utf8"));
  const score = report.categories?.accessibility?.score;
  const issues = [];
  for (const ref of report.categories?.accessibility?.auditRefs ?? []) {
    if (!ref.weight) continue;
    const audit = report.audits?.[ref.id];
    if (audit && audit.score !== null && audit.score < 1) {
      issues.push({
        id: ref.id,
        score: audit.score,
        title: audit.title,
        nodes: (audit.details?.items ?? []).length,
      });
    }
  }
  if (score !== 1) failed = true;
  summary.push({ name, path: pathname, score, issues });
  console.log(`${name.padEnd(18)} a11y=${score} issues=${issues.length}`);
  for (const issue of issues)
    console.log(`  - ${issue.id} (${issue.score}, ${issue.nodes} nodes): ${issue.title}`);
}

fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(summary, null, 2));
console.log("\nWrote", path.join(outDir, "summary.json"));
if (failed) process.exitCode = 1;
