#!/usr/bin/env node
/**
 * Build data/grade-boundaries-alevel.csv and src/data/a-level.json from the
 * official AQA, Edexcel and OCR A-Level grade-boundary PDFs (June series,
 * 2019 and 2022-2026).
 *
 * Usage: node scripts/import-a-level.mjs
 *
 * Rules encoded here (each fixes a real, shipped data bug):
 *  - every subject has one "Overall" ladder and one row per series; routes and
 *    option codes are published in the subject's options map instead of
 *    becoming thin one-series subjects (AQA Art & Design, Computer Science,
 *    English Literature A/B, History, Law, Physics, RS, Further Maths, MFL
 *    speaking options; Edexcel History, Further Maths, Politics, RS, Drama;
 *    OCR Ancient History, Classical Civilisation, History A, Further Maths,
 *    Law, D&T);
 *  - when a board prints only routed rows for a series, the subject ladder is
 *    a published route near the middle of the range, exactly as the GCSE
 *    builder does, and every published route is kept in options;
 *  - Edexcel rows with identical boundaries for several paper combinations
 *    (Drama, Art, Music, PE) collapse to one ladder;
 *  - a subject name shared by two specifications that also share an option key
 *    is split by specification code (OCR Law: H415 2019 legacy, H418 2022+),
 *    while endorsement codes with distinct options (AQA Art & Design) stay
 *    together;
 *  - routes keep their per-series total in year_max when a board marks one
 *    series out of a different total (AQA Art & Design 2022 is out of 96);
 *  - OCR's weighted overalls name their D&T endorsement from the component
 *    code; the single English Literature and PE weighted rows are the main
 *    ladder;
 *  - every row is validated (descending, within max mark) before writing.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseAqaPdf, parseEdexcelPdf, parseOcrPdf } from "./lib/alevel-pdf.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = path.join(ROOT, ".cache", "alevel");
const CSV = path.join(ROOT, "data", "grade-boundaries-alevel.csv");
const OUT = path.join(ROOT, "src", "data", "a-level.json");

const GRADES = ["A*", "A", "B", "C", "D", "E"];
const YEARS = [2019, 2022, 2023, 2024, 2025, 2026];
const BOARDS = ["AQA", "Edexcel", "OCR"];
const UA = { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) GradeExplorer/1.0" };

const SOURCES = {
  AQA: {
    2019: "https://filestore.aqa.org.uk/over/stat_pdf/AQA-A-LEVEL-RL-GDE-BDY-JUN-2019.PDF",
    2022: "https://filestore.aqa.org.uk/over/stat_pdf/AQA-A-LEVEL-GDE-BDY-JUN-2022.PDF",
    2023: "https://filestore.aqa.org.uk/over/stat_pdf/AQA-A-LEVEL-GDE-BDY-JUN-2023.PDF",
    2024: "https://www.aqa.org.uk/files/332be86c-d21f-4769-9a42-df18b3ec13ea/c795ea20340988cb9a59381a6525b8ef7cf592bb.pdf",
    2025: "https://www.aqa.org.uk/files/4d13b8d4-a73a-42f9-8ae8-39e54da13200/dbed610cecc941b4d8c16ca921b352797599bf9c.pdf",
    2026: "https://www.aqa.org.uk/files/paCVKfw5La60f7r6i5pOHf/63cb28a7468d750e12f2f8859cba85fbf62213d3.pdf",
  },
  Edexcel: {
    2019: "https://qualifications.pearson.com/content/dam/pdf/Support/Grade-boundaries/A-level/gce-subject-grade-boundaries.pdf",
    2022: "https://qualifications.pearson.com/content/dam/pdf/Support/Grade-boundaries/A-level/2206-gce-subject-grade-boundaries.pdf",
    2023: "https://qualifications.pearson.com/content/dam/pdf/Support/Grade-boundaries/A-level/2306-gce-subject-grade-boundaries.pdf",
    2024: "https://qualifications.pearson.com/content/dam/pdf/Support/Grade-boundaries/A-level/grade-boundaries-june-2024-gce.pdf",
    2025: "https://qualifications.pearson.com/content/dam/pdf/Support/Grade-boundaries/A-level/grade-boundaries-june-2025-gce.pdf",
    2026: "https://qualifications.pearson.com/content/dam/pdf/Support/Grade-boundaries/A-level/grade-boundaries-june-2026-gce.pdf",
  },
  OCR: {
    2019: "https://www.ocr.org.uk/Images/552365-reformed-a-level-grade-boundaries-june-2019.pdf",
    2022: "https://www.ocr.org.uk/Images/658475-as-and-a-level-grade-boundaries-june-2022.pdf",
    2023: "https://www.ocr.org.uk/Images/690902-as-and-a-level-grade-boundaries-june-2023.pdf",
    2024: "https://www.ocr.org.uk/Images/714687-as-and-a-level-grade-boundaries-june-2024.pdf",
    2025: "https://www.ocr.org.uk/Images/739509-as-and-a-level-grade-boundaries-june-2025.pdf",
    2026: "https://www.ocr.org.uk/Images/760861-as-and-a-level-grade-boundaries-june-2026.pdf",
  },
};

async function ensurePdf(board, year) {
  const file = path.join(CACHE, `${board.toLowerCase()}-${year}.pdf`);
  if (fs.existsSync(file) && fs.statSync(file).size > 5000) return file;
  fs.mkdirSync(CACHE, { recursive: true });
  const res = await fetch(SOURCES[board][year], { headers: UA, redirect: "follow" });
  const buf = Buffer.from(await res.arrayBuffer());
  if (!res.ok || buf.subarray(0, 5).toString() !== "%PDF-") {
    throw new Error(`could not download ${board} ${year} PDF (HTTP ${res.status})`);
  }
  fs.writeFileSync(file, buf);
  return file;
}

/* --------------------------------------------------------- normalization */

const AQA_PLAIN = {
  ACCOUNTING: "Accounting",
  BENGALI: "Bengali",
  "BIBLICAL HEBREW": "Biblical Hebrew",
  BIOLOGY: "Biology",
  BUSINESS: "Business",
  CHEMISTRY: "Chemistry",
  DANCE: "Dance",
  "DRAMA AND THEATRE": "Drama and Theatre",
  ECONOMICS: "Economics",
  "ENGLISH LANGUAGE": "English Language",
  "ENVIRONMENTAL SCIENCE": "Environmental Science",
  GEOGRAPHY: "Geography",
  MATHEMATICS: "Mathematics",
  "MEDIA STUDIES": "Media Studies",
  "MODERN HEBREW": "Modern Hebrew",
  MUSIC: "Music",
  PANJABI: "Panjabi",
  PHILOSOPHY: "Philosophy",
  "PHYSICAL EDUCATION": "Physical Education",
  POLISH: "Polish",
  POLITICS: "Politics",
  PSYCHOLOGY: "Psychology",
  SOCIOLOGY: "Sociology",
};

const AQA_ART = [
  [/ART\s*,?\s*CRAFT\s*&\s*DES(?:IGN)?/, "Art, Craft & Design"],
  [/FINE ART/, "Fine Art"],
  [/GRAPHIC COM(?:M)?/, "Graphic Communication"],
  [/TEXTILE DESIGN/, "Textile Design"],
  [/3D DESIGN/, "3D Design"],
  [/PHOTOGRAPHY/, "Photography"],
];

const AQA_CS = {
  "C#": "C#",
  JAVA: "Java",
  "PASCAL/DELPHI": "Pascal/Delphi",
  PYTHON: "Python",
  "VB.NET": "VB.NET",
};

const AQA_PHYSICS = {
  ASTROPHYSICS: "Astrophysics",
  ELECTRONICS: "Electronics",
  ENGINEERING: "Engineering",
  MEDICAL: "Medical",
  "TURNING POINTS": "Turning Points",
};

function pick(map, key, context) {
  const value = map[key];
  if (value === undefined) throw new Error("Unmapped " + context + ": " + key);
  return value;
}

function mapAqa(row) {
  const t = row.title.replace(/\s+/g, " ").trim().toUpperCase();
  const optionCode = (re) => {
    const m = t.match(re);
    if (!m) throw new Error("Missing option in AQA title: " + row.title);
    return m[1];
  };
  let subject;
  let option = "";
  const inside = (t.match(/\(([^)]+)\)/) || [])[1] || "";
  if (/^ART\s*&\s*DES(?:IGN)?\s*ADV\s*\(/.test(t)) {
    subject = "Art & Design";
    const endorsement = AQA_ART.find(([pattern]) => pattern.test(inside));
    if (!endorsement) throw new Error("Unmapped AQA Art & Design endorsement: " + row.title);
    option = endorsement[1];
  } else if (/^(?:COMP SCI|COMPUTER SCIENCE) ADV\s*\(/.test(t)) {
    subject = "Computer Science";
    option = pick(AQA_CS, inside, "AQA Computer Science option");
  } else if (/^ENGLISH LIT(?:ERATURE)? A ADV OPTION /.test(t)) {
    subject = "English Literature A";
    option = optionCode(/OPTION\s+([A-Z0-9]+)/);
  } else if (/^ENGLISH LIT(?:ERATURE)? B ADV OPTION /.test(t)) {
    subject = "English Literature B";
    option = optionCode(/OPTION\s+([A-Z0-9]+)/);
  } else if (/^ENGLISH (?:LANG AND LIT|LANGUAGE AND LITERATURE) ADV/.test(t)) {
    subject = "English Language and Literature";
  } else if (/^HISTORY (?:ADV )?OPT(?:ION)? /.test(t)) {
    subject = "History";
    option = optionCode(/OPT(?:ION)?\s+([A-Z0-9]{2})\b/);
  } else if (/^LAW ADV OPTION /.test(t)) {
    subject = "Law";
    option = optionCode(/OPTION\s+([A-Z0-9]+)/);
  } else if (/^PHYSICS ADV\s*\(/.test(t)) {
    subject = "Physics";
    option = pick(AQA_PHYSICS, inside, "AQA Physics option");
  } else if (/^RELIGIOUS STUDIES ADV OPTION /.test(t)) {
    subject = "Religious Studies";
    option = optionCode(/OPTION\s+([A-Z0-9]+)/);
  } else if (/^FURTHER MATHS ADV OPTION /.test(t)) {
    subject = "Further Mathematics";
    option = optionCode(/OPTION\s+([A-Z0-9]+)/);
  } else if (/^(FRENCH|GERMAN|SPANISH) ADV /.test(t)) {
    subject = { FRENCH: "French", GERMAN: "German", SPANISH: "Spanish" }[
      t.slice(0, t.indexOf(" "))
    ];
    if (/TEACHER COND/.test(t)) option = "Teacher Conducted";
    else if (/VISIT/.test(t)) option = "Visiting Examiner";
    else throw new Error("Unmapped AQA language option: " + row.title);
  } else if (/^D&T: FASHION AND TEXTILES ADV$/.test(t)) {
    subject = "D&T: Fashion and Textiles";
  } else if (/^D&T: PRODUCT DESIGN ADV$/.test(t) || /^D&T PRODUCT DESIGN ADV$/.test(t)) {
    subject = "D&T: Product Design";
  } else {
    const base = t.replace(/\s+ADV$/, "");
    subject = pick(AQA_PLAIN, base, "AQA subject");
  }
  return {
    subject,
    option,
    code: row.code.slice(0, 4),
    title: row.title.replace(/\s+/g, " ").trim(),
    max: row.max,
    grades: row.grades,
  };
}

const OCR_DT = {
  H404: "Design Engineering",
  H405: "Fashion and Textiles",
  H406: "Product Design",
};

function normalizeOcrSubject(name) {
  return name
    .replace(/\s*\(H\d{3}\)\s*$/, "")
    .replace(/^English Language & Literature \(EMC\)$/, "English Language and Literature (EMC)")
    .replace(/^Further Mathematics B$/, "Further Mathematics B (MEI)");
}

function cleanOcrOption(raw) {
  let o = raw.trim().replace(/\s+/g, " ");
  if (!o) return "";
  o = o.replace(/\s*:\s*/g, ": ");
  o = o.replace(/\s*\+\s*/g, "+");
  o = o.replace(/\s+,/g, ",");
  o = o.replace(/^(Route [A-Z]): Option /, "$1: ");
  o = o.replace(/^Option (Y\d+)/, "$1");
  return o;
}

async function collect() {
  const records = [];

  for (const year of YEARS) {
    // ---- AQA
    {
      const file = await ensurePdf("AQA", year);
      const { rows, skipped } = await parseAqaPdf(file);
      if (skipped.length) {
        throw new Error(
          "AQA " +
            year +
            ": " +
            skipped.length +
            " unparsed rows, first: " +
            JSON.stringify(skipped[0]),
        );
      }
      for (const row of rows) {
        if (row.grades.some((g) => g == null))
          throw new Error("AQA " + year + " " + row.code + ": empty grade cell");
        const mapped = mapAqa(row);
        records.push({ board: "AQA", year, ...mapped, source: SOURCES.AQA[year] });
      }
    }

    // ---- Edexcel
    {
      const file = await ensurePdf("Edexcel", year);
      const rows = await parseEdexcelPdf(file);
      // Use the newest printed title for a code as its canonical name; the 2019
      // document calls 9AD0 "Art, Craft And Design" and leaves 9PH0 blank.
      for (const row of rows) {
        records.push({
          board: "Edexcel",
          year,
          code: row.code,
          rawTitle: row.title,
          papers: row.papers,
          max: row.max,
          grades: row.grades,
          source: SOURCES.Edexcel[year],
        });
      }
    }

    // ---- OCR
    {
      const file = await ensurePdf("OCR", year);
      const { rows, problems } = await parseOcrPdf(file);
      if (problems.length) {
        throw new Error(
          "OCR " +
            year +
            ": " +
            problems.length +
            " unparsed rows, first: " +
            JSON.stringify(problems[0]),
        );
      }
      for (const row of rows) {
        const subject = normalizeOcrSubject(row.subject);
        if (!row.code)
          throw new Error("OCR " + year + " " + subject + ": missing specification code");
        let option = "";
        if (row.weighted && subject === "Design and Technology") {
          option = pick(OCR_DT, row.compCode || "", "OCR D&T endorsement");
        } else {
          option = cleanOcrOption(row.opt);
        }
        // OCR prints Law routes as "Option 01+02+03" in 2023-2024 and
        // "Option A: 01+02+03" in 2026; the component set is the route.
        if (subject === "Law") option = option.replace(/^Option (?:[A-Z]:\s*)?/, "");
        records.push({
          board: "OCR",
          year,
          subject,
          option,
          code: row.code,
          title: subject,
          max: row.max,
          grades: row.grades,
          source: SOURCES.OCR[year],
        });
      }
    }
  }

  // Edexcel canonical titles (from the newest year in which each code appears).
  const edexcelTitles = new Map();
  for (const r of records) {
    if (r.board === "Edexcel" && r.year === 2026 && r.rawTitle)
      edexcelTitles.set(r.code, r.rawTitle);
  }
  for (const r of records) {
    if (r.board !== "Edexcel") continue;
    const title = edexcelTitles.get(r.code) ?? r.rawTitle;
    if (!title) throw new Error("No title for Edexcel " + r.code + " " + r.year);
    r.subject = title;
    r.title = title;
  }

  // A subject name shared by two specifications that also share an option key
  // is two courses, not one (OCR Law H415 2019 legacy vs H418 2022-2026).
  // Keep both but name them by code. Endorsement codes with distinct option
  // labels (AQA Art & Design 7201-7206) stay under one subject.
  const optionsBySpec = new Map();
  for (const r of records) {
    const key = r.board + "|" + r.subject;
    if (!optionsBySpec.has(key)) optionsBySpec.set(key, new Map());
    const byCode = optionsBySpec.get(key);
    if (!byCode.has(r.code)) byCode.set(r.code, new Set());
    byCode.get(r.code).add(r.option);
  }
  const splitSubjects = new Set();
  for (const [key, byCode] of optionsBySpec) {
    if (byCode.size <= 1) continue;
    const optionOwner = new Map();
    let shared = false;
    for (const [code, opts] of byCode) {
      for (const opt of opts) {
        const previous = optionOwner.get(opt);
        if (previous !== undefined && previous !== code) shared = true;
        optionOwner.set(opt, code);
      }
    }
    if (shared) splitSubjects.add(key);
  }
  for (const r of records) {
    if (splitSubjects.has(r.board + "|" + r.subject)) r.subject += " (" + r.code + ")";
  }

  // Edexcel route rows: collapse identical ladders for a code in a year; when
  // more than one ladder is published every ladder needs its paper label.
  const edexcelOut = [];
  for (const year of YEARS) {
    const byCode = new Map();
    for (const r of records) {
      if (r.board !== "Edexcel" || r.year !== year) continue;
      if (!byCode.has(r.code)) byCode.set(r.code, []);
      byCode.get(r.code).push(r);
    }
    for (const [code, list] of byCode) {
      const ladders = new Set(list.map((r) => r.max + "|" + r.grades.join(",")));
      if (ladders.size === 1) {
        // Every paper combination publishes the same ladder (Drama, Art,
        // Music, PE in most series): one subject ladder, no route picker.
        edexcelOut.push({ ...list[0], option: "" });
        continue;
      }
      // Several ladders are published, so every printed paper combination is
      // a real route and must stay selectable even when two routes happen to
      // share the same numbers.
      const byLabel = new Map();
      for (const r of list) {
        const label = r.papers.replace(/\s+/g, " ").trim();
        if (!label)
          throw new Error("Edexcel " + year + " " + code + ": route row without a paper label");
        const sig = r.max + "|" + r.grades.join(",");
        const prev = byLabel.get(label);
        if (prev !== undefined && prev !== sig) {
          throw new Error("Edexcel " + year + " " + code + ": two ladders share route " + label);
        }
        byLabel.set(label, sig);
        edexcelOut.push({ ...r, option: label });
      }
    }
  }
  const nonEdexcel = records.filter((r) => r.board !== "Edexcel");
  records.length = 0;
  records.push(...nonEdexcel, ...edexcelOut);

  return records;
}

/* ------------------------------------------------------------- CSV + JSON */

const BOARD_ORDER = { AQA: 0, Edexcel: 1, OCR: 2 };
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function csvField(value) {
  const s = String(value ?? "");
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function representative(ladders) {
  const sorted = [...ladders].sort((a, b) => {
    for (let i = 0; i < GRADES.length; i += 1) {
      if (a.grades[i] === b.grades[i]) continue;
      return b.grades[i] - a.grades[i];
    }
    return 0;
  });
  return sorted[Math.floor(sorted.length / 2)];
}

function buildDataset(records) {
  const groups = new Map();
  for (const r of records) {
    const key = [r.board, r.subject, r.year].join("::");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
  }
  const datasets = new Map();
  const routeData = new Map();
  const toBoundaries = (grades) => Object.fromEntries(GRADES.map((grade, i) => [grade, grades[i]]));

  function subjectEntry(board, subject) {
    const key = board + "::" + subject;
    if (!datasets.has(key)) {
      datasets.set(key, { board, subject, max: {}, years: {}, yearMax: {}, options: null });
    }
    return datasets.get(key);
  }
  function addOption(board, subject, label, year, max, grades) {
    const key = board + "::" + subject;
    let options = routeData.get(key);
    if (!options) {
      options = new Map();
      routeData.set(key, options);
    }
    const option = options.get(label) || { max: [], years: {}, yearMax: {} };
    if (!option.years[year]) {
      option.years[year] = toBoundaries(grades);
      option.max.push(max);
      option.yearMax[year] = max;
    }
    options.set(label, option);
  }

  const sortedKeys = [...groups.keys()].sort((a, b) => {
    const [ba, sa, ya] = a.split("::");
    const [bb, sb, yb] = b.split("::");
    return BOARD_ORDER[ba] - BOARD_ORDER[bb] || cmp(sa, sb) || Number(ya) - Number(yb);
  });

  for (const key of sortedKeys) {
    const [board, subject, yearText] = key.split("::");
    const year = Number(yearText);
    const group = groups.get(key);
    // Dedupe identical (label, ladder) pairs; two different ladders with the
    // same label are contradictory published data.
    const ladderByLabel = new Map();
    for (const r of group) {
      const ladder = r.max + "|" + r.grades.join(",");
      const previous = ladderByLabel.get(r.option);
      if (previous !== undefined && previous !== ladder) {
        throw new Error(
          board +
            " " +
            subject +
            " " +
            year +
            ": two ladders for route " +
            JSON.stringify(r.option),
        );
      }
      ladderByLabel.set(r.option, ladder);
    }
    const deduped = [];
    const seenRows = new Set();
    for (const r of group) {
      const sig = r.option + "|" + r.max + "|" + r.grades.join(",");
      if (seenRows.has(sig)) continue;
      seenRows.add(sig);
      deduped.push(r);
    }
    const mainRows = deduped.filter((r) => r.option === "");
    const routes = deduped.filter((r) => r.option !== "");
    let main;
    if (mainRows.length > 1) {
      const ladders = new Set(mainRows.map((r) => r.max + "|" + r.grades.join(",")));
      if (ladders.size > 1)
        throw new Error(board + " " + subject + " " + year + ": multiple main ladders");
    }
    if (mainRows.length === 1) {
      main = mainRows[0];
    } else if (routes.length > 0) {
      // One representative published route near the middle of the range;
      // duplicate ladders count once so repeated rows cannot skew the median.
      const distinct = new Map();
      for (const r of routes) distinct.set(r.max + "|" + r.grades.join(","), r);
      main = representative([...distinct.values()]);
    } else {
      throw new Error(board + " " + subject + " " + year + ": no rows");
    }

    for (const r of routes) addOption(board, subject, r.option, year, r.max, r.grades);

    const entry = subjectEntry(board, subject);
    entry.max.Overall = Math.max(entry.max.Overall || 0, main.max);
    entry.years[year] = toBoundaries(main.grades);
    entry.yearMax[year] = main.max;
  }

  const dataset = {};
  const summary = { subjects: 0, subjectYears: 0, routes: 0 };
  for (const board of BOARDS) {
    dataset[board] = {};
    const subjects = [...datasets.values()]
      .filter((e) => e.board === board)
      .sort((a, b) => a.subject.localeCompare(b.subject, "en"));
    for (const entry of subjects) {
      summary.subjects += 1;
      const years = {};
      for (const year of Object.keys(entry.years)
        .map(Number)
        .sort((a, b) => a - b)) {
        years[String(year)] = entry.years[year];
        summary.subjectYears += 1;
      }
      const yearMaxValues = new Set(Object.values(entry.yearMax));
      const out = {
        tiers: ["Overall"],
        max_mark: { Overall: entry.max.Overall },
        years: { Overall: years },
      };
      if (yearMaxValues.size > 1) out.year_max = { Overall: entry.yearMax };
      const routes = routeData.get(entry.board + "::" + entry.subject);
      if (routes && routes.size > 0) {
        const options = {};
        for (const label of [...routes.keys()].sort((a, b) => a.localeCompare(b, "en"))) {
          const option = routes.get(label);
          const optYears = {};
          for (const year of Object.keys(option.years)
            .map(Number)
            .sort((a, b) => a - b)) {
            optYears[String(year)] = option.years[year];
          }
          const optionOut = {
            tier: "Overall",
            max_mark: Math.max(...option.max),
            years: optYears,
          };
          if (new Set(Object.values(option.yearMax)).size > 1) {
            optionOut.year_max = option.yearMax;
          }
          options[label] = optionOut;
          summary.routes += 1;
        }
        out.options = options;
      }
      dataset[board][entry.subject] = out;
    }
  }
  return { dataset, summary };
}

function validate(dataset) {
  const errors = [];
  const check = (label, max, grades) => {
    if (typeof max !== "number" || !Number.isFinite(max) || max <= 0) {
      errors.push(label + ": invalid max mark " + String(max));
      return;
    }
    let previous = Infinity;
    for (const grade of GRADES) {
      const value = grades[grade];
      if (value == null) continue;
      if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
        errors.push(label + " " + grade + ": invalid boundary " + String(value));
        continue;
      }
      if (value > max) errors.push(label + " " + grade + ": " + value + " exceeds max " + max);
      if (value > previous) errors.push(label + " " + grade + ": " + value + " above " + previous);
      previous = value;
    }
  };
  for (const [board, subjects] of Object.entries(dataset)) {
    for (const [subject, entry] of Object.entries(subjects)) {
      for (const [year, grades] of Object.entries(entry.years.Overall)) {
        check(
          `${board} ${subject} ${year}`,
          entry.year_max?.Overall?.[year] ?? entry.max_mark.Overall,
          grades,
        );
      }
      for (const [route, option] of Object.entries(entry.options ?? {})) {
        for (const [year, grades] of Object.entries(option.years)) {
          check(
            `${board} ${subject} ${route} ${year}`,
            option.year_max?.[year] ?? option.max_mark,
            grades,
          );
        }
      }
    }
  }
  return errors;
}

const rawRecords = await collect();
// Some OCR sheets repeat a wrapped route row verbatim; keep one CSV row.
const seenRecords = new Set();
const records = [];
for (const r of rawRecords) {
  const sig = [
    r.board,
    r.subject,
    r.code,
    r.year,
    r.max,
    r.grades.join(","),
    r.option,
    r.title,
  ].join("|");
  if (seenRecords.has(sig)) continue;
  seenRecords.add(sig);
  records.push(r);
}

// CSV order: board, subject, code, series, option.
records.sort(
  (a, b) =>
    BOARD_ORDER[a.board] - BOARD_ORDER[b.board] ||
    cmp(a.subject, b.subject) ||
    cmp(a.code, b.code) ||
    a.year - b.year ||
    cmp(a.option, b.option) ||
    cmp(a.title, b.title),
);

const header = [
  "Board",
  "Subject",
  "Code",
  "Title",
  "Series",
  "Max Mark",
  ...GRADES.map((g) => "Grade " + g),
  "Option",
  "Source",
];
const csvLines = [header.map(csvField).join(",")];
for (const r of records) {
  if (r.grades.length !== GRADES.length)
    throw new Error(r.board + " " + r.subject + " " + r.year + ": bad grade count");
  if (r.grades.some((g) => g == null))
    throw new Error(r.board + " " + r.subject + " " + r.year + ": missing grade value");
  csvLines.push(
    [r.board, r.subject, r.code, r.title, "June " + r.year, r.max, ...r.grades, r.option, r.source]
      .map(csvField)
      .join(","),
  );
}

const { dataset, summary } = buildDataset(records);
const errors = validate(dataset);
if (errors.length) {
  console.error("VALIDATION ERRORS:", errors.length);
  for (const error of errors.slice(0, 20)) console.error("  " + error);
  process.exit(1);
}

fs.writeFileSync(CSV, csvLines.join("\n") + "\n");
fs.writeFileSync(OUT, JSON.stringify(dataset, null, 0) + "\n");

const years = new Set(records.map((r) => r.year));
console.log("CSV rows:", records.length, "->", path.relative(ROOT, CSV));
console.log("boards:", Object.keys(dataset).join(", "));
console.log(
  "subjects:",
  summary.subjects,
  "subject-years:",
  summary.subjectYears,
  "published routes:",
  summary.routes,
);
console.log("years:", [...years].sort((a, b) => a - b).join(", "));
for (const board of Object.keys(dataset)) {
  console.log(
    "  " + board.padEnd(7),
    Object.keys(dataset[board]).length + " subjects,",
    Object.values(dataset[board]).reduce((n, e) => n + Object.keys(e.years.Overall).length, 0) +
      " subject-years,",
    Object.values(dataset[board]).reduce((n, e) => n + Object.keys(e.options ?? {}).length, 0) +
      " routes",
  );
}
console.log("ok ->", path.relative(ROOT, OUT));
