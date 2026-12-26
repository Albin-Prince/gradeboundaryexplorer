// Turns the raw AQA scrape into the papers dataset the site reads:
// board -> subject -> series -> papers, each with question paper, mark scheme and
// examiner report links on AQA's own file store.
import fs from "node:fs";
import path from "node:path";

import { attachAqaLanguageMaterials } from "./apply-gcse-language-materials.mjs";

const RAW = path.join(process.cwd(), "scripts", ".cache", "aqa-papers-raw.json");
const OUT = path.join(process.cwd(), "scripts", ".cache", "aqa-papers.json");

// AQA four-digit specification code -> our GCSE subject name.
const SUBJECTS = {
  8035: "Geography",
  8061: "Religious Studies (Short Course)",
  8062: "Religious Studies A",
  8063: "Religious Studies B",
  8100: "Citizenship Studies",
  8132: "Business",
  8136: "Economics",
  8145: "History",
  8182: "Psychology",
  8192: "Sociology",
  8201: "Art & Design (Art Craft & Design)",
  8202: "Art & Design (Fine Art)",
  8203: "Art & Design (Graphic Comm)",
  8204: "Art & Design (Textiles Design)",
  8205: "Art & Design (3D Design)",
  8206: "Art & Design (Photography)",
  8236: "Dance",
  8261: "Drama",
  8271: "Music",
  8300: "Mathematics",
  8382: "Statistics",
  8461: "Biology",
  8462: "Chemistry",
  8463: "Physics",
  8464: "Combined Science: Trilogy",
  8465: "Combined Science: Synergy",
  8525: "Computer Science (8525)",
  8552: "Design & Technology",
  8572: "Media Studies",
  8582: "Physical Education",
  8585: "Food Preparation & Nutrition",
  8633: "Italian",
  8638: "Bengali",
  8648: "Urdu",
  8652: "French (8652)",
  8658: "French (8658)",
  8662: "German (8662)",
  8668: "German (8668)",
  8673: "Chinese (Spoken Mandarin)",
  8678: "Modern Hebrew",
  8683: "Panjabi",
  8688: "Polish",
  8692: "Spanish (8692)",
  8698: "Spanish (8698)",
  8700: "English Language",
  8702: "English Literature",
  8852: "Engineering",
};

const SCIENCES = { B: "Biology", C: "Chemistry", P: "Physics" };
const SKILLS = { L: "Listening", R: "Reading", S: "Speaking", W: "Writing" };
const MFL_SPECS = new Set([
  "8633",
  "8638",
  "8648",
  "8652",
  "8658",
  "8662",
  "8668",
  "8673",
  "8678",
  "8683",
  "8688",
  "8692",
  "8698",
]);
const MFL_LEGACY_SKILL = { 1: "L", 2: "S", 3: "R", 4: "W" };

// AQA's language pages use both 1F/1H style codes and LF/LH style codes for
// the same papers (for example 86332F is Speaking Foundation, like SF).
// Normalise to the skill-letter form so the copies merge into one paper.
function normalisePaperCode(spec, code) {
  if (!MFL_SPECS.has(spec)) return code;
  const m = /^([1-4])([FH])$/.exec(code);
  return m ? `${MFL_LEGACY_SKILL[m[1]]}${m[2]}` : code;
}

function paperLabel(code) {
  // Art & Design examiner reports cover the whole qualification.
  if (/^overall$/i.test(code)) return "Overall";
  let m = /^(\d)([FH])$/.exec(code);
  if (m) return `Paper ${m[1]} (${m[2] === "H" ? "Higher" : "Foundation"})`;
  m = /^([BCP])(\d)([FH])$/.exec(code);
  if (m) return `${SCIENCES[m[1]]} Paper ${m[2]} (${m[3] === "H" ? "Higher" : "Foundation"})`;
  m = /^([LRSW])([FH])$/.exec(code);
  if (m) return `${SKILLS[m[1]]} (${m[2] === "H" ? "Higher" : "Foundation"})`;
  // Religious Studies numbers its sections, e.g. 8062 paper code "11" = paper 1.1.
  m = /^(\d)(\d)$/.exec(code);
  if (m) return `Paper ${m[1]}.${m[2]}`;
  m = /^(\d+)$/.exec(code);
  if (m) return `Paper ${m[1]}`;
  return `Paper ${code}`;
}

const MONTHS = { JUN: "June", NOV: "November" };
const MONTH_ORDER = { NOV: 0, OCT: 1, JUN: 2, MAR: 3 };
// MQP files are modified large-print copies. CR (clean copy) and BK are the
// normal published question paper / mark scheme.
const MODIFIED_VARIANT = /(?:^|-)(?:MQP\d|BRAILLE|LARGE)/i;

const raw = JSON.parse(fs.readFileSync(RAW, "utf8"));
const out = { AQA: {} };
let docCount = 0;

for (const [spec, entry] of Object.entries(raw)) {
  const subject = SUBJECTS[spec];
  if (!subject) continue;

  // series id -> paper code -> { qp, ms, er }
  const bySeries = new Map();
  for (const row of entry.papers) {
    if (row.variant && MODIFIED_VARIANT.test(row.variant)) continue;
    const year = "20" + row.series.slice(0, 2);
    const month = row.series.slice(2);
    const id = `${year}-${month.toLowerCase()}`;
    if (!bySeries.has(id)) bySeries.set(id, { year: Number(year), month, papers: new Map() });
    const series = bySeries.get(id);
    const paperCode = normalisePaperCode(spec, row.paper);
    if (!series.papers.has(paperCode)) series.papers.set(paperCode, {});
    const slot = series.papers.get(paperCode);
    // AQA names examiner reports "WRE" (written report) in the file name.
    const key =
      row.docType === "QP"
        ? "qp"
        : row.docType === "MS"
          ? "ms"
          : row.docType === "ER" || row.docType === "WRE"
            ? "er"
            : null;
    if (key && !slot[key]) slot[key] = row.url;
  }

  // Some AQA GCSE papers use a letter code in the file name (W = written
  // paper) while the examiner report uses the component number (1). Merge
  // those documents onto the written-paper row; for Food Preparation the
  // coursework report is component 2, so label that row as NEA.
  if (spec === "8552" || spec === "8585") {
    for (const series of bySeries.values()) {
      const written = series.papers.get("W");
      const report1 = series.papers.get("1");
      if (written && report1) {
        for (const key of ["qp", "ms", "er"]) {
          if (!written[key] && report1[key]) written[key] = report1[key];
        }
        series.papers.delete("1");
      }
      if (spec === "8585") {
        const nea = series.papers.get("2");
        if (nea) {
          series.papers.set("NEA", nea);
          series.papers.delete("2");
        }
      }
    }
  }

  // AQA History publishes one examiner report per section (1A, 1B, 2A, 2B),
  // while each question paper and mark scheme is an option inside the section
  // (1AA-1AD, 1BA-1BE, 2AA-2AC, 2BA-2BD). Attach the section report to every
  // option row and remove the report-only pseudo-paper. Two 2025 question
  // papers are also misnamed without the option letter (81451B is option 1BB,
  // 81452A is option 2BA); put them on the right option row.
  if (spec === "8145") {
    for (const series of bySeries.values()) {
      for (const [from, to] of [
        ["1B", "1BB"],
        ["2A", "2BA"],
      ]) {
        const source = series.papers.get(from);
        if (!source?.qp) continue;
        const target = series.papers.get(to) ?? {};
        if (!target.qp) {
          target.qp = source.qp;
          delete source.qp;
        }
        series.papers.set(to, target);
      }
      for (const [code, docs] of [...series.papers.entries()]) {
        if (!/^[12][AB]$/.test(code) || !docs.er) continue;
        const options = [...series.papers.entries()].filter(
          ([option]) => option !== code && new RegExp(`^${code}[A-E]$`).test(option),
        );
        if (options.length === 0) continue;
        for (const [, option] of options) {
          if (!option.er) option.er = docs.er;
        }
        if (!docs.qp && !docs.ms) series.papers.delete(code);
      }
    }
  }

  // Computer Science 8525 Paper 1 has one question paper per programming
  // language (1A C#, 1B Python, 1C VB.Net) but one shared mark scheme (1) and
  // one shared examiner report (1 or 1ABC). Give every language paper the
  // shared documents and drop the empty parent row.
  if (spec === "8525") {
    for (const series of bySeries.values()) {
      const parent = series.papers.get("1") ?? {};
      const combined = series.papers.get("1ABC") ?? {};
      const shared = { ms: parent.ms || combined.ms, er: parent.er || combined.er };
      const options = [...series.papers.entries()].filter(
        ([code, docs]) => /^1[A-C]$/.test(code) && Boolean(docs.qp),
      );
      if (options.length === 0) continue;
      for (const [, option] of options) {
        if (!option.ms && shared.ms) option.ms = shared.ms;
        if (!option.er && shared.er) option.er = shared.er;
      }
      for (const code of ["1", "1ABC"]) {
        const row = series.papers.get(code);
        if (row && !row.qp) series.papers.delete(code);
      }
    }
  }

  const series = [...bySeries.entries()]
    .map(([id, value]) => ({
      id,
      label: `${MONTHS[value.month] ?? value.month} ${value.year}`,
      year: value.year,
      month: value.month,
      papers: [...value.papers.entries()]
        .map(([code, docs]) => ({
          code,
          label: paperLabel(code),
          qp: docs.qp ?? null,
          ms: docs.ms ?? null,
          er: docs.er ?? null,
        }))
        .filter((paper) => paper.qp || paper.ms || paper.er)
        .sort((a, b) => a.code.localeCompare(b.code)),
    }))
    .filter((seriesRow) => seriesRow.papers.length > 0)
    .sort((a, b) => b.year - a.year || (MONTH_ORDER[a.month] ?? 9) - (MONTH_ORDER[b.month] ?? 9));

  if (series.length === 0) continue;
  docCount += series.reduce(
    (n, row) =>
      n + row.papers.reduce((m, p) => m + Boolean(p.qp) + Boolean(p.ms) + Boolean(p.er), 0),
    0,
  );

  out.AQA[subject] = {
    spec,
    page: entry.page,
    papers: series,
  };
}

// Attach AQA's public listening MP3s and transcripts to the language rows so a
// rebuild from the raw scrape keeps them (the PDF-only scraper omits them).
const languageMaterials = attachAqaLanguageMaterials(out);
fs.writeFileSync(OUT, JSON.stringify(out));
const subjects = Object.keys(out.AQA).length;
console.log("subjects:", subjects, "documents:", docCount);
console.log(
  "language materials:",
  "audio",
  languageMaterials.audio,
  "transcript",
  languageMaterials.transcript,
);
console.log("bytes:", fs.statSync(OUT).size);
console.log(
  "missing subjects:",
  Object.values(SUBJECTS)
    .filter((name) => !out.AQA[name])
    .join(", ") || "none",
);
