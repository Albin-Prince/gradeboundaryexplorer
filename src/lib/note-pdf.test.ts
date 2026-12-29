import { describe, expect, it } from "vitest";

import {
  buildNotePdf,
  measureText,
  notePdfFileName,
  pdfSafeText,
  texToPlain,
  type PdfBlock,
} from "./note-pdf";

function text(bytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bytes.length; i += 1) out += String.fromCharCode(bytes[i] ?? 0);
  return out;
}

describe("client-side note PDF writer", () => {
  it("writes a valid PDF header, xref and EOF marker", () => {
    const pdf = buildNotePdf({
      title: "Energy stores and systems",
      subtitle: "AQA GCSE Physics · Spec 4.1.1.1",
      blocks: [{ kind: "paragraph", text: "Energy is conserved in a closed system." }],
    });
    const raw = text(pdf);
    expect(raw.startsWith("%PDF-1.4\n")).toBe(true);
    expect(raw).toContain("%%EOF");
    expect(raw).toContain("/Type /Catalog");
    expect(raw).toContain("/BaseFont /Helvetica");
    expect(raw).toContain("Energy is conserved in a closed system.");
    expect(raw).toContain("Page 1 of 1");
  });

  it("starts the self-check answers on a new page", () => {
    const blocks: PdfBlock[] = [
      { kind: "heading", level: 2, text: "Self-check quiz" },
      { kind: "listItem", text: "State the equation for kinetic energy.", marker: "1." },
      { kind: "heading", level: 2, text: "Self-check answers", newPage: true },
      { kind: "paragraph", text: "E_k = 0.5 m v^2" },
    ];
    const raw = text(buildNotePdf({ title: "Kinetic energy", blocks }));
    expect(raw).toContain("/Count 2");
    expect(raw).toContain("Page 2 of 2");
    // The answers heading is on page 2.
    const secondPage = raw.slice(raw.indexOf("Page 2 of 2") - 4000);
    expect(secondPage).toContain("Self-check answers");
  });

  it("escapes parentheses and backslashes in PDF strings", () => {
    const raw = text(
      buildNotePdf({
        title: "Units (SI)",
        blocks: [{ kind: "paragraph", text: "Use g = 9.8 N/kg (Earth) or 1.6 (Moon) \\ gravity" }],
      }),
    );
    expect(raw).toContain("Units \\(SI\\)");
    expect(raw).toContain("\\(Earth\\)");
    expect(raw).toContain("\\\\ gravity");
  });

  it("makes symbols and non-ASCII text safe for the Helvetica font", () => {
    const safe = pdfSafeText("ΔE → 25 °C × 10⁻³ m² ≈ √2 – “quoted”");
    expect(safe).toContain("Delta E");
    expect(safe).toContain("->");
    expect(safe).toContain("x");
    expect(safe).toContain("sqrt2");
    expect(safe).not.toMatch(/[^\x20-\xff]/);
    const bytes = buildNotePdf({
      title: "Symbols",
      blocks: [{ kind: "paragraph", text: "ΔE = 25 °C" }],
    });
    expect(bytes.every((b) => b <= 255)).toBe(true);
  });

  it("wraps long paragraphs across pages and keeps words whole", () => {
    const long = Array.from({ length: 900 }, (_, i) => `word${i}`).join(" ");
    const raw = text(
      buildNotePdf({ title: "Long note", blocks: [{ kind: "paragraph", text: long }] }),
    );
    const count = Number(/\/Count (\d+)/.exec(raw)?.[1] ?? 0);
    expect(count).toBeGreaterThan(1);
    expect(raw).toContain("word899");
  });

  it("renders a table as text rows and a list with markers", () => {
    const raw = text(
      buildNotePdf({
        title: "Table",
        blocks: [
          { kind: "tableRow", cells: ["Store", "Example"], header: true },
          { kind: "tableRow", cells: ["Kinetic", "Cyclist"] },
          { kind: "listItem", text: "First point", marker: "1." },
        ],
      }),
    );
    expect(raw).toContain("Store");
    expect(raw).toContain("Cyclist");
    expect(raw).toContain("(1.) Tj");
  });

  it("turns KaTeX TeX into readable plain text", () => {
    expect(texToPlain("E_k = \\frac{1}{2} m v^2")).toBe("E_k = (1)/(2) m v^2");
    expect(texToPlain("F = k \\times e")).toContain("F = k");
    expect(texToPlain("\\Delta E = m c \\Delta \\theta")).toBe("Delta E = m c Delta theta");
  });

  it("measures text width and builds safe file names", () => {
    expect(measureText("Hello", 10, false)).toBeGreaterThan(20);
    expect(measureText("Hello", 10, true)).toBeGreaterThan(measureText("Hello", 10, false));
    expect(notePdfFileName("4-1-1-1-energy-stores-and-systems")).toBe(
      "4-1-1-1-energy-stores-and-systems.pdf",
    );
    expect(notePdfFileName("../bad name")).toBe("bad-name.pdf");
  });
});
