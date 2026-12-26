// Builds official Edexcel GCSE question-paper, mark-scheme and examiner-report
// links from the Pearson Algolia export in scripts/.cache/pearson-papers-raw.json.
//
// Pearson keeps the newest series (2025-2026) behind a signed-in portal, so only
// /content/dam/pdf/ files are imported. Those are the public copies a student can
// open without an Edexcel Online account. The dataset starts at the 2017 series,
// the first one shared with the AQA and OCR libraries.
import fs from "node:fs";
import path from "node:path";

import {
  GCSE_LANGUAGE_SPECS,
  collectGcseLanguageMaterials,
  loadSupplementalGcseRecords,
  normalizeComponent,
  pickLanguageMaterials,
} from "./apply-gcse-language-materials.mjs";

const ROOT = process.cwd();
const RAW = path.join(ROOT, "scripts", ".cache", "pearson-papers-raw.json");
const OUT = path.join(ROOT, "scripts", ".cache", "edexcel-papers.json");
const CATALOG = path.join(ROOT, "src", "data", "gcse-catalog.json");

const PAGE = "https://qualifications.pearson.com/en/qualifications/edexcel-gcses.html";
const FIRST_YEAR = 2017;

// Pearson's index still lists a few files whose public URL now returns the
// generic HTML error page. Drop them rather than sending students to a dead link.
const DEAD_URLS = new Set([
  "https://qualifications.pearson.com/content/dam/pdf/GCSE/Drama/2016/exam-materials/1DR0_03_que_20201117.pdf",
  "https://qualifications.pearson.com/content/dam/pdf/GCSE/Turkish/2018/Exam-materials/1TU0_1F_msc_20210211.pdf",
  "https://qualifications.pearson.com/content/dam/pdf/GCSE/Turkish/2018/Exam-materials/1TU0_1H_msc_20210211.pdf",
]);

// Short-course RS files carry code 3RA0 / 3RB0 and full-course files 1RA0 / 1RB0.
// Titles sometimes omit "Short Course", so the file code decides.
const isShortCourse = (record) => /(?:^|[/_-])3r[ab]0[_-]/i.test(record.url);

const ART = [
  "Art & Design: 3D Design (01 02)",
  "Art & Design: Fine Art (01 02)",
  "Art & Design: Graphic Communication (01 02)",
  "Art & Design: Photography (01 02)",
  "Art & Design: Textile Design (01 02)",
  "Art, Craft & Design (01 02)",
];

const RULES = {
  // Mathematics, English and the sciences
  "gcse15-maths": ["Mathematics (Foundation) (1F 2F 3F)"],
  "gcse15-maths-resit": ["Mathematics (Foundation) (1F 2F 3F)"],
  "gcse15-englang": ["English Language (01 02)"],
  "gcse16-englang-resit": ["English Language (01 02)"],
  "english-language-lift": ["English Language 2.0 (01 02)"],
  "gcse15-englit": ["English Literature (01 02)"],
  "gcse16-science": [
    // Combined Science (1SC0) shares the Science specification code with the
    // separate sciences; its files are named 1sc0-1bf-que and titled "Science
    // Paper 1BF". Match the file code before the separate-science titles.
    { test: (r) => /1sc0/i.test(r.url), subject: "Combined Science (1SC0)" },
    { test: (r) => /Biology\s+Paper/i.test(r.title), subject: "Biology (Foundation) (1F 2F)" },
    { test: (r) => /Chemistry\s+Paper/i.test(r.title), subject: "Chemistry (Foundation) (1F 2F)" },
    { test: (r) => /Physics\s+Paper/i.test(r.title), subject: "Physics (Foundation) (1F 2F)" },
  ],

  // Art endorsements share Pearson's Art and Design paper set (1AD0).
  "gcse16-art": ART,
  "gcse-16-art": ART,

  // Core GCSE subjects
  "gcse16-citizenshipstudies": ["Citizenship Studies (01 02)"],
  "gcse16-drama": ["Drama (01 02 03)"],
  "gcse16-geography-a": ["Geography A (01 02 03)"],
  "gcse16-geography-b": ["Geography B (01 02 03)"],
  "gcse16-history": ["History"],
  "gcse16-music": ["Music (01 02 03)"],
  "gcse17-designtechnology": ["Design & Technology"],
  "gcse17-psychology": ["Psychology (01 02)"],
  "gcse17-stat": ["Statistics (Foundation) (1F 2F)"],
  "gcse17-astronomy": ["Astronomy (01 02)"],
  "gcse17-business": ["Business (01 02)"],

  // Physical Education: 1PE0 is the full course, 3PE0 the short course.
  "gcse16-physicaleducation": [
    {
      test: (r) => r.url.toLowerCase().includes("3pe0"),
      subject: "Physical Education (Short Course) (01 & 02)",
    },
    {
      test: (r) => r.url.toLowerCase().includes("1pe0"),
      subject: "Physical Education (01 02 03 04)",
    },
  ],

  // Religious Studies: full and short courses share a specification code.
  // Use the catalogue subject names so every subject page finds its papers.
  "gcse16-rs-a": [
    { test: isShortCourse, subject: "Religious Studies A (Short Course)" },
    { test: (r) => !isShortCourse(r), subject: "Religious Studies A" },
  ],
  "gcse16-rs-b": [
    { test: isShortCourse, subject: "Religious Studies B (Short Course)" },
    { test: (r) => !isShortCourse(r), subject: "Religious Studies B" },
  ],

  // Modern languages (2016 specification, then the 2024 specification)
  "gcse-16-french": ["French (1FR0)"],
  "gcse24-french": ["French (1FR1)"],
  "gcse16-german": ["German (1GN0)"],
  "gcse24-german": ["German (1GN1)"],
  "gcse16-spanish": ["Spanish (1SP0)"],
  "gcse24-spanish": ["Spanish (1SP1)"],

  "gcse17-arabic": ["Arabic (Foundation) (1F 2F 3F 4F)"],
  "gcse17-chinese": ["Chinese (Foundation) (1F 2F 3F 4F)"],
  "gcse17-greek": ["Greek (Foundation) (1F 2F 3F 4F)"],
  "gcse17-italian": ["Italian (Foundation) (1F 2F 3F 4F)"],
  "gcse17-japanese": ["Japanese (Foundation) (1F 2F 3F 4F)"],
  "gcse17-russian": ["Russian (Foundation) (1F 2F 3F 4F)"],
  "gcse17-urdu": ["Urdu (Foundation) (1F 2F 3F 4F)"],
  "gcse18-biblical-hebrew": ["Biblical Hebrew (01 02)"],
  "gcse18-gujarati": ["Gujarati (Foundation) (1F 2F 3F 4F)"],
  "gcse18-persian": ["Persian (Foundation) (1F 2F 3F 4F)"],
  "gcse18-portuguese": ["Portuguese (Foundation) (1F 2F 3F 4F)"],
  "gcse18-turkish": ["Turkish (Foundation) (1F 2F 3F 4F)"],

  // Computer Science: 1CP2 is the current specification, 1CS0 the legacy one.
  // 1CP1 (2016) has public November 2021 papers and joins 1CP0 under the same
  // catalogue subject.
  "gcse20-computerscience": ["Computer Science (01 02)"],
  "gcse16-computerscience": ["Computer Science (01 & 02)"],
  "gcse13-comp": ["Computer Science (01 & 02)"],

  // Legacy History A/B routes were last examined in June 2017. They belong to
  // the catalogue subject "History"; the loop below tags their paper labels so
  // both route sets keep every document in one series.
  "2ha01": ["History A"],
  "2hb01": ["History B"],
};

const DOCS = {
  "question-paper": "qp",
  "mark-scheme": "ms",
  "examiner-report": "er",
};

function category(record, prefix) {
  return (record.categories ?? []).find((item) => item.startsWith(prefix));
}

function lastPart(value) {
  return value ? value.slice(value.lastIndexOf("/") + 1) : "";
}

function specs(record) {
  return (record.categories ?? [])
    .filter((item) => item.startsWith("Pearson-UK:Specification-Code/"))
    .map(lastPart)
    .filter((item) => item && !/^\d{4}$/.test(item));
}

function documentType(record) {
  const raw = (category(record, "Pearson-UK:Document-Type/") ?? "").toLowerCase();
  for (const [key, value] of Object.entries(DOCS)) {
    if (raw.endsWith("/" + key)) return value;
  }
  return null;
}

function examSeries(record) {
  const raw = lastPart(category(record, "Pearson-UK:Exam-Series/"));
  const match = raw.match(/^(January|June|November)-((?:19|20)\d{2})$/i);
  if (!match) return null;
  return {
    month: match[1].toLowerCase() === "november" ? "NOVEMBER" : "JUNE",
    monthLabel: match[1].toLowerCase() === "november" ? "November" : "June",
    year: Number(match[2]),
    id: match[2] + "-" + (match[1].toLowerCase() === "november" ? "nov" : "jun"),
  };
}

function unitLabel(record) {
  const unit = lastPart(category(record, "Pearson-UK:Unit/"));
  if (!unit) return "";
  return unit
    .replace(/-/g, " ")
    .replace(/^Paper 0+(\d)/i, "Paper $1")
    .replace(/^Paper (\d)/i, "Paper $1")
    .replace(/^Option (\d)/i, "Option $1")
    .replace(/^Unit (\d)/i, "Unit $1");
}

const DOC_TOKENS = new Set(["que", "rms", "msc", "pef"]);

/** Paper code from a Pearson file name: 1ma1-1f-que-20240516.pdf -> "1F". */
function urlPaperCode(url) {
  const file = (url.split("/").pop() ?? "")
    .toLowerCase()
    .replace(/\.pdf$/i, "")
    .replace(/_/g, "-");
  const parts = file.split("-").filter(Boolean);
  const index = parts.findIndex((part) => DOC_TOKENS.has(part));
  if (index < 1) return null;
  const code = parts[index - 1];
  return /^[a-z0-9]{1,4}$/i.test(code) ? code.toUpperCase() : null;
}

/**
 * Label from the code Pearson puts in the file name. Titles contain template
 * text, typos and wrong paper numbers, while the file code matches the paper.
 */
function labelFromCode(code, isHistory) {
  if (code === "CE") return "Whole course";
  if (code === "ALL") return "All specialisms";
  if (code === "E") return "Spoken language endorsement";
  if (/^\d{2}$/.test(code)) {
    return isHistory ? `Option ${code}` : `Paper ${Number(code)}`;
  }
  // 3RB0_2BX covers Paper 2B and 2C; the paper row uses the shorter label.
  if (/^\d[A-C]X$/.test(code)) return `Paper ${code.slice(0, 2)}`;
  if (/^\d[A-Z]$/.test(code) || /^[BP]\d$/.test(code)) return `Paper ${code}`;
  // Combined Science 1SC0 files: 1bf = Biology Paper 1 Foundation, 2ph = Physics Paper 2 Higher.
  const science = /^([12])([BCP])([FH])$/.exec(code);
  if (science) {
    const subject = { B: "Biology", C: "Chemistry", P: "Physics" }[science[2]];
    return `${subject} Paper ${science[1]} (${science[3] === "H" ? "Higher" : "Foundation"})`;
  }
  return null;
}

function cleanLabel(title, record) {
  let value = title.replace(/\s+/g, " ").trim();
  value = value.replace(
    /^(Question paper(?: GCSE \(9-1\))?(?: and source booklet)?|Exam paper|Mark scheme|Examiners?'?\s+report|Monitors' report|Chief examiner report)(?=\s|[:–-]|$)[\s:–-]*/i,
    "",
  );
  value = value
    .replace(/\s*[-–]?\s*(January|March|June|October|November|Summer)\s+\d{4}\b.*$/i, "")
    .trim();
  value = value.replace(/,.*$/, "").trim();
  value = value.replace(/\s*[-–]\s*$/, "").trim();
  value = value.replace(/^[-–]\s*/, "");
  value = value.replace(/^Short Course\s+/i, "");
  value = value.replace(/^(Biology|Chemistry|Physics)\s+(?=Paper\b)/i, "");
  value = value.replace(/^1[A-Z]\s*(?:&\s*1[A-Z])?\s*[-–]\s*/i, "");
  value = value.replace(/^Pape\b/i, "Paper");
  value = value.replace(/^Paper\s+0+(\d)/i, "Paper $1");
  value = value.replace(/^Paper\s+(\d+)-(?=\s|$)/i, "Paper $1");
  value = value.replace(/^1MU0\s*\/\s*(\d+).*$/i, (_, unit) => `Paper ${Number(unit)}`);
  value = value.replace(/^1MA1\s+(\d[A-Z]?)\b.*$/i, "Paper $1");
  value = value.replace(/^1MA1\b.*$/i, "Chief examiner report");
  value = value.replace(/^GCSE History 1HI0\s+(\d{2})$/i, "Option $1");
  value = value.replace(/\s+/g, " ").trim();
  if (!value) value = unitLabel(record);
  return value || "Whole course";
}

function subjectFor(record) {
  const rule = RULES[record.spec.toLowerCase()];
  if (!rule) return [];
  if (!Array.isArray(rule)) return rule;
  return rule
    .filter((item) => typeof item === "string" || item.test(record))
    .map((item) => (typeof item === "string" ? item : item.subject));
}

function sortPapers(a, b) {
  return a.label.localeCompare(b.label, "en-GB", { numeric: true, sensitivity: "base" });
}

/**
 * Attaches official language materials to language rows and recreates rows that
 * exist only because of a speaking-material ZIP (for example a Paper 2 row with
 * no public question-paper PDF).
 */
function attachLanguageMaterials(output, buckets) {
  const languageSubjects = new Set(Object.values(GCSE_LANGUAGE_SPECS));
  const materials = ["speaking", "audio", "transcript", "script"];
  for (const [subject, entry] of Object.entries(output.Edexcel)) {
    if (!languageSubjects.has(subject)) continue;
    for (const series of entry.papers) {
      for (const paper of series.papers) {
        const component = normalizeComponent(paper.code) ?? normalizeComponent(paper.label);
        const picked = pickLanguageMaterials(buckets, subject, series.id, component);
        for (const material of materials) {
          if (picked[material]) paper[material] = picked[material];
        }
      }
    }
    for (const key of buckets.keys()) {
      const [keySubject, seriesId, component, material] = key.split("|");
      if (keySubject !== subject || material !== "speaking") continue;
      const series = entry.papers.find((item) => item.id === seriesId);
      if (!series) continue;
      const exists = series.papers.some(
        (paper) =>
          (normalizeComponent(paper.code) ?? normalizeComponent(paper.label)) === component,
      );
      if (exists) continue;
      const picked = pickLanguageMaterials(buckets, subject, seriesId, component);
      const row = { code: component, label: component, qp: null, ms: null, er: null };
      for (const item of materials) {
        if (picked[item]) row[item] = picked[item];
      }
      series.papers.push(row);
      series.papers.sort(sortPapers);
    }
  }
}

function countLanguageMaterials(output) {
  let total = 0;
  for (const entry of Object.values(output.Edexcel ?? {})) {
    for (const series of entry.papers) {
      for (const paper of series.papers) {
        for (const material of ["speaking", "audio", "transcript", "script"]) {
          if (paper[material]) total += 1;
        }
      }
    }
  }
  return total;
}

function main() {
  if (!fs.existsSync(RAW)) {
    console.error("Missing", RAW, "- run scripts/scrape-pearson-papers.mjs first.");
    process.exit(1);
  }

  const raw = JSON.parse(fs.readFileSync(RAW, "utf8"));
  // Pearson's supplementary GCSE export holds the language ZIP/audio records
  // (speaking packs and listening recordings) that the core index can drop.
  const materialBuckets = collectGcseLanguageMaterials([
    ...raw,
    ...loadSupplementalGcseRecords(ROOT),
  ]);
  const bySubject = new Map();
  let considered = 0;
  let imported = 0;

  for (const record of raw) {
    const type = documentType(record);
    if (!type) continue;
    const series = examSeries(record);
    if (!series || series.year < FIRST_YEAR) continue;
    // The secure URL is the signed-in copy, not a public PDF.
    if (!record.url.includes("/content/dam/pdf/") || record.url.includes("/content/dam/secure/"))
      continue;
    if (DEAD_URLS.has(record.url)) continue;

    const spec = specs(record).find((item) => RULES[item.toLowerCase()]);
    if (!spec) continue;
    if (
      /programming language subset|centre guidance|skills mapping|summary of changes|version \d|notional component grade boundaries|^\s*SAMs\b|to reflect the summer \d{4} changes/i.test(
        record.title,
      )
    )
      continue;
    const paperLabel = cleanLabel(record.title, record);
    const candidate = { ...record, spec, series, paperLabel };
    const subjects = subjectFor(candidate);
    if (subjects.length === 0) continue;
    considered += 1;

    for (const rawSubject of subjects) {
      const legacyHistory = rawSubject === "History A" || rawSubject === "History B";
      const subject = legacyHistory ? "History" : rawSubject;
      const legacyTag = legacyHistory ? rawSubject.slice("History ".length) : null;
      if (!bySubject.has(subject)) bySubject.set(subject, new Map());
      const seriesMap = bySubject.get(subject);
      if (!seriesMap.has(series.id)) seriesMap.set(series.id, { series, papers: new Map() });
      const group = seriesMap.get(series.id);
      const urlCode = legacyHistory ? null : urlPaperCode(record.url);
      const urlLabel = urlCode ? labelFromCode(urlCode, rawSubject === "History") : null;
      const label = urlLabel || paperLabel || "Whole course";
      const key = legacyTag ? `History ${legacyTag}: ${label}` : label;
      const duplicate = [...group.papers.values()].some((paper) => paper[type] === record.url);
      if (duplicate) continue;
      if (!group.papers.has(key)) {
        group.papers.set(key, { code: key, label: key, qp: null, ms: null, er: null });
      }
      const paper = group.papers.get(key);
      if (!paper[type]) paper[type] = record.url;
      imported += 1;
    }
  }

  const output = { Edexcel: {} };
  for (const [subject, seriesMap] of [...bySubject.entries()].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    const series = [...seriesMap.values()]
      .map(({ series, papers }) => {
        let list = [...papers.values()].sort(sortPapers);
        // Legacy components sometimes publish the mark scheme under "Unit 1" and
        // the question paper under "Unit 1 Option 1A"; fold the former into the
        // latter so the row still opens both documents.
        for (const short of [...list]) {
          if (short.qp) continue;
          const target = list.find(
            (paper) => paper !== short && paper.qp && paper.label.startsWith(short.label + " "),
          );
          if (!target) continue;
          if (!target.ms && short.ms) target.ms = short.ms;
          if (!target.er && short.er) target.er = short.er;
          short.ms = null;
          short.er = null;
        }
        list = list.filter((paper) => paper.qp || paper.ms || paper.er);
        // A report with no paper label belongs to the series, so attach it to the
        // first paper row. The UI shows one report per series anyway.
        const whole = list.find((paper) => paper.er && /whole course/i.test(paper.label));
        if (whole) {
          const report = whole.er;
          whole.er = null;
          if (list[0] && !list[0].er) list[0].er = report;
        }
        return {
          ...series,
          label: series.monthLabel + " " + series.year,
          papers: list.filter((paper) => paper.qp || paper.ms || paper.er),
        };
      })
      .sort(
        (a, b) =>
          b.year - a.year || (b.month === "NOVEMBER" ? 11 : 6) - (a.month === "NOVEMBER" ? 11 : 6),
      );

    if (series.length === 0) continue;
    for (const entry of series) {
      const used = new Map();
      for (const paper of entry.papers) {
        let code = paper.code;
        const count = (used.get(code) ?? 0) + 1;
        used.set(code, count);
        if (count > 1) code = code + "-" + count;
        paper.code = code;
      }
    }
    output.Edexcel[subject] = { page: PAGE, papers: series };
  }

  attachLanguageMaterials(output, materialBuckets);

  fs.writeFileSync(OUT, JSON.stringify(output));
  const subjects = Object.keys(output.Edexcel);
  const documents = Object.values(output.Edexcel).reduce(
    (total, entry) =>
      total +
      entry.papers.reduce(
        (sum, series) =>
          sum +
          series.papers.reduce(
            (n, paper) =>
              n + Number(Boolean(paper.qp)) + Number(Boolean(paper.ms)) + Number(Boolean(paper.er)),
            0,
          ),
        0,
      ),
    0,
  );

  const catalog = JSON.parse(fs.readFileSync(CATALOG, "utf8"));
  const edexcel = catalog.boards.find((board) => board.name === "Edexcel")?.subjects ?? [];
  const missing = edexcel.filter((subject) => !output.Edexcel[subject]);
  console.log("considered", considered, "imported", imported);
  console.log(
    "wrote",
    OUT,
    "subjects",
    subjects.length,
    "documents",
    documents,
    "language materials",
    countLanguageMaterials(output),
    "bytes",
    fs.statSync(OUT).size,
  );
  if (missing.length) console.log("subjects without papers:", missing.join(" | "));
}

main();
