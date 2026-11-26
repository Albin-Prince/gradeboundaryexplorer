// Builds the A-Level paper library from the three official board scrapes.
// Output is one JSON file per board/subject so the client only fetches the
// subject a student opened, plus a small index used by the hub and sitemap.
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
  7702: "English Literature A",
  7707: "English Language",
  7712: "English Language and Literature",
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
  paper[row.kind] = row.url;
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
        .filter((paper) => paper.qp || paper.ms || paper.er)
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
for (const [specCode, spec] of Object.entries(aqa)) {
  const subject = AQA_SUBJECT[specCode] || spec.subject;
  const store = storeFor("AQA", subject, spec.page);
  for (const row of spec.papers) {
    if (row.variant) continue;
    const series = seriesFromId(row.series);
    if (!series) continue;
    const code = row.paper === "overall" ? "overall" : String(row.paper);
    const paperLabel =
      code === "overall"
        ? "Overall"
        : /^\d+[A-Z]?$/i.test(code)
          ? `Paper ${code}`
          : `Paper ${code}`;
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
}

// OCR -----------------------------------------------------------------------
for (const spec of Object.values(ocr)) {
  const subject = spec.subject;
  if (!subject || /^AS and A Level$/i.test(subject)) continue;
  const store = storeFor("OCR", subject, spec.page);
  const aLevel = ocrALevelCodes(spec.page);
  for (const row of spec.rows) {
    // OCR keeps AS and A-Level in separate tabs, but old AS units can still
    // appear inside the A-Level resource list. Keep numeric legacy units and
    // only the H-codes that belong to the A-Level specification.
    if (/^H\d{3}$/i.test(row.spec) && !aLevel.has(row.spec.toUpperCase())) continue;
    const series = seriesFromId(row.seriesId, row.seriesLabel);
    if (!series) continue;
    addPaper(store, {
      spec: row.spec || "default",
      specLabel: row.spec ? `Specification ${row.spec}` : "Specification",
      series,
      paperCode: row.code || row.paper,
      paperLabel: row.paper,
      kind: row.kind,
      url: row.url,
    });
  }
}

// Pearson -------------------------------------------------------------------
for (const hit of pearson) {
  if (!/\.pdf$/i.test(hit.url)) continue;
  // Pearson keeps some newer examiner reports behind a teacher sign-in.
  // A 401 is not a useful past-paper link for a student, so leave it out.
  if (/\/secure\//i.test(hit.url)) continue;
  const cats = hit.category ?? [];
  const type = cats.find((c) => c.startsWith("Pearson-UK:Document-Type/"))?.split("/")[1] ?? "";
  const kind =
    type === "Question-paper"
      ? "qp"
      : type === "Mark-scheme"
        ? "ms"
        : type === "Examiner-report"
          ? "er"
          : null;
  if (!kind) continue;
  if (
    /modified|large print|braille|insert|source booklet|pre-release|data file|exemplar|specimen/i.test(
      hit.title,
    )
  )
    continue;
  const fileCode = hit.url.match(/(9[a-z0-9]{3})[-_](\d{2})/i);
  if (!fileCode) continue;
  const spec = fileCode[1].toLowerCase();
  const paperCode = fileCode[2];
  const seriesCat = cats.find((c) => c.startsWith("Pearson-UK:Exam-Series/"))?.split("/")[1];
  if (!seriesCat) continue;
  const series = seriesFromId(seriesCat);
  if (!series) continue;
  const subjectRaw = cats
    .find((c) => c.startsWith("Pearson-UK:Qualification-Subject/"))
    ?.split("/")[1];
  if (!subjectRaw) continue;
  const subject =
    PEARSON_SPEC_SUBJECT[spec] || PEARSON_SUBJECT[subjectRaw] || titleCase(subjectRaw);
  const unit = cats.find((c) => c.startsWith("Pearson-UK:Unit/"))?.split("/")[1];
  const qualifier = hit.title.match(
    /9[A-Z0-9]{3}-\d{2}\s+(?:A|AS) Level\s+(.+?)\s+-\s+(?:January|March|June|October|November)/i,
  )?.[1];
  const paperLabel =
    paperCode === "31" || paperCode === "32"
      ? `Paper 3 — ${qualifier ?? (paperCode === "31" ? "Statistics" : "Mechanics")}`
      : unit && /paper/i.test(unit)
        ? unit.replace(/-/g, " ")
        : `Paper ${Number(paperCode) || paperCode}`;
  const store = storeFor(
    "Edexcel",
    subject,
    "https://qualifications.pearson.com/en/support/support-topics/results-certification/grade-boundaries.html",
  );
  const url = hit.url.startsWith("http") ? hit.url : `https://qualifications.pearson.com${hit.url}`;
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
for (const [board, value] of Object.entries(index.boards)) {
  console.log(
    board,
    value.subjects.length,
    "subjects",
    value.subjects.reduce((n, s) => n + s.count, 0),
    "documents",
  );
}
