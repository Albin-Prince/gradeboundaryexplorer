/** Imports AQA June 2022-2026 from the column layout: one text row per entry,
 *  with the code at x<100, the title at x 100-310 and one column per grade. */
import fs from "node:fs";
import { createRequire } from "node:module";
import { optionFromTitle } from "./lib/option.mjs";
const req = createRequire(import.meta.url);
const pdfjs = req("pdf-parse/lib/pdf.js/v1.10.100/build/pdf.js");
const WRITE = process.argv.includes("--write");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let f = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          f += '"';
          i++;
        } else q = false;
      } else f += ch;
    } else if (ch === '"') q = true;
    else if (ch === ",") {
      row.push(f);
      f = "";
    } else if (ch === "\n") {
      row.push(f);
      rows.push(row);
      row = [];
      f = "";
    } else if (ch !== "\r") f += ch;
  }
  if (f || row.length) {
    row.push(f);
    rows.push(row);
  }
  return rows;
}
const toCsv = (c) =>
  c.map((v) => (/[",]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v)).join(",");

const SERIES = [
  ["June 2022", ".cache/aqa-gcse-June-2022.pdf"],
  ["June 2023", ".cache/aqa-gcse-June-2023.pdf"],
  ["June 2024", ".cache/aqa-gcse-June-2024.pdf"],
  ["June 2025", ".cache/aqa-gcse-June-2025.pdf"],
  ["June 2026", ".cache/a8c1634eeced8e0ef79b2d179398dfd2414ee291.pdf"],
];

const csvPath = "data/grade-boundaries-gcse.csv";
const csv = parseCsv(fs.readFileSync(csvPath, "utf8"));
const header = csv[0];
const existing = csv.slice(1).filter((r) => r.length > 5);

// Reuse the subject already recorded for a specification elsewhere in the file.
const subjectByCode = new Map();
for (const r of existing) {
  if (r[0] !== "AQA" || !r[2]) continue;
  const key = r[2].replace(/[A-Z]+$/, "");
  if (!subjectByCode.has(key)) subjectByCode.set(key, r[1]);
}
const PRETTY = {
  MATHEMATICS: "Maths",
  "DESIGN AND TECHNOLOGY": "DT",
  "PHYSICAL EDUCATION": "PE",
  "FOOD PREPARATION AND NUTRITION": "Food Prep",
  "CITIZENSHIP STUDIES": "Citizenship",
  "RELIGIOUS STUDIES": "RE",
  "MEDIA STUDIES": "Media Studies",
  "ENGLISH LANGUAGE": "English Language",
  "ENGLISH LITERATURE": "English Literature",
};
const pretty = (t) => {
  const base = t
    .replace(/\s*TIER\s+[FH]\s*$/, "")
    .replace(/\s*\([^)]*\)\s*$/, "")
    .trim();
  if (PRETTY[base]) return PRETTY[base];
  return base
    .toLowerCase()
    .replace(/\b[a-z]/g, (c) => c.toUpperCase())
    .replace(/\bAnd\b/g, "and")
    .replace(/\bOf\b/g, "of");
};

function headerFor(items) {
  const byY = [];
  for (const it of items) {
    let row = byY.find((r) => Math.abs(r.y - it.y) <= 2.5);
    if (!row) {
      row = { y: it.y, items: [] };
      byY.push(row);
    }
    row.items.push(it);
  }
  for (const row of byY) {
    const digits = row.items.filter((it) => /^[1-9]$/.test(it.str));
    if (new Set(digits.map((d) => d.str)).size < 9) continue;
    const map = {};
    for (const d of digits) map[d.str] = d.x;
    return map;
  }
  return null;
}

async function parsePdf(path) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(path)) }).promise;
  const rows = [];
  let lastHeader = null;
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    const items = content.items
      .map((it) => ({ str: it.str.trim(), x: it.transform[4], y: it.transform[5] }))
      .filter((it) => it.str);
    // The second worksheet repeats every entry with component codes; stop there.
    if (items.some((it) => /^\d{4}\/[A-Z0-9]+$/.test(it.str))) break;
    const header = headerFor(items) ?? lastHeader;
    if (!header) continue;
    lastHeader = header;
    const lines = [];
    for (const it of items) {
      let row = lines.find((r) => Math.abs(r.y - it.y) <= 2.5);
      if (!row) {
        row = { y: it.y, items: [] };
        lines.push(row);
      }
      row.items.push(it);
    }
    for (const row of lines) {
      row.items.sort((a, b) => a.x - b.x);
      const codeItem = row.items.find(
        (it) => it.x < 180 && /^(\d{4}[A-Z]{0,3}|\d{3}A\d{2})$/.test(it.str),
      );
      if (!codeItem) continue;
      const raw = codeItem.str;
      if (raw.includes("/")) continue;
      if (/^846[45]/.test(raw)) continue;
      const title = row.items
        .filter((it) => it !== codeItem && it.x >= 100 && it.x < 310)
        .map((it) => it.str)
        .join(" ")
        .trim();
      if (!title) continue;
      if (/\d{2,}/.test(title) && !/^HISTORY A\d{2}$/.test(title)) continue;
      const code = /^\d{3}A\d{2}$/.test(raw) && /^HISTORY/i.test(title) ? "8145" : raw;
      const numbers = row.items.filter((it) => it.x >= 310 && /^\d{1,3}$/.test(it.str));
      if (!numbers.length) continue;
      let max = null;
      const cells = Array(9).fill("");
      for (const num of numbers) {
        if (num.x < header["9"] - 15) {
          max = Number(num.str);
          continue;
        }
        let best = null;
        for (const d of Object.keys(header)) {
          const delta = Math.abs(header[d] - num.x);
          if (best === null || delta < best.delta) best = { d: Number(d), delta };
        }
        if (best && best.delta <= 12) cells[9 - best.d] = num.str;
      }
      if (max === null) continue;
      const present = cells.filter((c) => c !== "").map(Number);
      if (!present.length) continue;
      if (present.some((v, i) => i > 0 && v > present[i - 1])) continue;
      if (present[0] > max) continue;
      const tierMatch = /\bTIER\s+([FH])\b/.exec(title);
      const tier = tierMatch ? tierMatch[1] : "none";
      rows.push({ code, tier, title, max, cells });
    }
  }
  console.log("  parse " + path + ": pages " + doc.numPages + ", rows " + rows.length);
  const seen = new Set();
  const unique = [];
  for (const r of rows) {
    const key = [r.code, r.tier, r.title, r.cells.join(",")].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(r);
  }
  return unique;
}

const out = [];
for (const [series, path] of SERIES) {
  if (!fs.existsSync(path)) {
    console.log(series + ": missing " + path);
    continue;
  }
  const parsed = await parsePdf(path);
  const mapped = parsed.map((r) => {
    const base = r.code.replace(/[A-Z]+$/, "");
    const code = r.tier === "none" ? base : base + r.tier;
    const subject = subjectByCode.get(base) ?? pretty(r.title);
    return { ...r, code, subject, series };
  });
  const old = existing.filter((r) => r[0] === "AQA" && r[5] === series);
  const same = mapped.filter((r) => old.some((o) => o[2] === r.code && o[3] === r.title));
  console.log(
    series +
      ": parsed " +
      mapped.length +
      " rows, " +
      new Set(mapped.map((r) => r.subject)).size +
      " subjects; " +
      old.length +
      " existing, " +
      same.length +
      " matched",
  );
  const fresh = mapped.filter((r) => !old.some((o) => o[2] === r.code && o[3] === r.title));
  if (fresh.length)
    console.log(
      "  new rows: " +
        fresh.length +
        " -> " +
        fresh
          .slice(0, 8)
          .map((r) => r.code + " " + r.title + " " + r.max + " " + r.cells.join(","))
          .join(" | "),
    );
  const lost = old.filter((o) => !mapped.some((r) => r.code === o[2] && r.title === o[3]));
  if (lost.length)
    console.log(
      "  existing not in PDF: " +
        lost.length +
        " -> " +
        lost
          .slice(0, 5)
          .map((o) => o[2] + " " + o[3])
          .join(" | "),
    );
  const byKey = new Map();
  for (const r of mapped) {
    const k = r.code + "|" + r.title;
    if (!byKey.has(k)) byKey.set(k, new Set());
    byKey.get(k).add(r.max + ":" + r.cells.join(","));
  }
  const dupes = [...byKey].filter(([, v]) => v.size > 1);
  if (dupes.length)
    console.log(
      "  conflicting rows: " +
        dupes.length +
        " -> " +
        dupes
          .slice(0, 4)
          .map(([k, v]) => k + " :: " + [...v].join(" / "))
          .join(" | "),
    );
  if (process.argv.includes("--dump"))
    fs.writeFileSync(".cache/aqa-" + series.slice(-4) + ".json", JSON.stringify(mapped));
  out.push(...mapped);
}

if (WRITE) {
  const kept = existing.filter((r) => !(r[0] === "AQA" && SERIES.some(([s]) => s === r[5])));
  const added = out.map((r) =>
    toCsv([
      "AQA",
      r.subject,
      r.code,
      r.title,
      r.tier,
      r.series,
      String(r.max),
      ...r.cells,
      optionFromTitle(r.title, { board: "AQA", subject: r.subject }),
    ]),
  );
  fs.writeFileSync(
    csvPath,
    [toCsv(header), ...kept.map((r) => toCsv(r)), ...added].join("\n") + "\n",
  );
  console.log("written " + added.length + " AQA rows for " + SERIES.length + " series");
}
