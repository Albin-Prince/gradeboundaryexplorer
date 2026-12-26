/** Imports Edexcel archive series (June 2019, November 2019, June 2022,
 *  June 2023, November 2023). Those PDFs split one record over several lines
 *  ("1AA0" / "Arabic (Foundation)Subject280142..." / "Paper(s) 1F 2F 3F 4F")
 *  or flatten it onto one; both are handled here.
 *  Usage: node scripts/import-edexcel-archive.mjs [--write] */
import fs from "node:fs";
import { createRequire } from "node:module";
import { optionFromTitle } from "./lib/option.mjs";
const req = createRequire(import.meta.url);
const pdf = req("pdf-parse");
const WRITE = process.argv.includes("--write");

const FILES = {
  1806: "June 2018",
  1906: "June 2019",
  1911: "November 2019",
  2206: "June 2022",
  2306: "June 2023",
  2311: "November 2023",
};
const SUBJECT_MAP = {
  "Physical Education": "PE",
  "Religious Studies A": "RE",
  "Religious Studies B": "RE",
  "Art, Craft & Design": "Art",
  "Art, Craft and Design": "Art",
  "Art and Design": "Art",
  "3D Design": "Art",
  "Fine Art": "Art",
  "Graphic Design": "Art",
  Photography: "Art",
  "Textile Design": "Art",
  Mathematics: "Maths",
  "Design and Technology": "DT",
  "English Language 2.0": "English Language",
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let f = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          f += '"';
          i++;
        } else q = false;
      } else f += ch;
    } else if (ch === '"') q = true;
    else if (ch === ",") {
      row.push(f);
      f = "";
    } else if (ch === "\n") {
      row.push(f);
      rows.push(row);
      row = [];
      f = "";
    } else if (ch !== "\r") f += ch;
  }
  if (f || row.length) {
    row.push(f);
    rows.push(row);
  }
  return rows;
}
const toCsv = (c) =>
  c.map((v) => (/[",]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v)).join(",");

/** Splits a digit run of 2-3 digit boundaries into as many descending values as
 *  possible, requiring the last value to be U = 0. */
function splitRun(run, max) {
  const memo = new Map();
  const walk = (i, prev) => {
    if (i === run.length) return [];
    const key = i + "|" + prev;
    if (memo.has(key)) return memo.get(key);
    let best = null;
    let bestScore = -Infinity;
    for (const len of [3, 2, 1]) {
      if (i + len > run.length) continue;
      const v = Number(run.slice(i, i + len));
      if (v > prev || v > max) continue;
      const rest = walk(i + len, v);
      if (!rest) continue;
      if (rest.length && rest[rest.length - 1] !== 0) continue;
      const segments = [v, ...rest];
      // Prefer two-digit boundaries: a lone digit is almost always the
      // tens digit of the next boundary rather than a boundary of its own.
      const score =
        segments.length - 5 * segments.filter((x, k) => x < 10 && k !== segments.length - 1).length;
      if (score > bestScore) {
        best = segments;
        bestScore = score;
      }
    }
    memo.set(key, best);
    return best;
  };
  return walk(0, max);
}

/** Older PDFs split words across text items ("Sub" + "ject200...", "Biolo" + "gy").
 *  A continuation is a short lowercase fragment; real lines never look like that. */
function normalise(lines) {
  const out = [];
  for (const line of lines) {
    const prev = out[out.length - 1];
    const firstToken = line.split(" ")[0];
    const prevTail = prev?.match(/[A-Za-z]+$/)?.[0] ?? "";
    const continuation =
      /^[a-z]/.test(line) &&
      prev &&
      ((/[a-z]$/.test(prev) &&
        (firstToken.length <= 4 || prevTail.length <= 3 || !line.includes(" "))) ||
        /^[A-Z]{1,2}$/.test(prev)) &&
      !/^(grade|the|and|qualifications|also|be|minimum|Definition)/.test(line);
    if (continuation) out[out.length - 1] = prev + line;
    else out.push(line);
  }
  return out;
}

/** "History Continued" is the same subject table repeating on the next page. */
function continueSection(name, previous) {
  if (/ Continued$/.test(name)) return previous || name.replace(/ Continued$/, "");
  return name;
}

function sectionName(lines, i) {
  // The 2018 PDF glues the table heading onto the subject line
  // ("BiologyMax Marka*abcdefgu"), so drop that tail before using it.
  const clean = (value) => (value ?? "").replace(/\s*Max Mark.*$/i, "").trim();
  const base = clean(lines[i]);
  const prev = clean(lines[i - 1]);
  if (base.length <= 2 && /^[A-Za-z]{4,}$/.test(prev)) return prev + base;
  return base;
}

const out = [];
for (const [code, series] of Object.entries(FILES)) {
  const text = (await pdf(fs.readFileSync(".cache/pearson-" + code + ".pdf"))).text;
  const lines = normalise(
    text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean),
  );
  let section = null;
  let lastCode = null;
  let lastTitle = null;
  let pendingCode = null;
  let pendingTitle = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^Overall grade boundaries/.test(line)) {
      section = continueSection(sectionName(lines, i - 1), section);
      lastCode = lastTitle = pendingCode = pendingTitle = null;
      continue;
    }
    if (line === "Overall" && /^grade boundaries/.test(lines[i + 1] ?? "")) {
      section = continueSection(sectionName(lines, i - 1), section);
      lastCode = lastTitle = pendingCode = pendingTitle = null;
      continue;
    }
    if (/^[0-9][A-Z0-9]{3}$/.test(line)) {
      lastCode = line;
      continue;
    }
    // "1MA1Mathematics" followed by "(Foundation)Subject240..." on the next line.
    const inlineCode = line.match(/^([0-9][A-Z0-9]{3})([A-Za-z].*)$/);
    if (inlineCode && !line.includes("Subject")) {
      pendingCode = inlineCode[1];
      pendingTitle = inlineCode[2];
      continue;
    }
    if (!line.includes("Subject") && !/^Paper/.test(line) && !/^grade boundaries|^(s)/.test(line))
      lastTitle = line;
    const at = line.indexOf("Subject");
    if (at < 0 || !section) continue;
    const before = line.slice(0, at).trim();
    const after = line.slice(at + 7);
    if (!/^\d{2,}/.test(after)) continue;
    const tierOnly = /^\((Foundation|Higher)\)$/.exec(before);
    let code = before.match(/^([0-9][A-Z0-9]{3})/)?.[1] ?? lastCode ?? pendingCode;
    let title = before.replace(/^[0-9][A-Z0-9]{3}/, "").trim() || lastTitle;
    if (tierOnly && pendingCode) {
      code = pendingCode;
      title = pendingTitle + " " + before;
    } else if (tierOnly && !code) continue;
    if (!tierOnly && before && !/^[0-9][A-Z0-9]{3}/.test(before)) {
      lastTitle = before;
      title = before;
    } else if (title && !lastTitle) lastTitle = title;
    if (!code || !title) continue;
    // Max mark is three digits (280) in most years, two (72) in 2022.
    let max = NaN;
    let run = "";
    for (const len of [3, 2]) {
      const candidateMax = Number(after.slice(0, len));
      const candidateRun = after.slice(len);
      const trial = splitRun(candidateRun, candidateMax);
      if (trial && trial[trial.length - 1] === 0 && trial[0] < candidateMax) {
        max = candidateMax;
        run = candidateRun;
        break;
      }
    }
    if (!Number.isFinite(max)) continue;
    let combo = "";
    const nxt = lines[i + 1] ?? "";
    if (/^Paper\(s\)/.test(nxt)) combo = nxt.replace(/^Paper\(s\)\s*/, "").trim();
    else if (/^Paper$/.test(nxt) && /^\(s\)/.test(lines[i + 2] ?? ""))
      combo = lines[i + 2].replace(/^\(s\)\s*/, "").trim();
    else if (/^Papers?\s/.test(nxt)) combo = nxt.replace(/^Papers?\s*/, "").trim();
    const tier = /\(Foundation\)/i.test(title) ? "F" : /\(Higher\)/i.test(title) ? "H" : "none";
    const start = tier === "F" ? 5 : 9;
    const vals = splitRun(run, max);
    if (!vals) continue;
    const grades = vals.slice(0, -1); // drop U
    if (grades.length > start) continue;
    if (grades.some((v, idx) => idx > 0 && v > grades[idx - 1])) continue;
    const cells = Array(9).fill("");
    grades.forEach((v, idx) => {
      cells[9 - (start - idx)] = String(v);
    });
    if (code === "1SC0") continue; // Combined Science prints paired grades
    if (!/[A-Za-z]{3}/.test(title)) continue;
    if (!section || /^Subject/.test(section)) continue;
    const subject = SUBJECT_MAP[section] ?? section;
    const fullTitle = combo ? title + " (" + combo + ")" : title;
    const key = code + "|" + fullTitle + "|" + tier + "|" + cells.join(",");
    if (out.some((r) => r.key === key && r.series === series)) continue;
    out.push({ key, series, subject, code, title: fullTitle, tier, max, cells });
  }
  console.log(series + ": " + out.filter((r) => r.series === series).length + " rows");
}

console.log(
  "total " + out.length + " rows, " + new Set(out.map((r) => r.subject)).size + " subjects",
);
if (process.argv.includes("--dump"))
  fs.writeFileSync(".cache/edexcel-archive.json", JSON.stringify(out));
console.log(
  out
    .slice(0, 3)
    .map((r) => [r.subject, r.code, r.title, r.tier, r.series, r.max, ...r.cells].join(" , "))
    .join("\n"),
);

if (WRITE) {
  const csvPath = "data/grade-boundaries-gcse.csv";
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const seriesSet = new Set(out.map((r) => r.series));
  const kept = rows
    .slice(1)
    .filter((r) => r.length > 5 && !(r[0] === "Edexcel" && seriesSet.has(r[5])));
  const added = out.map((r) =>
    toCsv([
      "Edexcel",
      r.subject,
      r.code,
      r.title,
      r.tier,
      r.series,
      String(r.max),
      ...r.cells,
      optionFromTitle(r.title, { board: "Edexcel", subject: r.subject }),
    ]),
  );
  fs.writeFileSync(
    csvPath,
    [toCsv(rows[0]), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n",
  );
  console.log("written " + added.length + " rows over " + seriesSet.size + " series");
}
