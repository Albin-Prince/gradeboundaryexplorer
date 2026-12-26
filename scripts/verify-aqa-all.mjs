/** Cross-checks every AQA series listed in .cache/aqa-archive-june.json. */
import fs from "node:fs";
import { createRequire } from "node:module";
import { parseRecords } from "./lib/aqa-pdf.mjs";
const pdf = createRequire(import.meta.url)("pdf-parse");

const manifest = JSON.parse(fs.readFileSync("scripts/aqa-archive-june.json", "utf8"));
const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const csv = fs
  .readFileSync("data/grade-boundaries-gcse.csv", "utf8")
  .trimEnd()
  .split("\n")
  .slice(1)
  .map((l) => l.split(","));

let totalBad = 0;
for (const entry of manifest) {
  const series = entry.series.replace(/ exams$/, "");
  const cache = ".cache/aqa-gcse-" + series.replace(/\s+/g, "-") + ".pdf";
  if (!fs.existsSync(cache)) {
    const r = await fetch(entry.href);
    if (!r.ok) {
      console.log(series + ": download failed " + r.status);
      continue;
    }
    fs.writeFileSync(cache, Buffer.from(await r.arrayBuffer()));
  }
  const text = (await pdf(fs.readFileSync(cache))).text;
  const records = parseRecords(text);
  const res = { checked: 0, exact: 0, bad: [] };
  for (const c of csv) {
    if (c[0] !== "AQA" || c[5] !== series) continue;
    res.checked++;
    const base = c[2].replace(/[FH]$/, "");
    const pool = [...records.values()]
      .flat()
      .filter((r) => r.max === Number(c[6]) && (r.code === c[2] || r.code.startsWith(base)));
    const want = norm(c[3]);
    let best = null,
      bestScore = 99;
    for (const r of pool) {
      // Option-bearing codes leave their letters in the parsed title ("AFHISTORY AF").
      const t = norm(r.title);
      const t2 = norm(r.title.replace(/^[A-Z]{1,3}/, ""));
      const scoreOf = (x) => (x === want ? 0 : x.includes(want) || want.includes(x) ? 1 : 3);
      const score = Math.min(scoreOf(t), scoreOf(t2));
      if (score < bestScore) {
        best = r;
        bestScore = score;
      }
    }
    if (!best || bestScore > 1) continue;
    const vals = c.slice(7, 16).map((v) => v.trim());
    if (vals.some((v, i) => (v === "" ? best.cells[i] !== "" : v !== best.cells[i]))) {
      res.bad.push(
        c[2] + " " + c[3] + "\n    csv: " + vals.join(",") + "\n    pdf: " + best.cells.join(","),
      );
    } else res.exact++;
  }
  totalBad += res.bad.length;
  console.log(
    series +
      " — rows: " +
      res.checked +
      ", exact: " +
      res.exact +
      ", mismatched: " +
      res.bad.length,
  );
  if (res.bad.length) console.log(res.bad.slice(0, 8).join("\n"));
}
console.log("\nTOTAL MISMATCHED: " + totalBad);
