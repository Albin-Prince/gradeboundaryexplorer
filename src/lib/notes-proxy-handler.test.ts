import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import notesProxy, { clearNotesMemoryCache } from "./notes-proxy-handler";
import noteImageProxy from "./note-image-handler";

const NOTE_FILE = "gcse/aqa/physics/4.5.1-forces-and-their-interactions.md";
const CDN = `https://cdn.jsdelivr.net/gh/Albin-Prince/gbe-notes@latest/${NOTE_FILE}`;
const RAW = `https://raw.githubusercontent.com/Albin-Prince/gbe-notes/main/${NOTE_FILE}`;

function event(url: string, init?: RequestInit) {
  return { req: new Request(url, init) };
}

function apiUrl(path: string) {
  return `https://gradeboundaryexplorer.pages.dev/api/notes?path=${encodeURIComponent(path)}`;
}

describe("/api/notes", () => {
  beforeEach(() => {
    clearNotesMemoryCache();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("serves jsDelivr content with a 10 minute worker, edge and browser cache", async () => {
    const fetchMock = vi.fn(async (url: string) =>
      url === CDN
        ? new Response("## Forces", { status: 200 })
        : new Response("missing", { status: 404 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const response = await notesProxy(event(apiUrl(NOTE_FILE)));
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe(
      "public, max-age=600, s-maxage=600, stale-while-revalidate=60",
    );
    expect(response.headers.get("x-notes-cache")).toBe("MISS");
    const body = await response.json();
    expect(body).toEqual({ content: "## Forces", source: "jsdelivr", path: NOTE_FILE });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe(CDN);
  });

  it("falls back to raw GitHub and caches in worker memory", async () => {
    const fetchMock = vi.fn(async (url: string) =>
      url === CDN
        ? new Response("cdn down", { status: 503 })
        : new Response("raw note", { status: 200 }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const first = await notesProxy(event(apiUrl(NOTE_FILE)));
    expect(first.status).toBe(200);
    await expect(first.json()).resolves.toMatchObject({ content: "raw note", source: "raw" });
    expect(fetchMock.mock.calls.map((call) => call[0])).toEqual([CDN, RAW]);

    const second = await notesProxy(event(apiUrl(NOTE_FILE)));
    expect(second.status).toBe(200);
    expect(second.headers.get("x-notes-cache")).toBe("MEMORY");
    await expect(second.json()).resolves.toMatchObject({ content: "raw note", source: "raw" });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("returns a clear 404 with no-store when a note is missing from both sources", async () => {
    const fetchMock = vi.fn(async () => new Response("nope", { status: 404 }));
    vi.stubGlobal("fetch", fetchMock);
    const response = await notesProxy(event(apiUrl("gcse/aqa/physics/does-not-exist.md")));
    expect(response.status).toBe(404);
    expect(response.headers.get("cache-control")).toBe("no-store");
    await expect(response.json()).resolves.toEqual({
      error: "This note has not been published yet.",
    });
  });

  it("returns 502 when both sources fail", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("down", { status: 500 })),
    );
    const response = await notesProxy(event(apiUrl(NOTE_FILE)));
    expect(response.status).toBe(502);
    await expect(response.json()).resolves.toEqual({
      error: "The notes server could not be reached. Please try again.",
    });
  });

  it("rejects unsafe paths and non-GET methods", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const bad = await notesProxy(event(apiUrl("../../.env")));
    expect(bad.status).toBe(400);
    const post = await notesProxy(event(apiUrl(NOTE_FILE), { method: "POST" }));
    expect(post.status).toBe(405);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("/api/note-image", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("caches images for a day and serves the image bytes", async () => {
    const path = "images/aqa/physics/ray.png";
    const bytes = new Uint8Array([137, 80, 78, 71]);
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () => new Response(bytes, { status: 200, headers: { "content-type": "image/png" } }),
      ),
    );
    const response = await noteImageProxy(
      event(
        `https://gradeboundaryexplorer.pages.dev/api/note-image?path=${encodeURIComponent(path)}`,
      ),
    );
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe(
      "public, max-age=86400, s-maxage=86400, stale-while-revalidate=3600",
    );
    expect(response.headers.get("content-type")).toBe("image/png");
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(bytes);
  });

  it("rejects non-image paths", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const response = await noteImageProxy(
      event(
        `https://gradeboundaryexplorer.pages.dev/api/note-image?path=${encodeURIComponent("gcse/aqa/physics/4.5.1.md")}`,
      ),
    );
    expect(response.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
