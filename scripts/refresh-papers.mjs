// Rebuilds all GCSE and A-Level past-paper data from the boards' public pages
// and checks every link in the result:
//
//   node scripts/refresh-papers.mjs
//
// A failed fetch or build leaves the current paper data in place. A build that
// removes subjects or documents restores the previous data. Dead links are
// listed and make the command exit 1. Run with --help for the options.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = path.join(ROOT, "scripts", ".cache");
const DATA = path.join(ROOT, "src", "data");
const ALEVEL_DIR = path.join(ROOT, "public", "data", "a-level");

const FETCH_STEPS = [
  { label: "AQA GCSE", script: "scrape-aqa-papers.mjs", raw: "aqa-papers-raw.json" },
  { label: "OCR GCSE", script: "scrape-ocr-papers.mjs", raw: "ocr-papers-raw.json" },
  { label: "Edexcel GCSE", script: "scrape-pearson-papers.mjs", raw: "pearson-papers-raw.json" },
  { label: "AQA A-Level", script: "scrape-aqa-alevel-papers.mjs", raw: "aqa-alevel-raw.json" },
  { label: "OCR A-Level", script: "scrape-ocr-alevel-papers.mjs", raw: "ocr-alevel-raw.json" },
  { label: "Edexcel A-Level", script: "fetch-pearson-alevel.mjs", raw: "pearson-alevel-all.json" },
];

const GCSE_BUILD_STEPS = [
  "import-aqa-papers.mjs",
  "import-ocr-papers.mjs",
  "import-edexcel-papers.mjs",
  "merge-papers.mjs",
  // Paper-only subjects (Combined Science) enter the catalogue from papers.json.
  "build-catalog.mjs",
];
const ALEVEL_BUILD_STEPS = ["build-alevel-papers.mjs"];

const DATA_FILES = ["papers.json", "paper-counts.json", "a-level-papers-index.json"].map((file) =>
  path.join(DATA, file),
);

const DOC_FIELDS = [
  ["qp", "question paper"],
  ["ms", "mark scheme"],
  ["er", "examiner report"],
];

// Send a browser user agent and limit concurrent requests per host so board
// servers answer the link check the same way they answer a browser.
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const HOST_CONCURRENCY = 6;
const ATTEMPTS = 3;

const help = `Rebuild all GCSE and A-Level past-paper data and check every link.

Usage:
  node scripts/refresh-papers.mjs [options]

Options:
  --skip-fetch   rebuild from the raw files already in scripts/.cache
  --skip-links   skip the link check
  --allow-loss   accept fewer subjects or documents than the current data
  --help         show this text
`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Runs one of the scripts in scripts/ and returns its exit code and output lines. */
function runScript(script, onLine) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [path.join(ROOT, "scripts", script)], {
      cwd: ROOT,
      stdio: ["ignore", "pipe", "pipe"],
    });
    const lines = [];
    let pending = "";
    let stderr = "";
    const emit = (line) => {
      const text = line.trimEnd();
      if (!text) return;
      lines.push(text);
      onLine?.(text);
    };
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => {
      pending += chunk;
      const parts = pending.split(/\r?\n/);
      pending = parts.pop() ?? "";
      for (const line of parts) emit(line);
    });
    child.stderr.on("data", (chunk) => {
      stderr += chunk;
    });
    child.on("error", (error) => {
      resolve({ code: 1, lines, stderr: `${stderr}\n${error.message}`.trim() });
    });
    child.on("close", (code) => {
      emit(pending);
      resolve({ code: code ?? 1, lines, stderr: stderr.trim() });
    });
  });
}

/** Shortens absolute project paths in child output to project-relative paths. */
function tidy(line) {
  return line.replaceAll(ROOT + path.sep, "").replaceAll(ROOT, ".");
}

async function fetchRaw() {
  console.log("[1/4] Fetch board data (6 sources, parallel)");
  const started = Date.now();
  const results = await Promise.all(
    FETCH_STEPS.map(async (step) => {
      const stepStart = Date.now();
      const result = await runScript(step.script);
      const failures = result.lines.filter((line) => line.startsWith("fail "));
      const okCount = result.lines.filter((line) => line.startsWith("ok ")).length;
      const ok = result.code === 0 && failures.length === 0 && okCount > 0;
      return {
        ...step,
        ...result,
        failures,
        okCount,
        ok,
        seconds: (Date.now() - stepStart) / 1000,
      };
    }),
  );

  let failed = false;
  for (const result of results) {
    const seconds = Math.round(result.seconds);
    const rawFile = path.join(CACHE, result.raw);
    const hasOutput = fs.existsSync(rawFile) && fs.statSync(rawFile).size > 0;
    if (result.ok && hasOutput) {
      const summary = tidy(result.lines.at(-1) ?? "")
        .replace(/\bbytes: \d+/, "")
        .trim();
      console.log(`  ok   ${result.label.padEnd(16)} ${summary} (${seconds}s)`);
      continue;
    }

    failed = true;
    const problem = result.ok
      ? "raw output missing"
      : `${result.failures.length} failed, exit ${result.code}`;
    console.log(`  FAIL ${result.label.padEnd(16)} ${problem} (${seconds}s)`);
    if (!result.ok && result.okCount === 0 && result.failures.length === 0) {
      console.log("       no pages fetched");
    }
    for (const line of result.failures) console.log(`       ${line}`);
    for (const line of result.stderr.split(/\r?\n/)) {
      if (line.trim()) console.log(`       ${line.trim()}`);
    }
    // A partial raw file must not be reused by a later --skip-fetch run.
    fs.rmSync(rawFile, { force: true });
  }

  if (failed) return false;
  console.log(`  fetched in ${Math.round((Date.now() - started) / 1000)}s`);
  return true;
}

async function runBuild(title, steps) {
  console.log(title);
  for (const script of steps) {
    const result = await runScript(script, (line) => console.log(`  ${tidy(line)}`));
    if (result.code !== 0) {
      for (const line of result.stderr.split(/\r?\n/)) {
        if (line.trim()) console.log(`  ${line.trim()}`);
      }
      console.log(`  ${script} failed with exit code ${result.code}`);
      return false;
    }
  }
  return true;
}

/** Copies the current paper data so a failed build can put it back. */
function snapshotData() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gbe-papers-"));
  for (const file of DATA_FILES) {
    if (fs.existsSync(file)) fs.copyFileSync(file, path.join(dir, path.basename(file)));
  }
  if (fs.existsSync(ALEVEL_DIR)) {
    fs.cpSync(ALEVEL_DIR, path.join(dir, "a-level"), { recursive: true });
  }
  return dir;
}

function restoreData(dir) {
  for (const file of DATA_FILES) {
    const copy = path.join(dir, path.basename(file));
    if (fs.existsSync(copy)) fs.copyFileSync(copy, file);
  }
  const aLevelCopy = path.join(dir, "a-level");
  if (fs.existsSync(aLevelCopy)) {
    fs.rmSync(ALEVEL_DIR, { recursive: true, force: true });
    fs.cpSync(aLevelCopy, ALEVEL_DIR, { recursive: true });
  }
}

/** Walks every subject page in the GCSE and A-Level paper data. */
function forEachSubject(visit) {
  const gcseFile = path.join(DATA, "papers.json");
  if (fs.existsSync(gcseFile)) {
    const gcse = JSON.parse(fs.readFileSync(gcseFile, "utf8"));
    for (const [board, subjects] of Object.entries(gcse)) {
      for (const [subject, entry] of Object.entries(subjects)) {
        visit({ level: "GCSE", board, subject, entry, series: entry.papers ?? [] });
      }
    }
  }

  if (!fs.existsSync(ALEVEL_DIR)) return;
  for (const boardDir of fs.readdirSync(ALEVEL_DIR).sort()) {
    const dir = path.join(ALEVEL_DIR, boardDir);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const file of fs.readdirSync(dir).sort()) {
      if (!file.endsWith(".json")) continue;
      const entry = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
      visit({
        level: "A-Level",
        board: entry.board ?? boardDir,
        subject: entry.subject,
        entry,
        series: entry.series ?? [],
      });
    }
  }
}

/**
 * Reads the paper library. Returns subject and document totals per level and
 * board, plus (when asked) every unique URL the library links to, with one
 * example source per URL.
 */
function readLibrary(withLinks = false) {
  const urls = new Map();
  const totals = new Map();
  const add = (url, kind, source) => {
    if (!withLinks || typeof url !== "string" || !url || urls.has(url)) return;
    urls.set(url, { url, kind, source });
  };

  forEachSubject(({ level, board, subject, entry, series }) => {
    const key = `${level} ${board}`;
    const total = totals.get(key) ?? { subjects: 0, documents: 0 };
    totals.set(key, total);
    total.subjects += 1;
    add(entry.page, "page", `${level} ${board} ${subject} subject page`);
    for (const item of series) {
      for (const paper of item.papers ?? []) {
        for (const [field, name] of DOC_FIELDS) {
          if (!paper[field]) continue;
          total.documents += 1;
          add(
            paper[field],
            "pdf",
            `${level} ${board} ${subject}, ${item.label} ${paper.label} ${name}`,
          );
        }
      }
    }
  });

  if (withLinks) {
    // Subjects with no public papers still link to the board's own pages (and,
    // for Edexcel 2024 languages, the sample assessment material).
    const missing = JSON.parse(
      fs.readFileSync(path.join(DATA, "missing-paper-resources.json"), "utf8"),
    );
    for (const [board, subjects] of Object.entries(missing)) {
      for (const [subject, entry] of Object.entries(subjects)) {
        add(entry.sample, "pdf", `GCSE ${board} ${subject} sample assessment materials`);
        add(entry.official, "page", `GCSE ${board} ${subject} official page`);
        add(entry.assessment, "page", `GCSE ${board} ${subject} assessment page`);
      }
    }
  }

  return { totals, links: [...urls.values()] };
}

function levelTotals(totals, level) {
  let subjects = 0;
  let documents = 0;
  for (const [key, value] of totals) {
    if (!key.startsWith(`${level} `)) continue;
    subjects += value.subjects;
    documents += value.documents;
  }
  return { subjects, documents };
}

/** Lists the boards whose subject or document count fell after the build. */
function countDrops(before, after) {
  const drops = [];
  for (const [key, old] of before) {
    const now = after.get(key) ?? { subjects: 0, documents: 0 };
    if (now.subjects < old.subjects || now.documents < old.documents) {
      drops.push(
        `${key}: ${old.subjects} subjects / ${old.documents} documents -> ${now.subjects} subjects / ${now.documents} documents`,
      );
    }
  }
  return drops;
}

function request(target, method) {
  const headers = {
    "user-agent": USER_AGENT,
    accept: "application/pdf,text/html;q=0.9,*/*;q=0.8",
  };
  if (method === "GET") headers.range = "bytes=0-1023";
  return fetch(target, {
    method,
    redirect: "follow",
    headers,
    signal: AbortSignal.timeout(method === "HEAD" ? 20_000 : 30_000),
  });
}

/**
 * Decides whether a response is a working link. PDF links must return a PDF,
 * and page links must return an HTML page that is not a 404 page.
 */
function judge(link, response) {
  const status = response.status;
  const type = (response.headers.get("content-type") ?? "").toLowerCase();
  const finalUrl = response.url || link.url;
  if (status < 200 || status >= 300) return { ok: false, status, reason: `HTTP ${status}` };

  if (link.kind === "pdf") {
    if (!type.includes("pdf")) {
      return {
        ok: false,
        status,
        reason: `HTTP ${status}, not a PDF (${type || "no content type"})`,
      };
    }
    return { ok: true, status };
  }

  if (!type.includes("html")) {
    return {
      ok: false,
      status,
      reason: `HTTP ${status}, not an HTML page (${type || "no content type"})`,
    };
  }

  let pathname = "";
  try {
    pathname = new URL(finalUrl).pathname;
  } catch {
    pathname = "";
  }
  // Pearson answers missing pages with its /en/campaigns/404.html page and a 200.
  if (/(?:^|\/)404(?:\.html?)?\/?$/i.test(pathname)) {
    return { ok: false, status, reason: `HTTP ${status}, redirected to a 404 page: ${finalUrl}` };
  }
  return { ok: true, status };
}

function describeError(error) {
  if (error?.name === "TimeoutError" || error?.name === "AbortError") return "timed out";
  const code = error?.cause?.code;
  const message = error?.message ?? String(error);
  return code ? `${message} (${code})` : message;
}

async function checkLink(link) {
  let target;
  try {
    target = new URL(link.url).href;
  } catch {
    return { ok: false, reason: "not a valid URL" };
  }

  let reason = "request failed";
  for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
    let retry = false;
    try {
      let response = await request(target, "HEAD");
      let verdict = judge(link, response);
      await response.body?.cancel();

      // A few servers refuse HEAD; ask for the first bytes with GET instead.
      if (!verdict.ok && [403, 405, 501].includes(response.status)) {
        response = await request(target, "GET");
        verdict = judge(link, response);
        await response.body?.cancel();
      }

      if (verdict.ok) return { ok: true };
      reason = verdict.reason;
      retry =
        response.status === 403 ||
        response.status === 408 ||
        response.status === 425 ||
        response.status === 429 ||
        response.status >= 500;
    } catch (error) {
      reason = describeError(error);
      retry = true;
    }
    if (retry && attempt < ATTEMPTS) await sleep(attempt * 1500);
  }
  return { ok: false, reason };
}

async function checkLinks(links) {
  const byHost = new Map();
  for (const link of links) {
    let host = "";
    try {
      host = new URL(link.url).host;
    } catch {
      host = "";
    }
    if (!byHost.has(host)) byHost.set(host, []);
    byHost.get(host).push(link);
  }

  const failures = [];
  const total = links.length;
  let done = 0;
  const started = Date.now();

  await Promise.all(
    [...byHost.values()].map(async (queue) => {
      let index = 0;
      const worker = async () => {
        while (index < queue.length) {
          const link = queue[index];
          index += 1;
          const result = await checkLink(link);
          done += 1;
          if (!result.ok) failures.push({ ...link, reason: result.reason });
          if (done % 2000 === 0) console.log(`  checked ${done}/${total}...`);
        }
      };
      await Promise.all(Array.from({ length: Math.min(HOST_CONCURRENCY, queue.length) }, worker));
    }),
  );

  return { failures, seconds: (Date.now() - started) / 1000 };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    process.stdout.write(help);
    return 0;
  }
  const known = new Set(["--skip-fetch", "--skip-links", "--allow-loss"]);
  const unknown = args.filter((arg) => !known.has(arg));
  if (unknown.length) {
    console.error(`Unknown option: ${unknown.join(" ")}\n`);
    process.stderr.write(help);
    return 1;
  }

  const skipFetch = args.includes("--skip-fetch");
  const skipLinks = args.includes("--skip-links");
  const allowLoss = args.includes("--allow-loss");
  const started = Date.now();

  if (skipFetch) {
    console.log("[1/4] Fetch board data: skipped (--skip-fetch)");
    const missing = FETCH_STEPS.filter((step) => !fs.existsSync(path.join(CACHE, step.raw)));
    if (missing.length) {
      console.log(
        `  Missing raw files: ${missing.map((step) => `scripts/.cache/${step.raw}`).join(", ")}`,
      );
      console.log("  Run again without --skip-fetch to download them.");
      return 1;
    }
  } else {
    const fetched = await fetchRaw();
    if (!fetched) {
      console.log("\nFetch failed. The paper data was not changed.");
      return 1;
    }
  }

  const snapshot = snapshotData();
  try {
    const before = readLibrary().totals;
    let built = await runBuild("[2/4] Build GCSE paper data", GCSE_BUILD_STEPS);
    if (built) built = await runBuild("[3/4] Build A-Level paper data", ALEVEL_BUILD_STEPS);
    if (!built) {
      restoreData(snapshot);
      console.log("\nBuild failed. The previous paper data was restored.");
      return 1;
    }

    const drops = countDrops(before, readLibrary().totals);
    if (drops.length > 0 && !allowLoss) {
      restoreData(snapshot);
      console.log("\nBuild removed subjects or documents:");
      for (const drop of drops) console.log(`  ${drop}`);
      console.log("Build failed. The previous paper data was restored.");
      console.log("If the drop is expected, run again with --allow-loss.");
      return 1;
    }
    if (drops.length > 0) {
      console.log("\nAccepted fewer subjects or documents (--allow-loss):");
      for (const drop of drops) console.log(`  ${drop}`);
    }
  } finally {
    fs.rmSync(snapshot, { recursive: true, force: true });
  }

  let summary = null;
  if (skipLinks) {
    console.log("[4/4] Check paper links: skipped (--skip-links)");
  } else {
    console.log("[4/4] Check paper links");
    summary = readLibrary(true);
    const pdfLinks = summary.links.filter((link) => link.kind === "pdf").length;
    console.log(
      `  ${summary.links.length} unique links (${pdfLinks} PDF, ${summary.links.length - pdfLinks} page)`,
    );
    const check = await checkLinks(summary.links);
    if (check.failures.length > 0) {
      console.log(`  ${check.failures.length} of ${summary.links.length} links failed:`);
      check.failures.sort((a, b) => a.url.localeCompare(b.url));
      for (const failure of check.failures) {
        console.log(`  FAIL ${failure.url}`);
        console.log(`       ${failure.reason} — ${failure.source}`);
      }
      console.log(
        "\nLink check failed. Fix the links above, or update the source mapping if a board moved the file.",
      );
      return 1;
    }
    console.log(`  all ${summary.links.length} links ok (${Math.round(check.seconds)}s)`);
  }

  const seconds = Math.round((Date.now() - started) / 1000);
  console.log(`\nRefresh complete in ${seconds}s.`);
  if (summary) {
    const gcse = levelTotals(summary.totals, "GCSE");
    const aLevel = levelTotals(summary.totals, "A-Level");
    console.log(
      `  GCSE    ${gcse.subjects} subjects, ${gcse.documents.toLocaleString("en-GB")} documents`,
    );
    console.log(
      `  A-Level ${aLevel.subjects} subjects, ${aLevel.documents.toLocaleString("en-GB")} documents`,
    );
    console.log(`  Links   ${summary.links.length.toLocaleString("en-GB")} checked, 0 failed`);
  }
  return 0;
}

process.exitCode = await main();
