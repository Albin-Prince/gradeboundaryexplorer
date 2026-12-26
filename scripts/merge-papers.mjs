// Combines the per-board paper datasets into src/data/papers.json. The file is
// imported only by a server function, so the 600 kB of links lives in the worker
// and each subject page receives just its own papers.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "scripts", ".cache");
const OUT = path.join(process.cwd(), "src", "data", "papers.json");

const merged = {};
for (const file of ["aqa-papers.json", "ocr-papers.json", "edexcel-papers.json"]) {
  const target = path.join(dir, file);
  if (!fs.existsSync(target)) continue;
  const parsed = JSON.parse(fs.readFileSync(target, "utf8"));
  for (const [board, subjects] of Object.entries(parsed)) {
    merged[board] = { ...(merged[board] ?? {}), ...subjects };
  }
  console.log("merged", file, Object.keys(parsed).join(","));
}

// Normalise legacy source keys onto the names in the GCSE catalogue. This keeps
// a fresh import and an existing cache identical.
function normaliseMerged(data) {
  const ocr = data.OCR ?? {};
  for (const [canonical, source] of [
    ["Classical Greek", "Classical Greek (J292)"],
    ["Latin", "Latin (J282)"],
  ]) {
    if (!ocr[canonical] && ocr[source]) ocr[canonical] = ocr[source];
  }
  for (const key of [
    "Classical Greek (J292F)",
    "Classical Greek (J292H)",
    "Classical Greek (J292)",
    "Latin (J282F)",
    "Latin (J282H)",
    "Latin (J282)",
  ])
    delete ocr[key];
  if (ocr["History A"])
    ocr["History A"].page =
      "https://www.ocr.org.uk/qualifications/gcse/history-a-explaining-the-modern-world-j410-from-2016/assessment/";

  const edexcel = data.Edexcel ?? {};
  for (const [canonical, source] of [
    ["Design & Technology", "Design & Technology (02 1A)"],
    ["Religious Studies A", "Religious Studies A (1A 2C 3A)"],
    ["Religious Studies A (Short Course)", "Religious Studies A (Short Course) (01 & 03)"],
    ["Religious Studies B", "Religious Studies B (1A 2C)"],
    ["Religious Studies B (Short Course)", "Religious Studies B (Short Course) (1A & 2C)"],
  ]) {
    if (!edexcel[canonical] && edexcel[source]) edexcel[canonical] = edexcel[source];
    delete edexcel[source];
  }
  if (edexcel["History A"] && edexcel["History B"] && edexcel.History) {
    const legacy = [edexcel["History A"], edexcel["History B"]].map((entry, index) =>
      entry.papers.map((series) => ({
        ...series,
        id: "2017-jun",
        label: "June 2017",
        papers: series.papers.map((paper) => ({
          ...paper,
          code: `${index === 0 ? "A" : "B"}-${paper.code}`,
          label: `History ${index === 0 ? "A" : "B"}: ${paper.label}`,
        })),
      })),
    );
    const papers = legacy.flatMap((entrySeries) => entrySeries.flatMap((series) => series.papers));
    if (papers.length > 0) {
      const merged2017 = {
        id: "2017-jun",
        label: "June 2017",
        year: 2017,
        month: "JUNE",
        papers,
      };
      const existing = edexcel.History.papers.findIndex((series) => series.id === "2017-jun");
      if (existing >= 0) edexcel.History.papers[existing] = merged2017;
      else edexcel.History.papers.push(merged2017);
    }
    delete edexcel["History A"];
    delete edexcel["History B"];
  }

  const MONTH_RANK = {
    NOVEMBER: 11,
    NOV: 11,
    OCTOBER: 10,
    OCT: 10,
    JUNE: 6,
    JUN: 6,
    MARCH: 3,
    MAR: 3,
  };
  const monthValue = (series) => {
    const value = String(series.month ?? series.label ?? "").toUpperCase();
    for (const [name, rank] of Object.entries(MONTH_RANK)) {
      if (value.startsWith(name)) return rank;
    }
    return 0;
  };
  for (const subjects of Object.values(data)) {
    for (const entry of Object.values(subjects)) {
      entry.papers.sort((a, b) => b.year - a.year || monthValue(b) - monthValue(a));
    }
  }
}

normaliseMerged(merged);

// AQA publishes some components by letter code only: 8852/CE is the centre-endorsed
// NEA, not "Paper CE". Expand the codes we know into the wording students see on
// the board's own specification page, and leave everything else untouched.
const COMPONENT_LABELS = {
  "Paper W": "Written paper",
  "Paper C": "Coursework",
  "Paper CE": "NEA (coursework)",
  "Paper NEA": "NEA (coursework)",
  "Paper X": "Externally set assignment",
  "Paper P": "Performance",
  "Paper PE": "Practical endorsement",
};

function normaliseLabel(label) {
  return COMPONENT_LABELS[label] ?? label;
}

for (const subjects of Object.values(merged)) {
  for (const subject of Object.values(subjects)) {
    for (const series of subject.papers) {
      for (const paper of series.papers) paper.label = normaliseLabel(paper.label);
    }
  }
}

let documents = 0;
for (const subjects of Object.values(merged)) {
  for (const subject of Object.values(subjects)) {
    for (const series of subject.papers) {
      for (const paper of series.papers) {
        documents +=
          Number(Boolean(paper.qp)) + Number(Boolean(paper.ms)) + Number(Boolean(paper.er));
      }
    }
  }
}

fs.writeFileSync(OUT, JSON.stringify(merged));

// A tiny map the courses directory can import without pulling in the links.
const counts = {};
for (const [board, subjects] of Object.entries(merged)) {
  for (const [subject, data] of Object.entries(subjects)) {
    const total = data.papers.reduce(
      (n, series) =>
        n +
        series.papers.reduce(
          (m, paper) =>
            m + Number(Boolean(paper.qp)) + Number(Boolean(paper.ms)) + Number(Boolean(paper.er)),
          0,
        ),
      0,
    );
    if (total > 0) counts[`${board}|${subject}`] = total;
  }
}
fs.writeFileSync(
  path.join(process.cwd(), "src", "data", "paper-counts.json"),
  JSON.stringify(counts),
);
console.log("wrote", OUT, "documents:", documents, "bytes:", fs.statSync(OUT).size);
