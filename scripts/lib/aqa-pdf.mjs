/** Parses AQA grade-boundary PDF text into qualification-level records. */

export function splitRun(digits, count, max) {
  const memo = new Map();
  const walk = (i, k, prev) => {
    if (k === 0) return i === digits.length ? [] : null;
    if (i >= digits.length) return null;
    const key = i + "|" + k + "|" + prev;
    if (memo.has(key)) return memo.get(key);
    for (const len of [3, 2, 1]) {
      if (i + len > digits.length) continue;
      const v = Number(digits.slice(i, i + len));
      if (v > prev || v > max) continue;
      const rest = walk(i + len, k - 1, v);
      if (rest) {
        const out = [v, ...rest];
        memo.set(key, out);
        return out;
      }
    }
    memo.set(key, null);
    return null;
  };
  return walk(0, count, max);
}

/** Splits "CODE TITLE MAX RUN" where RUN is dashes and digits and the title may
 *  itself contain digits (e.g. "ART & DESIGN (3D DESIGN)480403..."). */
export function parseLine(line) {
  const code = line.match(/^[0-9]{4}(?:\/[A-Z0-9]+)*[FH]?/);
  if (!code) return null;
  let spec = code[0];
  let rest = line.slice(spec.length);
  // A tier letter glued to the code belongs to the title when a word follows it
  // ("8585FOOD PREPARATION ..." was read as code 8585F + "OOD ...").
  if (/[FH]$/.test(spec) && /^[A-Za-z]/.test(rest)) {
    rest = spec.slice(-1) + rest;
    spec = spec.slice(0, -1);
  }
  for (let i = 3; i < rest.length - 3; i++) {
    if (!/^\d{3}$/.test(rest.slice(i, i + 3))) continue;
    if (!/^[-0-9\s]+$/.test(rest.slice(i + 3))) continue;
    const run = rest.slice(i + 3).replace(/\s/g, "");
    const max = Number(rest.slice(i, i + 3));
    const dashes = (run.match(/-/g) ?? []).length;
    const count = 9 - dashes;
    const digits = run.replace(/[^0-9]/g, "");
    if (count < 1 || digits.length < count) continue;
    const vals = splitRun(digits, count, max);
    if (!vals) continue;
    const trailing = dashes > 0 && run.lastIndexOf("-") > run.search(/[0-9]/);
    return {
      code: spec,
      title: rest.slice(0, i).trim(),
      max,
      cells: trailing
        ? [...vals.map(String), ...Array(9 - vals.length).fill("")]
        : [...Array(9 - vals.length).fill(""), ...vals.map(String)],
    };
  }
  return null;
}

export function parseRecords(text) {
  // Some series print the code alone on its own line, then the title, then the
  // grade values on further lines. Rebuild each record before parsing.
  const isCodeOnly = (g) => /^[0-9]{4}[A-Z0-9\/]{0,2}$/.test(g);
  const logical = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (/^[0-9]{4}[A-Z0-9\/]*[A-Z]/.test(line)) logical.push(line);
    else if (
      logical.length &&
      (isCodeOnly(logical[logical.length - 1]) || /^[-0-9\s]+$/.test(line))
    )
      logical[logical.length - 1] += line;
    else if (/^[0-9]{4}/.test(line)) logical.push(line);
  }
  const records = new Map();
  for (const line of logical) {
    const rec = parseLine(line);
    if (!rec) continue;
    if (!records.has(rec.code)) records.set(rec.code, []);
    records.get(rec.code).push(rec);
  }
  return records;
}
