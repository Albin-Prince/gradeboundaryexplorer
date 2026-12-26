// Injects seeded specification topics into paper rows (papers.json and the
// A-Level subject JSON files) from src/data/topic-seeds.json.
//
// Usage:
//   node scripts/apply-topic-seeds.mjs [--dry-run] [--papers <path>] [--alevel-dir <dir>]
//   node scripts/apply-topic-seeds.mjs [--dry-run] <papers.json | a-level-subject.json> [...]
//
// Existing `questionTopics` are always preserved. Rows with no matching seed
// are left untouched. Re-running the script produces the same files.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SEEDS_PATH = path.join(ROOT, "src", "data", "topic-seeds.json");
const DEFAULT_PAPERS = path.join(ROOT, "src", "data", "papers.json");
const DEFAULT_ALEVEL_DIR = path.join(ROOT, "public", "data", "a-level");

const args = process.argv.slice(2);
let dryRun = false;
let papersPath = DEFAULT_PAPERS;
let aLevelDir = DEFAULT_ALEVEL_DIR;
const positional = [];

for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (arg === "--dry-run") dryRun = true;
  else if (arg === "--papers") papersPath = path.resolve(ROOT, args[++i] ?? "");
  else if (arg === "--alevel-dir") aLevelDir = path.resolve(ROOT, args[++i] ?? "");
  else if (arg === "--help" || arg === "-h") {
    console.log(
      "Usage: node scripts/apply-topic-seeds.mjs [--dry-run] [--papers <path>] [--alevel-dir <dir>] [file ...]",
    );
    process.exit(0);
  } else if (arg.startsWith("--")) {
    console.error("Unknown option:", arg);
    process.exit(2);
  } else {
    positional.push(path.resolve(ROOT, arg));
  }
}

const seeds = JSON.parse(fs.readFileSync(SEEDS_PATH, "utf8"));

function splitTopics(value) {
  if (typeof value !== "string") return [];
  const seen = new Set();
  const out = [];
  for (const part of value.split(";")) {
    const topic = part.replace(/\s+/g, " ").trim();
    if (!topic) continue;
    const key = topic.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(topic);
  }
  return out;
}

const rules = (seeds.rules ?? [])
  .map((rule) => {
    let subjectRegex;
    try {
      subjectRegex = new RegExp(rule.subject, "i");
    } catch {
      return null;
    }
    const components = [];
    for (const component of rule.components ?? []) {
      try {
        components.push({ regex: new RegExp(component.match, "i"), topic: component.topic });
      } catch {
        // Ignore an invalid pattern rather than failing the whole import.
      }
    }
    return {
      ...rule,
      subjectRegex,
      components,
      defaultTopics: splitTopics(rule.defaultTopic),
    };
  })
  .filter(Boolean);

function normQual(value) {
  const q = String(value ?? "")
    .trim()
    .toLowerCase();
  if (q === "gcse") return "GCSE";
  if (q === "a-level" || q === "alevel" || q === "a level") return "A-Level";
  return String(value ?? "").trim();
}

function matchRule(qual, board, subject) {
  const wantedQual = normQual(qual);
  const candidates = rules.filter(
    (rule) =>
      rule.board.toLowerCase() ===
        String(board ?? "")
          .trim()
          .toLowerCase() && rule.subjectRegex.test(String(subject ?? "").trim()),
  );
  if (candidates.length === 0) return null;
  if (wantedQual) {
    return (
      candidates.find((rule) => rule.qual === wantedQual) ??
      candidates.find((rule) => !rule.qual) ??
      null
    );
  }
  return candidates.find((rule) => !rule.qual) ?? candidates[0];
}

function labelLooksLikeCode(label) {
  const trimmed = String(label ?? "").trim();
  return (
    !trimmed || /^(paper|option|unit)\s+[\w-]+$/i.test(trimmed) || /^[a-z0-9-]{1,6}$/i.test(trimmed)
  );
}

function resolvedTopic(qual, board, subject, code, label) {
  const rule = matchRule(qual, board, subject);
  if (!rule) return "";
  const haystack = `${code ?? ""} ${label ?? ""}`.trim();
  for (const component of rule.components) {
    if (component.regex.test(haystack)) return splitTopics(component.topic).join("; ");
  }
  const rawLabel = String(label ?? "").trim();
  if (rule.useLabelAsTopic && !labelLooksLikeCode(rawLabel)) {
    const topics = splitTopics(rawLabel);
    if (topics.length > 0) return topics.join("; ");
  }
  if (rule.defaultTopics.length > 0) return rule.defaultTopics.join("; ");
  const union = [];
  const seen = new Set();
  for (const component of rule.components) {
    for (const topic of splitTopics(component.topic)) {
      const key = topic.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      union.push(topic);
    }
  }
  return union.join("; ");
}

function applyToGcse(data) {
  let changed = 0;
  let tagged = 0;
  let seen = 0;
  for (const [board, subjects] of Object.entries(data ?? {})) {
    if (!subjects || typeof subjects !== "object") continue;
    for (const [subject, entry] of Object.entries(subjects)) {
      if (!entry || typeof entry !== "object" || !Array.isArray(entry.papers)) continue;
      for (const series of entry.papers) {
        for (const row of series?.papers ?? []) {
          if (!row || typeof row !== "object") continue;
          seen += 1;
          const topic = resolvedTopic("GCSE", board, subject, row.code, row.label);
          if (!topic) continue;
          tagged += 1;
          if (row.topic !== topic) {
            row.topic = topic;
            changed += 1;
          }
        }
      }
    }
  }
  return { seen, tagged, changed };
}

function applyToALevel(data, fileBoard) {
  let changed = 0;
  let tagged = 0;
  let seen = 0;
  const board = data?.board || fileBoard || "";
  const subject = data?.subject || "";
  for (const series of data?.series ?? []) {
    for (const row of series?.papers ?? []) {
      if (!row || typeof row !== "object") continue;
      seen += 1;
      const topic = resolvedTopic("A-Level", board, subject, row.code, row.label);
      if (!topic) continue;
      tagged += 1;
      if (row.topic !== topic) {
        row.topic = topic;
        changed += 1;
      }
    }
  }
  return { seen, tagged, changed };
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJson(file, data, originalText) {
  if (dryRun) return;
  // papers.json and the A-Level pages are compact single-line JSON; keep the
  // existing layout so diffs only show the topic fields.
  const formatted = originalText.trimEnd().includes("\n")
    ? JSON.stringify(data, null, 2) + "\n"
    : JSON.stringify(data);
  fs.writeFileSync(file, formatted);
}

function looksLikeALevel(data) {
  return Boolean(data && typeof data === "object" && data.subject && Array.isArray(data.series));
}

let totalSeen = 0;
let totalTagged = 0;
let totalChanged = 0;
let filesTouched = 0;

function processFile(file, forcedKind) {
  if (!fs.existsSync(file)) {
    console.warn("skip missing file:", path.relative(ROOT, file));
    return;
  }
  const original = fs.readFileSync(file, "utf8");
  const data = JSON.parse(original);
  let kind = forcedKind;
  if (!kind) kind = looksLikeALevel(data) ? "alevel" : "gcse";
  let stats;
  if (kind === "alevel") {
    const parts = path.relative(ROOT, file).split(path.sep);
    const dirIndex = parts.lastIndexOf("a-level");
    const fileBoard = dirIndex >= 0 ? parts[dirIndex + 1] : "";
    stats = applyToALevel(data, fileBoard);
  } else {
    stats = applyToGcse(data);
  }
  totalSeen += stats.seen;
  totalTagged += stats.tagged;
  totalChanged += stats.changed;
  if (stats.changed > 0) {
    filesTouched += 1;
    writeJson(file, data, original);
  }
  const label = path.relative(ROOT, file).replace(/\\/g, "/");
  const verb = stats.changed > 0 ? (dryRun ? "would update" : "updated") : "unchanged";
  console.log(
    `${verb} ${label}: ${stats.changed} changed, ${stats.tagged}/${stats.seen} rows tagged`,
  );
}

if (positional.length > 0) {
  for (const file of positional) processFile(file, null);
} else {
  processFile(papersPath, "gcse");
  if (fs.existsSync(aLevelDir)) {
    const boards = fs
      .readdirSync(aLevelDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory());
    for (const board of boards) {
      const boardDir = path.join(aLevelDir, board.name);
      const files = fs
        .readdirSync(boardDir)
        .filter((name) => name.endsWith(".json"))
        .sort();
      for (const name of files) processFile(path.join(boardDir, name), "alevel");
    }
  }
}

console.log(
  `\n${dryRun ? "Dry run: " : ""}${filesTouched} file(s) ${dryRun ? "would change" : "changed"}; ${totalChanged} topic field(s) updated; ${totalTagged}/${totalSeen} rows have seeded topics.`,
);
