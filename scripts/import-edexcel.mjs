/** Imports Edexcel GCSE boundaries from Pearson's own PDFs.
 *  Rows are per option, labelled with the paper combination Pearson prints
 *  directly under each row. Usage: node scripts/import-edexcel.mjs [--write] */
import fs from "node:fs";
import { createRequire } from "node:module";
import { optionFromTitle } from "./lib/option.mjs";
const pdf = createRequire(import.meta.url)("pdf-parse");
const WRITE = process.argv.includes("--write");

const YEARS = [2019, 2022, 2023, 2024, 2025, 2026];
const SUBJECT_MAP = {
  "Physical Education": "PE",
  "Religious Studies A": "RE",
  "Religious Studies B": "RE",
  "Art, Craft & Design": "Art",
  Mathematics: "Maths",
  "English Language 2.0": "English Language",
  "Design and Technology": "DT",
  "Geography A": "Geography",
  "Geography B": "Geography",
  "Art & Design: Fine Art": "Art",
  "Art & Design: Graphic Communication": "Art",
  "Art & Design: Photography": "Art",
  "Art & Design: 3D Design": "Art",
  "Art & Design: Textile Design": "Art",
  "Citizenship Studies": "Citizenship",
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else q = false;
      } else field += ch;
    } else if (ch === '"') q = true;
    else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch !== "\r") field += ch;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}
const toCsv = (cells) =>
  cells.map((v) => (/[",]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v)).join(",");

async function load(year) {
  const cache = ".cache/pearson-gcse-" + year + ".pdf";
  if (!fs.existsSync(cache)) {
    const url =
      "https://qualifications.pearson.com/content/dam/pdf/Support/Grade-boundaries/GCSE/grade-boundaries-june-" +
      year +
      "-gcse.pdf";
    const r = await fetch(url);
    if (!r.ok) {
      console.log(year + ": HTTP " + r.status);
      return null;
    }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.subarray(0, 5).toString() !== "%PDF-") {
      console.log(year + ": not a PDF, skipped");
      return null;
    }
    fs.writeFileSync(cache, buf);
  }
  return (await pdf(fs.readFileSync(cache))).text;
}

function splitValues(run, max) {
  const memo = new Map();
  const walk = (i, prev) => {
    if (i === run.length) return [];
    const key = i + "|" + prev;
    if (memo.has(key)) return memo.get(key);
    for (const len of [3, 2, 1]) {
      if (i + len > run.length) continue;
      const v = Number(run.slice(i, i + len));
      if (v > prev || v > max) continue;
      const rest = walk(i + len, v);
      if (rest) {
        const out = [v, ...rest];
        memo.set(key, out);
        return out;
      }
    }
    memo.set(key, null);
    return null;
  };
  return walk(0, max);
}

const out = [];
for (const year of YEARS) {
  const text = await load(year);
  if (!text) continue;
  const series = "June " + year;
  const rawLines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  // 2026 splits some subject headings over two lines ("Chemistr" / "y").
  const splitLines = [];
  for (let i = 0; i < rawLines.length; i++) {
    const next = rawLines[i + 1] ?? "";
    if (/^[a-z]{1,8}$/.test(next) && /^Overall grade boundaries/.test(rawLines[i + 2] ?? "")) {
      splitLines.push(rawLines[i] + next);
      i++;
    } else splitLines.push(rawLines[i]);
  }
  // Rows themselves can break mid-word too ("1DT0Design and Technolog" / "ySubject200...").
  const lines = [];
  for (const line of splitLines) {
    const prev = lines[lines.length - 1];
    if (
      prev &&
      /^[0-9][A-Z0-9]{3}/.test(prev) &&
      !prev.includes("Subject") &&
      /^[a-z]/.test(line) &&
      line.includes("Subject") &&
      !line.includes(" ")
    ) {
      lines[lines.length - 1] = prev + line;
    } else lines.push(line);
  }
  let subject = null,
    subjectRaw = null;
  const seen = new Set();
  let count = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (
      /^Overall grade boundaries/.test(lines[i + 1] ?? "") &&
      /^[A-Za-z][A-Za-z0-9 &:,'()\/.-]{2,45}$/.test(line) &&
      !/\d{4}/.test(line)
    ) {
      if (!/\(Continued\)/.test(line)) {
        subjectRaw = line;
        subject = SUBJECT_MAP[line] ?? line;
      }
      continue;
    }
    const m = line.match(/^([0-9][A-Z0-9]{3})(.*?)Subject(\d{3})([-0-9]+)$/);
    if (!m || !subject) continue;
    const [, code, rawTitle, maxStr, run] = m;
    // Combined Science prints ten paired-grade columns (9-9 …) that the
    // nine-column schema cannot hold; leave it to a dedicated importer.
    if (/^1SC0/.test(code)) continue;
    const combo = (lines[i + 1] ?? "").match(/^Paper\(s\)\s+(.+)$/)?.[1].trim() ?? "";
    let title = rawTitle.trim();
    if (!title) continue;
    const tier = /\(Foundation\)/i.test(title) ? "F" : /\(Higher\)/i.test(title) ? "H" : "none";
    const max = Number(maxStr);
    const vals = splitValues(run.replace(/-/g, ""), max);
    if (!vals || vals.length < 2) continue;
    const grades = vals.slice(0, -1);
    const start = tier === "F" ? 5 : 9;
    const cells = Array(9).fill("");
    grades.forEach((v, idx) => {
      const g = start - idx;
      if (g >= 1 && g <= 9) cells[9 - g] = String(v);
    });
    const key = code + "|" + tier + "|" + title + "|" + cells.join(",");
    if (seen.has(key)) continue;
    seen.add(key);
    const finalTitle = combo ? title + " (" + combo + ")" : title;
    // Only disambiguate when the same subject/title repeats without a combo.
    out.push({
      board: "Edexcel",
      subject,
      code,
      title: finalTitle,
      tier,
      series,
      max,
      cells,
      rawTitle: subjectRaw,
    });
    count++;
  }
  console.log(
    series +
      ": " +
      count +
      " rows, " +
      new Set(out.filter((r) => r.series === series).map((r) => r.subject)).size +
      " subjects",
  );
}

const bySubject = {};
for (const r of out) bySubject[r.subject] = (bySubject[r.subject] ?? 0) + 1;
console.log("subjects: " + Object.keys(bySubject).length);
console.log(JSON.stringify(bySubject));
console.log(
  "sample:\n" +
    out
      .slice(0, 3)
      .map((r) => [r.subject, r.code, r.title, r.tier, r.series, r.max, ...r.cells].join(" , "))
      .join("\n"),
);
if (process.argv.includes("--dump"))
  fs.writeFileSync(".cache/edexcel-modern.json", JSON.stringify(out));

if (WRITE) {
  const csvPath = "data/grade-boundaries-gcse.csv";
  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"));
  const header = rows[0];
  const replaced = new Set(["June 2024", "June 2025", "June 2026"]);
  const kept = rows
    .slice(1)
    .filter((r) => r.length > 5 && !(r[0] === "Edexcel" && replaced.has(r[5])));
  const added = out.map((r) =>
    toCsv([
      r.board,
      r.subject,
      r.code,
      r.title,
      r.tier,
      r.series,
      String(r.max),
      ...r.cells,
      optionFromTitle(r.title, { board: r.board, subject: r.subject }),
    ]),
  );
  fs.writeFileSync(
    csvPath,
    [toCsv(header), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n",
  );
  console.log("written: " + added.length + " Edexcel rows, " + kept.length + " other rows");
}
