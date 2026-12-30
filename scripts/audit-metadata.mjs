/**
 * Audits the built HTML for title/description length, uniqueness, canonical
 * URLs, Open Graph/Twitter tags and JSON-LD coverage. Run after `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import { SITE_URL } from "../site.config.js";

const dist = path.resolve(process.cwd(), "dist");
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_worker.js" || entry.name === "data" || entry.name === "assets") continue;
      walk(file);
    } else if (entry.name === "index.html") {
      files.push(file);
    }
  }
}

walk(dist);

function decode(value) {
  return String(value ?? "")
    .replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

const rows = [];
for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const relRaw = "/" + path.relative(dist, path.dirname(file)).replace(/\\/g, "/");
  const rel = relRaw === "/." ? "/" : relRaw;
  if (/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html)) continue;
  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/) || [])[1] || "");
  const description = decode(
    (html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/) || [])[1] || "",
  );
  const canonical = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/) || [])[1] || "";
  const ogTitle = decode((html.match(/property="og:title" content="([^"]*)"/) || [])[1] || "");
  const ogDescription = decode(
    (html.match(/property="og:description" content="([^"]*)"/) || [])[1] || "",
  );
  const ogImage = (html.match(/property="og:image" content="([^"]*)"/) || [])[1] || "";
  const ogUrl = (html.match(/property="og:url" content="([^"]*)"/) || [])[1] || "";
  const twitterCard = (html.match(/name="twitter:card" content="([^"]*)"/) || [])[1] || "";
  const twitterTitle = decode(
    (html.match(/name="twitter:title" content="([^"]*)"/) || [])[1] || "",
  );
  const twitterDescription = decode(
    (html.match(/name="twitter:description" content="([^"]*)"/) || [])[1] || "",
  );
  const twitterImage = (html.match(/name="twitter:image" content="([^"]*)"/) || [])[1] || "";
  const ld = [
    ...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g),
  ];
  const ldTypes = [];
  for (const match of ld) {
    try {
      const parsed = JSON.parse(match[1]);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      for (const item of items) {
        if (item?.["@graph"]) for (const node of item["@graph"]) ldTypes.push(node["@type"]);
        else if (item?.["@type"]) ldTypes.push(item["@type"]);
      }
    } catch {
      ldTypes.push("INVALID");
    }
  }
  rows.push({
    rel,
    title,
    description,
    canonical,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    twitterCard,
    twitterTitle,
    twitterDescription,
    twitterImage,
    ldTypes,
    ldRaw: ld.map((m) => m[1]),
  });
}

const titles = new Map();
const descriptions = new Map();
for (const row of rows) {
  titles.set(row.title, (titles.get(row.title) || 0) + 1);
  descriptions.set(row.description, (descriptions.get(row.description) || 0) + 1);
}

const longTitles = rows.filter((r) => r.title.length > 60);
const longDescriptions = rows.filter((r) => r.description.length > 155);
const duplicateTitles = rows.filter((r) => titles.get(r.title) > 1);
const duplicateDescriptions = rows.filter((r) => descriptions.get(r.description) > 1);
const missingCanonical = rows.filter((r) => !r.canonical);
function expectedUrl(rel) {
  return rel === "/" ? `${SITE_URL}/` : `${SITE_URL}${rel}/`;
}
const wrongCanonical = rows.filter((r) => r.canonical && r.canonical !== expectedUrl(r.rel));
const missingSocial = rows.filter(
  (r) =>
    !r.ogTitle ||
    !r.ogDescription ||
    !r.ogImage ||
    !r.ogUrl ||
    !r.twitterCard ||
    !r.twitterTitle ||
    !r.twitterDescription ||
    !r.twitterImage,
);
const socialMismatch = rows.filter(
  (r) =>
    r.ogTitle !== r.title ||
    r.ogDescription !== r.description ||
    r.twitterTitle !== r.title ||
    r.twitterDescription !== r.description ||
    r.ogImage !== r.twitterImage ||
    r.ogImage !== `${SITE_URL}/og-default.png` ||
    r.ogUrl !== expectedUrl(r.rel),
);
const invalidLd = rows.filter((r) => r.ldTypes.includes("INVALID"));
const noLd = rows.filter((r) => r.ldTypes.length === 0);
const missingBreadcrumb = rows.filter((r) => !r.ldTypes.includes("BreadcrumbList"));
const missingHomeLd = rows.filter(
  (r) => r.rel === "/" && (!r.ldTypes.includes("Organization") || !r.ldTypes.includes("WebSite")),
);
const notePagePattern = /^\/courses\/[^/]+\/study-notes\/[^/]+$/;
const noteListPattern = /^\/courses\/[^/]+\/study-notes$/;
const coursePagePattern = /^\/courses\/a-level\/[^/]+\/[^/]+$/;
const missingArticle = rows.filter(
  (r) => notePagePattern.test(r.rel) && !r.ldTypes.includes("Article"),
);
const missingCourse = rows.filter(
  (r) =>
    (coursePagePattern.test(r.rel) || noteListPattern.test(r.rel)) && !r.ldTypes.includes("Course"),
);
const missingCollection = rows.filter(
  (r) => noteListPattern.test(r.rel) && !r.ldTypes.includes("CollectionPage"),
);

const summary = {
  pages: rows.length,
  longTitles: longTitles.length,
  longDescriptions: longDescriptions.length,
  duplicateTitles: duplicateTitles.length,
  duplicateDescriptions: duplicateDescriptions.length,
  missingCanonical: missingCanonical.length,
  wrongCanonical: wrongCanonical.length,
  missingSocial: missingSocial.length,
  socialMismatch: socialMismatch.length,
  invalidLd: invalidLd.length,
  noLd: noLd.length,
  missingBreadcrumb: missingBreadcrumb.length,
  missingHomeLd: missingHomeLd.length,
  missingArticle: missingArticle.length,
  missingCourse: missingCourse.length,
  missingCollection: missingCollection.length,
};

if (process.argv.includes("--json")) {
  console.log(JSON.stringify({ summary, rows }, null, 2));
} else {
  console.log(summary);
  console.log("\nLONG TITLES (sample)");
  const uniqueLong = new Map();
  for (const row of longTitles) {
    if (!uniqueLong.has(row.title)) uniqueLong.set(row.title, row);
  }
  for (const row of [...uniqueLong.values()].slice(0, 40)) {
    console.log(`${row.title.length}\t${row.rel}\t${row.title}`);
  }
  console.log("\nDUPLICATE TITLES");
  for (const [title, count] of [...titles.entries()].filter(([, n]) => n > 1).slice(0, 40)) {
    const examples = rows
      .filter((r) => r.title === title)
      .slice(0, 4)
      .map((r) => r.rel);
    console.log(`${count}\t${title.length}\t${title}\t${examples.join(", ")}`);
  }
  console.log("\nLONG DESCRIPTIONS (sample)");
  for (const row of longDescriptions.slice(0, 20)) {
    console.log(`${row.description.length}\t${row.rel}\t${row.description}`);
  }
  console.log("\nDUPLICATE DESCRIPTIONS");
  for (const [description, count] of [...descriptions.entries()]
    .filter(([, n]) => n > 1)
    .slice(0, 30)) {
    const examples = rows
      .filter((r) => r.description === description)
      .slice(0, 4)
      .map((r) => r.rel);
    console.log(`${count}\t${description.length}\t${description}\t${examples.join(", ")}`);
  }
  console.log(
    "\nMISSING CANONICAL",
    missingCanonical.slice(0, 10).map((r) => r.rel),
  );
  console.log(
    "WRONG CANONICAL",
    wrongCanonical.slice(0, 10).map((r) => `${r.rel} -> ${r.canonical}`),
  );
  console.log(
    "MISSING SOCIAL",
    missingSocial.slice(0, 10).map((r) => r.rel),
  );
  console.log(
    "SOCIAL MISMATCH",
    socialMismatch.slice(0, 10).map((r) => r.rel),
  );
  console.log(
    "INVALID LD",
    invalidLd.slice(0, 10).map((r) => r.rel),
  );
  console.log(
    "NO LD",
    noLd.slice(0, 20).map((r) => r.rel),
  );
  console.log(
    "MISSING BREADCRUMB",
    missingBreadcrumb.slice(0, 10).map((r) => r.rel),
  );
  console.log(
    "MISSING HOME LD",
    missingHomeLd.slice(0, 10).map((r) => r.rel),
  );
  console.log(
    "MISSING ARTICLE",
    missingArticle.slice(0, 10).map((r) => r.rel),
  );
  console.log(
    "MISSING COURSE",
    missingCourse.slice(0, 10).map((r) => r.rel),
  );
  console.log(
    "MISSING COLLECTION",
    missingCollection.slice(0, 10).map((r) => r.rel),
  );
  console.log("\nSAMPLE ROWS");
  const samples = [
    "/",
    "/gcse/",
    "/gcse/aqa/biology/",
    "/gcse/aqa/biology/calculator/",
    "/courses/",
    "/courses/gcse/aqa/",
    "/courses/aqa-maths-higher/study-notes/",
    "/courses/aqa-maths-higher/study-notes/8300-h-n1-order-positive-and-negative-integers-decimal/",
    "/study-notes/",
    "/study-tools/",
    "/roadmap/",
    "/courses/a-level/aqa/biology/",
    "/predictor/",
    "/study-tools/mock-tracker/",
    "/study-tools/revision-planner/",
  ];
  for (const rel of samples) {
    const key = rel === "/" ? "/" : rel.replace(/\/$/, "");
    const row = rows.find((r) => r.rel === key);
    if (!row) continue;
    console.log(
      `${row.rel}\n  T(${row.title.length}) ${row.title}\n  D(${row.description.length}) ${row.description}\n  canonical ${row.canonical}\n  ld ${row.ldTypes.join(", ")}`,
    );
  }
}

const failureKeys = Object.keys(summary).filter((key) => key !== "pages" && summary[key] > 0);
if (failureKeys.length > 0) {
  console.error(
    `Metadata audit failed: ${failureKeys.map((key) => `${key}=${summary[key]}`).join(", ")}`,
  );
  process.exitCode = 1;
}
