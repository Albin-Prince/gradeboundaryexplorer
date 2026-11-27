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

// AQA publishes some components by letter code only: 8852/CE is the centre-endorsed
// NEA, not "Paper CE". Expand the codes we know into the wording students see on
// the board's own specification page, and leave everything else untouched.
const COMPONENT_LABELS = {
  "Paper W": "Written paper",
  "Paper C": "Coursework",
  "Paper CE": "NEA (coursework)",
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
