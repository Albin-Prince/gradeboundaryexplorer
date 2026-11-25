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
  // Edexcel History prints its route as the paper combination in brackets.
  // Tier-only combinations ("1F 2F 3F", "01 02") are sat by everyone.
  if (board === "Edexcel" && /^history/i.test(subject)) {
    const combo = value.match(/\(([0-9][A-Z0-9]{0,3}(?:\s+[0-9][A-Z0-9]{0,3}){1,4})\)\s*$/);
    if (combo) {
      const tokens = combo[1].toUpperCase().split(/\s+/);
      if (!tokens.every((token) => /^[0-9]+[FH]?$/.test(token))) return tokens.join(" ");
    }
  }
  return "";
}
