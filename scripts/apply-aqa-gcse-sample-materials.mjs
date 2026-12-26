// Adds the official AQA sample-set listening materials for the current GCSE
// French (8652), German (8662) and Spanish (8692) specifications.
//
// These specifications were first examined in June 2026. AQA publishes only
// sample assessment materials on its public assessment-resources pages (no June
// 2026 written papers yet), so each subject gets a "Sample set 1" series row
// with the Foundation and Higher Paper 1 Listening question paper, mark scheme,
// MP3 sound file and transcript. Every URL below was verified against
// aqa.org.uk / filestore.aqa.org.uk on 26 December 2026. No link is invented.
//
// The script also removes the old "no paper row" material exceptions for these
// six listening links, removes the three subjects from the missing-subject
// lists and adds the narrow examiner-report exception for the sample rows.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAPERS_FILE = path.join(ROOT, "src/data/papers.json");
const PAPER_EXCEPTIONS_FILE = path.join(ROOT, "src/data/paper-exceptions.json");
const MISSING_RESOURCES_FILE = path.join(ROOT, "src/data/missing-paper-resources.json");
const MATERIAL_EXCEPTIONS_FILE = path.join(ROOT, "src/data/materials-exceptions-gcse.json");

const TOPIC =
  "Identity and culture; Local, national, international and global areas of interest; Current and future study and employment";

const AQA_FILES = "https://www.aqa.org.uk/files";
const SAMPLE_SUBJECTS = [
  {
    subject: "French (8652)",
    spec: "8652",
    dir: "french",
    page: "https://www.aqa.org.uk/subjects/french/gcse/french-8652/assessment-resources",
    audio: {
      F: `${AQA_FILES}/resources.french.AQA-8652LF-SSF_MP3/fd1e7b5a845bcec9ff4b0da7baa9d539957a4782.mp3`,
      H: `${AQA_FILES}/resources.french.AQA-8652LH-SSF_MP3/3f45c781ea4cba8e218f2cc9d2bad93e1d866e35.mp3`,
    },
    transcript: {
      F: `${AQA_FILES}/resources.french.AQA-8652LF-STR_PDF/45ad1d3c0b8cee3c99cc6b491b9011600ef2c2b8.pdf`,
      H: `${AQA_FILES}/resources.french.AQA-8652LH-STR_PDF/577bf038cab56cf0525d80ff2328e04818e302ae.pdf`,
    },
  },
  {
    subject: "German (8662)",
    spec: "8662",
    dir: "german",
    page: "https://www.aqa.org.uk/subjects/german/gcse/german-8662/assessment-resources",
    audio: {
      F: `${AQA_FILES}/resources.german.AQA-8662LF-SSF_MP3/7f104cd012a8d8a2414e0e2da06c230cfef6d1df.mp3`,
      H: `${AQA_FILES}/resources.german.AQA-8662LH-SSF_MP3/700d82276226364ecfd296a1ae2b1b3fad0c71ab.mp3`,
    },
    transcript: {
      F: `${AQA_FILES}/resources.german.AQA-8662LF-STR_PDF/6795b1c5a135844e209ee3f568187d72014ff6d9.pdf`,
      H: `${AQA_FILES}/resources.german.AQA-8662LH-STR_PDF/a76baeb5497c15621071303b08e4877896305953.pdf`,
    },
  },
  {
    subject: "Spanish (8692)",
    spec: "8692",
    dir: "spanish",
    page: "https://www.aqa.org.uk/subjects/spanish/gcse/spanish-8692/assessment-resources",
    audio: {
      F: `${AQA_FILES}/resources.spanish.AQA-8692LF-SSF_MP3/1abdb1c112c1597e4d3fe90f255a815f8f009c3a.mp3`,
      H: `${AQA_FILES}/resources.spanish.AQA-8692LH-SSF_MP3/408fcb3c19fda32f2fd6c32a7f60b417ec8b3415.mp3`,
    },
    transcript: {
      F: `${AQA_FILES}/resources.spanish.AQA-8692LF-STR_PDF/eebf9cde3c7b90faa75ba870a83baf83fae7b940.pdf`,
      H: `${AQA_FILES}/resources.spanish.AQA-8692LH-STR_PDF/ddd863c4600363c6dc09b92e8eb0ba98ba554279.pdf`,
    },
  },
];

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJson(file, value, pretty = true) {
  fs.writeFileSync(file, pretty ? JSON.stringify(value, null, 2) + "\n" : JSON.stringify(value));
}

function sampleSeries(item) {
  return {
    id: "sample-set-1",
    label: "Sample set 1",
    year: 2026,
    month: "JUN",
    papers: ["F", "H"].map((tier) => {
      const code = `L${tier}`;
      return {
        code,
        label: `Paper 1${tier} Listening (Sample set 1)`,
        qp: `https://filestore.aqa.org.uk/resources/${item.dir}/AQA-${item.spec}${code}-SQP.PDF`,
        ms: `https://filestore.aqa.org.uk/resources/${item.dir}/AQA-${item.spec}${code}-SMS.PDF`,
        er: null,
        audio: item.audio[tier],
        transcript: item.transcript[tier],
        topic: TOPIC,
      };
    }),
  };
}

function applyPapers() {
  const papers = readJson(PAPERS_FILE);
  papers.AQA = papers.AQA ?? {};
  for (const item of SAMPLE_SUBJECTS) {
    const existing = papers.AQA[item.subject] ?? { spec: item.spec, page: item.page, papers: [] };
    const others = (existing.papers ?? []).filter((series) => series.id !== "sample-set-1");
    existing.spec = item.spec;
    existing.page = item.page;
    existing.papers = [...others, sampleSeries(item)];
    papers.AQA[item.subject] = existing;
  }
  writeJson(PAPERS_FILE, papers, false);
}

function applyMaterialExceptions() {
  const subjects = new Set(SAMPLE_SUBJECTS.map((item) => item.subject));
  const list = readJson(MATERIAL_EXCEPTIONS_FILE).filter(
    (entry) =>
      !(
        subjects.has(entry.subject) &&
        (entry.material === "audio" || entry.material === "transcript")
      ),
  );
  for (const entry of list) {
    if (!subjects.has(entry.subject)) continue;
    if (entry.material === "speaking" || entry.material === "script") {
      entry.note = `Sample set 1 listening audio (MP3) and transcripts are linked on this site. AQA publishes speaking sample materials as PDFs and does not publish a public speaking materials ZIP or teacher script for this specification, so no ${entry.material === "speaking" ? "speaking materials (ZIP)" : "teacher script"} link is attached.`;
    }
  }
  writeJson(MATERIAL_EXCEPTIONS_FILE, list);
}

function applyPaperExceptions() {
  const exceptions = readJson(PAPER_EXCEPTIONS_FILE);
  const subjects = new Set(SAMPLE_SUBJECTS.map((item) => item.subject));
  exceptions.missingSubjects = (exceptions.missingSubjects ?? []).filter(
    (item) => !(item.board === "AQA" && subjects.has(item.subject)),
  );
  exceptions.paperRules = exceptions.paperRules ?? [];
  for (const item of SAMPLE_SUBJECTS) {
    const id = `aqa-gcse-sample-er-${item.spec}`;
    const rule = {
      id,
      level: "GCSE",
      board: "AQA",
      subject: `^${item.subject.replace(/[()]/g, (m) => "\\" + m)}$`,
      series: "^Sample set 1$",
      code: "^L[FH]$",
      docs: ["er"],
      reason: "not published by the board",
      note: "AQA publishes sample question papers and mark schemes for Paper 1 Listening, but no examiner report is published for sample assessment materials.",
    };
    const index = exceptions.paperRules.findIndex((entry) => entry.id === id);
    if (index >= 0) exceptions.paperRules[index] = rule;
    else exceptions.paperRules.push(rule);
  }
  writeJson(PAPER_EXCEPTIONS_FILE, exceptions);

  const resources = readJson(MISSING_RESOURCES_FILE);
  for (const item of SAMPLE_SUBJECTS) {
    delete resources.AQA?.[item.subject];
  }
  writeJson(MISSING_RESOURCES_FILE, resources);
}

applyPapers();
applyMaterialExceptions();
applyPaperExceptions();
console.log(
  `AQA GCSE sample materials applied for ${SAMPLE_SUBJECTS.map((item) => item.subject).join(", ")}.`,
);
