// Turns the raw AQA scrape into the papers dataset the site reads:
// board -> subject -> series -> papers, each with question paper, mark scheme and
// examiner report links on AQA's own file store.
import fs from "node:fs";
import path from "node:path";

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

const raw = JSON.parse(fs.readFileSync(RAW, "utf8"));
const out = { AQA: {} };
let docCount = 0;

for (const [spec, entry] of Object.entries(raw)) {
  const subject = SUBJECTS[spec];
  if (!subject) continue;

  // series id -> paper code -> { qp, ms, er }
  const bySeries = new Map();
  for (const row of entry.papers) {
    if (row.variant) continue; // skip modified / large-print variants
    const year = "20" + row.series.slice(0, 2);
    const month = row.series.slice(2);
    const id = `${year}-${month.toLowerCase()}`;
    if (!bySeries.has(id)) bySeries.set(id, { year: Number(year), month, papers: new Map() });
    const series = bySeries.get(id);
    if (!series.papers.has(row.paper)) series.papers.set(row.paper, {});
    const slot = series.papers.get(row.paper);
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

fs.writeFileSync(OUT, JSON.stringify(out));
const subjects = Object.keys(out.AQA).length;
console.log("subjects:", subjects, "documents:", docCount);
console.log("bytes:", fs.statSync(OUT).size);
console.log(
  "missing subjects:",
  Object.values(SUBJECTS)
    .filter((name) => !out.AQA[name])
    .join(", ") || "none",
);
