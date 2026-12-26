// Scrapes OCR's GCSE assessment pages for question papers, mark schemes and
// examiners' reports. OCR serves the whole resource list in the page HTML, so a
// plain fetch is enough; output is a flat row list the importer groups.
import fs from "node:fs/promises";
import path from "node:path";

const OUT = path.join(process.cwd(), "scripts", ".cache", "ocr-papers-raw.json");
const UA = "GradeExplorer/1.0 (+https://gradeboundaryexplorer.pages.dev)";
const BASE = "https://www.ocr.org.uk";

const QUALS = [
  "ancient-history-j198-from-2017",
  "art-and-design-j170-j176-from-2016",
  "gateway-science-suite-biology-a-j247-from-2016",
  "gateway-science-suite-combined-science-a-j250-from-2016",
  "twenty-first-century-science-suite-biology-b-j257-from-2016",
  "twenty-first-century-science-suite-combined-science-b-j260-from-2016",
  "business-j204-from-2017",
  "gateway-science-suite-chemistry-a-j248-from-2016",
  "twenty-first-century-science-suite-chemistry-b-j258-from-2016",
  "citizenship-studies-j270-from-2016",
  "classical-civilisation-j199-from-2017",
  "classical-greek-j292-from-2016",
  "computer-science-j276-from-2016",
  "computer-science-j277-from-2020",
  "design-and-technology-j310-from-2017",
  "drama-j316-from-2016",
  "economics-j205-from-2017",
  "english-language-j351-from-2015",
  "english-literature-j352-from-2015",
  "food-preparation-and-nutrition-j309-from-2016",
  "geography-a-geographical-themes-j383-from-2016",
  "geography-b-geography-for-enquiring-minds-j384-from-2016",
  "history-a-explaining-the-modern-world-j410-from-2016",
  "history-b-schools-history-project-j411-from-2016",
  "latin-j282-from-2016",
  "mathematics-j560-from-2015",
  "media-studies-j200-from-2023",
  "music-j536-from-2016",
  "physical-education-j587-from-2016",
  "gateway-science-suite-physics-a-j249-from-2016",
  "twenty-first-century-science-suite-physics-b-j259-from-2016",
  "psychology-j203-from-2017",
  "religious-studies-j625-j125-from-2016",
];

const MONTHS = {
  january: "January",
  june: "June",
  november: "November",
  march: "March",
  october: "October",
};

// OCR's J276 page now redirects to J277, but OCR still hosts these official
// legacy PDFs. Keep the public archive in refresh runs; no other J276 files
// remain on OCR's public site.
const J276_LABELS = {
  "J276/01": "Computer systems",
  "J276/02": "Computational thinking, algorithms and programming",
};
const J276_LEGACY = [
  [2018, "JUNE", "June 2018", "J276/01", "qp", "536751-question-paper-computer-systems.pdf"],
  [
    2018,
    "JUNE",
    "June 2018",
    "J276/02",
    "qp",
    "536752-question-paper-computational-thinking-algorithms-and-programming.pdf",
  ],
  [2018, "JUNE", "June 2018", "J276/01", "ms", "536755-mark-scheme-computer-systems.pdf"],
  [
    2018,
    "JUNE",
    "June 2018",
    "J276/02",
    "ms",
    "536756-mark-scheme-computational-thinking-algorithms-and-programming.pdf",
  ],
  [2018, "JUNE", "June 2018", "J276/01", "er", "538111-examiners-report-computer-systems.pdf"],
  [
    2018,
    "JUNE",
    "June 2018",
    "J276/02",
    "er",
    "538112-examiners-report-computational-thinking-algorithms-and-programming.pdf",
  ],
  [2019, "JUNE", "June 2019", "J276/01", "qp", "619639-question-paper-computer-systems.pdf"],
  [
    2019,
    "JUNE",
    "June 2019",
    "J276/02",
    "qp",
    "619640-question-paper-computational-thinking-algorithms-and-programming.pdf",
  ],
  [2019, "JUNE", "June 2019", "J276/01", "ms", "619991-mark-scheme-computer-systems.pdf"],
  [
    2019,
    "JUNE",
    "June 2019",
    "J276/02",
    "ms",
    "619992-mark-scheme-computational-thinking-algorithms-and-programming.pdf",
  ],
  [2019, "JUNE", "June 2019", "J276/01", "er", "622492-examiners-report-computer-systems.pdf"],
  [
    2019,
    "JUNE",
    "June 2019",
    "J276/02",
    "er",
    "622493-examiners-report-computational-thinking-algorithms-and-programming.pdf",
  ],
  [
    2020,
    "NOVEMBER",
    "November 2020",
    "J276/01",
    "er",
    "650857-examiners-report-computer-systems.pdf",
  ],
  [
    2020,
    "NOVEMBER",
    "November 2020",
    "J276/02",
    "er",
    "650858-examiners-report-computational-thinking-algorithms-and-programming.pdf",
  ],
  [
    2021,
    "NOVEMBER",
    "November 2021",
    "J276/01",
    "qp",
    "667555-question-paper-computer-systems.pdf",
  ],
  [
    2021,
    "NOVEMBER",
    "November 2021",
    "J276/02",
    "qp",
    "667556-question-paper-computational-thinking-algorithms-and-programming.pdf",
  ],
  [2021, "NOVEMBER", "November 2021", "J276/01", "ms", "667557-mark-scheme-computer-systems.pdf"],
  [
    2021,
    "NOVEMBER",
    "November 2021",
    "J276/02",
    "ms",
    "667558-mark-scheme-computational-thinking-algorithms-and-programming.pdf",
  ],
].map(([year, month, seriesLabel, unit, kind, file]) => ({
  page: "https://www.ocr.org.uk/qualifications/gcse/computer-science-j276-from-2016/assessment/",
  seriesId: `${year}-${month.toLowerCase()}`,
  seriesLabel,
  year,
  month,
  tier: null,
  paper: J276_LABELS[unit],
  unit,
  kind,
  url: `https://www.ocr.org.uk/Images/${file}`,
}));

function decode(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function docKind(label) {
  if (/^question paper/i.test(label)) return "qp";
  if (/^mark scheme/i.test(label)) return "ms";
  if (/^examiners?' report/i.test(label)) return "er";
  return null;
}

function parsePage(html, pageUrl) {
  const rows = [];

  // Each series is an <h4> with an id ending "-{year}-{month}-series".
  const seriesRe =
    /<h4[^>]*id="[^"]*-(\d{4})-(january|june|november|march|october)-series[^"]*"[^>]*>\s*<span>([^<]+)<\/span>/g;
  const starts = [];
  let m;
  while ((m = seriesRe.exec(html))) {
    starts.push({
      index: m.index,
      year: Number(m[1]),
      month: m[2].toLowerCase(),
      label: decode(m[3]),
    });
  }

  for (let i = 0; i < starts.length; i += 1) {
    const from = starts[i].index;
    const to = i + 1 < starts.length ? starts[i + 1].index : html.length;
    const chunk = html.slice(from, to);

    // Tier headings inside the series, e.g. "Foundation tier".
    const tierRe = /<h4[^>]*class="[^"]*level-3[^"]*"[^>]*>\s*<span>([^<]+)<\/span>/g;
    const tiers = [];
    let t;
    while ((t = tierRe.exec(chunk))) {
      const text = decode(t[1]);
      tiers.push({
        index: t.index,
        tier: /foundation/i.test(text) ? "Foundation" : /higher/i.test(text) ? "Higher" : null,
      });
    }

    const linkRe =
      /<a href="(\/Images\/[^"]+\.pdf)"[^>]*>([^<]+)<\/a>\s*(?:<span class="unit-code">([^<]*)<\/span>)?/g;
    let a;
    while ((a = linkRe.exec(chunk))) {
      const label = decode(a[2]);
      const kind = docKind(label);
      if (!kind) continue;
      const previousTiers = tiers.filter((row) => row.index < a.index);
      const tier = previousTiers.length ? previousTiers[previousTiers.length - 1].tier : null;
      const rest =
        label
          .split(/\s+-\s+/)
          .slice(1)
          .join(" - ") || "Paper";
      rows.push({
        page: pageUrl,
        seriesId: `${starts[i].year}-${starts[i].month}`,
        seriesLabel: `${MONTHS[starts[i].month] ?? starts[i].month} ${starts[i].year}`,
        year: starts[i].year,
        month: starts[i].month.toUpperCase(),
        tier,
        paper: decode(rest),
        unit: a[3] ? decode(a[3]) : null,
        kind,
        url: BASE + a[1],
      });
    }
  }

  return rows;
}

const raw = {};
let done = 0;

async function work(slug) {
  const url = `${BASE}/qualifications/gcse/${slug}/assessment/`;
  try {
    const res = await fetch(url, { headers: { "user-agent": UA } });
    if (!res.ok) throw new Error(String(res.status));
    const rows = parsePage(await res.text(), url);
    if (
      slug === "computer-science-j276-from-2016" &&
      !rows.some((row) => row.unit?.startsWith("J276"))
    ) {
      rows.push(...J276_LEGACY);
    }
    raw[slug] = { page: url, rows };
    done += 1;
    console.log("ok", slug, rows.length, `(${done}/${QUALS.length})`);
  } catch (error) {
    console.log("fail", slug, error.message);
  }
}

for (let i = 0; i < QUALS.length; i += 4) {
  await Promise.all(QUALS.slice(i, i + 4).map(work));
}

await fs.mkdir(path.dirname(OUT), { recursive: true });
await fs.writeFile(OUT, JSON.stringify(raw, null, 1));
console.log("wrote", OUT, Object.keys(raw).length, "qualifications");
