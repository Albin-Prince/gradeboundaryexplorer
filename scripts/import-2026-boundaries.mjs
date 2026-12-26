/**
 * Appends 2026 GCSE grade boundaries harvested from the official board PDFs.
 *
 * Never overwrites an existing (board, code, series) row. Handles the PDF's
 * packed layout where a record runs across lines and grades are printed as a
 * run of digits with dashes for grades the tier does not award.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

const SERIES = "June 2026";
const CSV = "data/grade-boundaries-gcse.csv";
const SOURCES = [
  {
    board: "AQA",
    url: "https://www.aqa.org.uk/files/QHo9jKqPL0pZ5xdB09S2Ww/a8c1634eeced8e0ef79b2d179398dfd2414ee291.pdf",
    subjects: { 8652: "French", 8662: "German", 8692: "Spanish" },
  },
];

function splitRun(digits, count, max) {
  const memo = new Map();
  function walk(i, k, prev) {
    if (k === 0) return i === digits.length ? [] : null;
    if (i >= digits.length) return null;
    const key = i + "|" + k + "|" + prev;
    if (memo.has(key)) return memo.get(key);
    for (const len of [3, 2, 1]) {
      if (i + len > digits.length) continue;
      const value = Number(digits.slice(i, i + len));
      if (value > prev || value > max) continue;
      const rest = walk(i + len, k - 1, value);
      if (rest) {
        const out = [value, ...rest];
        memo.set(key, out);
        return out;
      }
    }
    memo.set(key, null);
    return null;
  }
  return walk(0, count, max);
}

function parseRecord(text, code) {
  const at = text.indexOf(code);
  if (at < 0) return null;
  const tail = text.slice(at + code.length);
  const head = tail.match(/^([A-Z][^0-9]*?)([0-9]{3})/);
  if (!head) return null;
  const max = Number(head[2]);
  const after = tail.slice(head[0].length);
  const next = after.search(/[0-9]{4}[FH]?[A-Z]/);
  const segment = next >= 0 ? after.slice(0, next) : after.slice(0, 80);

  const dashes = (segment.match(/-/g) ?? []).length;
  const digits = segment.replace(/[^0-9]/g, "");
  const count = 9 - dashes;
  if (count < 1 || digits.length < count) return null;

  const values = splitRun(digits, count, max);
  if (!values) return null;

  const lastDash = segment.lastIndexOf("-");
  const firstDigit = segment.search(/[0-9]/);
  const trailing = dashes > 0 && lastDash > firstDigit;
  const cells = trailing
    ? [...values.map(String), ...Array.from({ length: dashes }, () => "")]
    : [...Array.from({ length: dashes }, () => ""), ...values.map(String)];
  return { title: head[1].trim(), max, cells };
}

async function pdfText(url) {
  const cache = path.join(".cache", path.basename(new URL(url).pathname));
  let buffer;
  if (fs.existsSync(cache)) buffer = fs.readFileSync(cache);
  else {
    const response = await fetch(url);
    if (!response.ok) throw new Error(url + " -> " + response.status);
    buffer = Buffer.from(await response.arrayBuffer());
    fs.mkdirSync(".cache", { recursive: true });
    fs.writeFileSync(cache, buffer);
  }
  return (await pdfParse(buffer)).text;
}

const lines = fs.readFileSync(CSV, "utf8").trimEnd().split("\n");
const header = lines[0];
const seen = new Set(
  lines.slice(1).map((line) => {
    const cells = line.split(",");
    return cells[0] + "|" + cells[2] + "|" + cells[5];
  }),
);

const added = [];
for (const source of SOURCES) {
  const text = await pdfText(source.url);
  for (const [prefix, subject] of Object.entries(source.subjects)) {
    for (const tier of ["F", "H"]) {
      const code = prefix + tier;
      const parsed = parseRecord(text, code);
      if (!parsed) {
        console.warn("could not parse " + code);
        continue;
      }
      if (seen.has(source.board + "|" + code + "|" + SERIES)) continue;
      const title = parsed.title.includes(",") ? '"' + parsed.title + '"' : parsed.title;
      added.push(
        [source.board, subject, code, title, tier, SERIES, parsed.max, ...parsed.cells].join(","),
      );
    }
  }
}

if (added.length === 0) {
  console.log("no new " + SERIES + " rows");
} else {
  fs.writeFileSync(CSV, [header, ...lines.slice(1), ...added].join("\n") + "\n");
  console.log("added " + added.length + " rows for " + SERIES);
  for (const row of added) console.log("  " + row);
}
