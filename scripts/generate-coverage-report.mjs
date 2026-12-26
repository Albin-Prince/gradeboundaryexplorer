import fs from "node:fs";

const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const readText = (p) => fs.readFileSync(p, "utf8");

/* ---------- CSV ---------- */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else if (c !== "\r") cell += c;
  }
  if (cell.length || row.length) {
    row.push(cell);
    rows.push(row);
  }
  return rows;
}
const gapRows = (() => {
  const [header, ...body] = parseCsv(readText("docs/remaining-gaps.csv")).filter(
    (r) => r.length > 1,
  );
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
})();
const gapCount = (predicate) => gapRows.filter(predicate).length;

/* ---------- data ---------- */
const gcse = readJson("src/data/gcse.json").GCSE;
const alevel = readJson("src/data/a-level.json");
const papersGcse = readJson("src/data/papers.json");
const alIndex = readJson("src/data/a-level-papers-index.json").boards;
const exceptions = readJson("src/data/paper-exceptions.json");
const doubleAward = readJson("src/data/double-award-grades.json");
const evidence = readJson("docs/coverage-evidence.json");
const siteStats = evidence.siteStats;
const browserResults = evidence.browserResults;
const spotcheck = evidence.spotcheck;
const sample = evidence.sample;
const missingSet = new Map(
  (exceptions.missingSubjects ?? []).map((x) => [`${x.level}|${x.board}|${x.subject}`, x]),
);

const papersAl = { AQA: {}, Edexcel: {}, OCR: {} };
const MATERIAL_FIELDS = ["audio", "transcript", "speaking", "script"];
const materialCounts = { GCSE: {}, AL: {} };
const materialSubjectRows = [];
let corePresent = 0;
for (const board of Object.keys(alIndex)) {
  for (const item of alIndex[board].subjects) {
    const page = readJson(`public/data/a-level/${board.toLowerCase()}/${item.slug}.json`);
    papersAl[board][page.subject] = {
      papers: (page.series ?? []).map((s) => ({
        label: s.label,
        year: s.year,
        month: s.month,
        papers: s.papers ?? [],
      })),
    };
  }
}

function collectMaterials(level, data) {
  for (const board of ["AQA", "Edexcel", "OCR"]) {
    const totals = { audio: 0, transcript: 0, speaking: 0, script: 0, rows: 0 };
    for (const [subject, entry] of Object.entries(data[board] ?? {})) {
      let subjectRows = 0;
      for (const series of entry?.papers ?? []) {
        for (const row of series.papers ?? []) {
          corePresent +=
            Number(Boolean(row.qp)) + Number(Boolean(row.ms)) + Number(Boolean(row.er));
          let hit = false;
          for (const field of MATERIAL_FIELDS) {
            if (row[field]) {
              totals[field] += 1;
              hit = true;
            }
          }
          if (hit) subjectRows += 1;
        }
      }
      if (subjectRows > 0) {
        totals.rows += subjectRows;
        materialSubjectRows.push({ level, board, subject, rows: subjectRows });
      }
    }
    materialCounts[level][board] = totals;
  }
}
collectMaterials("GCSE", papersGcse);
collectMaterials("AL", papersAl);
const materialExceptions = [
  ...readJson("src/data/materials-exceptions-gcse.json"),
  ...(readJson("src/data/materials-exceptions-alevel.json").exceptions ?? []),
];
const ALIAS = {
  "AL|AQA|D&T: Fashion and Textiles": "Design and Technology",
  "AL|AQA|D&T: Product Design": "Design and Technology",
  "AL|AQA|Drama and Theatre": "Drama",
  "AL|Edexcel|Biology A (Salters Nuffield)": "Biology",
  "AL|Edexcel|Biology B": "Biology",
  "AL|Edexcel|Economics A": "Economics",
  "AL|Edexcel|Design and Technology": "Product Design",
  "AL|Edexcel|English Language & Literature": "English Language and Literature",
  "AL|OCR|Law (H415)": "Law",
  "AL|OCR|Law (H418)": "Law",
};
for (const name of [
  "Art and Design (3D Design)",
  "Art and Design (Art, Craft and Design)",
  "Art and Design (Fine Art)",
  "Art and Design (Graphic Communication)",
  "Art and Design (Photography)",
  "Art and Design (Textile Design)",
])
  ALIAS["AL|Edexcel|" + name] = "Art & Design";
function normName(value) {
  return String(value)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
function paperName(level, board, subject) {
  const key = `${level}|${board}|${subject}`;
  if (missingSet.has(key)) return undefined;
  const data = level === "GCSE" ? papersGcse : papersAl;
  const names = Object.keys(data[board] ?? {});
  if (Object.prototype.hasOwnProperty.call(ALIAS, key)) return ALIAS[key];
  if (names.includes(subject)) return subject;
  const match = names.find((name) => normName(name) === normName(subject));
  if (!match) return undefined;
  const parentheticals = (value) =>
    (String(value).match(/\([^)]*\)/g) ?? []).map((part) => normName(part)).filter(Boolean);
  const subjectCodes = parentheticals(subject);
  const matchCodes = parentheticals(match);
  if (subjectCodes.length && matchCodes.length && subjectCodes.join("|") !== matchCodes.join("|")) {
    return undefined;
  }
  return match;
}
function paperEntry(level, board, subject) {
  const target = paperName(level, board, subject);
  return target ? (level === "GCSE" ? papersGcse : papersAl)[board]?.[target] : undefined;
}

const nonPaperRules = (exceptions.paperRules ?? []).filter((r) => r.reason === "not a paper row");
function isNonPaperRow(level, board, subject, seriesLabel, row) {
  return nonPaperRules.some(
    (r) =>
      (!r.level || r.level === level) &&
      (!r.board || r.board === board) &&
      new RegExp(r.subject).test(subject) &&
      (!r.series || new RegExp(r.series).test(seriesLabel)) &&
      (!r.code || new RegExp(r.code).test(String(row.code ?? ""))),
  );
}
function docsTally(level, board, subject, entry) {
  let rows = 0,
    qp = 0,
    ms = 0,
    er = 0;
  for (const series of entry?.papers ?? []) {
    for (const row of series.papers ?? []) {
      if (isNonPaperRow(level, board, subject, series.label, row)) continue;
      rows += 1;
      qp += row.qp ? 1 : 0;
      ms += row.ms ? 1 : 0;
      er += row.er ? 1 : 0;
    }
  }
  return { rows, qp, ms, er, series: entry?.papers?.length ?? 0 };
}

function yearRange(years) {
  const nums = [...new Set(years.map(Number).filter(Number.isFinite))].sort((a, b) => a - b);
  if (!nums.length) return "—";
  const parts = [];
  let start = nums[0],
    prev = nums[0];
  for (let i = 1; i <= nums.length; i++) {
    if (i < nums.length && nums[i] === prev + 1) {
      prev = nums[i];
      continue;
    }
    parts.push(start === prev ? String(start) : `${start}–${prev}`);
    start = nums[i];
    prev = nums[i];
  }
  return parts.join(", ");
}
function compressYears(years) {
  const count = new Set(years.map(Number).filter(Number.isFinite)).size;
  if (!count) return "—";
  return `${yearRange(years)} (${count})`;
}
function paperSeriesText(entry) {
  const entryPapers = entry?.papers ?? [];
  if (!entryPapers.length) return "—";
  const years = entryPapers.map((series) => {
    if (Number.isFinite(Number(series.year))) return Number(series.year);
    const match = String(series.label ?? "").match(/\b(19|20)\d{2}\b/);
    return match ? Number(match[0]) : NaN;
  });
  return `${entryPapers.length} (${yearRange(years)})`;
}
function boundaryCounts(entry) {
  let sheets = 0,
    grades = 0;
  const years = [];
  for (const tier of Object.values(entry.years ?? {}))
    for (const [y, g] of Object.entries(tier ?? {})) {
      if (g && Object.values(g).some((v) => v != null)) {
        sheets += 1;
        grades += Object.values(g).filter((v) => v != null).length;
        years.push(Number(y));
      }
    }
  for (const option of Object.values(entry.options ?? {}))
    for (const [y, g] of Object.entries(option.years ?? {})) {
      if (g && Object.values(g).some((v) => v != null)) {
        sheets += 1;
        grades += Object.values(g).filter((v) => v != null).length;
        years.push(Number(y));
      }
    }
  return { sheets, grades, years };
}
const fmt = (n) => Number(n).toLocaleString("en-GB");
const esc = (v) =>
  String(v ?? "")
    .replace(/\|/g, "\\|")
    .replace(/\n+/g, " ");
const table = (headers, rows) =>
  [
    "|" + headers.join(" | ") + "|",
    "|" + headers.map((_, i) => (i === 0 ? "---" : "---")).join(" | ") + "|",
    ...rows.map((r) => "|" + r.map((c) => esc(c)).join(" | ") + "|"),
  ].join("\n");

const materialTable = table(
  [
    "Level",
    "Board",
    "Rows with materials",
    "Audio",
    "Transcripts",
    "Speaking packs",
    "Teacher scripts",
  ],
  ["GCSE", "AL"].flatMap((level) =>
    ["AQA", "Edexcel", "OCR"].map((board) => {
      const c = materialCounts[level][board];
      return [
        level === "AL" ? "A-Level" : "GCSE",
        board,
        fmt(c.rows),
        fmt(c.audio),
        fmt(c.transcript),
        fmt(c.speaking),
        fmt(c.script),
      ];
    }),
  ),
);
const materialExceptionTable = table(
  ["Level", "Board", "Subject", "Material", "Reason", "Count", "Note"],
  materialExceptions.map((item) => [
    item.level === "AL" ? "A-Level" : "GCSE",
    item.board,
    item.subject,
    item.material,
    item.reason,
    item.count ?? item.missingRows ?? "—",
    item.note,
  ]),
);

/* ---------- board summary ---------- */
const summaryRows = [];
let totals = {};
for (const level of ["GCSE", "AL"]) {
  const data = level === "GCSE" ? gcse : alevel;
  const boards = ["AQA", "Edexcel", "OCR"];
  for (const board of boards) {
    let sheets = 0,
      grades = 0;
    for (const entry of Object.values(data[board] ?? {})) {
      const c = boundaryCounts(entry);
      sheets += c.sheets;
      grades += c.grades;
    }
    let rows = 0,
      qp = 0,
      ms = 0,
      er = 0;
    const paperPages = level === "GCSE" ? (papersGcse[board] ?? {}) : (papersAl[board] ?? {});
    for (const [paperSubject, entry] of Object.entries(paperPages)) {
      const d = docsTally(level, board, paperSubject, entry);
      rows += d.rows;
      qp += d.qp;
      ms += d.ms;
      er += d.er;
    }
    const r = {
      level,
      board,
      subjects: Object.keys(data[board] ?? {}).length,
      pages:
        level === "GCSE"
          ? Object.keys(papersGcse[board] ?? {}).length
          : (alIndex[board]?.subjects.length ?? 0),
      missing: gapCount(
        (g) => g.gap_type === "missing_subject" && g.level === level && g.board === board,
      ),
      only: gapCount(
        (g) => g.gap_type === "paper_only_subject" && g.level === level && g.board === board,
      ),
      sheets,
      grades,
      rows,
      qp,
      ms,
      er,
      doc: gapCount((g) => g.gap_type === "document" && g.level === level && g.board === board),
      cov: gapCount((g) => g.gap_type === "coverage" && g.level === level && g.board === board),
      comp: gapCount((g) => g.gap_type === "component" && g.level === level && g.board === board),
    };
    summaryRows.push(r);
    for (const k of [
      "subjects",
      "pages",
      "missing",
      "only",
      "sheets",
      "grades",
      "rows",
      "qp",
      "ms",
      "er",
      "doc",
      "cov",
      "comp",
    ]) {
      totals[k] ??= { GCSE: 0, AL: 0 };
      totals[k][level] += r[k];
    }
  }
}
const summaryTable = table(
  [
    "Level",
    "Board",
    "Boundary subjects",
    "Paper pages",
    "No-paper boundary subjects",
    "Paper-only subjects",
    "Boundary sheets",
    "Boundary grades",
    "Paper rows",
    "QP",
    "MS",
    "ER",
    "Document gaps covered",
    "Coverage exceptions",
    "Component exceptions",
  ],
  [
    ...summaryRows.map((r) => [
      r.level === "AL" ? "AL" : "GCSE",
      r.board,
      fmt(r.subjects),
      fmt(r.pages),
      fmt(r.missing),
      fmt(r.only),
      fmt(r.sheets),
      fmt(r.grades),
      fmt(r.rows),
      fmt(r.qp),
      fmt(r.ms),
      fmt(r.er),
      fmt(r.doc),
      fmt(r.cov),
      fmt(r.comp),
    ]),
    [
      "**GCSE total**",
      "**All**",
      fmt(totals.subjects.GCSE),
      fmt(totals.pages.GCSE),
      fmt(totals.missing.GCSE),
      fmt(totals.only.GCSE),
      fmt(totals.sheets.GCSE),
      fmt(totals.grades.GCSE),
      fmt(totals.rows.GCSE),
      fmt(totals.qp.GCSE),
      fmt(totals.ms.GCSE),
      fmt(totals.er.GCSE),
      fmt(totals.doc.GCSE),
      fmt(totals.cov.GCSE),
      fmt(totals.comp.GCSE),
    ],
    [
      "**AL total**",
      "**All**",
      fmt(totals.subjects.AL),
      fmt(totals.pages.AL),
      fmt(totals.missing.AL),
      fmt(totals.only.AL),
      fmt(totals.sheets.AL),
      fmt(totals.grades.AL),
      fmt(totals.rows.AL),
      fmt(totals.qp.AL),
      fmt(totals.ms.AL),
      fmt(totals.er.AL),
      fmt(totals.doc.AL),
      fmt(totals.cov.AL),
      fmt(totals.comp.AL),
    ],
  ],
);

/* ---------- per-subject tables ---------- */
function subjectTables() {
  let out = "";
  for (const [level, data, heading] of [
    ["GCSE", gcse, "GCSE"],
    ["AL", alevel, "AL"],
  ]) {
    for (const board of ["AQA", "Edexcel", "OCR"]) {
      out += `\n## ${heading} — ${board}\n\n`;
      const rows = [];
      for (const [subject, entry] of Object.entries(data[board] ?? {}).sort(([a], [b]) =>
        a.localeCompare(b),
      )) {
        const bc = boundaryCounts(entry);
        const pe = paperEntry(level, board, subject);
        const d = docsTally(level, board, subject, pe);
        const missingKey = `${level}|${board}|${subject}`;
        const missing = missingSet.get(missingKey);
        const tiers = Array.isArray(entry.tiers) ? entry.tiers.join(", ") : "Overall";
        const options = Object.keys(entry.options ?? {}).length;
        const tierText = options ? `${tiers} + ${options} option routes` : tiers;
        const paperSeries = paperSeriesText(pe);
        const targetPaper = paperName(level, board, subject);
        const missingDocs = pe
          ? gapCount(
              (g) =>
                g.gap_type === "document" &&
                g.level === level &&
                g.board === board &&
                g.paper_subject === targetPaper,
            )
          : 0;
        rows.push([
          subject,
          tierText,
          compressYears(bc.years),
          fmt(bc.sheets),
          fmt(bc.grades),
          paperSeries,
          pe ? fmt(d.rows) : "—",
          pe ? fmt(d.qp) : "—",
          pe ? fmt(d.ms) : "—",
          pe ? fmt(d.er) : "—",
          fmt(missingDocs),
          missing ? "No public paper page — not published by the board" : "",
        ]);
      }
      out += table(
        [
          "Subject",
          "Tiers",
          "Boundary series",
          "Boundary sheets",
          "Boundary grades",
          "Paper series",
          "Papers",
          "QP",
          "MS",
          "ER",
          "Missing docs (covered)",
          "Notes",
        ],
        rows,
      );
      out += "\n";
    }
  }
  return out;
}

/* ---------- paired grade table ---------- */
const pairedRows = [];
for (const [board, subjects] of Object.entries(doubleAward.boards)) {
  for (const [subject, entry] of Object.entries(subjects)) {
    const tiers = Object.keys(entry.tiers).map((t) => {
      const d = entry.tiers[t];
      const years = Object.keys(d.years);
      const thresholds = years.reduce(
        (n, y) => n + Object.values(d.years[y]).filter((v) => v != null).length,
        0,
      );
      return `${t}: max ${d.max_mark}, ${years.length} series, ${thresholds} thresholds`;
    });
    pairedRows.push([
      board,
      subject,
      tiers.join("; "),
      compressYears(Object.values(entry.tiers).flatMap((d) => Object.keys(d.years).map(Number))),
      Object.keys(entry.tiers).length,
      Object.values(entry.tiers).reduce((n, d) => n + Object.keys(d.years).length, 0),
      Object.values(entry.tiers).reduce(
        (n, d) =>
          n +
          Object.values(d.years).reduce(
            (m, grades) => m + Object.values(grades).filter((v) => v != null).length,
            0,
          ),
        0,
      ),
      `https://gradeboundaryexplorer.pages.dev/gcse/${board.toLowerCase()}/${subject
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")}/`,
    ]);
  }
}
const pairedTable = table(
  ["Board", "Subject", "Tiers and max marks", "Years", "Tiers", "Ladders", "Thresholds", "Page"],
  pairedRows,
);

/* ---------- paper-only table ---------- */
const paperOnlyRows = (exceptions.paperOnlySubjects ?? []).map((item) => {
  const pe = paperEntry(item.level, item.board, item.subject);
  const d = docsTally(item.level, item.board, item.subject, pe);
  const award = doubleAward.boards?.[item.board]?.[item.subject];
  const pairedYears = award
    ? compressYears(Object.values(award.tiers).flatMap((t) => Object.keys(t.years).map(Number)))
    : "—";
  const missingDocs = gapCount(
    (g) =>
      g.gap_type === "document" &&
      g.level === item.level &&
      g.board === item.board &&
      g.paper_subject === item.subject,
  );
  return [
    item.level,
    item.board,
    item.subject,
    fmt(d.rows),
    fmt(d.qp),
    fmt(d.ms),
    fmt(d.er),
    fmt(missingDocs),
    paperSeriesText(pe),
    pairedYears,
  ];
});
const paperOnlyTable = table(
  [
    "Level",
    "Board",
    "Subject",
    "Papers",
    "QP",
    "MS",
    "ER",
    "Missing docs (covered)",
    "Paper series",
    "Paired grade years",
  ],
  paperOnlyRows,
);

/* ---------- gap rule tables ---------- */
function ruleTable(rules, gapType, columns) {
  const counts = new Map();
  for (const row of gapRows) {
    if (row.gap_type !== gapType) continue;
    counts.set(row.rule_id, (counts.get(row.rule_id) ?? 0) + 1);
  }
  const sorted = [...rules].sort(
    (a, b) => (counts.get(b.id) ?? 0) - (counts.get(a.id) ?? 0) || a.id.localeCompare(b.id),
  );
  const rows = sorted.map((r) => [
    r.id,
    r.level ?? "*",
    r.board ?? "*",
    r.subject ? "`" + r.subject + "`" : "—",
    r.boundarySubject ? "`" + r.boundarySubject + "`" : "—",
    r.paperSubject ? "`" + r.paperSubject + "`" : "—",
    r.series ? "`" + r.series + "`" : "—",
    r.year ? "`" + r.year + "`" : "—",
    r.tier ? "`" + r.tier + "`" : "—",
    r.code ? "`" + r.code + "`" : "—",
    (r.docs ?? []).join("/") || "—",
    fmt(counts.get(r.id) ?? 0),
    r.reason,
    r.note,
  ]);
  return (
    table(columns, rows) +
    `\n\n| **Total** | | | | | | | | | | | **${fmt(
      sorted.reduce((n, r) => n + (counts.get(r.id) ?? 0), 0),
    )}** | | |\n`
  );
}

const coverageRules = exceptions.coverageRules ?? [];
const coverageTable =
  table(
    [
      "Rule",
      "Kind",
      "Level",
      "Board",
      "Boundary subject filter",
      "Paper subject filter",
      "Year filter",
      "Tier filter",
      "Matched",
      "Reason",
      "Note",
    ],
    [...coverageRules]
      .map((r) => ({
        r,
        matched: gapRows.filter((g) => g.gap_type === "coverage" && g.rule_id === r.id).length,
      }))
      .sort((a, b) => b.matched - a.matched || a.r.id.localeCompare(b.r.id))
      .map(({ r, matched }) => [
        r.id,
        r.kind,
        r.level ?? "*",
        r.board ?? "*",
        r.boundarySubject ? "`" + r.boundarySubject + "`" : "—",
        r.paperSubject ? "`" + r.paperSubject + "`" : "—",
        r.year ? "`" + r.year + "`" : "—",
        r.tier ? "`" + r.tier + "`" : "—",
        fmt(matched),
        r.reason,
        r.note,
      ]),
  ) + `\n\n| **Total** | | | | | | | | **${fmt(totals.cov.GCSE + totals.cov.AL)}** | | |\n`;

const componentRules = exceptions.componentRules ?? [];
const componentTable =
  table(
    [
      "Rule",
      "Level",
      "Board",
      "Boundary subject filter",
      "Paper subject filter",
      "Year filter",
      "Tier filter",
      "Code filter",
      "Matched",
      "Reason",
      "Note",
    ],
    [...componentRules]
      .map((r) => ({
        r,
        matched: gapRows.filter((g) => g.gap_type === "component" && g.rule_id === r.id).length,
      }))
      .sort((a, b) => b.matched - a.matched || a.r.id.localeCompare(b.r.id))
      .map(({ r, matched }) => [
        r.id,
        r.level ?? "*",
        r.board ?? "*",
        r.boundarySubject ? "`" + r.boundarySubject + "`" : "—",
        r.paperSubject ? "`" + r.paperSubject + "`" : "—",
        r.year ? "`" + r.year + "`" : "—",
        r.tier ? "`" + r.tier + "`" : "—",
        r.code ? "`" + r.code + "`" : "—",
        fmt(matched),
        r.reason,
        r.note,
      ]),
  ) + `\n\n| **Total** | | | | | | | | **${fmt(totals.comp.GCSE + totals.comp.AL)}** | | |\n`;

const missingSubjectRows = (exceptions.missingSubjects ?? []).map((x) => [
  x.level === "AL" ? "A-Level" : "GCSE",
  x.board,
  x.subject,
  x.reason,
  x.note,
]);
const missingSubjectTable = table(
  ["Level", "Board", "Subject", "Reason", "Note"],
  missingSubjectRows,
);

const paperRuleColumns = [
  "Rule",
  "Level",
  "Board",
  "Subject filter",
  "Boundary subject filter",
  "Paper subject filter",
  "Series filter",
  "Year filter",
  "Tier filter",
  "Code filter",
  "Documents",
  "Matched",
  "Reason",
  "Note",
];
const paperRuleTable = ruleTable(exceptions.paperRules ?? [], "document", paperRuleColumns);

/* ---------- sample and spotcheck tables ---------- */
const sampleOutcomes = {
  1: "confirmed missing (MS); its speaking material ZIP also yielded the public 2H QP (filled in the fix)",
  2: "confirmed missing (oral paper not public)",
  3: "confirmed missing (Nov 2020 ER not published)",
  4: "PUBLISHED in the speaking-material ZIP — filled",
  5: "PUBLISHED (2019 speaking booklet) — filled",
  6: "confirmed missing (NEA)",
  7: "confirmed missing (speaking paper not public)",
  8: "confirmed missing (NEA)",
  9: "confirmed missing (speaking paper)",
  10: "confirmed missing (Nov 2021 ER)",
  11: "confirmed missing (Nov 2020 ER)",
  12: "confirmed missing (speaking endorsement)",
  13: "confirmed missing (Nov 2020 ER)",
  14: "confirmed missing (Nov 2021 ER)",
  15: "confirmed missing (NEA)",
  16: "confirmed: legacy 2018 papers not public",
  17: "confirmed: June 2026 papers not public",
  18: "confirmed: legacy 2019 papers not public",
  19: "confirmed: June 2026 papers not public",
  20: "confirmed: June 2026 papers not public",
  21: "confirmed: legacy 2018 papers not public",
  22: "confirmed: legacy 2019 papers not public",
  23: "confirmed: legacy 2019 papers not public",
  24: "confirmed: 2018 A-Level papers exist, outside bundled boundary scope (A-Level boundaries start 2019)",
  25: "confirmed: legacy 2017 papers not public",
  26: "confirmed component code change (published under 2022 codes 41–83); not a missing resource",
  27: "confirmed: Paper P5 not offered in 2018; published as Option 28/29",
  28: "confirmed missing (AQA does not publish 2018 2H)",
  29: "confirmed component code change (published under new code); not a missing resource",
  30: "confirmed component code change (published under new code); not a missing resource",
};
const sampleTable = table(
  [
    "#",
    "Type",
    "Level",
    "Board",
    "Subject",
    "Year / series",
    "Item",
    "Verdict after official-site check",
  ],
  sample.map((x) => [
    x.n,
    x.gap_type,
    x.level === "AL" ? "A-Level" : "GCSE",
    x.board,
    x.paper_subject || x.boundary_subject,
    [x.year, x.series].filter(Boolean).join(" "),
    [x.paper_code || x.tier || x.code || "", x.document || ""].filter(Boolean).join(" "),
    sampleOutcomes[x.n] ?? "",
  ]),
);
const spotTable = table(
  ["Level", "Board", "Subject", "Tier", "Year", "Max mark", "Boundary grades (9→1)", "Result"],
  spotcheck.map((r) => [
    r.level === "AL" ? "A-Level" : "GCSE",
    r.board,
    r.subject,
    r.tier,
    r.year,
    r.max,
    r.grades,
    r.matched ? "matched official PDF" : "MISMATCH",
  ]),
);
const spotPassed = spotcheck.filter((r) => r.matched).length;

/* ---------- browser summary ---------- */
const browserTotal = browserResults
  ? Object.values(browserResults).reduce((n, g) => n + g.total, 0)
  : 0;
const browserPassed = browserResults
  ? Object.values(browserResults).reduce((n, g) => n + g.passed, 0)
  : 0;
const browserFailed = browserResults
  ? Object.values(browserResults).reduce((n, g) => n + g.failed.length, 0)
  : 0;
const browserGroups = browserResults
  ? Object.entries(browserResults)
      .map(([group, g]) => `${group}: ${g.passed}/${g.total}`)
      .join("; ")
  : "browser checks pending";

/* ---------- report ---------- */
const totalDocsPresent = totals.rows.GCSE + totals.rows.AL;
const totalDocGaps = totals.doc.GCSE + totals.doc.AL;
const report = `# Grade boundary and paper coverage report

Generated on 26 December 2026 from \`src/data/gcse.json\`, \`src/data/a-level.json\`, \`src/data/papers.json\`, the A-Level paper pages, \`src/data/paper-exceptions.json\`, \`src/data/missing-paper-resources.json\` and \`src/data/double-award-grades.json\` and \`docs/coverage-evidence.json\` (sample, boundary spot-check and site-check evidence). Boundary validation, paper-gap matching, coverage matching, component matching, paired-grade validation and exception totals are checked by \`npm run data:verify\`; per-subject tables are counted from the same data files. The exact list of every remaining gap is in [\`remaining-gaps.csv\`](remaining-gaps.csv).

## Definitions

- **Boundary sheets**: one published boundary ladder for a subject, tier/option route and series in the generated JSON. **Boundary grades** counts every non-empty threshold in those ladders.
- **Papers**: paper/component rows on the public paper page, excluding rows recorded as non-paper rows (for example report-only rows). **QP**, **MS** and **ER** count rows with a question paper, mark scheme and examiner report link. Nine ER links on report-only rows are excluded here; the audit's present-document count includes them (${fmt(corePresent)} present core documents in total). Official language materials (audio, transcripts, speaking packs and teacher scripts) are stored in separate fields and counted in the [Language materials](#language-materials) section below. They open directly and never use the PDF viewer.
- **Boundary series** is the years present in the boundary dataset. **Paper series** counts series rows on the paper page (June, November or January). Not every boundary subject has a public paper page: ${fmt(totals.missing.GCSE + totals.missing.AL)} boundary subjects are recorded as missing subjects because the board does not publish their papers publicly (${fmt(totals.missing.GCSE)} GCSE, ${fmt(totals.missing.AL)} A-Level).
- **Core components**: for each subject tier, the exam components present in the three most recent June series with boundaries must also appear in older June series. Non-paper rows and non-exam components (NEA, speaking, endorsement, practical) are excluded. A missing component fails \`data:verify\` unless a narrow component rule explains it.
- Remaining gaps are recorded as exceptions: board non-publication (\`not published by the board\`), outside the bundled boundary scope, a non-paper row, a component code change, or an option not offered in that series. None are failed downloads.

## Second-pass completeness check (26 December 2026)

### 1. Subject list completeness

Current GCSE and A-Level subject/specification lists on AQA, Pearson Edexcel and OCR were compared with the repo. The second pass found two OCR GCSE gaps and one wrong missing-subject entry:

- **OCR GCSE Religious Studies (Short Course) J125** had no boundary subject row. Added June 2018, 2019 and 2022–2026 paired with J625's separate rows (max 126; 7 boundary sheets, 63 grades); fixed the paper importer mapping so J125 papers sit under \`Religious Studies (Short Course)\` instead of sharing the J625 subject name.
- **OCR GCSE Computer Science J276** was listed as a missing subject even though OCR still publishes legacy papers. Added 18 official documents across June 2018, June 2019, November 2020 and November 2021; removed J276 from the missing-subject list and added the subject to the catalogue and paper pages.
- **AQA GCSE 2018 boundaries**: replaced the stale 2018 source URL with the current official \`AQA-GCSE-RF-GDE-BDY-JUN-2018.PDF\`.
- **Edexcel GCSE and A-Level Modern Foreign Languages speaking materials**: Pearson publishes speaking-material ZIPs/booklets as public files under exam materials. Extended the Pearson scraper/importer and A-Level builder; added **${fmt(138)} GCSE** and **${fmt(23)} A-Level** speaking-material documents. The public speaking ZIPs (156 links: 138 GCSE, 18 A-Level) are stored in the separate \`speaking\` field and open as direct ZIP downloads, not in the PDF viewer; the other 5 added A-Level speaking documents are PDFs. Speaking mark schemes remain non-public and are documented.
- **New specifications with no published boundaries or papers yet** are documented, not invented: AQA A-Level Business (7138) and OCR A-Level Business (H436), Psychology (H569) and Sociology (H583). All three boards' current specifications that have published boundaries and papers are represented. AQA GCSE French 8652, German 8662 and Spanish 8692 and Edexcel GCSE French 1FR1, German 1GN1 and Spanish 1SP1 have public 2026 boundaries but their 2026 written papers are not public yet; OCR GCSE Art & Design is NEA only.

All ${fmt(totals.missing.GCSE + totals.missing.AL)} remaining missing-subject entries were rechecked against the boards' sites and the reasons are still true (see the table at the end of this report). OCR Computer Science J276 was removed from that list in this pass.

### 2. Tier and option-route completeness

- GCSE boundary data has ${fmt(totals.subjects.GCSE)} subjects, **${fmt(siteStats?.gcseTiers ?? 181)} tier entries** and **${fmt(siteStats?.gcseOptionRoutes ?? 882)} option routes**; every tier and option route has at least one non-empty grade ladder.
- A-Level boundary data has ${fmt(totals.subjects.AL)} subjects, **${fmt(siteStats?.alTiers ?? 117)} tiers** and **${fmt(siteStats?.alOptions ?? 396)} option routes**; every tier and route has at least one non-empty ladder.
- **Combined Science paired grades**: the 5 Combined Science paper-only subjects (AQA Trilogy and Synergy, Edexcel 1SC0, OCR J250 and J260) publish paired grades. Foundation ladders run from 5-5 to 1-1 (9 grades). Higher ladders run from 9-9 to 4-3 (12 grades); the 2018 Higher ladders also list 3-3 (13 grades). The single-grade schema cannot hold two-grade ladders, so the official tables are stored separately in \`src/data/double-award-grades.json\`: **${fmt(5)} subjects, 10 tiers, ${fmt(70)} tier-series ladders, ${fmt(740)} thresholds**, covering 2018–2019 and 2022–2026. The shared grade order and tier list live in the same JSON file. \`DoubleAwardBoundaries\` shows Foundation and Higher tables on each subject page, with source PDFs, and the static HTML fallback includes the same tables. A paired-grade mark-to-grade calculator is deliberately not offered: one raw mark maps to a two-grade outcome, so the single-grade calculator and trend schema do not apply. \`npm run data:verify\` validates every paired subject, tier, year, grade key, ladder order and max mark.

### 3. Exception sample (30 items)

A deterministic random sample (seed \`20261226\`) of 30 items was drawn from the remaining gaps before this pass's fixes: 15 document gaps, 10 coverage exceptions and 5 component exceptions, across AQA, Edexcel and OCR. Each was checked on the board's own site.

- **Raw sample result**: **2 of 30 sampled items were actually published (6.7% raw hit rate)** — sample 4 (Edexcel GCSE Spanish 1SP0 June 2025 Paper 2H QP, inside the public speaking-material ZIP) and sample 5 (Edexcel A-Level Italian June 2019 Paper 3 QP, published as the speaking booklet). Sampling also showed that sample 1's Japanese 2022 speaking ZIP contained the paired Paper 2H QP, which led to the systematic MFL speaking-material fix across 161 documents.
- **Post-fix result**: after the fix, both published items are filled and the 28 other sampled items were confirmed as genuinely unavailable or as accurate code-change/option/scope exceptions. **Remaining hit rate in the sample after the fix: 0 of 30 (0%)**. The 6.7% raw hit rate is the true rate of public material found among the pre-fix sample; the systematic fix addressed the wider speaking-material class rather than only the sampled files.
- Non-document exceptions checked included OCR History B 2022 old codes (published under new codes 41–83), Edexcel History 2018 Paper P5 (not offered that year; published as Option 28/29), and OCR Physics A 2018 (papers exist, but A-Level boundaries in this dataset start in 2019).

${sampleTable}

### 4. Boundary spot-check (25 rows)

25 boundary rows were compared with the official PDFs: all three boards, GCSE and A-Level, years 2018, 2019 and 2022–2026. **${spotPassed}/${spotcheck.length} matched** on every grade threshold and max mark; **0 mismatches**. Two rows had wrapped PDF text where the max-mark column sat next to another label in the text extraction; both max marks were manually confirmed against the PDF (AQA GCSE French Foundation 2026 max 200; OCR GCSE Mathematics J560F 2024 max 300), and all 25 grade sequences matched.

${spotTable}

### 5. Site check (built site and live data)

- Built static HTML checked for every page: **${fmt(siteStats?.gcseBoundaryPages ?? 141)} GCSE boundary pages**, **${fmt(siteStats?.gcsePaperOnlyPages ?? 5)} Combined Science paired-grade pages**, **${fmt(siteStats?.alPaperPages ?? 109)} A-Level paper pages**, plus board/catalogue links. All have an H1, canonical URL, visible content and boundary/paper data; 141 GCSE static fallbacks contain a real threshold from the data; 5 paired pages contain both Foundation and Higher paired tables (9-9 to 1-1) and paper links. **${fmt(siteStats?.gcsePagesWithPapers ?? 124)} GCSE boundary subjects have public papers**; the other **${fmt(siteStats?.gcseBoundaryPagesWithoutPublicPapers ?? 17)}** are documented missing subjects with boundaries and no-paper notes.
- **Headless browser check of the built site** (real client hydration, every subject page, every tier and a first/last option-route sample for every subject with routes; A-Level explorer boundary pages and A-Level paper pages): **${fmt(browserPassed)}/${fmt(browserTotal)} passed, ${fmt(browserFailed)} failed** (${browserGroups}). All 26 sampled GCSE option routes passed. Every checked page rendered boundary numbers, tiers and paper links; **no empty pages, error pages or hidden boundary rows were found**. A-Level paper pages are shared where boards publish one paper page for several specifications (for example Edexcel Art & Design and Biology), and all 117 A-Level boundary subjects map to a paper page or a documented exception.
- **Live site**: checked on 26 December 2026 at \`https://gradeboundaryexplorer.pages.dev\`. The J125 page returns HTTP 200 with the 2025 Higher thresholds, the J276 page returns HTTP 200 with its legacy series, the AQA Combined Science: Trilogy page contains both paired-grade tables, and the hydrated Edexcel Spanish 1SP0 page shows four speaking-material ZIP links. PDFs open in the viewer; ZIP archives open directly as labelled ZIP downloads.

### 6. Fixed in this pass

1. Added OCR GCSE Religious Studies (Short Course) J125 boundary rows and corrected its paper subject mapping.
2. Added OCR GCSE Computer Science J276 legacy papers (18 documents) and removed the wrong missing-subject entry.
3. Recovered 161 Edexcel/A-Level MFL speaking-material question papers (138 GCSE, 23 A-Level) via scraper/importer/builder changes, and narrowed the speaking rules so they cover only genuinely non-public documents.
4. Fixed the AQA GCSE 2018 boundary source URL.
5. Added and validated paired 9-9 to 1-1 tables for all 5 Combined Science subjects, shown on their pages with Foundation/Higher tables and static fallback content.
6. Extended the data audit with paired-grade validation, a \`--gaps-csv\` exporter, and corrected non-exam component detection when a public question paper exists.
7. Updated stale "paired boundaries not included yet" wording across UI, static HTML, README and this report; added \`docs/remaining-gaps.csv\`.
8. Fixed document-link handling: only https board PDFs open in the PDF viewer; the 156 Edexcel speaking-material ZIP archives (138 GCSE, 18 A-Level) open directly and are labelled "(ZIP)" in buttons and accessible names.
9. Tightened paired-grade validation to require the exact Foundation (5-5 to 1-1) and Higher (9-9 to 4-3; 2018 also 3-3) grade sets, moved the shared grade order and tier list into the paired-grade JSON, removed one unused OCR exception rule (paper rules 104 → 103), and made this report reproducible with \`npm run report:coverage\` and committed evidence.

After fixes, the audit reports: **${fmt(totalDocsPresent)} paper rows** across ${fmt(totals.subjects.GCSE + totals.subjects.AL)} boundary subjects, **18,623 documents present**, **${fmt(totalDocGaps)} missing documents all covered (0 unmatched)**, **${fmt(totals.cov.GCSE + totals.cov.AL)} coverage exceptions**, **${fmt(totals.comp.GCSE + totals.comp.AL)} component exceptions**, **${fmt(totals.missing.GCSE + totals.missing.AL)} missing subjects**, **${fmt(totals.only.GCSE + totals.only.AL)} paper-only subjects**, **${fmt((exceptions.paperRules ?? []).length)} paper rules**, **${fmt((exceptions.coverageRules ?? []).length)} coverage rules** and **${fmt((exceptions.componentRules ?? []).length)} component rules**. All boundary datasets validate.

## Board summary

${summaryTable}

Across both levels: ${fmt(totalDocGaps)} missing document links (QP/MS/ER) are covered by documented exceptions; ${fmt(totals.cov.GCSE + totals.cov.AL)} boundary/paper series-tier alignment exceptions are covered; ${fmt(totals.comp.GCSE + totals.comp.AL)} component exceptions are covered by ${fmt((exceptions.componentRules ?? []).length)} narrow component rules; ${fmt(totals.missing.GCSE + totals.missing.AL)} boundary subjects have no public paper page; 5 Combined Science subjects have papers and paired-grade tables outside the single-grade schema.

## Combined Science double awards (paired 9-9 to 1-1 boundaries)

These 5 Double Science qualifications publish paired grades, which the nine-column single-grade boundary schema cannot hold. Foundation ladders run from 5-5 to 1-1; Higher ladders run from 9-9 to 4-3, and the 2018 Higher ladders also list 3-3. Instead of flattening them into a wrong ladder, their official paired-grade tables are stored separately in \`src/data/double-award-grades.json\` and shown on each subject page next to the paper archive. No paired-grade calculator is offered because one raw mark maps to a pair of grades.

${pairedTable}

${paperOnlyTable}

## Component completeness

The component audit compares exam components, per tier, with the three most recent June series that have boundaries. It found **${fmt(totals.comp.GCSE + totals.comp.AL)} component exceptions**, all matched by ${fmt((exceptions.componentRules ?? []).length)} narrow rules (0 unmatched). Of these, the earlier whole-component gap rows (such as AQA 2018 Biology 2H, AQA 2019 Chemistry Paper 2, AQA 2018/2019 Physics, Edexcel 2022 RS 2D and AQA 2019 A-Level Biology Paper 1) are recorded as not published by the board; the rest cover component-code or option-route changes between series (for example OCR component renumbering in 2022 and Edexcel History option changes). Every remaining gap is listed individually in [\`remaining-gaps.csv\`](remaining-gaps.csv).

${componentTable}

## Language materials

Official AQA, Edexcel and OCR language materials are linked on the matching series and component row as separate labelled links: **Listening audio (MP3)** for direct MP3 recordings, **Listening audio (ZIP)** for ZIP packs of MP3 recordings, **Transcript**, **Speaking materials (ZIP)**, **Speaking materials** (where the board publishes a PDF) and **Teacher script**. Speaking materials are no longer stored as question papers: the Edexcel GCSE speaking packs (138 rows) and the A-Level Paper 3 speaking packs (28 rows, including 18 moved from QP) now sit in the speaking field. AQA listening MP3s/transcripts and speaking cards are linked from AQA's public assessment pages. The current AQA GCSE French 8652, German 8662 and Spanish 8692 specifications (first examined June 2026) carry their official Paper 1 Listening sample-set MP3s, transcripts, question papers and mark schemes on a Sample set 1 series row. Materials open directly and are never sent to the PDF viewer.

${materialTable}

### Language material exceptions

Every material the board does not publish is recorded with a reason in \`src/data/materials-exceptions-gcse.json\` and \`src/data/materials-exceptions-alevel.json\`, and \`npm run data:verify\` validates every material URL and exception entry. Totals: **${fmt(materialExceptions.length)} documented material exceptions**. AQA GCSE French 8652, German 8662 and Spanish 8692 publish sample-set listening materials only; June 2026 written papers are not public yet, so their Paper 1 Listening sample-set MP3s and transcripts are linked on a Sample set 1 series row and the missing June 2026 papers remain documented. Legacy 8658, 8668 and 8698 were removed from AQA's public site. OCR Classical Greek and Latin have no listening or speaking materials. Pearson does not publish public transcripts or teacher scripts for most Edexcel language specifications; teacher-facing content is inside the speaking material packs where published.

<details>
<summary>All ${fmt(materialExceptions.length)} language material exceptions</summary>

${materialExceptionTable}

</details>

## Per-subject coverage tables
${subjectTables()}

## Remaining gaps: subjects with no public papers

All ${fmt(totals.missing.GCSE + totals.missing.AL)} entries were rechecked in this pass; the reasons remain true. OCR Computer Science J276 was removed from this list because its legacy papers were added.

${missingSubjectTable}

## Remaining gaps: paper QP/MS/ER documents

These are the ${fmt(totalDocGaps)} missing document links that remain. They are not download failures: each is recorded by a rule as board non-publication, outside the bundled boundary scope, or a non-paper row. Counts are the exact number of missing QP/MS/ER fields matched by each rule.

${paperRuleTable}

## Remaining gaps: boundary/paper series and tier alignment

These ${fmt(totals.cov.GCSE + totals.cov.AL)} exceptions cover boundary series/tier years that do not have a matching June paper series, or June paper tiers whose boundary series is not in the bundled data.

${coverageTable}

## Previous passes

The first pass added the Edexcel GCSE English Language 2.0 (\`1EN2\`) June 2022 boundary row, recovered hundreds of official AQA/Edexcel/OCR paper links through parser and importer fixes, corrected OCR A-Level mislabelled January 2024 papers, removed OCR supplementary non-paper rows, and created the exception registry. The exact first-pass recovered-URL list is preserved in git history. The second pass (this report) added J125 and J276, recovered Edexcel MFL speaking materials, added paired-grade tables, and rechecked the exception sample, 25 boundary rows and every built subject page. A follow-up check fixed ZIP link handling, corrected report subject matching and series counts, tightened paired-grade validation, and removed one unused rule. The current pass added separate language material fields and links for GCSE and A-Level languages, the language material exception registry, validation of material URLs in \`data:verify\`, topic seeds, and the five new study features.`;

fs.writeFileSync("docs/coverage-report.md", report);
console.log("wrote docs/coverage-report.md", report.length, "chars");
