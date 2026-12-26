/** Option label helpers shared by the importer, the builder and the audit.
 *  Options are published inside the row title on every board's PDF: AQA writes
 *  "RELIGIOUS STUDIES A OPTION BB" or "HISTORY AA", Edexcel appends the paper
 *  combination for its History routes ("History (1A 2C 3A)"). Keeping one
 *  parser here means the CSV column and the builder cannot drift. */
export function optionFromTitle(title, { board = "", subject = "" } = {}) {
  const value = String(title ?? "").trim();
  const option = value.match(/OPTION\s+([A-Z0-9]{1,4})\b/i);
  if (option) return option[1].toUpperCase();
  const opt = value.match(/\bOPT\s+([A-Z0-9]{1,4})\b/i);
  if (opt) return opt[1].toUpperCase();
  // Only AQA numbers History routes as "HISTORY 1A"; OCR writes "HISTORY B"
  // for a whole specification, which must never become an option.
  if (board === "AQA") {
    const history = value.match(/^HISTORY\s+([A-Z0-9]{1,4})\b/i);
    if (history) return history[1].toUpperCase();
  }
  // Edexcel RS A/B (including Short Course) and Design & Technology print
  // their route as the paper combination in trailing brackets: "1A 2C 3A",
  // "1A, 2C & 3A", "01 & 03" or "02 1A". Normalise it to space-separated
  // tokens so the same route reads the same in every series.
  if (board === "Edexcel" && /^(RE|DT)$/i.test(subject)) {
    const combo = value.match(/\(([^()]+)\)\s*$/);
    if (combo) {
      const tokens = combo[1]
        .toUpperCase()
        .split(/[\s,&]+/)
        .filter(Boolean);
      if (tokens.length >= 2 && tokens.every((token) => /^\d{1,2}[A-Z]?$/.test(token))) {
        return tokens.join(" ");
      }
    }
  }
  // Edexcel History prints its route as the paper combination in brackets.
  // Tier-only combinations ("1F 2F 3F", "01 02") are sat by everyone.
  if (board === "Edexcel" && /^history/i.test(subject)) {
    const combo = value.match(/\(([^()]{2,40})\)\s*$/);
    if (combo) {
      const label = combo[1].toUpperCase().replace(/\s+/g, " ").trim();
      const tokens = label.split(/[\s,]+/).filter((token) => token && token !== "&");
      const hasDigit = /[0-9]/.test(label);
      // "1F 2F 3F" is a tier combination, not a route; "10, 22 & 30" is the
      // 2018 spelling of a route and must be kept.
      const tierOnly = tokens.every((token) => /^[0-9]+[FH]$/.test(token));
      // Two or more paper tokens: "1A 2C 3A" and the all-numeric 2018 form
      // "10, 22 & 30" are both routes; a lone "(Foundation)" is not.
      if (hasDigit && tokens.length >= 2 && !tierOnly) return label;
    }
  }
  return "";
}
