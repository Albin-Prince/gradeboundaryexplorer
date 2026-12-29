/**
 * Builds static HTML content for every note in the local notes/ snapshot.
 * Runs after `vite build` and before `emit-static-html.mjs`; writes
 * scripts/.cache/notes-static.json which static-content.mjs reads when it
 * renders /courses/<course>/<section> and each note URL.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import { loadNoteCourses } from "./notes-snapshot.mjs";

const ROOT = process.cwd();
const CACHE_DIR = path.join(ROOT, "scripts/.cache");
const LIB_FILE = path.join(CACHE_DIR, "notes-lib.mjs");
const OUT_FILE = path.join(CACHE_DIR, "notes-static.json");

fs.mkdirSync(CACHE_DIR, { recursive: true });
await build({
  entryPoints: [path.join(ROOT, "src/lib/notes.ts")],
  bundle: true,
  format: "esm",
  platform: "node",
  target: "node20",
  outfile: LIB_FILE,
  logLevel: "error",
});
const { renderNoteMarkdown, extractNoteDescription, parseNotesManifest, groupNoteTopics } =
  await import(`${pathToFileURL(LIB_FILE).href}?t=${Date.now()}`);

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function topicBase(course) {
  return `/courses/${course.courseSlug}/${course.sectionSlug}`;
}

function clipDescription(value, max = 160) {
  const text = String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const clipped = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${clipped.replace(/[\s,.;:—-]+$/, "")}…`;
}

function qualificationLabel(manifest) {
  return [manifest.board, manifest.qualification, manifest.subject].filter(Boolean).join(" ");
}

function buildListPage(course, manifest) {
  const base = topicBase(course);
  const label = qualificationLabel(manifest) || course.courseTitle;
  const spec = manifest.spec ? ` (${manifest.spec})` : "";
  const count = course.topics.length;
  const title = `${label} revision notes${spec} | Grade Explorer`;
  const description = `Free ${label} revision notes${spec}: ${count} ${count === 1 ? "topic" : "topics"} with clear explanations, tables and worked examples. No paywall and no ads.`;
  const noteLink = (topic) =>
    `<li><a href="${base}/${esc(topic.slug)}/"><span class="static-note-code">${esc(topic.specCode || "Note")}</span><span class="static-note-title">${esc(topic.title)}${topic.tier ? `<span class="static-note-tier">${esc(topic.tier)}</span>` : ""}</span></a></li>`;
  const chapters = groupNoteTopics(course.topics);
  let intro;
  let list;
  if (chapters) {
    const topicCount = chapters.reduce((total, chapter) => total + chapter.topics.length, 0);
    intro = `${count} free spec-point ${count === 1 ? "note" : "notes"} across ${chapters.length} ${chapters.length === 1 ? "chapter" : "chapters"} and ${topicCount} ${topicCount === 1 ? "topic" : "topics"} for ${esc(label)}${esc(spec)}. Open a topic to see its notes — they work on phones, tablets and computers.`;
    list =
      `<div class="static-note-chapters">` +
      chapters
        .map((chapter) => {
          const topicWord = chapter.topics.length === 1 ? "topic" : "topics";
          const noteWord = chapter.noteCount === 1 ? "note" : "notes";
          const topics = chapter.topics
            .map((group) => {
              const groupWord = group.notes.length === 1 ? "note" : "notes";
              return (
                `<details class="static-note-topic"><summary>` +
                `<span class="static-note-topic-code">${esc(group.code || "Topic")}</span>` +
                `<span class="static-note-topic-title">${esc(group.title)}</span>` +
                `<span class="static-note-topic-count">${group.notes.length} ${groupWord}</span>` +
                `</summary><ul class="static-note-list static-note-sublist">${group.notes.map(noteLink).join("")}</ul></details>`
              );
            })
            .join("");
          return (
            `<section class="static-note-chapter">` +
            `<header class="static-note-chapter-head">` +
            (chapter.code
              ? `<span class="static-note-chapter-code">${esc(chapter.code)}</span>`
              : "") +
            `<div><h2>${esc(chapter.title)}</h2>` +
            `<p class="static-note-chapter-count">${chapter.topics.length} ${topicWord} · ${chapter.noteCount} ${noteWord}</p></div>` +
            `</header><div class="static-note-topics">${topics}</div></section>`
          );
        })
        .join("") +
      `</div>`;
  } else {
    intro = `${count} free revision ${count === 1 ? "topic" : "topics"} for ${esc(label)}${esc(spec)}. Choose a topic to open its notes — they work on phones, tablets and computers.`;
    list = `<ol class="static-note-list">${course.topics.map(noteLink).join("")}</ol>`;
  }
  const main =
    `<div class="static-card">` + `<p class="static-muted">${intro}</p>` + list + `</div>`;
  return {
    kind: "list",
    title,
    description: clipDescription(description),
    eyebrow: "Revision notes",
    h1: course.sectionTitle,
    lede: `Free ${label} revision notes${spec}, written for students.`,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Past papers", href: "/courses/" },
      { label: course.courseTitle, href: `/courses/${course.courseSlug}/` },
      { label: course.sectionTitle },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Past papers", path: "/courses" },
      { name: course.courseTitle, path: `/courses/${course.courseSlug}` },
      { name: course.sectionTitle, path: base },
    ],
    // Embedded in the static HTML so the hydrated list page needs no worker call.
    hydration: {
      kind: "list",
      courseSlug: course.courseSlug,
      sectionSlug: course.sectionSlug,
      courseTitle: course.courseTitle,
      sectionTitle: course.sectionTitle,
      repoPath: course.repoPath,
      manifest,
    },
    main,
  };
}

function buildTopicPage(course, topic, index, manifest) {
  const base = topicBase(course);
  const label = qualificationLabel(manifest) || course.courseTitle;
  const spec = manifest.spec ? ` (${manifest.spec})` : "";
  const raw = fs.readFileSync(topic.markdownPath, "utf8");
  const rendered = renderNoteMarkdown(raw, topic.file, {
    mathOutput: "mathml",
  });
  const summary = topic.description || extractNoteDescription(raw, 120);
  const codePrefix = topic.specCode ? `${topic.specCode} ` : "";
  const title = `${codePrefix}${topic.title} — ${label} revision notes | Grade Explorer`;
  const description = clipDescription(
    summary
      ? `${topic.title}${topic.specCode ? ` (${topic.specCode})` : ""}: ${summary}`
      : `Free ${label} revision notes${spec} for ${topic.title}: clear explanations, key facts and exam tips.`,
  );

  const tocItems = rendered.headings
    .map(
      (h) => `<li class="static-toc-l${h.level}"><a href="#${esc(h.id)}">${esc(h.text)}</a></li>`,
    )
    .join("");
  const toc = tocItems
    ? `<aside class="static-card static-note-toc"><p class="static-toc-title">On this page</p><ul>${tocItems}</ul></aside>`
    : "";

  const prev = index > 0 ? course.topics[index - 1] : null;
  const next = index < course.topics.length - 1 ? course.topics[index + 1] : null;
  const pager =
    `<nav class="static-note-pager" aria-label="Topic navigation">` +
    (prev
      ? `<a href="${base}/${esc(prev.slug)}/"><span>← Previous</span><strong>${esc(prev.title)}</strong></a>`
      : `<span></span>`) +
    (next
      ? `<a class="static-note-pager-next" href="${base}/${esc(next.slug)}/"><span>Next →</span><strong>${esc(next.title)}</strong></a>`
      : `<span></span>`) +
    `</nav>`;

  const main =
    `<div class="static-note-back"><a class="static-btn" href="${base}/">← Back to topics</a></div>` +
    `<div class="static-note-layout">` +
    toc +
    `<article class="static-card static-note-article"><div class="notes-markdown">${rendered.html}</div></article>` +
    `</div>` +
    pager;

  return {
    kind: "note",
    title,
    description,
    eyebrow: topic.specCode ? `Spec ${topic.specCode}` : "Revision note",
    h1: topic.title,
    lede: `Free ${label} revision notes${spec} — ${course.sectionTitle}.`,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Past papers", href: "/courses/" },
      { label: course.courseTitle, href: `/courses/${course.courseSlug}/` },
      { label: course.sectionTitle, href: `${base}/` },
      { label: topic.title },
    ],
    crumbs: [
      { name: "Home", path: "/" },
      { name: "Past papers", path: "/courses" },
      { name: course.courseTitle, path: `/courses/${course.courseSlug}` },
      { name: course.sectionTitle, path: base },
      { name: topic.title, path: `${base}/${topic.slug}` },
    ],
    // Embedded in the static HTML so the hydrated note page needs no worker call.
    hydration: {
      kind: "note",
      courseSlug: course.courseSlug,
      sectionSlug: course.sectionSlug,
      courseTitle: course.courseTitle,
      sectionTitle: course.sectionTitle,
      repoPath: course.repoPath,
      topicSlug: topic.slug,
      manifest,
      markdown: raw,
    },
    main,
  };
}

const pages = {};
const manifests = {};
const courseReport = [];
for (const course of loadNoteCourses()) {
  const base = topicBase(course);
  const manifest = parseNotesManifest(course.manifest);
  manifests[course.repoPath] = manifest;
  pages[base] = buildListPage(course, manifest);
  course.topics.forEach((topic, index) => {
    pages[`${base}/${topic.slug}`] = buildTopicPage(course, topic, index, manifest);
  });
  courseReport.push({ base, topics: course.topics.length });
}
// Store each manifest once in the cache; static-content.mjs reattaches it when
// it emits each page so the cache stays under Node's string size limit.
for (const page of Object.values(pages)) {
  if (page.hydration) delete page.hydration.manifest;
}

fs.writeFileSync(
  OUT_FILE,
  JSON.stringify({ generatedAt: new Date().toISOString(), manifests, pages }),
);
console.log(
  `[notes-static] rendered ${Object.keys(pages).length} pages (${courseReport
    .map((c) => `${c.base}: ${c.topics} topics`)
    .join("; ")})`,
);
