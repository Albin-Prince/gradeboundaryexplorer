import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import paperProxy from "./pdf-proxy-handler";

const SOURCE = "https://filestore.aqa.org.uk/sample-papers/AQA-83001H-QP-JUN22.PDF";
const PDF_BYTES = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 55]);

function pdfResponse(status = 200, extraHeaders: Record<string, string> = {}, body = PDF_BYTES) {
  return new Response(body, {
    status,
    headers: {
      "content-type": "application/pdf",
      "content-length": String(body.byteLength),
      ...extraHeaders,
    },
  });
}

function createCache() {
  const entries = new Map<string, Response>();
  return {
    entries,
    match: vi.fn(async (request: Request) => {
      const hit = entries.get(request.url);
      return hit ? hit.clone() : undefined;
    }),
    put: vi.fn(async (request: Request, response: Response) => {
      entries.set(request.url, response.clone());
    }),
  };
}

function event(url: string, init?: RequestInit) {
  return { req: new Request(url, init) };
}

function urlFor(extra = "") {
  return `https://gradeboundaryexplorer.pages.dev/api/paper?src=${encodeURIComponent(SOURCE)}${extra}`;
}

describe("/api/paper", () => {
  let cache: ReturnType<typeof createCache>;

  beforeEach(() => {
    cache = createCache();
    vi.stubGlobal("caches", { default: cache });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("returns a full PDF and caches it for a week", async () => {
    const fetchMock = vi.fn(async () => pdfResponse());
    vi.stubGlobal("fetch", fetchMock);

    const response = await paperProxy(event(urlFor()));

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("application/pdf");
    expect(response.headers.get("cache-control")).toContain("s-maxage=604800");
    expect(response.headers.get("cache-control")).toContain("stale-while-revalidate");
    expect(response.headers.get("x-paper-cache")).toBe("MISS");
    expect(new Uint8Array(await response.arrayBuffer())).toEqual(PDF_BYTES);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(cache.put).toHaveBeenCalledTimes(1);
    expect(cache.entries.size).toBe(1);
  });

  it("serves a repeat full request from the edge cache without fetching upstream", async () => {
    const fetchMock = vi.fn(async () => pdfResponse());
    vi.stubGlobal("fetch", fetchMock);

    const first = await paperProxy(event(urlFor()));
    expect(first.headers.get("x-paper-cache")).toBe("MISS");
    await first.arrayBuffer();

    const second = await paperProxy(event(urlFor()));

    expect(second.status).toBe(200);
    expect(second.headers.get("x-paper-cache")).toBe("HIT");
    expect(second.headers.get("cache-control")).toContain("s-maxage=604800");
    expect(new Uint8Array(await second.arrayBuffer())).toEqual(PDF_BYTES);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(cache.match).toHaveBeenCalledTimes(2);
    expect(cache.put).toHaveBeenCalledTimes(1);
  });

  it("bypasses the cache for range requests and never stores a partial response", async () => {
    const calls: Array<{ range: string | null }> = [];
    const fetchMock = vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      const range = headers.get("range");
      calls.push({ range });
      if (range === "bytes=0-1") {
        return pdfResponse(206, { "content-range": "bytes 0-1/7" }, new Uint8Array([37, 80]));
      }
      return pdfResponse(206, { "content-range": "bytes 2-3/7" }, new Uint8Array([68, 70]));
    });
    vi.stubGlobal("fetch", fetchMock);

    const first = await paperProxy(event(urlFor(), { headers: { Range: "bytes=0-1" } }));
    expect(first.status).toBe(206);
    expect(first.headers.get("content-range")).toBe("bytes 0-1/7");
    expect(first.headers.get("cache-control")).toBe("no-store");
    expect(first.headers.get("x-paper-cache")).toBe("BYPASS");
    expect(new Uint8Array(await first.arrayBuffer())).toEqual(new Uint8Array([37, 80]));

    const second = await paperProxy(event(urlFor(), { headers: { Range: "bytes=2-3" } }));
    expect(second.status).toBe(206);
    expect(second.headers.get("content-range")).toBe("bytes 2-3/7");
    expect(new Uint8Array(await second.arrayBuffer())).toEqual(new Uint8Array([68, 70]));

    expect(calls).toEqual([{ range: "bytes=0-1" }, { range: "bytes=2-3" }]);
    expect(cache.match).not.toHaveBeenCalled();
    expect(cache.put).not.toHaveBeenCalled();
    expect(cache.entries.size).toBe(0);
  });

  it("rejects a bad or non-allow-listed URL without fetching", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const bad = await paperProxy(
      event(
        "https://gradeboundaryexplorer.pages.dev/api/paper?src=https%3A%2F%2Fevil.example%2Ffile.pdf",
      ),
    );
    expect(bad.status).toBe(400);
    expect(bad.headers.get("cache-control")).toBe("no-store");
    expect(await bad.json()).toEqual({
      error: "Only official exam board PDFs can be opened here.",
    });

    const missing = await paperProxy(event("https://gradeboundaryexplorer.pages.dev/api/paper"));
    expect(missing.status).toBe(400);

    expect(fetchMock).not.toHaveBeenCalled();
    expect(cache.put).not.toHaveBeenCalled();
  });

  it("never caches error responses and gives a plain offline message for missing files", async () => {
    const fetchMock = vi.fn(async () => new Response("missing", { status: 404 }));
    vi.stubGlobal("fetch", fetchMock);

    const response = await paperProxy(event(urlFor()));

    expect(response.status).toBe(404);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("x-paper-cache")).toBeNull();
    expect(await response.json()).toEqual({ error: "This file is not online from the board yet." });
    expect(cache.put).not.toHaveBeenCalled();

    const second = await paperProxy(event(urlFor()));
    expect(second.status).toBe(404);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("treats a removed upstream file as offline and other upstream failures as server errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("gone", { status: 410 })),
    );
    const gone = await paperProxy(event(urlFor()));
    expect(gone.status).toBe(404);
    expect(await gone.json()).toEqual({ error: "This file is not online from the board yet." });

    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response("blocked", { status: 403 })),
    );
    const blocked = await paperProxy(event(urlFor()));
    expect(blocked.status).toBe(502);
    expect(await blocked.json()).toEqual({
      error: "The board's server did not return this file.",
    });
    expect(cache.put).not.toHaveBeenCalled();
  });

  it("ignores malformed or multi-range headers and serves the full PDF", async () => {
    const fetchMock = vi.fn(async () => pdfResponse());
    vi.stubGlobal("fetch", fetchMock);

    const multi = await paperProxy(event(urlFor(), { headers: { Range: "bytes=0-1, 4-5" } }));
    expect(multi.status).toBe(200);
    expect(multi.headers.get("x-paper-cache")).toBe("MISS");
    expect(new Uint8Array(await multi.arrayBuffer())).toEqual(PDF_BYTES);

    const backwards = await paperProxy(event(urlFor(), { headers: { Range: "bytes=5-2" } }));
    expect(backwards.status).toBe(200);

    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(new Headers(init.headers).get("range")).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("accepts a case-insensitive PDF content type and rejects non-PDF responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(PDF_BYTES, {
            status: 200,
            headers: {
              "content-type": "Application/PDF",
              "content-length": String(PDF_BYTES.byteLength),
            },
          }),
      ),
    );
    const ok = await paperProxy(event(urlFor()));
    expect(ok.status).toBe(200);
    expect(ok.headers.get("content-type")).toBe("application/pdf");

    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response("<html>login</html>", {
            status: 200,
            headers: { "content-type": "text/html" },
          }),
      ),
    );
    const html = await paperProxy(event(urlFor("&v=2")));
    expect(html.status).toBe(415);
    expect(await html.json()).toEqual({ error: "That link is not a PDF." });
  });

  it("refuses redirects away from allow-listed board hosts", async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(null, {
          status: 302,
          headers: { location: "https://evil.example/paper.pdf" },
        }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const response = await paperProxy(event(urlFor()));
    expect(response.status).toBe(502);
    expect(await response.json()).toEqual({ error: "The board's link could not be opened." });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(cache.put).not.toHaveBeenCalled();
  });

  it("rejects methods other than GET and HEAD with 405", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await paperProxy(event(urlFor(), { method: "POST" }));

    expect(response.status).toBe(405);
    expect(response.headers.get("allow")).toBe("GET, HEAD");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("supports HEAD without caching an empty body", async () => {
    const fetchMock = vi.fn(async () =>
      pdfResponse(200, { "content-length": "7" }, new Uint8Array(0)),
    );
    vi.stubGlobal("fetch", fetchMock);

    const response = await paperProxy(event(urlFor(), { method: "HEAD" }));

    expect(response.status).toBe(200);
    expect(response.headers.get("content-length")).toBe("7");
    expect(response.headers.get("x-paper-cache")).toBe("BYPASS");
    expect(cache.put).not.toHaveBeenCalled();
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(init.method).toBe("HEAD");
  });
});
