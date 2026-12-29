/**
 * Tiny client-side PDF writer for revision notes.
 *
 * No dependency and no server: it lays out plain text blocks on A4 pages using
 * the standard PDF Helvetica fonts and returns the finished PDF bytes. The
 * Download PDF button turns the rendered note into blocks, calls
 * buildNotePdf(), and saves the result with a Blob download.
 */

export type PdfBlock =
  | { kind: "heading"; level: 2 | 3 | 4; text: string; newPage?: boolean }
  | { kind: "paragraph"; text: string }
  | { kind: "listItem"; text: string; marker: string }
  | { kind: "tableRow"; cells: string[]; header?: boolean }
  | { kind: "spacer" };

export type NotePdfInput = {
  title: string;
  subtitle?: string;
  blocks: PdfBlock[];
};

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const MARGIN_X = 50;
const MARGIN_TOP = 56;
const MARGIN_BOTTOM = 56;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;

// Helvetica AFM widths for printable ASCII (32..126), per 1000 units.
const HELVETICA = [
  278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556,
  556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667,
  611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667,
  667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500,
  222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584,
];
const HELVETICA_BOLD = [
  278, 333, 474, 556, 556, 889, 722, 238, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556,
  556, 556, 556, 556, 556, 556, 556, 333, 333, 584, 584, 584, 611, 975, 722, 722, 722, 722, 667,
  611, 778, 722, 278, 556, 722, 611, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667,
  667, 611, 333, 278, 333, 584, 556, 333, 556, 611, 556, 611, 556, 333, 611, 611, 278, 278, 556,
  278, 889, 611, 611, 611, 611, 389, 556, 333, 611, 556, 778, 556, 556, 500, 389, 280, 389, 584,
];

type Font = "F1" | "F2" | "F3";

/** Characters that WinAnsi (Helvetica's encoding) cannot draw, and their ASCII stand-ins. */
const SYMBOL_MAP: Record<string, string> = {
  "\u00a0": " ",
  "\u2013": "-",
  "\u2014": "-",
  "\u2212": "-",
  "\u2018": "'",
  "\u2019": "'",
  "\u201c": '"',
  "\u201d": '"',
  "\u2026": "...",
  "\u2022": "-",
  "\u00b7": "-",
  "\u2192": "->",
  "\u21d2": "=>",
  "\u2194": "<->",
  "\u2265": ">=",
  "\u2264": "<=",
  "\u2260": "!=",
  "\u2248": "~=",
  "\u221a": "sqrt",
  "\u00d7": "x",
  "\u00f7": "/",
  "\u00b1": "+/-",
  "\u221e": "infinity",
  "\u221d": "proportional to",
  "\u00b2": "^2",
  "\u00b3": "^3",
  "\u00b9": "^1",
  "\u2070": "^0",
  "\u2074": "^4",
  "\u2075": "^5",
  "\u2076": "^6",
  "\u2077": "^7",
  "\u2078": "^8",
  "\u2079": "^9",
  "\u207b": "-",
  "\u207a": "+",
  "\u2080": "0",
  "\u2081": "1",
  "\u2082": "2",
  "\u2083": "3",
  "\u2084": "4",
  "\u2085": "5",
  "\u2086": "6",
  "\u2087": "7",
  "\u2088": "8",
  "\u2089": "9",
  "\u0394": "Delta ",
  "\u03b4": "delta ",
  "\u03b8": "theta ",
  "\u03bb": "lambda ",
  "\u03bc": "micro ",
  "\u03c0": "pi ",
  "\u03c9": "omega ",
  "\u03b1": "alpha ",
  "\u03b2": "beta ",
  "\u03b3": "gamma ",
  "\u03c1": "rho ",
  "\u03c3": "sigma ",
  "\u2126": "ohm",
  "\u03a9": "ohm ",
  "\u00bd": "1/2",
  "\u00bc": "1/4",
  "\u00be": "3/4",
};

/** Turn note text into WinAnsi-safe text. */
export function pdfSafeText(input: string): string {
  let out = "";
  for (const ch of String(input ?? "")) {
    const mapped = SYMBOL_MAP[ch];
    if (mapped !== undefined) {
      out += mapped;
      continue;
    }
    const code = ch.codePointAt(0) ?? 32;
    if (code === 10 || code === 13 || code === 9) out += " ";
    else if (code < 32 || code === 127) continue;
    else if (code >= 128 && code <= 159) out += " ";
    else if (code <= 255) out += ch;
    else out += "?";
  }
  return out.replace(/[ \t]{2,}/g, " ");
}

function charWidth(code: number, bold: boolean): number {
  const table = bold ? HELVETICA_BOLD : HELVETICA;
  if (code >= 32 && code <= 126) return table[code - 32] ?? 556;
  // Latin-1 accented letters are roughly as wide as the unaccented glyphs;
  // 556 keeps wrapping safe for the few characters outside the ASCII table.
  return 556;
}

/** Width of a string in points at a given font size. */
export function measureText(text: string, size: number, bold = false): number {
  let units = 0;
  for (let i = 0; i < text.length; i += 1) units += charWidth(text.charCodeAt(i), bold);
  return (units / 1000) * size;
}

function wrapText(text: string, size: number, bold: boolean, maxWidth: number): string[] {
  const safe = pdfSafeText(text).trim();
  if (!safe) return [];
  const words = safe.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measureText(candidate, size, bold) <= maxWidth) {
      current = candidate;
      continue;
    }
    if (current) lines.push(current);
    // Break a single word that is wider than the line.
    if (measureText(word, size, bold) <= maxWidth) {
      current = word;
      continue;
    }
    let chunk = "";
    for (const ch of word) {
      if (measureText(chunk + ch, size, bold) > maxWidth && chunk) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk += ch;
      }
    }
    current = chunk;
  }
  if (current) lines.push(current);
  return lines;
}

function escapePdfString(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

type TextOp = { x: number; y: number; font: Font; size: number; text: string; gray?: number };

class Layout {
  pages: TextOp[][] = [[]];
  private current: TextOp[] = this.pages[0] as TextOp[];
  y = PAGE_HEIGHT - MARGIN_TOP;

  newPage() {
    if (this.current.length === 0) return;
    this.current = [];
    this.pages.push(this.current);
    this.y = PAGE_HEIGHT - MARGIN_TOP;
  }

  ensure(height: number) {
    if (this.y - height < MARGIN_BOTTOM) this.newPage();
  }

  text(x: number, font: Font, size: number, text: string, gray?: number) {
    const op: TextOp = { x, y: this.y, font, size, text };
    if (gray !== undefined) op.gray = gray;
    this.current.push(op);
  }

  lines(
    lines: string[],
    opts: { x: number; font: Font; size: number; lineHeight: number; gray?: number },
  ) {
    for (const line of lines) {
      this.ensure(opts.lineHeight);
      this.text(opts.x, opts.font, opts.size, line, opts.gray);
      this.y -= opts.lineHeight;
    }
  }
}

function layoutBlocks(input: NotePdfInput): Layout {
  const layout = new Layout();
  const titleLines = wrapText(input.title, 18, true, CONTENT_WIDTH);
  layout.lines(titleLines, { x: MARGIN_X, font: "F2", size: 18, lineHeight: 23 });
  if (input.subtitle) {
    const subLines = wrapText(input.subtitle, 10, false, CONTENT_WIDTH);
    layout.y -= 2;
    layout.lines(subLines, { x: MARGIN_X, font: "F1", size: 10, lineHeight: 13.5, gray: 0.35 });
  }
  layout.y -= 10;

  for (const block of input.blocks) {
    switch (block.kind) {
      case "heading": {
        const sizes = { 2: 15, 3: 12.5, 4: 11 } as const;
        const size = sizes[block.level] ?? 12;
        const lineHeight = size * 1.32;
        if (block.newPage) layout.newPage();
        else layout.y -= block.level === 2 ? 12 : 8;
        const lines = wrapText(block.text, size, true, CONTENT_WIDTH);
        layout.lines(lines, { x: MARGIN_X, font: "F2", size, lineHeight });
        layout.y -= 4;
        break;
      }
      case "paragraph": {
        const lines = wrapText(block.text, 10.5, false, CONTENT_WIDTH);
        layout.lines(lines, { x: MARGIN_X, font: "F1", size: 10.5, lineHeight: 14.6 });
        layout.y -= 5;
        break;
      }
      case "listItem": {
        const lines = wrapText(block.text, 10.5, false, CONTENT_WIDTH - 18);
        layout.ensure(14.6);
        layout.text(MARGIN_X, "F1", 10.5, pdfSafeText(block.marker || "-"));
        layout.lines(lines, { x: MARGIN_X + 18, font: "F1", size: 10.5, lineHeight: 14.6 });
        layout.y -= 2.5;
        break;
      }
      case "tableRow": {
        const size = 9.5;
        const lineHeight = 13;
        const cells = block.cells.length > 0 ? block.cells : [""];
        const columns = Math.max(
          1,
          ...input.blocks.map((b) => (b.kind === "tableRow" ? b.cells.length : 0)),
        );
        const colCount = Math.min(Math.max(cells.length, columns), 6);
        const colWidth = CONTENT_WIDTH / colCount;
        // Wrap each cell to its column, then print a line from every column that still has text.
        const wrapped = cells.map((cell) =>
          wrapText(cell, size, Boolean(block.header), colWidth - 8),
        );
        const rows = Math.max(1, ...wrapped.map((lines) => lines.length));
        for (let r = 0; r < rows; r += 1) {
          layout.ensure(lineHeight);
          for (let c = 0; c < Math.min(cells.length, colCount); c += 1) {
            const line = wrapped[c]?.[r];
            if (line) {
              layout.text(MARGIN_X + c * colWidth, block.header ? "F2" : "F1", size, line);
            }
          }
          layout.y -= lineHeight;
        }
        layout.y -= 1.5;
        break;
      }
      case "spacer":
        layout.y -= 8;
        break;
    }
  }
  return layout;
}

function buildContentStream(ops: TextOp[], pageNo: number, pageCount: number): string {
  const parts: string[] = [];
  for (const op of ops) {
    const gray = op.gray ?? 0;
    parts.push(
      `BT ${gray} g /${op.font} ${op.size} Tf 1 0 0 1 ${op.x.toFixed(2)} ${op.y.toFixed(2)} Tm (${escapePdfString(op.text)}) Tj ET`,
    );
  }
  const footer = `Page ${pageNo} of ${pageCount}`;
  const footerWidth = measureText(footer, 8.5);
  parts.push(
    `BT 0.45 g /F1 8.5 Tf 1 0 0 1 ${(PAGE_WIDTH - footerWidth) / 2} 28 Tm (${escapePdfString(footer)}) Tj ET`,
  );
  return parts.join("\n");
}

/** Build a complete PDF file for a note. Returns the raw bytes. */
export function buildNotePdf(input: NotePdfInput): Uint8Array {
  const layout = layoutBlocks(input);
  const pageCount = layout.pages.length;

  // Object numbers: 1 catalog, 2 pages, 3 F1, 4 F2, 5 F3, then page/content pairs.
  const objects: string[] = [];
  const add = (body: string) => {
    objects.push(body);
    return objects.length;
  };
  add("<< /Type /Catalog /Pages 2 0 R >>");
  add("<< /Type /Pages /Kids [] /Count 0 >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>");

  const pageObjectNumbers: number[] = [];
  for (let i = 0; i < pageCount; i += 1) {
    const stream = buildContentStream(layout.pages[i] ?? [], i + 1, pageCount);
    const contentNo = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const pageNo = add(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH.toFixed(2)} ${PAGE_HEIGHT.toFixed(2)}] ` +
        `/Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${contentNo} 0 R >>`,
    );
    pageObjectNumbers.push(pageNo);
  }
  objects[1] = `<< /Type /Pages /Kids [${pageObjectNumbers.map((n) => `${n} 0 R`).join(" ")}] /Count ${pageCount} >>`;

  let pdf = "%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n";
  const offsets: number[] = [];
  objects.forEach((body, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i += 1) bytes[i] = pdf.charCodeAt(i) & 0xff;
  return bytes;
}

/** Convert simple TeX from KaTeX's MathML annotation into readable plain text. */
export function texToPlain(tex: string): string {
  let out = tex;
  out = out.replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, "($1)/($2)");
  out = out.replace(/\\sqrt\s*\{([^{}]*)\}/g, "sqrt($1)");
  out = out.replace(/\\text\s*\{([^{}]*)\}/g, " $1 ");
  out = out.replace(/\\(?:times|cdot)/g, " x ");
  out = out.replace(/\\div/g, " / ");
  out = out.replace(/\\(?:,|;|!|quad|qquad|\s)/g, " ");
  out = out.replace(/\\Delta/g, "Delta ");
  out = out.replace(/\\theta/g, "theta ");
  out = out.replace(/\\lambda/g, "lambda ");
  out = out.replace(/\\mu/g, "micro ");
  out = out.replace(/\\pi/g, "pi ");
  out = out.replace(/\\Omega/g, "ohm ");
  out = out.replace(/\\(?:left|right)/g, "");
  out = out.replace(/\\[A-Za-z]+/g, " ");
  out = out.replace(/\^\{([^{}]*)\}/g, "^$1");
  out = out.replace(/_\{([^{}]*)\}/g, "_$1");
  out = out.replace(/[{}]/g, "");
  return out.replace(/\s{2,}/g, " ").trim();
}

function visibleText(node: Node): string {
  if (node.nodeType === 3) return node.textContent ?? "";
  if (node.nodeType !== 1) return "";
  const el = node as Element;
  if (el.classList.contains("katex")) {
    const annotation = el.querySelector('annotation[encoding="application/x-tex"]');
    const tex = annotation?.textContent ?? "";
    return tex ? ` ${texToPlain(tex)} ` : (el.textContent ?? "");
  }
  if (el.classList.contains("note-clip")) return "";
  if (el.tagName === "IMG") return el.getAttribute("alt") ? ` [${el.getAttribute("alt")}] ` : "";
  let out = "";
  for (const child of Array.from(el.childNodes)) out += visibleText(child);
  return out;
}

function clean(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

/** Turn the rendered note article into plain blocks for the PDF writer. */
export function noteHtmlToPdfBlocks(root: Element): PdfBlock[] {
  const blocks: PdfBlock[] = [];
  const pushParagraph = (text: string) => {
    const t = clean(text);
    if (t) blocks.push({ kind: "paragraph", text: t });
  };
  const walk = (parent: Element) => {
    for (const child of Array.from(parent.children)) {
      const el = child as HTMLElement;
      const tag = el.tagName.toLowerCase();
      if (el.classList.contains("note-clip")) continue;
      if (/^h[1-6]$/.test(tag)) {
        const level = Math.min(4, Math.max(2, Number(tag.slice(1)))) as 2 | 3 | 4;
        const heading: PdfBlock = { kind: "heading", level, text: clean(visibleText(el)) };
        if (el.hasAttribute("data-note-answers")) heading.newPage = true;
        if (heading.text) blocks.push(heading);
      } else if (tag === "p") {
        pushParagraph(visibleText(el));
      } else if (tag === "ul" || tag === "ol") {
        let n = 0;
        for (const li of Array.from(el.children)) {
          if (li.tagName.toLowerCase() !== "li") continue;
          n += 1;
          const marker = tag === "ol" ? `${n}.` : "-";
          const text = clean(visibleText(li));
          if (text) blocks.push({ kind: "listItem", text, marker });
        }
      } else if (tag === "table") {
        for (const tr of Array.from(el.querySelectorAll("tr"))) {
          const cells = Array.from(tr.children).map((cell) => clean(visibleText(cell)));
          const header = Array.from(tr.children).some(
            (cell) => cell.tagName.toLowerCase() === "th",
          );
          if (cells.length) blocks.push({ kind: "tableRow", cells, header });
        }
        blocks.push({ kind: "spacer" });
      } else if (tag === "pre") {
        const text = clean(el.textContent ?? "");
        if (text) blocks.push({ kind: "paragraph", text });
      } else if (
        el.classList.contains("note-math-block") ||
        el.classList.contains("katex-display")
      ) {
        pushParagraph(visibleText(el));
      } else if (tag === "blockquote") {
        pushParagraph(visibleText(el));
      } else if (tag === "hr") {
        blocks.push({ kind: "spacer" });
      } else if (tag === "details") {
        for (const inner of Array.from(el.children)) {
          if (inner.tagName.toLowerCase() === "summary") continue;
          walk(inner);
        }
      } else {
        walk(el);
      }
    }
  };
  walk(root);
  return blocks;
}

/** File name for a downloaded note PDF. */
export function notePdfFileName(slug: string): string {
  const base = String(slug || "note")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/^[^A-Za-z0-9]+/, "")
    .replace(/[^A-Za-z0-9]+$/, "");
  return `${base || "note"}.pdf`;
}
