import { describe, expect, it, vi } from "vitest";

import {
  NOTES_CACHE_SECONDS,
  NOTES_IMAGE_CACHE_SECONDS,
  NoteFetchError,
  extractNoteDescription,
  fetchNoteBinary,
  fetchNoteText,
  findTopicBySlug,
  groupNoteTopics,
  jsDelivrUrl,
  manifestRepoPath,
  normalizeNoteImagePath,
  normalizeNotesFetchPath,
  normalizeNotesRepoPath,
  noteSourceUrls,
  parseNotesManifest,
  rawGitHubUrl,
  renderNoteMarkdown,
  resolveRepoImagePath,
  rewriteRelativeImages,
  sanitizeMarkdownSource,
} from "./notes";

const NOTE_FILE = "gcse/aqa/physics/4.5.1-forces-and-their-interactions.md";
const CDN_NOTE = `https://cdn.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/${NOTE_FILE}`;
const RAW_NOTE = `https://raw.githubusercontent.com/Albin-Prince/gbe-notes/main/${NOTE_FILE}`;

function response(status: number, body: BodyInit = "", headers: Record<string, string> = {}) {
  return new Response(body, { status, headers });
}

describe("gbe-notes URLs and paths", () => {
  it("builds jsDelivr URLs for notes, manifests and images", () => {
    expect(jsDelivrUrl(NOTE_FILE)).toBe(CDN_NOTE);
    expect(jsDelivrUrl("gcse/aqa/physics/manifest.json")).toBe(
      "https://cdn.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/gcse/aqa/physics/manifest.json",
    );
    expect(jsDelivrUrl("images/aqa/physics/ray.png")).toBe(
      "https://cdn.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/images/aqa/physics/ray.png",
    );
  });

  it("supports pinning a commit hash for instant updates", () => {
    const sha = "831a1b83faccc0cd62c7f92418097a4f8ed9daf2";
    expect(jsDelivrUrl(NOTE_FILE, { commit: sha })).toBe(
      `https://cdn.jsdelivr.net/gh/Albin-Prince/gbe-notes@${sha}/${NOTE_FILE}`,
    );
    expect(rawGitHubUrl(NOTE_FILE, { commit: sha })).toBe(
      `https://raw.githubusercontent.com/Albin-Prince/gbe-notes/${sha}/${NOTE_FILE}`,
    );
    expect(noteSourceUrls(NOTE_FILE)).toEqual({ jsdelivr: CDN_NOTE, raw: RAW_NOTE });
  });

  it("normalises course notes repo paths and rejects unsafe input", () => {
    expect(normalizeNotesRepoPath("  /gcse/aqa/physics/  ")).toBe("gcse/aqa/physics");
    expect(normalizeNotesRepoPath("gcse//aqa/physics")).toBe("gcse/aqa/physics");
    expect(normalizeNotesRepoPath("")).toBe("");
    expect(normalizeNotesRepoPath("../secrets")).toBe("");
    expect(normalizeNotesRepoPath("gcse/../../etc")).toBe("");
    expect(normalizeNotesRepoPath("https://evil.example/x")).toBe("");
    expect(normalizeNotesRepoPath("gcse/aqa/physics?x=1")).toBe("");
    expect(normalizeNotesRepoPath("gcse\\aqa")).toBe("");
    expect(manifestRepoPath("gcse/aqa/physics/")).toBe("gcse/aqa/physics/manifest.json");
    expect(() => manifestRepoPath("")).toThrow();
  });

  it("allow-lists only note markdown, manifests and image paths", () => {
    expect(normalizeNotesFetchPath(NOTE_FILE)).toBe(NOTE_FILE);
    expect(normalizeNotesFetchPath("gcse/aqa/physics/manifest.json")).toBe(
      "gcse/aqa/physics/manifest.json",
    );
    expect(normalizeNotesFetchPath("gcse/aqa/physics/../../.env")).toBeNull();
    expect(normalizeNotesFetchPath("gcse/aqa/physics/note.html")).toBeNull();
    expect(normalizeNotesFetchPath(".github/workflows/purge-jsdelivr.yml")).toBeNull();
    expect(normalizeNotesFetchPath("/etc/passwd")).toBeNull();
    expect(normalizeNotesFetchPath("https://evil.example/a.md")).toBeNull();

    expect(normalizeNoteImagePath("images/aqa/physics/ray.png")).toBe("images/aqa/physics/ray.png");
    expect(normalizeNoteImagePath("images/aqa/physics/ray.svg")).toBeNull();
    expect(normalizeNoteImagePath("gcse/aqa/physics/ray.png")).toBeNull();
    expect(normalizeNoteImagePath("images/../secrets/a.png")).toBeNull();
  });

  it("keeps the agreed cache lifetimes", () => {
    expect(NOTES_CACHE_SECONDS).toBe(600);
    expect(NOTES_IMAGE_CACHE_SECONDS).toBe(86400);
  });
});

describe("manifest parsing", () => {
  const manifestJson = JSON.stringify({
    version: 1,
    qualification: "GCSE",
    board: "AQA",
    subject: "Physics",
    spec: "8463",
    topics: [
      { specCode: "4.5.1", title: "Forces", file: NOTE_FILE },
      { specCode: "4.5.2", title: "Work Done", file: "gcse/aqa/physics/4.5.2-work-done.md" },
      { specCode: "bad", title: "Unsafe", file: "../secrets.md" },
      { specCode: "bad2", title: "Not markdown", file: "gcse/aqa/physics/file.txt" },
    ],
  });

  it("parses topics in order and skips unsafe entries", () => {
    const manifest = parseNotesManifest(manifestJson);
    expect(manifest.topics.map((t) => t.slug)).toEqual([
      "4.5.1-forces-and-their-interactions",
      "4.5.2-work-done",
    ]);
    expect(manifest.topics[0]).toMatchObject({
      specCode: "4.5.1",
      title: "Forces",
      file: NOTE_FILE,
    });
    expect(findTopicBySlug(manifest, "4.5.2-work-done")?.index).toBe(1);
    expect(findTopicBySlug(manifest, "missing")).toBeNull();
  });

  it("rejects malformed manifests", () => {
    expect(() => parseNotesManifest("not json")).toThrow();
    expect(() => parseNotesManifest("[]")).toThrow();
    expect(() => parseNotesManifest({ topics: "nope" })).toThrow();
  });

  it("keeps chapter and topic metadata and groups structured topics", () => {
    const manifest = parseNotesManifest({
      version: 2,
      topics: [
        {
          specCode: "3.1.1",
          title: "Monomers and polymers",
          file: "a-level/aqa/biology/3-1-1-monomers-and-polymers.md",
          chapterCode: "3.1",
          chapterTitle: "Biological molecules",
          topicCode: "3.1.1",
          topicTitle: "Monomers and polymers",
          tier: "A-Level",
        },
        {
          specCode: "3.1.2",
          title: "Carbohydrates",
          file: "a-level/aqa/biology/3-1-2-carbohydrates.md",
          chapterCode: "3.1",
          chapterTitle: "Biological molecules",
          topicCode: "3.1.2",
          topicTitle: "Carbohydrates",
          tier: "A-Level",
        },
        {
          specCode: "3.2.1",
          title: "Cell structure",
          file: "a-level/aqa/biology/3-2-1-cell-structure.md",
          chapterCode: "3.2",
          chapterTitle: "Cells",
          topicCode: "3.2.1",
          topicTitle: "Cell structure",
          tier: "A-Level",
        },
      ],
    });
    expect(manifest.topics[0]).toMatchObject({
      chapterCode: "3.1",
      chapterTitle: "Biological molecules",
      topicCode: "3.1.1",
      topicTitle: "Monomers and polymers",
    });
    const chapters = groupNoteTopics(manifest.topics);
    expect(chapters?.map((chapter) => chapter.title)).toEqual(["Biological molecules", "Cells"]);
    expect(chapters?.[0].topics).toHaveLength(2);
    expect(chapters?.[0].noteCount).toBe(2);
    expect(groupNoteTopics(parseNotesManifest(manifestJson).topics)).toBeNull();
  });
});

describe("fetchNoteText", () => {
  it("loads a note from jsDelivr without calling raw GitHub", async () => {
    const fetchImpl = vi.fn(async (url: string) =>
      url === CDN_NOTE ? response(200, "## Forces\n\nHello") : response(500),
    );
    const result = await fetchNoteText(NOTE_FILE, { fetchImpl });
    expect(result).toEqual({ content: "## Forces\n\nHello", source: "jsdelivr", url: CDN_NOTE });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    expect(fetchImpl.mock.calls[0][0]).toBe(CDN_NOTE);
  });

  it("falls back to raw GitHub when jsDelivr returns an error", async () => {
    const fetchImpl = vi.fn(async (url: string) =>
      url === CDN_NOTE ? response(503) : response(200, "raw fallback content"),
    );
    const result = await fetchNoteText(NOTE_FILE, { fetchImpl });
    expect(result.content).toBe("raw fallback content");
    expect(result.source).toBe("raw");
    expect(result.url).toBe(RAW_NOTE);
    expect(fetchImpl.mock.calls.map((call) => call[0])).toEqual([CDN_NOTE, RAW_NOTE]);
  });

  it("falls back to raw GitHub when jsDelivr throws a network error or 404", async () => {
    const fetchImpl = vi.fn(async (url: string) => {
      if (url === CDN_NOTE) throw new TypeError("network down");
      return response(200, "still here");
    });
    await expect(fetchNoteText(NOTE_FILE, { fetchImpl })).resolves.toMatchObject({
      content: "still here",
      source: "raw",
    });

    const fetch404 = vi.fn(async (url: string) =>
      url === CDN_NOTE ? response(404) : response(200, "new note"),
    );
    await expect(fetchNoteText(NOTE_FILE, { fetchImpl: fetch404 })).resolves.toMatchObject({
      source: "raw",
    });
  });

  it("throws a clear missing error when the file is absent from both sources", async () => {
    const fetchImpl = vi.fn(async () => response(404));
    const error = await fetchNoteText("gcse/aqa/physics/does-not-exist.md", { fetchImpl }).catch(
      (e: unknown) => e,
    );
    expect(error).toBeInstanceOf(NoteFetchError);
    expect((error as NoteFetchError).kind).toBe("missing");
    expect((error as NoteFetchError).status).toBe(404);
    expect((error as NoteFetchError).message).toMatch(/not been published/i);
  });

  it("throws unavailable when both sources fail with server errors", async () => {
    const fetchImpl = vi.fn(async () => response(500));
    const error = await fetchNoteText(NOTE_FILE, { fetchImpl }).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(NoteFetchError);
    expect((error as NoteFetchError).kind).toBe("unavailable");
  });

  it("rejects unsafe paths before fetching", async () => {
    const fetchImpl = vi.fn(async () => response(200, "should not be fetched"));
    await expect(fetchNoteText("../.env", { fetchImpl })).rejects.toMatchObject({
      kind: "missing",
    });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("fetches images from jsDelivr with raw fallback and rejects bad types", async () => {
    const imagePath = "images/aqa/physics/ray.png";
    const cdn = jsDelivrUrl(imagePath);
    const raw = rawGitHubUrl(imagePath);
    const fetchImpl = vi.fn(async (url: string) =>
      url === cdn ? response(502) : response(200, new Uint8Array([1, 2, 3]).buffer),
    );
    const result = await fetchNoteBinary(imagePath, { fetchImpl });
    expect(result.source).toBe("raw");
    expect(result.url).toBe(raw);
    await expect(fetchNoteBinary("gcse/aqa/physics/note.md", { fetchImpl })).rejects.toMatchObject({
      kind: "missing",
    });
  });
});

describe("markdown cleaning and rendering", () => {
  it("removes or escapes harmful HTML", () => {
    const dirty = [
      "## Safe heading",
      "",
      "<script>alert('xss')</script>",
      "",
      "Hello <img src=x onerror=alert(1)> world",
      "",
      '<iframe src="https://evil.example"></iframe>',
      "",
      "[bad link](javascript:alert(1))",
      "",
      "[bad ref][x]",
      "",
      "[x]: javascript:alert(2)",
      "",
      "[ok](https://example.com)",
      "",
      "Inline `<script>` stays code",
    ].join("\n");
    const cleaned = sanitizeMarkdownSource(dirty);
    expect(cleaned).not.toMatch(/<script>alert/);
    expect(cleaned).not.toMatch(/<iframe/i);
    expect(cleaned).not.toMatch(/<img/i);
    expect(cleaned).not.toMatch(/\]\(\s*javascript:/i);
    expect(cleaned).not.toMatch(/\[x\]:\s*javascript:/i);

    const rendered = renderNoteMarkdown(dirty, NOTE_FILE);
    expect(rendered.html).not.toMatch(/<script/i);
    expect(rendered.html).not.toMatch(/<iframe/i);
    expect(rendered.html).not.toMatch(/<img[^>]*onerror/i);
    expect(rendered.html).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(rendered.html).not.toMatch(/javascript:/i);
    expect(rendered.html).toContain("Safe heading");
    expect(rendered.html).toContain('href="https://example.com"');
    expect(rendered.html).toContain("<code>&lt;script&gt;</code>");
  });

  it("keeps fenced code safe and untouched", () => {
    const md = ["```html", "<script>alert(1)</script>", "```"].join("\n");
    const rendered = renderNoteMarkdown(md, NOTE_FILE);
    expect(rendered.html).not.toMatch(/<script>/i);
    expect(rendered.html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
  });

  it("builds a table of contents from headings with unique ids", () => {
    const md = [
      "## Forces",
      "",
      "Text.",
      "",
      "### Types of force",
      "",
      "More.",
      "",
      "## Forces",
      "",
      "Next section.",
    ].join("\n");
    const rendered = renderNoteMarkdown(md, NOTE_FILE);
    expect(rendered.headings).toEqual([
      { id: "forces", text: "Forces", level: 2 },
      { id: "types-of-force", text: "Types of force", level: 3 },
      { id: "forces-2", text: "Forces", level: 2 },
    ]);
    expect(rendered.html).toContain('<h2 id="forces">');
    expect(rendered.html).toContain('<h3 id="types-of-force">');
    expect(rendered.html).toContain('<h2 id="forces-2">');
  });

  it("renders maths with KaTeX", () => {
    const md = [
      "## Equations",
      "",
      "Weight is $W = m g$ where $g = 9.8\\,\\text{N/kg}$.",
      "",
      "$$",
      "v^2 = u^2 + 2as",
      "$$",
    ].join("\n");
    const rendered = renderNoteMarkdown(md, NOTE_FILE);
    expect(rendered.usedKatex).toBe(true);
    expect(rendered.html).toContain('class="katex"');
    expect(rendered.html).toContain("note-math-block");
    expect(rendered.html).not.toContain("$W = m g$");
  });

  it("supports MathML-only rendering for static HTML pages", () => {
    const rendered = renderNoteMarkdown("Force is $F = ma$.", NOTE_FILE, { mathOutput: "mathml" });
    expect(rendered.html).toContain("<math");
    expect(rendered.html).not.toContain("katex-html");
  });

  it("rewrites relative image links to jsDelivr and resolves repo images", () => {
    const md = [
      "![Ray](images/aqa/physics/ray.png)",
      "![Lens](../../../images/aqa/physics/lens.png)",
      "![Same folder](./diagram.png)",
      "![Remote](https://cdn.example.com/a.png)",
      "![Unsafe](../../../../etc/passwd.png)",
      "",
      "`![Code](images/aqa/physics/code.png)`",
    ].join("\n");
    expect(resolveRepoImagePath("images/aqa/physics/ray.png", NOTE_FILE)).toBe(
      "images/aqa/physics/ray.png",
    );
    expect(resolveRepoImagePath("../../../images/aqa/physics/lens.png", NOTE_FILE)).toBe(
      "images/aqa/physics/lens.png",
    );
    expect(resolveRepoImagePath("../../../../images/aqa/physics/lens.png", NOTE_FILE)).toBeNull();
    expect(resolveRepoImagePath("https://example.com/a.png", NOTE_FILE)).toBeNull();

    const rewritten = rewriteRelativeImages(md, NOTE_FILE);
    const cdnImage =
      "https://cdn.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/images/aqa/physics/ray.png";
    expect(rewritten).toContain(`![Ray](${cdnImage})`);
    expect(rewritten).toContain(
      "![Lens](https://cdn.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/images/aqa/physics/lens.png)",
    );
    expect(rewritten).toContain(
      "![Same folder](https://cdn.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/gcse/aqa/physics/diagram.png)",
    );
    expect(rewritten).toContain("![Remote](https://cdn.example.com/a.png)");
    expect(rewritten).toContain("![Unsafe](../../../../etc/passwd.png)");
    expect(rewritten).toContain("`![Code](images/aqa/physics/code.png)`");

    const rendered = renderNoteMarkdown("![Ray](images/aqa/physics/ray.png)", NOTE_FILE);
    expect(rendered.html).toContain(`src="${cdnImage}"`);
    expect(rendered.html).toContain(
      'data-note-fallback="/api/note-image?path=images%2Faqa%2Fphysics%2Fray.png"',
    );
  });

  it("renders a click-to-load YouTube clip placeholder and drops bad ids", () => {
    const md = [
      "```youtube",
      "id: JGwcDCeYRYo",
      "title: Energy stores and systems",
      "channel: Cognito",
      "```",
      "",
      "```youtube",
      "id: not-an-id",
      "title: Broken",
      "```",
    ].join("\n");
    const rendered = renderNoteMarkdown(md, NOTE_FILE);
    expect(rendered.html).toContain('class="note-clip"');
    expect(rendered.html).toContain('data-youtube-id="JGwcDCeYRYo"');
    expect(rendered.html).toContain('data-youtube-channel="Cognito"');
    expect(rendered.html).toContain("https://www.youtube.com/watch?v=JGwcDCeYRYo");
    expect(rendered.html).not.toContain("<iframe");
    expect(rendered.html).not.toContain("not-an-id");
  });

  it("marks the self-check answers heading for a page break when printed", () => {
    const md = [
      "## Self-check quiz",
      "",
      "1. Question?",
      "",
      "## Self-check answers",
      "",
      "1. Answer.",
    ].join("\n");
    const rendered = renderNoteMarkdown(md, NOTE_FILE);
    expect(rendered.html).toContain('data-note-answers="1"');
    expect(rendered.html).toContain('class="note-answers-heading"');
  });

  it("extracts a plain-text description from the first paragraph", () => {
    const md = [
      "# Title",
      "",
      "## Heading",
      "",
      "A **force** is a push or pull. It can change an object's motion.",
      "",
      "Second paragraph.",
    ].join("\n");
    expect(extractNoteDescription(md)).toBe(
      "A force is a push or pull. It can change an object's motion.",
    );
    expect(extractNoteDescription("## Only heading\n")).toBe("");
  });
});
