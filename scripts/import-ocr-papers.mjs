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
  J259: {
    f: "Physics B (Twenty First Century Science) (J259F)",
    h: "Physics B (Twenty First Century Science) (J259H)",
  },
  J270: { only: "Citizenship Studies" },
  J199: { only: "Classical Civilisation" },
  J292: { f: "Classical Greek (J292F)", h: "Classical Greek (J292H)", all: "Classical Greek (J292)" },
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
  J282: { f: "Latin (J282F)", h: "Latin (J282H)", all: "Latin (J282)" },
  J560: { f: "Mathematics (J560F)", h: "Mathematics (J560H)" },
  J200: { only: "Media Studies" },
  J536: { only: "Music" },
  J587: { only: "Physical Education" },
  J203: { only: "Psychology" },
  J625: { only: "Religious Studies" },
  J125: { only: "Religious Studies" },
  J204: { only: "Business" },
};

const MONTH_ORDER = { JUNE: 0, NOVEMBER: 1, MARCH: 2, OCTOBER: 3 };

const raw = JSON.parse(fs.readFileSync(RAW, "utf8"));
const subjects = {};

function ensureSubject(name) {
  if (!subjects[name]) subjects[name] = { page: "", papers: new Map() };
  return subjects[name];
}

function addSubject(name, page, row, paperLabel) {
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
  const key = paperLabel;
  if (!series.papers.has(key)) {
    series.papers.set(key, { code: row.unit ? row.unit.split("/")[1] ?? key : key, label: paperLabel });
  }
  const paper = series.papers.get(key);
  if (!paper[row.kind]) paper[row.kind] = row.url;
}

for (const [slug, page] of Object.entries(raw)) {
  for (const row of page.rows) {
    // Inserts and modified-format copies are not the paper itself.
    if (/\binsert\b|modified/i.test(row.paper)) continue;
    const spec = row.unit ? row.unit.split("/")[0] : null;
    const mapping = spec ? MAP[spec] : null;
    if (!mapping) continue;

    if (mapping.only) {
      addSubject(mapping.only, page.page, row, row.paper);
      continue;
    }
    // Untiered pages (Latin, Classical Greek) share the same components across
    // both tiers, so the papers belong to each tier entry as well as the summary.
    if (row.tier === "Foundation" && mapping.f) addSubject(mapping.f, page.page, row, row.paper);
    else if (row.tier === "Higher" && mapping.h) addSubject(mapping.h, page.page, row, row.paper);
    else if (!row.tier) {
      if (mapping.f) addSubject(mapping.f, page.page, row, row.paper);
      if (mapping.h) addSubject(mapping.h, page.page, row, row.paper);
    }
    if (mapping.all) {
      const tierLabel = row.tier ? ` (${row.tier})` : "";
      addSubject(mapping.all, page.page, row, `${row.paper}${tierLabel}`);
    }
  }
}

const out = { OCR: {} };
let documents = 0;

for (const [name, entry] of Object.entries(subjects)) {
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
    .sort(
      (a, b) =>
        b.year - a.year || (MONTH_ORDER[a.month] ?? 9) - (MONTH_ORDER[b.month] ?? 9),
    );

  if (series.length === 0) continue;
  documents += series.reduce(
    (n, row) => n + row.papers.reduce((m, p) => m + Boolean(p.qp) + Boolean(p.ms) + Boolean(p.er), 0),
    0,
  );
  out.OCR[name] = { page: entry.page, papers: series };
}

fs.writeFileSync(OUT, JSON.stringify(out));
console.log("OCR subjects:", Object.keys(out.OCR).length, "documents:", documents);
console.log("bytes:", fs.statSync(OUT).size);
