/** Parsers for the official AQA, Edexcel and OCR A-Level grade-boundary PDFs.
 *
 *  Each parser returns the overall qualification rows only (never component
 *  rows) with shapes:
 *    AQA:      { code, title, max, grades: [A*, A, B, C, D, E] }
 *    Edexcel:  { code, title, papers, max, grades: [A*, A, B, C, D, E] }
 *    OCR:      { subject, code, compCode, opt, weighted, max, grades: [...] }
 *  The importer maps these published rows to subjects and routes; the PDFs
 *  themselves never contain the site's subject names or option labels. */
import fs from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pdfjs = require("pdf-parse/lib/pdf.js/v1.10.100/build/pdf.js");

async function openPdf(file) {
  return pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(file)) }).promise;
}

/** Group glyph runs into visual lines, inserting a space only for real gaps. */
function linesOf(items) {
  const list = items
    .map((it) => ({ str: it.str, x: it.transform[4], y: it.transform[5], w: it.width || 0 }))
    .filter((it) => it.str.trim());
  const rows = [];
  for (const it of list) {
    let row = rows.find((r) => Math.abs(r.y - it.y) <= 2.5);
    if (!row) {
      row = { y: it.y, items: [] };
      rows.push(row);
    }
    row.items.push(it);
  }
  rows.sort((a, b) => b.y - a.y);
  return rows.map((r) => {
    r.items.sort((a, b) => a.x - b.x);
    let line = "";
    let prev = null;
    for (const it of r.items) {
      if (prev && it.x - (prev.x + prev.w) > 1.2) line += " ";
      line += it.str;
      prev = it;
    }
    return line.replace(/\s+/g, " ").trim();
  });
}

async function documentLines(file) {
  const doc = await openPdf(file);
  const lines = [];
  for (let p = 1; p <= doc.numPages; p += 1) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent({ disableCombineTextItems: true });
    lines.push(...linesOf(content.items));
  }
  return lines;
}

/* ------------------------------------------------------------------ AQA */

/** AQA tables are column-aligned: code left, title at x 95-330, max mark at
 *  x ~340 and one column per grade. The second worksheet repeats entries as
 *  notional components ("7127/1", "7201/C"); those rows carry a slash code and
 *  are never overall boundaries. */
export async function parseAqaPdf(file) {
  const doc = await openPdf(file);
  const rows = [];
  const skipped = [];
  for (let p = 1; p <= doc.numPages; p += 1) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent({ disableCombineTextItems: true });
    const items = content.items
      .map((it) => ({ str: it.str.trim(), x: it.transform[4], y: it.transform[5] }))
      .filter((it) => it.str);
    const lines = [];
    for (const it of items) {
      let line = lines.find((l) => Math.abs(l.y - it.y) <= 2);
      if (!line) {
        line = { y: it.y, items: [] };
        lines.push(line);
      }
      line.items.push(it);
    }
    for (const line of lines) {
      line.items.sort((a, b) => a.x - b.x);
      const first = line.items[0];
      if (first.x > 160 || !/^\d{4}[A-Z]{0,2}$/.test(first.str)) continue;
      if (line.items.some((it) => /^\d{4}[A-Z]*\/[A-Z0-9]+$/.test(it.str))) continue;
      const code = first.str;
      const title = line.items
        .filter((it) => it.x >= 95 && it.x < 330 && it !== first && !/^\d{4}[A-Z]*$/.test(it.str))
        .map((it) => it.str)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      if (!title) continue;
      const nums = line.items
        .filter((it) => it.x >= 330 && /^[\d-]+$/.test(it.str))
        .map((it) => it.str);
      if (nums.length < 7) {
        skipped.push({
          page: p,
          code,
          title,
          raw: line.items.map((i) => `${i.str}@${Math.round(i.x)}`).join("|"),
        });
        continue;
      }
      const max = Number(nums[0]);
      const grades = nums.slice(1, 7).map((v) => (v === "-" ? null : Number(v)));
      rows.push({ code, title, max, grades });
    }
  }
  return { rows, skipped };
}

/* -------------------------------------------------------------- Edexcel */

/** Edexcel lists "A level overall grade boundaries" blocks. A row is either
 *  "<code> A Level <title> Subject <max> ..." (2022+) or "... Raw <max> ..."
 *  (2019); route rows are followed by a paper combination, printed as
 *  "Paper(s) ...", "Papers ..." or a bare line of paper tokens. Only Raw and
 *  Subject rows are overall boundaries; UMS rows belong to legacy modular
 *  subjects and are skipped. */
export async function parseEdexcelPdf(file) {
  const lines = await documentLines(file);
  const rows = [];
  let mode = null;
  let last = null;
  const paperToken = "(?:\\d{1,2}[A-Z]?|[A-Z]\\d{1,2})";
  const paperCombo = new RegExp(`^(${paperToken}(?:\\s+${paperToken})+)$`);
  for (const line of lines) {
    if (!line) continue;
    if (/^A level overall grade boundaries/i.test(line)) {
      mode = "alevel";
      last = null;
      continue;
    }
    if (/^AS overall grade boundaries/i.test(line)) {
      mode = "as";
      last = null;
      continue;
    }
    if (/^(AS unit|A2 unit|Cash-in) grade boundaries/i.test(line)) {
      mode = "other";
      last = null;
      continue;
    }
    if (mode !== "alevel") continue;
    let m = line.match(
      /^(9[A-Z0-9]{3})\s+A Level\s+(.+?)\s+(Raw|UMS|Subject)\s+(\d+)\s+((?:\d+\s+){6}\d+)\s*$/,
    );
    if (m) {
      const [, code, title, scale, max, tail] = m;
      if (scale === "UMS") {
        last = null;
        continue;
      }
      const vals = tail.trim().split(/\s+/).map(Number);
      last = { code, title: title.trim(), papers: "", max: Number(max), grades: vals.slice(0, 6) };
      rows.push(last);
      continue;
    }
    // 2019 Physics prints "9PH0 0 Raw 300 ..." instead of the subject title.
    m = line.match(/^(9[A-Z0-9]{3})\s+0\s+(Raw|Subject)\s+(\d+)\s+((?:\d+\s+){6}\d+)\s*$/);
    if (m) {
      const [, code, , max, tail] = m;
      const vals = tail.trim().split(/\s+/).map(Number);
      last = { code, title: "", papers: "", max: Number(max), grades: vals.slice(0, 6) };
      rows.push(last);
      continue;
    }
    const pm = last
      ? (line.match(/^Papers?\s*\(?s?\)?\s*:?\s*(.+)$/i) ?? line.match(paperCombo))
      : null;
    if (pm && /\d/.test(pm[1])) {
      last.papers = pm[1]
        .replace(/,/g, " ")
        .replace(/\s*&\s*/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    }
  }
  return rows;
}

/* ------------------------------------------------------------------ OCR */

/** OCR PDFs interleave A-Level and AS tables. A-Level subjects start with an
 *  "A Level <name>" heading and close with "AS Level qualification..." or
 *  "AS GCE ..." headings. Overall rows end in eight numbers (max, A*-E, U) and
 *  may carry an option prefix ("Option A: 11+21", "All options", "Route A:
 *  Option ..."). D&T prints its three weighted overalls without a label, so
 *  the component code before each weighted row names the endorsement. */
export async function parseOcrPdf(file) {
  const raw = await documentLines(file);
  const rows = [];
  const problems = [];
  const num = "[0-9]+(?:[.][0-9]+)?";
  const overallPattern = new RegExp(String.raw`Overall\s+((?:${num}\s+){6,7}${num})\s*$`);
  const isOptionText = (line) =>
    /^(?:Y\d|Option\b|Route\b|All\b)/.test(line) && !/^H\d{3}\b/.test(line);
  const isStructural = (line) =>
    !line ||
    /^A\s+Level\b/i.test(line) ||
    /^AS\s+(?:Level|GCE)\b/i.test(line) ||
    /^Max Mark\b/i.test(line) ||
    /^Published:/i.test(line) ||
    /^H\d{3}\b/.test(line) ||
    /^Marks?\b/i.test(line);
  let subject = null;
  let code = null;
  let compCode = null;
  let inAs = false;

  const pushRow = (fields, line) => {
    const nums = fields.numbers.trim().split(/\s+/).map(Number);
    if (nums.length !== 8) {
      problems.push({ subject, line });
      return;
    }
    let opt = fields.opt
      .trim()
      .replace(/^H\d{3}\s*/, "")
      .replace(/\s+/g, " ");
    if (/^All (?:other )?options$/i.test(opt)) opt = "";
    rows.push({
      subject,
      code,
      compCode,
      opt,
      weighted: fields.weighted,
      max: nums[0],
      grades: nums.slice(1, 7),
    });
  };

  for (let i = 0; i < raw.length; i += 1) {
    const line = raw[i];
    if (!line) continue;
    if (/^AS Level qualification/i.test(line) || /^AS GCE\s+/i.test(line)) {
      inAs = true;
      continue;
    }
    if (inAs) continue;
    const head = line.match(/^A\s+Level\s+(.+)$/i);
    if (head && !/qualification|notional|and notional/i.test(head[1]) && head[1].length < 70) {
      subject = head[1].trim().replace(/\s+/g, " ");
      const hc = subject.match(/\((H\d{3})\)\s*$/);
      code = hc ? hc[1] : null;
      compCode = null;
      continue;
    }
    if (!subject) continue;
    const cm = line.match(/^(H\d{3})\b/);
    if (cm) {
      if (!code) code = cm[1];
      if (!/\bOverall\b/.test(line)) compCode = cm[1];
    }
    if (!/\bOverall\b/.test(line) || /No Entries/i.test(line)) continue;

    // Weighted overalls (D&T endorsements, English Literature, PE).
    if (/weighted/i.test(line) && !/^Overall\s+\d/.test(line)) {
      const wm = line.match(overallPattern);
      if (!wm) {
        problems.push({ subject, line });
        continue;
      }
      pushRow({ opt: "", numbers: wm[1], weighted: true }, line);
      continue;
    }

    // Long option labels wrap around the Overall line:
    //   Y100 + (Y101 to Y112, ... + (Y301 to Y321,
    //   H505 Overall 200 153 ...
    //   Y318)
    // Stitch the label from the line before and the continuation line(s)
    // after; the parenthesis balance tells us where the label ends.
    const wrapped = line.match(
      new RegExp(String.raw`^(H\d{3})\s+Overall\s+((?:${num}\s+){6,7}${num})\s*$`),
    );
    if (wrapped) {
      const before = raw[i - 1] ? raw[i - 1].trim() : "";
      if (!isOptionText(before)) {
        problems.push({ subject, line });
        continue;
      }
      let label = before;
      const balance = (text) => (text.match(/\(/g) || []).length - (text.match(/\)/g) || []).length;
      let need = balance(label);
      let j = i + 1;
      while (need > 0 && j < raw.length) {
        const next = raw[j].trim();
        if (isStructural(next)) break;
        label += " " + next;
        need += balance(next);
        j += 1;
      }
      if (need !== 0) {
        problems.push({ subject, line });
        continue;
      }
      pushRow({ opt: label, numbers: wrapped[2], weighted: false }, line);
      continue;
    }

    const m = line.match(/^(?:(.*?)\s+)?Overall\s+((?:\d+(?:\.\d+)?\s+){6,7}\d+(?:\.\d+)?)\s*$/);
    if (!m) {
      problems.push({ subject, line });
      continue;
    }
    pushRow({ opt: m[1] || "", numbers: m[2], weighted: false }, line);
  }
  return { rows, problems };
}
