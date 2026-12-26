// Groups the raw OCR rows into board/subject/series/papers and writes the OCR
// half of the papers dataset. Spec codes map onto our subject keys; tiered
// specifications get one subject entry per tier, plus an "all" entry that keeps
// both tiers when the grade table has a single row.
import fs from "node:fs";
import path from "node:path";

const RAW = path.join(process.cwd(), "scripts", ".cache", "ocr-papers-raw.json");
const OUT = path.join(process.cwd(), "scripts", ".cache", "ocr-papers.json");

const MAP = {
  J198: { only: "Ancient History" },
  J247: { f: "Biology A (Gateway Science) (J247F)", h: "Biology A (Gateway Science) (J247H)" },
  J257: {
    f: "Biology B (Twenty First Century Science) (J257F)",
    h: "Biology B (Twenty First Century Science) (J257H)",
  },
  J248: { f: "Chemistry A (Gateway Science) (J248F)", h: "Chemistry A (Gateway Science) (J248H)" },
  J258: {
    f: "Chemistry B (Twenty First Century Science) (J258F)",
    h: "Chemistry B (Twenty First Century Science) (J258H)",
  },
  J249: { f: "Physics A (Gateway Science) (J249F)", h: "Physics A (Gateway Science) (J249H)" },
  // Combined Science is a double award: both tiers stay in one subject page
  // and the tier is written into each paper label ("Paper 1 (Foundation)").
  J250: { all: "Combined Science A (Gateway Science) (J250)" },
  J260: { all: "Combined Science B (Twenty First Century Science) (J260)" },
  J259: {
    f: "Physics B (Twenty First Century Science) (J259F)",
    h: "Physics B (Twenty First Century Science) (J259H)",
  },
  J270: { only: "Citizenship Studies" },
  J199: { only: "Classical Civilisation" },
  // Untiered GCSEs use the catalogue subject name directly; the raw page
  // occasionally repeats the same component rows, so do not create F/H copies.
  J292: { only: "Classical Greek" },
  J276: { only: "Computer Science (J276)" },
  J277: { only: "Computer Science (J277)" },
  J310: { only: "Design & Technology" },
  J316: { only: "Drama" },
  J205: { only: "Economics" },
  J351: { only: "English Language" },
  J352: { only: "English Literature" },
  J309: { only: "Food Preparation & Nutrition" },
  J383: { only: "Geography A (Geographical Themes)" },
  J384: { only: "Geography B (Geography for Enquiring Minds)" },
  J410: { only: "History A" },
  J411: { only: "History B" },
  J282: { only: "Latin" },
  J560: { f: "Mathematics (J560F)", h: "Mathematics (J560H)" },
  J200: { only: "Media Studies" },
  J536: { only: "Music" },
  J587: { only: "Physical Education" },
  J203: { only: "Psychology" },
  J625: { only: "Religious Studies" },
  J125: { only: "Religious Studies" },
  J204: { only: "Business" },
};

// Same-year series sort newest first: November is later than June.
const MONTH_ORDER = { NOVEMBER: 0, OCTOBER: 1, JUNE: 2, MARCH: 3 };
const PAGE_OVERRIDES = {
  "History A":
    "https://www.ocr.org.uk/qualifications/gcse/history-a-explaining-the-modern-world-j410-from-2016/assessment/",
};

const raw = JSON.parse(fs.readFileSync(RAW, "utf8"));
const subjects = {};

function ensureSubject(name) {
  if (!subjects[name]) subjects[name] = { page: "", papers: new Map() };
  return subjects[name];
}

// OCR labels the same paper differently on its question paper, mark scheme and
// examiner report rows (case, dashes, typos), so rows are grouped by unit
// code: every mark scheme and examiner report belongs to the unit's main
// question paper. A question paper whose label is not a close match to the
// main label is a separate document (formulae sheet, resource booklet, errata).
function normaliseLabel(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function editDistance(a, b) {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
}

function samePaperLabel(a, b) {
  const left = normaliseLabel(a);
  const right = normaliseLabel(b);
  return 1 - editDistance(left, right) / Math.max(left.length, right.length, 1) >= 0.9;
}

function addRow(name, page, row, unit, label = row.paper) {
  const entry = ensureSubject(name);
  if (!entry.page) entry.page = page;
  if (!entry.papers.has(row.seriesId)) {
    entry.papers.set(row.seriesId, {
      id: row.seriesId,
      label: row.seriesLabel,
      year: row.year,
      month: row.month,
      papers: new Map(),
    });
  }
  const series = entry.papers.get(row.seriesId);
  const parts = unit.split("/");
  // A whole-qualification report (J560) has no component and only a generic
  // "Paper" label in the OCR table. It is the overall examiner report.
  const overall = parts.length !== 2 && /^\s*(paper)?\s*$/i.test(String(label ?? ""));
  const rowLabel = overall ? "Overall" : label;
  const code = parts[1] ?? (overall ? "overall" : unit);
  // A shared report covers several components (J411/11/12/13), so its own
  // label is its identity. Single-component rows key on the unit code.
  const mainKey = "unit:" + unit;
  let key;
  if (parts.length !== 2) {
    key = "label:" + normaliseLabel(rowLabel);
  } else {
    const main = series.papers.get(mainKey);
    key =
      main && row.kind === "qp" && !samePaperLabel(label, main.label)
        ? "label:" + normaliseLabel(label)
        : mainKey;
  }
  if (!series.papers.has(key)) {
    series.papers.set(key, { code, label: rowLabel });
  }
  const paper = series.papers.get(key);
  if (!paper[row.kind]) paper[row.kind] = row.url;
}

for (const [slug, page] of Object.entries(raw)) {
  // Pages such as religious-studies-j625-j125-from-2016 cover two specifications.
  const slugSpecs = (slug.match(/j\d{3}/gi) ?? []).map((code) => code.toUpperCase());
  const pageSpec = slugSpecs[0] ?? null;

  for (const row of page.rows) {
    // OCR's CDN keeps a stale 406 error for some upper-case /Images/ URLs.
    // The lower-case path always returns the PDF.
    if (row.url)
      row.url = row.url.replace("://www.ocr.org.uk/Images/", "://www.ocr.org.uk/images/");
    // Inserts and modified-format copies are not the paper itself.
    if (/\binsert\b|modified/i.test(row.paper)) continue;
    if (!row.unit) continue;
    // OCR writes Combined Science question-paper units with a dash (J250-01)
    // and mark schemes with a slash (J250/01); one spelling keeps them paired.
    let unit = row.unit.trim().replace(/^([A-Z]\d{3})-(\d{1,2})$/i, "$1/$2");
    let spec = unit.split("/")[0].toUpperCase();
    if (!MAP[spec]) continue;
    // OCR misfiles a few shared reports under a different specification code
    // (the History B page lists "J410/13/16/19"); trust the page's own code
    // when the row's code does not belong to the page at all. Legacy pre-2016
    // unit codes (A171, A172, A173, A181 on the J260 page) are not retagged.
    if (pageSpec && /^J\d{3}$/i.test(spec) && !slugSpecs.includes(spec) && MAP[pageSpec]) {
      const slash = unit.indexOf("/");
      spec = pageSpec;
      unit = pageSpec + (slash === -1 ? "" : unit.slice(slash));
    }
    const mapping = MAP[spec];

    if (mapping.only) {
      addRow(mapping.only, page.page, row, unit);
      continue;
    }
    // Untiered pages (Latin, Classical Greek) share the same components across
    // both tiers, so the papers belong to each tier entry as well as the summary.
    if (row.tier === "Foundation" && mapping.f) addRow(mapping.f, page.page, row, unit);
    else if (row.tier === "Higher" && mapping.h) addRow(mapping.h, page.page, row, unit);
    else if (!row.tier) {
      if (mapping.f) addRow(mapping.f, page.page, row, unit);
      if (mapping.h) addRow(mapping.h, page.page, row, unit);
    }
    if (mapping.all) {
      const tierLabel = row.tier ? ` (${row.tier})` : "";
      const label = `${row.paper}${tierLabel}`.replace(
        /\bcombined science\b/gi,
        "Combined Science",
      );
      addRow(mapping.all, page.page, row, unit, label);
    }
  }
}

const out = { OCR: {} };
let documents = 0;

// Sort subjects so the output does not depend on the order the scraper's
// parallel workers finished their pages.
for (const name of Object.keys(subjects).sort()) {
  const entry = subjects[name];
  const series = [...entry.papers.values()]
    .map((row) => ({
      ...row,
      papers: [...row.papers.values()]
        .map((paper) => ({
          code: paper.code,
          label: paper.label,
          qp: paper.qp ?? null,
          ms: paper.ms ?? null,
          er: paper.er ?? null,
        }))
        .filter((paper) => paper.qp || paper.ms || paper.er)
        .sort((a, b) => a.code.localeCompare(b.code, undefined, { numeric: true })),
    }))
    .filter((row) => row.papers.length > 0)
    .sort((a, b) => b.year - a.year || (MONTH_ORDER[a.month] ?? 9) - (MONTH_ORDER[b.month] ?? 9));

  if (series.length === 0) continue;
  documents += series.reduce(
    (n, row) =>
      n + row.papers.reduce((m, p) => m + Boolean(p.qp) + Boolean(p.ms) + Boolean(p.er), 0),
    0,
  );
  out.OCR[name] = { page: PAGE_OVERRIDES[name] ?? entry.page, papers: series };
}

fs.writeFileSync(OUT, JSON.stringify(out));
console.log("OCR subjects:", Object.keys(out.OCR).length, "documents:", documents);
console.log("bytes:", fs.statSync(OUT).size);
