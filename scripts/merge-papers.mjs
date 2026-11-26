// Combines the per-board paper datasets and writes one JSON file per subject to
// public/papers/{board}/{subject}.json. The site fetches a single small file on
// the subject page instead of bundling every board's papers.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "scripts", ".cache");
const OUT_DIR = path.join(process.cwd(), "public", "papers");

/** Mirrors slugify() in src/lib/subjects.ts so file names match route slugs. */
function slugify(value) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const merged = {};
for (const file of ["aqa-papers.json", "ocr-papers.json"]) {
  const target = path.join(dir, file);
  if (!fs.existsSync(target)) continue;
  Object.assign(merged, JSON.parse(fs.readFileSync(target, "utf8")));
}

fs.rmSync(OUT_DIR, { recursive: true, force: true });
const index = {};
let files = 0;
let documents = 0;

for (const [board, subjects] of Object.entries(merged)) {
  for (const [subject, data] of Object.entries(subjects)) {
    const folder = path.join(OUT_DIR, slugify(board));
    fs.mkdirSync(folder, { recursive: true });
    const slug = slugify(subject);
    const docs = data.papers.reduce(
      (total, series) =>
        total +
        series.papers.reduce(
          (n, paper) => n + Boolean(paper.qp) + Boolean(paper.ms) + Boolean(paper.er),
          0,
        ),
      0,
    );
    fs.writeFileSync(
      path.join(folder, slug + ".json"),
      JSON.stringify({ board, subject, page: data.page, papers: data.papers }),
    );
    index[board + "|" + subject] = {
      board,
      subject,
      file: `/papers/${slugify(board)}/${slug}.json`,
      series: data.papers.length,
      documents: docs,
      page: data.page,
    };
    files += 1;
    documents += docs;
  }
}

fs.writeFileSync(path.join(OUT_DIR, "index.json"), JSON.stringify(index));
console.log("subject files:", files, "documents:", documents, "bytes:", fs.statSync(path.join(OUT_DIR, "index.json")).size);
