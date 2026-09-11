import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataPath = path.join(root, "src", "data", "explorer.json");
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

const boards = ["AQA", "Edexcel", "OCR"];
const qualifications = ["GCSE", "A-Level"];
const years = ["2019", "2022", "2023", "2024", "2025", "2026"];
const errors = [];
const warnings = [];

for (const qualification of qualifications) {
  if (!data[qualification]) {
    warnings.push(`${qualification}: missing qualification dataset`);
    continue;
  }

  for (const board of boards) {
    if (!data[qualification][board]) {
      warnings.push(`${qualification}/${board}: missing board dataset`);
      continue;
    }

    for (const [subject, subjectData] of Object.entries(data[qualification][board])) {
      if (!subjectData?.years || !subjectData?.max_mark) {
        errors.push(`${qualification}/${board}/${subject}: invalid subject schema`);
        continue;
      }

      for (const tier of subjectData.tiers ?? []) {
        const max = subjectData.max_mark[tier];
        if (typeof max !== "number" || max <= 0) {
          errors.push(`${qualification}/${board}/${subject}/${tier}: invalid maximum mark`);
        }

        for (const year of years) {
          const boundary = subjectData.years[tier]?.[year];
          if (!boundary) continue;

          const values = Object.values(boundary).filter((value) => value !== null && value !== undefined);
          if (!values.length) {
            warnings.push(`${qualification}/${board}/${subject}/${tier}/${year}: no boundary values`);
            continue;
          }

          for (let i = 1; i < values.length; i++) {
            if (values[i - 1] < values[i]) {
              errors.push(`${qualification}/${board}/${subject}/${tier}/${year}: boundaries are not descending`);
              break;
            }
          }

          for (const value of values) {
            if (!Number.isFinite(value) || value < 0 || value > max) {
              errors.push(`${qualification}/${board}/${subject}/${tier}/${year}: boundary ${value} is outside 0-${max}`);
            }
          }
        }
      }
    }
  }
}

console.log(`Checked ${qualifications.join(" + ")} across ${boards.join(", ")}.`);
console.log(`Errors: ${errors.length}`);
console.log(`Warnings: ${warnings.length}`);

for (const error of errors) console.error(`ERROR: ${error}`);
for (const warning of warnings) console.warn(`WARN: ${warning}`);

process.exitCode = errors.length ? 1 : 0;
