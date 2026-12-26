// Parses AQA's assessment-resource PDF file names. AQA has used several
// shapes over time:
//   AQA-80351-QP-JUN25.PDF
//   AQA-80351-QP-JUN25-CR.PDF          (clean copy: the normal question paper)
//   AQA-80352-QP-JUN25-MQP18A4.PDF     (modified large-print copy)
//   AQA-80351-W-MS-NOV20.PDF           (mark scheme; W is a modifier)
//   AQA-8648RF-WRE-JUNE22.PDF          (tiered paper, four-letter month)
//   AQA-7692-1-Final-MS-Jun24-v2.0.pdf (spec and paper in separate tokens)
//   86381F-QP-Jun23.pdf                  (old files with no AQA- prefix)
const MONTHS = {
  JAN: "JAN",
  FEB: "FEB",
  MAR: "MAR",
  APR: "APR",
  MAY: "MAY",
  JUN: "JUN",
  JUNE: "JUN",
  JUL: "JUL",
  AUG: "AUG",
  SEP: "SEP",
  OCT: "OCT",
  NOV: "NOV",
  DEC: "DEC",
};
const DOC_TYPES = new Set(["QP", "MS", "ER", "WRE"]);
const SERIES_RE = /^(JAN|FEB|MAR|APR|MAY|JUN|JUNE|JUL|AUG|SEP|OCT|NOV|DEC)(\d{2})$/i;
const VERSION_RE = /^v\d+(?:\.\d+)*$/i;
const IGNORED_PRE_TOKENS = new Set(["W", "FINAL"]);

export function parseAqaFilename(filename) {
  const stem = String(filename ?? "").replace(/\.pdf$/i, "");
  const parts = stem.split("-");
  const prefixed = parts[0]?.toUpperCase() === "AQA";
  const head = prefixed ? parts[1] : parts[0];
  const headMatch = /^(\d{4})([A-Z0-9]*)$/i.exec(head ?? "");
  if (!headMatch) return null;
  const code = headMatch[1];
  let paper = headMatch[2].toUpperCase();
  const rest = parts.slice(prefixed ? 2 : 1);
  const docIndex = rest.findIndex((token) => DOC_TYPES.has(token.toUpperCase()));
  if (docIndex < 0) return null;
  const before = rest.slice(0, docIndex);
  if (!paper) {
    const candidate = before.find(
      (token) => !IGNORED_PRE_TOKENS.has(token.toUpperCase()) && !VERSION_RE.test(token),
    );
    paper = candidate ? candidate.toUpperCase() : "overall";
  }
  const rawDocType = rest[docIndex].toUpperCase();
  const docType = rawDocType === "WRE" ? "ER" : rawDocType;
  const after = rest.slice(docIndex + 1);
  const seriesToken = after.find((token) => SERIES_RE.test(token));
  if (!seriesToken) return null;
  const seriesMatch = SERIES_RE.exec(seriesToken);
  const month = MONTHS[seriesMatch[1].toUpperCase()];
  const year = seriesMatch[2];
  const variants = [
    ...before.filter((token) => {
      const upper = token.toUpperCase();
      return (
        upper !== paper &&
        !IGNORED_PRE_TOKENS.has(upper) &&
        !VERSION_RE.test(token) &&
        !SERIES_RE.test(token)
      );
    }),
    ...after.filter((token) => !SERIES_RE.test(token) && !VERSION_RE.test(token)),
  ];
  return {
    code,
    paper,
    docType,
    series: `${year}${month}`,
    variant: variants.length ? variants.join("-") : null,
  };
}
