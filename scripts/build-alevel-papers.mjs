// Builds the A-Level paper library from the three official board scrapes.
// Output is one JSON file per board/subject so the client only fetches the
// subject a student opened, plus a small index used by the hub and sitemap.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CACHE = path.join(ROOT, "scripts", ".cache");
const OUT = path.join(ROOT, "public", "data", "a-level");
const INDEX = path.join(ROOT, "src", "data", "a-level-papers-index.json");

const read = (name) => JSON.parse(fs.readFileSync(path.join(CACHE, name), "utf8"));
const aqa = read("aqa-alevel-raw.json");
const ocr = read("ocr-alevel-raw.json");
const pearson = read("pearson-alevel-all.json");

const MONTHS = { JAN: "January", JUN: "June", NOV: "November", MAR: "March", OCT: "October" };
const MONTH_ORDER = { January: 1, March: 3, June: 6, October: 10, November: 11 };

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const AQA_SUBJECT = {
  7702: "English Language",
  7707: "English Language and Literature",
  7712: "English Literature A",
  7717: "English Literature B",
  7357: "Mathematics",
  7367: "Further Mathematics",
  7672: "Modern Hebrew",
  7677: "Biblical Hebrew",
  7201: "Art & Design",
  7202: "Art & Design",
  7203: "Art & Design",
  7204: "Art & Design",
  7205: "Art & Design",
  7206: "Art & Design",
};

const AQA_SPEC_LABEL = {
  7201: "Art, Craft and Design",
  7202: "Fine Art",
  7203: "Graphic Communication",
  7204: "Textile Design",
  7205: "Three-Dimensional Design",
  7206: "Photography",
  7552: "Design and Technology",
  7562: "Design and Technology: Product Design",
  7132: "Business",
  7138: "Business (Applied)",
  7357: "Mathematics",
  7367: "Further Mathematics",
};

const PEARSON_SUBJECT = {
  "Applied-Art-and-Design": "Applied Art and Design",
  "Applied-Business": "Applied Business",
  "Applied-ICT": "Applied ICT",
  "Art-and-Design": "Art & Design",
  "Business-Studies": "Business",
  "Drama-and-Theatre": "Drama and Theatre",
  "Drama-and-Theatre-Studies": "Drama and Theatre Studies",
  "Design-and-Technology-Product-Design": "Design and Technology: Product Design",
  "Economics-B": "Economics B",
  "Economics-and-Business": "Economics and Business",
  "English-Language-and-Literature": "English Language and Literature",
  "Food-Technology": "Food Technology",
  "General-Studies": "General Studies",
  "Global-Development": "Global Development",
  "Government-and-Politics": "Government and Politics",
  "Health-and-Social-Care": "Health and Social Care",
  "History-of-Art": "History of Art",
  "Leisure-Studies": "Leisure Studies",
  "Music-Technology": "Music Technology",
  "Performing-Arts": "Performing Arts",
  "Physical-Education": "Physical Education",
  "Product-Design": "Product Design",
  "Religious-Studies": "Religious Studies",
  "Travel-and-Tourism": "Travel and Tourism",
};

const PEARSON_SPEC_SUBJECT = {
  "9fm0": "Further Mathematics",
  "9ma0": "Mathematics",
  "9st0": "Statistics",
  "9el0": "English Language",
  "9et0": "English Literature",
  "9en0": "English Language and Literature",
  // Algolia files 9DT0 and 9EB0 papers under two subject names each, which
  // splits them across two pages. Keep each specification on one page.
  "9dt0": "Product Design",
  "9eb0": "Economics B",
};

function titleCase(value) {
  return value
    .split("-")
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
    .join(" ");
}

function ocrALevelCodes(url) {
  const codes = [...new Set((url.match(/h\d{3}/gi) ?? []).map((code) => code.toUpperCase()))];
  return new Set(codes.slice(Math.floor(codes.length / 2)));
}

function seriesFromId(id, fallbackLabel) {
  const raw = String(id).trim();
  const m =
    raw.match(/(\d{4})[-_]([A-Za-z]+)/) ||
    raw.match(/([A-Za-z]+)[-_](\d{4})/) ||
    raw.match(/^(\d{2})([A-Z]{3})$/);
  if (!m) return null;
  let year;
  let monthRaw;
  if (/^\d{4}$/.test(m[1])) {
    year = Number(m[1]);
    monthRaw = m[2];
  } else if (/^\d{2}$/.test(m[1])) {
    year = 2000 + Number(m[1]);
    monthRaw = m[2];
  } else {
    year = Number(m[2]);
    monthRaw = m[1];
  }
  const monthKey = monthRaw.slice(0, 3).toUpperCase();
  const month = MONTHS[monthKey] ?? titleCase(monthRaw.toLowerCase());
  return {
    id: `${year}-${month.toLowerCase()}`,
    year,
    month,
    label: `${month} ${year}`,
  };
}

const isGenericLabel = (value) => /^\s*(paper|unit)?\s*$/i.test(String(value ?? ""));

function addPaper(store, row) {
  const series = row.series;
  if (!series) return;
  const spec = String(row.spec || "default").toLowerCase();
  const paperCode = String(row.paperCode || "1");
  const key = `${spec}|${paperCode}`;
  const seriesKey = series.id;
  const entry = store.seriesMap.get(seriesKey) ?? { ...series, papers: new Map() };
  store.seriesMap.set(seriesKey, entry);
  const paper = entry.papers.get(key) ?? {
    code: paperCode,
    label: row.paperLabel || `Paper ${paperCode}`,
    spec,
    qp: null,
    ms: null,
    er: null,
  };
  // OCR sometimes lists a generic "Paper" examiner report before the question
  // paper; keep the specific name, and the first copy of each document.
  if (isGenericLabel(paper.label) && !isGenericLabel(row.paperLabel)) {
    paper.label = row.paperLabel;
  }
  if (!paper[row.kind]) paper[row.kind] = row.url;
  entry.papers.set(key, paper);
  store.specLabels.set(spec, row.specLabel || `Specification ${spec}`);
}

function emptyStore(board, subject, page) {
  return { board, subject, page, seriesMap: new Map(), specLabels: new Map() };
}

function finishStore(store) {
  const specs = [...store.specLabels.entries()]
    .map(([code, label]) => ({ code, label }))
    .sort((a, b) => a.label.localeCompare(b.label));
  const series = [...store.seriesMap.values()]
    .map((entry) => ({
      id: entry.id,
      label: entry.label,
      year: entry.year,
      month: entry.month,
      papers: [...entry.papers.values()]
        // Keep material-only rows too; apply-alevel-language-materials.mjs
        // fills audio/transcript/speaking/script after the core build.
        .filter(
          (paper) =>
            paper.qp ||
            paper.ms ||
            paper.er ||
            paper.audio ||
            paper.transcript ||
            paper.speaking ||
            paper.script,
        )
        .sort(
          (a, b) =>
            String(a.spec).localeCompare(String(b.spec), undefined, { numeric: true }) ||
            String(a.code).localeCompare(String(b.code), undefined, { numeric: true }),
        ),
    }))
    .filter((entry) => entry.papers.length > 0)
    .sort((a, b) => b.year - a.year || (MONTH_ORDER[b.month] ?? 0) - (MONTH_ORDER[a.month] ?? 0));
  if (series.length === 0) return null;
  const documents = series.reduce(
    (total, entry) =>
      total +
      entry.papers.reduce(
        (count, paper) => count + Boolean(paper.qp) + Boolean(paper.ms) + Boolean(paper.er),
        0,
      ),
    0,
  );
  return {
    board: store.board,
    subject: store.subject,
    page: store.page,
    specs,
    series,
    counts: {
      series: series.length,
      papers: series.reduce((n, s) => n + s.papers.length, 0),
      documents,
    },
  };
}

const subjects = new Map();
function storeFor(board, subject, page) {
  const key = `${board}|${subject}`;
  const existing = subjects.get(key);
  if (existing) {
    if (!existing.page && page) existing.page = page;
    return existing;
  }
  const store = emptyStore(board, subject, page);
  subjects.set(key, store);
  return store;
}

// AQA -----------------------------------------------------------------------
// MQP files are modified large-print copies. CR (clean copy) and BK are the
// normal published question paper / mark scheme.
const AQA_MODIFIED_VARIANT = /(?:^|-)(?:MQP\d|BRAILLE|LARGE)/i;
for (const [specCode, spec] of Object.entries(aqa)) {
  const subject = AQA_SUBJECT[specCode] || spec.subject;
  const store = storeFor("AQA", subject, spec.page);
  for (const row of spec.papers) {
    if (row.variant && AQA_MODIFIED_VARIANT.test(row.variant)) continue;
    const series = seriesFromId(row.series);
    if (!series) continue;
    const code = row.paper === "overall" ? "overall" : String(row.paper);
    const paperLabel = code === "overall" ? "Overall" : `Paper ${code}`;
    addPaper(store, {
      spec: specCode,
      specLabel: AQA_SPEC_LABEL[specCode] || `Specification ${specCode}`,
      series,
      paperCode: code,
      paperLabel,
      kind: row.docType === "QP" ? "qp" : row.docType === "MS" ? "ms" : "er",
      url: row.url,
    });
  }
  // AQA A-Level Computer Science 7517 sometimes publishes the Paper 1
  // examiner report as 1AE (its set of on-screen language options), while the
  // paper itself is listed as Paper 1. Attach that report to Paper 1 rather
  // than leaving a report-only pseudo-paper.
  if (specCode === "7517") {
    const parentCode = `7517|1`;
    for (const entry of store.seriesMap.values()) {
      const extra = entry.papers.get("7517|1AE");
      const parent = entry.papers.get(parentCode);
      if (!extra?.er || !parent) continue;
      if (!parent.er) parent.er = extra.er;
      entry.papers.delete("7517|1AE");
    }
  }
}

// OCR -----------------------------------------------------------------------

// Errata, corrections, advance notices and supporting booklets are extra
// copies of a paper, never the paper itself.
const OCR_VARIANT =
  /\b(?:erratum|post[- ]exam[- ]correction|advance notice(?: article)?|resource booklet|formulae? (?:sheet|booklet)|map|insert|modified|source booklet|case study|data booklet|answer booklet|transcript|large print|braille|extracts?|prescribed|anthology|set text|teacher instructions|teacher notes|notice to centres|marking instructions)\b/i;

function ocrPaper(row) {
  const rawLabel = String(row.paper ?? "")
    .replace(/\s+/g, " ")
    .trim();
  let label = rawLabel;
  // Legacy units print the unit code in the name: "Unit F791/01 - Global tectonics".
  const unit = rawLabel.match(/^Unit\s+[A-Z]{0,2}\d{3,4}(?:\/(\d{2}))?\s*[-–]\s*(.+)$/i);
  if (unit) label = unit[2];
  label =
    label.replace(/\s*[-–]\s*(January|March|June|October|November)(?:\s+\d{4})?\s*$/i, "").trim() ||
    rawLabel;
  let code = String(row.code ?? "").trim();
  if (!/^\d{2}$/.test(code) && code !== "overall") {
    // Legacy OCR units put the paper name (or nothing) in the code column.
    // Each legacy unit is one paper, so keep its QP, MS and ER on one row.
    const printed = rawLabel.match(/\/\s*(\d{2})\b/) ?? String(row.spec ?? "").match(/-(\d{2})$/);
    code = printed ? printed[1] : "01";
  }
  return { code, label };
}

function ocrSpec(row, aLevel) {
  const raw = String(row.spec ?? "").trim();
  const match = raw.match(/^H(0*)(\d{3,4})/i);
  if (!match) {
    // Current OCR A-level Maths/History tables use Y-codes for units and
    // options (Y420, Y421-01, Y100). Legacy specifications use old numeric or
    // F-codes (4755, 4721, F791) and must not be mixed into the current page.
    const current = raw.match(/^(Y\d{3})(?:-\d{2})?$/i);
    return current ? current[1].toLowerCase() : null;
  }
  // OCR tags some A-level mark schemes with a variant code: H0410 for Film
  // Studies and H420A / H432A / H557A in the sciences.
  const code = ("H" + match[2].replace(/^0+(?=\d{3}$)/, "")).toUpperCase();
  if (aLevel.has(code)) return code.toLowerCase();
  // H405 (Design and Technology: Fashion and Textiles) is A-level but missing
  // from the page URL. AS codes start with H0, H1 or H2.
  if (/^H[456]/.test(code)) return code.toLowerCase();
  return null;
}

for (const spec of Object.values(ocr)) {
  const subject = spec.subject;
  if (!subject || /^AS and A Level$/i.test(subject)) continue;
  // New-spec pages (from 2026 or 2027) can appear first with no rows yet.
  // Keep the page that actually lists the rows as the subject's archive link.
  const store = storeFor("OCR", subject, spec.rows.length ? spec.page : null);
  const aLevel = ocrALevelCodes(spec.page);
  // A few rows lose their paper name in the OCR table ("Paper"). Reuse the
  // name that the same unit has in other series on the same page.
  const namesByUnit = new Map();
  for (const row of spec.rows) {
    if (OCR_VARIANT.test(String(row.paper ?? ""))) continue;
    const paper = ocrPaper(row);
    if (isGenericLabel(paper.label)) continue;
    const unitKey = `${ocrSpec(row, aLevel)}|${paper.code}`;
    if (!namesByUnit.has(unitKey)) namesByUnit.set(unitKey, paper.label);
  }
  for (const row of spec.rows) {
    // OCR keeps AS and A-Level in separate tabs, but old AS units can still
    // appear inside the A-Level resource list. Keep numeric legacy units and
    // only the H-codes that belong to the A-Level specification.
    const specCode = ocrSpec(row, aLevel);
    if (!specCode) continue;
    if (OCR_VARIANT.test(String(row.paper ?? ""))) continue;
    const series = seriesFromId(row.seriesId, row.seriesLabel);
    if (!series || series.year < 2017) continue;
    const paper = ocrPaper(row);
    if (isGenericLabel(paper.label)) {
      paper.label = namesByUnit.get(`${specCode}|${paper.code}`) ?? paper.label;
    }
    addPaper(store, {
      spec: specCode,
      specLabel: `Specification ${specCode.toUpperCase()}`,
      series,
      paperCode: paper.code,
      paperLabel: paper.label,
      kind: row.kind,
      // OCR's CDN keeps a stale 406 error for some upper-case /Images/ URLs.
      // The lower-case path always returns the PDF.
      url: row.url.replace("://www.ocr.org.uk/Images/", "://www.ocr.org.uk/images/"),
    });
  }
}

// OCR publishes H446/03-04 Programming project (NEA) moderator reports as
// report-only rows. The assessment feed only tags them by series, so attach
// the four confirmed official PDFs explicitly. No QP or MS exists for the NEA.
const OCR_CS_NEA_REPORTS = [
  ["2025-june", "https://www.ocr.org.uk/Images/752068-moderators-report.pdf"],
  ["2024-june", "https://www.ocr.org.uk/Images/726389-moderators-report.pdf"],
  ["2023-june", "https://www.ocr.org.uk/Images/703603-moderators-report.pdf"],
  ["2022-june", "https://www.ocr.org.uk/Images/688024-moderators-report.pdf"],
];
const ocrComputerScienceStore = subjects.get("OCR|Computer Science");
if (ocrComputerScienceStore) {
  for (const [seriesId, url] of OCR_CS_NEA_REPORTS) {
    addPaper(ocrComputerScienceStore, {
      spec: "h446",
      specLabel: "Specification H446",
      series: seriesFromId(seriesId),
      paperCode: "03/04",
      paperLabel: "Programming project (NEA) — Moderators report",
      kind: "er",
      url,
    });
  }
}

// OCR tags a few June 2024 question papers as January 2024 while listing their
// mark schemes and examiner reports under June 2024 (for example H433/02 and
// H408/23). Move the question paper onto the June row so each paper keeps its
// three documents together.
for (const store of subjects.values()) {
  if (store.board !== "OCR") continue;
  const january = store.seriesMap.get("2024-january");
  const june = store.seriesMap.get("2024-june");
  if (!january || !june) continue;
  for (const [key, paper] of [...january.papers]) {
    const target = june.papers.get(key);
    if (!target) continue;
    if (paper.qp && !target.qp && (target.ms || target.er)) {
      target.qp = paper.qp;
      paper.qp = null;
    }
    if (!paper.qp && !paper.ms && !paper.er) january.papers.delete(key);
  }
  if (january.papers.size === 0) store.seriesMap.delete("2024-january");
}

// Pearson -------------------------------------------------------------------
// Pearson often lists two copies of one document: an old upper-case file name
// and a newer lower-case one, a question paper plus its answer booklet or
// transcript, or several versions of a mark scheme. Pick the copy that is the
// real exam document, preferring newer versions.
function pearsonScore(hit, kind) {
  const title = String(hit.title ?? "");
  const file = decodeURIComponent(hit.url.split("/").pop());
  const text = `${title} ${file}`;
  let score = 0;
  if (kind === "qp") {
    if (/answer booklet|transcript/i.test(title)) score -= 10;
    if (/candidate/i.test(text) || /[-_]CV(?:[-_.]|$)/.test(file)) score += 3;
    if (/teacher|examiner booklet/i.test(text) || /[-_]TV(?:[-_.]|$)/.test(file)) score -= 2;
  }
  const version = file.match(/(?:[-_ ]v|_V)(\d+)(?:[-_.]|$)/i);
  if (version) score += Math.min(Number(version[1]), 9);
  return score;
}

function pearsonBetter(candidate, best, kind, paperCode) {
  const scoreDiff = pearsonScore(candidate, kind) - pearsonScore(best, kind);
  if (scoreDiff !== 0) return scoreDiff;
  const fileName = (hit) => decodeURIComponent(hit.url.split("/").pop());
  // Prefer the file whose code is exactly this paper (9HI0_04_, not 9HI0_04T_).
  const exactCode = new RegExp(`9[a-z0-9]{3}[-_]${paperCode}(?![a-z0-9])`, "i");
  if (exactCode.test(fileName(candidate)) !== exactCode.test(fileName(best))) {
    return exactCode.test(fileName(candidate)) ? 1 : -1;
  }
  // A dated file name such as 9CN0_02_que_20190611.pdf is the clean copy.
  const dated = (hit) => /\d{8}\.pdf$/i.test(hit.url);
  if (dated(candidate) !== dated(best)) return dated(candidate) ? 1 : -1;
  // Newer Pearson file names use lower case with hyphens.
  const lower = (hit) => {
    const name = fileName(hit);
    return /[a-z]/.test(name) && !/[A-Z]/.test(name);
  };
  if (lower(candidate) !== lower(best)) return lower(candidate) ? 1 : -1;
  return candidate.url.localeCompare(best.url);
}

// Most Pearson files name the specification and paper (9MA0_01_que). A few
// current specifications (the al15-..al18- ones) use other shapes: 9MU01-02,
// 9FR003, 9AD0 02, 9ad0-2, 9bi0-e, or leave the code to the Unit category
// (Paper-2) or the title ("Paper 1").
const isCurrentSpecTag = (c) => /^Pearson-UK:Specification-Code\/al1[5-8]-/i.test(c);
const specByTag = new Map();
for (const hit of pearson) {
  if (!/\.pdf$/i.test(hit.url)) continue;
  const fileName = decodeURIComponent(hit.url.split("/").pop() ?? "");
  const fileCode = fileName.match(/(9[a-z]{2}0)[-_ ](\d{2}|\d[a-z])(?=[-_. ])/i);
  if (!fileCode) continue;
  for (const c of hit.category ?? []) {
    if (isCurrentSpecTag(c)) {
      specByTag.set(c.split("/").pop().toLowerCase(), fileCode[1].toLowerCase());
    }
  }
}

// Edexcel publishes A-Level speaking materials as teacher/candidate booklets
// (PDF in 2019, ZIP in 2023-2025). They are the Paper 3 question-paper
// resource; Pearson tags the 2023-2025 files as Booklet or Exam-support, not
// Question-paper, so the normal document-type filter used to drop them.
function isPearsonSpeakingMaterial(hit) {
  if (/\/secure\//i.test(hit.url)) return false;
  const cats = hit.category ?? [];
  const title = String(hit.title ?? "");
  const file = decodeURIComponent(hit.url.split("/").pop() ?? "");
  if (/\b8[a-z]{2}0\b/i.test(file) || /\(8[a-z]{2}0/i.test(title)) return false;
  if (!cats.some((c) => c.startsWith("Pearson-UK:Unit/Paper-3"))) return false;
  return /speaking materials|teacher\/examiner booklet|teacher and candidate booklet|speaking-materials/i.test(
    `${title} ${file}`,
  );
}

function pearsonCode(hit, cats, fileName) {
  const fileCode = fileName.match(/(9[a-z0-9]{3})[-_](\d{2}|\d[a-z])(?=[-_. ])/i);
  if (fileCode) {
    const spec = fileCode[1].toLowerCase();
    // Legacy Edexcel specifications use numeric codes such as 9374 or 9712.
    // The A-level library covers the current codes only (9MA0, 9FM0, ...).
    if (!/^9[a-z]{2}\d$/.test(spec)) return null;
    return { spec, paperCode: fileCode[2].toUpperCase() };
  }
  const tags = cats.filter(isCurrentSpecTag).map((c) => c.split("/").pop().toLowerCase());
  if (!tags.length) return null;
  // AS-level documents share the al15-..al18- tags. They name an 8XXX code
  // or an AS paper, so trust a file only when it names a 9XXX specification
  // or its title says A Level.
  const fileSpec = fileName.match(/(9[a-z]{2}0)/i)?.[1].toLowerCase();
  const speaking = isPearsonSpeakingMaterial(hit);
  if (!fileSpec && !/\bA[\s-]?Level\b/i.test(String(hit.title ?? "")) && !speaking) return null;
  const spec = fileSpec ?? tags.map((tag) => specByTag.get(tag)).find(Boolean);
  if (!spec) return null;
  const unit = cats.find((c) => c.startsWith("Pearson-UK:Unit/"))?.split("/")[1] ?? "";
  const title = String(hit.title ?? "");
  const pad = (value) => (value ? value.padStart(2, "0") : undefined);
  const code =
    fileName.match(/(?:9[a-z]{2}0\d?)[-_ ](\d{2}|\d[a-z]|[a-z])(?=[-_. ])/i)?.[1] ??
    pad(fileName.match(/9[a-z]{2}0[-_](\d)(?=[-_. ])/i)?.[1]) ??
    fileName.match(/9[a-z]{2}0(\d{2})(?=[-_. ])/i)?.[1] ??
    pad(unit.match(/^(?:Paper|Option)-(\d{1,2})$/i)?.[1]) ??
    pad(title.match(/\bPaper\s+(\d{1,2})\b/i)?.[1]) ??
    title.match(/9[a-z]{2}0\s*\/\s*(\d{2})/i)?.[1];
  if (!code) return null;
  return { spec, paperCode: code.toUpperCase() };
}

const pearsonGroups = new Map();
for (const hit of pearson) {
  const speaking = isPearsonSpeakingMaterial(hit);
  if (!/\.pdf$/i.test(hit.url) && !speaking) continue;
  // Pearson keeps some newer examiner reports behind a teacher sign-in.
  // A 401 is not a useful past-paper link for a student, so leave it out.
  if (/\/secure\//i.test(hit.url)) continue;
  const cats = hit.category ?? [];
  const type = cats.find((c) => c.startsWith("Pearson-UK:Document-Type/"))?.split("/")[1] ?? "";
  const title = String(hit.title ?? "");
  // A few Pearson records use capitals: "Examiner-Report", "Mark-Scheme".
  // Two current-spec records have no Document-Type; their titles start with
  // the document kind.
  const kindOf = (value) =>
    /^question-paper$/i.test(value)
      ? "qp"
      : /^mark-scheme$/i.test(value)
        ? "ms"
        : /^examiner-report$/i.test(value)
          ? "er"
          : null;
  let kind = type
    ? kindOf(type)
    : /^question paper\b/i.test(title)
      ? "qp"
      : /^mark scheme\b/i.test(title)
        ? "ms"
        : /^examiner report\b/i.test(title)
          ? "er"
          : null;
  if (speaking) kind = "qp";
  if (!kind) continue;
  // "Question paper and source booklet" is the real question paper for some
  // Business papers; a standalone source booklet is not.
  const excluded =
    /modified|large print|braille|insert|pre-release|data file|exemplar|specimen/i.test(title) ||
    (/source booklet/i.test(title) && !/question paper/i.test(title));
  if (excluded) continue;
  const fileName = decodeURIComponent(hit.url.split("/").pop());
  const code = pearsonCode(hit, cats, fileName);
  if (!code) continue;
  const { spec } = code;
  let { paperCode } = code;
  // Some files add a letter to the paper code. Keep a letter code only when
  // the title, unit or full code names it: "Paper 3A", "Option 1A",
  // "9FM0-3A". In MFL, 3A and 3B are the teacher-examined and
  // visiting-examiner copies of Paper 3, so they belong to Paper 3. A
  // single-letter code such as E (endorsement) is not an option.
  if (/^\d[A-Z]$/.test(paperCode)) {
    const unit = cats.find((c) => c.startsWith("Pearson-UK:Unit/"))?.split("/")[1] ?? "";
    if (
      /^9(?:fr|gn|sp)0$/.test(spec) &&
      /^3[AB]$/.test(paperCode) &&
      /\bpaper\s*3\b/i.test(title)
    ) {
      paperCode = "03";
    } else {
      const named = new RegExp(`\\b(?:paper|option)[- ]?${paperCode}\\b`, "i");
      const coded = new RegExp(`\\b${spec}[-_]${paperCode}(?![a-z0-9])`, "i");
      if (!named.test(`${title} ${unit}`) && !coded.test(title)) continue;
    }
  }
  const seriesCat = cats.find((c) => c.startsWith("Pearson-UK:Exam-Series/"))?.split("/")[1];
  if (!seriesCat) continue;
  if (!seriesFromId(seriesCat)) continue;
  const key = [spec, paperCode, seriesCat, kind].join("|");
  if (!pearsonGroups.has(key)) pearsonGroups.set(key, { kind, hits: [], paperCode, spec });
  pearsonGroups.get(key).hits.push(hit);
}

const pearsonPapers = new Map();
for (const { kind, hits, paperCode, spec } of pearsonGroups.values()) {
  const hit = hits.reduce((best, item) =>
    pearsonBetter(item, best, kind, paperCode) > 0 ? item : best,
  );
  const cats = hit.category ?? [];
  // Music Technology files for Paper 4 were named 9mt0-41-* until 2025, when
  // its mark scheme and examiner report switched to 9mt0-04-*.
  const code = spec === "9mt0" && paperCode === "41" ? "04" : paperCode;
  const seriesCat = cats.find((c) => c.startsWith("Pearson-UK:Exam-Series/"))?.split("/")[1];
  const key = [spec, code, seriesCat].join("|");
  if (!pearsonPapers.has(key)) {
    pearsonPapers.set(key, { spec, paperCode: code, seriesCat, kinds: {} });
  }
  pearsonPapers.get(key).kinds[kind] = hit;
}

// Paper names for one specification and paper code should read the same in
// every series; one report may use an odd title such as "Paper 3B".
const pearsonNames = new Map();
for (const entry of pearsonPapers.values()) {
  const hits = Object.values(entry.kinds);
  const titles = hits.map((hit) => String(hit.title ?? "")).join(" ");
  const units = hits
    .map(
      (hit) =>
        (hit.category ?? []).find((c) => c.startsWith("Pearson-UK:Unit/"))?.split("/")[1] ?? "",
    )
    .join(" ");
  const clean = (value) => value.replace(/^0+(?=\d)/, "");
  const fromTitle = [...titles.matchAll(/\bPaper\s+(\d+[A-Z]?)\b/gi)].map((m) => clean(m[1]));
  const fromUnit = [...units.matchAll(/\bPaper[- ](\d+[A-Z]?)\b/gi)].map((m) => clean(m[1]));
  const fromOption = [...`${titles} ${units}`.matchAll(/\bOption[- ](\d+[A-Z]?)\b/gi)].map((m) =>
    clean(m[1]),
  );
  const code = entry.paperCode.toUpperCase();
  // A letter code must match exactly: Paper 4F is not Paper 4.
  const matches = (value) =>
    /[A-Z]/.test(code)
      ? value.toUpperCase() === code
      : value.replace(/[A-Z]+$/i, "") === String(Number(code));
  const matching = [...fromTitle, ...fromUnit].filter(matches);
  const codeKey = `${entry.spec}|${entry.paperCode}`;
  const names = pearsonNames.get(codeKey) ?? {
    titles: [],
    matching: [],
    options: [],
    unitFirst: [],
    titleFirst: [],
  };
  pearsonNames.set(codeKey, names);
  names.titles.push(titles);
  for (const value of matching) if (!names.matching.includes(value)) names.matching.push(value);
  if (!names.options.length) {
    const option = fromOption.find(matches);
    if (option) names.options.push(option);
  }
  for (const value of fromUnit) if (!names.unitFirst.includes(value)) names.unitFirst.push(value);
  for (const value of fromTitle)
    if (!names.titleFirst.includes(value)) names.titleFirst.push(value);
}

function pearsonPaperLabel({ spec, paperCode }) {
  const names = pearsonNames.get(`${spec}|${paperCode}`);
  // "9bi0-e-pef-*": the practical endorsement of the science A levels.
  if (paperCode === "E") return "Practical endorsement";
  if (spec === "9ma0" && (paperCode === "31" || paperCode === "32")) {
    const qualifier = names.titles
      .join(" ")
      .match(
        /9[A-Z0-9]{3}-\d{2}\s+(?:A|AS) Level\s+(.+?)\s+-\s+(?:January|March|June|October|November)/i,
      )?.[1];
    return `Paper 3 — ${qualifier ?? (paperCode === "31" ? "Statistics" : "Mechanics")}`;
  }
  // History lists its papers as options: 1A, 2H, 30.
  if (names.options.length) return `Option ${names.options[0]}`;
  // Prefer the plain "Paper 3" form; one report may be titled "Paper 3B".
  const plain = names.matching.find((value) => /^\d+$/.test(value));
  const paper = plain ?? names.matching[0];
  if (paper) {
    // Further Mathematics names its option papers: 9FM0 3B is Further Statistics 1.
    if (/[A-Z]$/i.test(paper)) {
      const name = names.titles
        .map(
          (title) =>
            title.match(
              /9[A-Z0-9]{3}-\d[A-Z]\s+(?:A|AS) Level\s+(.+?)\s+-\s+(?:January|March|June|October|November)/i,
            )?.[1],
        )
        .find((value) => value && !/^(paper|option)\b/i.test(value));
      if (name) return `Paper ${paper} — ${name}`;
    }
    return `Paper ${paper}`;
  }
  return `Paper ${names.unitFirst[0] ?? names.titleFirst[0] ?? (Number(paperCode) || paperCode)}`;
}

for (const entry of pearsonPapers.values()) {
  const { spec, paperCode, seriesCat, kinds } = entry;
  const series = seriesFromId(seriesCat);
  const first = Object.values(kinds)[0];
  const subjectRaw = (first.category ?? [])
    .find((c) => c.startsWith("Pearson-UK:Qualification-Subject/"))
    ?.split("/")[1];
  if (!subjectRaw) continue;
  const subject =
    PEARSON_SPEC_SUBJECT[spec] || PEARSON_SUBJECT[subjectRaw] || titleCase(subjectRaw);
  const paperLabel = pearsonPaperLabel(entry);
  const store = storeFor(
    "Edexcel",
    subject,
    "https://qualifications.pearson.com/en/support/support-topics/results-certification/grade-boundaries.html",
  );
  for (const [kind, hit] of Object.entries(kinds)) {
    const url = hit.url.startsWith("http")
      ? hit.url
      : `https://qualifications.pearson.com${hit.url}`;
    addPaper(store, {
      spec,
      specLabel: `Specification ${spec.toUpperCase()}`,
      series,
      paperCode,
      paperLabel,
      kind,
      url,
    });
  }
}

// Write ---------------------------------------------------------------------
fs.rmSync(OUT, { recursive: true, force: true });
const index = { boards: {} };
for (const [board, boardName] of [
  ["AQA", "AQA"],
  ["Edexcel", "Edexcel"],
  ["OCR", "OCR"],
]) {
  index.boards[boardName] = { name: boardName, subjects: [] };
}

let written = 0;
for (const store of subjects.values()) {
  const data = finishStore(store);
  if (!data) continue;
  const slug = slugify(data.subject);
  const dir = path.join(OUT, slugify(data.board));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${slug}.json`), JSON.stringify(data));
  index.boards[data.board].subjects.push({
    name: data.subject,
    slug,
    count: data.counts.documents,
    series: data.counts.series,
    papers: data.counts.papers,
    specs: data.specs.length,
  });
  written += 1;
}

for (const board of Object.values(index.boards)) {
  board.subjects.sort((a, b) => a.name.localeCompare(b.name));
}
fs.writeFileSync(INDEX, JSON.stringify(index, null, 2));
console.log("wrote", written, "subject pages and", INDEX);

// Attach official A-Level language materials and refresh the counts/index for
// those language subjects. The script is deterministic and idempotent.
const languageMaterials = path.join(ROOT, "scripts", "apply-alevel-language-materials.mjs");
if (fs.existsSync(languageMaterials)) {
  execFileSync(process.execPath, [languageMaterials], { cwd: ROOT, stdio: "inherit" });
}

const finalIndex = JSON.parse(fs.readFileSync(INDEX, "utf8"));
for (const [board, value] of Object.entries(finalIndex.boards)) {
  console.log(
    board,
    value.subjects.length,
    "subjects",
    value.subjects.reduce((n, s) => n + s.count, 0),
    "documents",
  );
}
