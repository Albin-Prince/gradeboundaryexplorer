import { isViewablePdf } from "@/lib/papers";
import { withSecurityHeaders } from "./security-headers";

/**
 * Streams an official board PDF through our own origin.
 *
 * The boards serve their PDFs without CORS headers, so an in-page PDF viewer
 * cannot read them; and the viewer needs byte ranges to jump straight to the
 * page a student left off on. This route fetches only allow-listed board hosts
 * and mirrors the range response back, so the browser caches the file once and
 * the reader keeps its place on every paper, mark scheme and examiner report.
 *
 * Full PDF downloads are cached at the Cloudflare edge for seven days, so repeat
 * views do not hit the board's server or our worker's outbound fetch budget.
 * Range requests always bypass the edge cache: a cached 206 response belongs to
 * one byte range and must never be served for a different range.
 */

const PASSTHROUGH = [
  "content-type",
  "content-length",
  "content-range",
  "accept-ranges",
  "etag",
  "last-modified",
];

const MAX_REDIRECTS = 3;
const MAX_BYTES = 25 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 15_000;
const OFFLINE_ERROR = "This file is not online from the board yet.";
const SINGLE_RANGE = /^bytes=(?:\d+-\d*|-\d+)$/;

/** Only one well-formed byte range is forwarded; anything else falls back to the full file. */
function normalizeRange(header: string | null): string | null {
  if (!header) return null;
  const value = header.trim();
  if (!SINGLE_RANGE.test(value)) return null;
  const [start, end] = value.slice("bytes=".length).split("-");
  if (start && end && Number(start) > Number(end)) return null;
  return value;
}
const CACHE_CONTROL_FULL = "public, max-age=604800, s-maxage=604800, stale-while-revalidate=86400";
const CACHE_CONTROL_NO_STORE = "no-store";

type ProxyEvent = { req: Request };

type EdgeCache = {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
};

/** Cloudflare's default cache; absent in local Node/dev runtimes. */
function defaultEdgeCache(): EdgeCache | null {
  try {
    const cache = (globalThis as { caches?: { default?: EdgeCache } }).caches?.default;
    return cache && typeof cache.match === "function" && typeof cache.put === "function"
      ? cache
      : null;
  } catch {
    return null;
  }
}

/** Diagnostic header only; it is never stored inside the cached response. */
function tagCache(response: Response, state: "HIT" | "MISS" | "BYPASS"): Response {
  const headers = new Headers(response.headers);
  headers.set("x-paper-cache", state);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function jsonError(message: string, status: number, extraHeaders?: HeadersInit): Response {
  return withSecurityHeaders(
    new Response(JSON.stringify({ error: message }), {
      status,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": CACHE_CONTROL_NO_STORE,
        ...Object.fromEntries(new Headers(extraHeaders).entries()),
      },
    }),
  );
}

function sanitizeFilename(input: string | null): string {
  let value = (input ?? "").trim();
  if (/^https?:\/\//i.test(value)) {
    try {
      const parsed = new URL(value);
      value = parsed.pathname.split("/").filter(Boolean).pop() ?? "";
      value = decodeURIComponent(value);
    } catch {
      value = "";
    }
  }
  const stem = value
    .normalize("NFKD")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\.pdf$/i, "")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 100);
  return `${stem || "paper"}.pdf`;
}

async function follow(
  src: string,
  range: string | null,
  method: "GET" | "HEAD",
  signal: AbortSignal,
): Promise<Response | null> {
  let target = src;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    const response = await fetch(target, {
      method,
      headers: range ? { Range: range } : {},
      redirect: "manual",
      signal,
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      void response.body?.cancel().catch(() => undefined);
      if (!location) return null;
      const resolved = new URL(location, target).toString();
      if (!isViewablePdf(resolved)) return null;
      target = resolved;
      continue;
    }
    return response;
  }
  return null;
}

async function readLimitedBody(
  response: Response,
  limit: number,
): Promise<Uint8Array<ArrayBuffer> | null> {
  if (!response.body) return new Uint8Array(0);
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || value.byteLength === 0) continue;
      total += value.byteLength;
      if (total > limit) {
        void reader.cancel().catch(() => undefined);
        return null;
      }
      chunks.push(value);
    }
  } finally {
    try {
      reader.releaseLock();
    } catch {
      // The stream may already be released after cancellation.
    }
  }
  const out = new Uint8Array(new ArrayBuffer(total));
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

export default async function paperProxy(event: ProxyEvent): Promise<Response> {
  const method = event.req.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    return jsonError("Method not allowed.", 405, { Allow: "GET, HEAD" });
  }

  const requestUrl = new URL(event.req.url);
  const src = requestUrl.searchParams.get("src");
  if (!src || !isViewablePdf(src)) {
    return jsonError("Only official exam board PDFs can be opened here.", 400);
  }

  const wantsDownload =
    requestUrl.searchParams.has("download") && requestUrl.searchParams.get("download") !== "0";
  const filename = sanitizeFilename(
    requestUrl.searchParams.get("filename") || requestUrl.searchParams.get("src") || src,
  );

  const rangeHeader = normalizeRange(event.req.headers.get("range"));
  const isRange = Boolean(rangeHeader);
  const cacheable = method === "GET" && !isRange;
  const cache = cacheable ? defaultEdgeCache() : null;
  const cacheKey =
    cache && cacheable ? new Request(requestUrl.toString(), { method: "GET" }) : null;

  if (cache && cacheKey) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) {
        if (hit.status === 200) {
          return withSecurityHeaders(tagCache(hit, "HIT"));
        }
        void hit.body?.cancel().catch(() => undefined);
      }
    } catch {
      // A cache read failure must never stop a paper from opening.
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    let upstream: Response | null = null;
    try {
      upstream = await follow(src, rangeHeader, method, controller.signal);
    } catch {
      if (controller.signal.aborted) {
        return jsonError("The board's server took too long to respond.", 504);
      }
      return jsonError("The board's server did not respond.", 502);
    }
    if (!upstream) {
      return jsonError("The board's link could not be opened.", 502);
    }
    if (!upstream.ok) {
      const status = upstream.status;
      void upstream.body?.cancel().catch(() => undefined);
      if (status === 404 || status === 410) return jsonError(OFFLINE_ERROR, 404);
      return jsonError("The board's server did not return this file.", 502);
    }

    const type = (upstream.headers.get("content-type") ?? "").toLowerCase();
    if (!type.includes("pdf")) {
      void upstream.body?.cancel().catch(() => undefined);
      return jsonError("That link is not a PDF.", 415);
    }

    const declaredHeader = upstream.headers.get("content-length");
    const declaredLength = declaredHeader === null ? NaN : Number(declaredHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BYTES) {
      void upstream.body?.cancel().catch(() => undefined);
      return jsonError("This PDF is too large to open here.", 413);
    }

    let body: Uint8Array<ArrayBuffer> | null = null;
    if (method === "GET") {
      try {
        body = await readLimitedBody(upstream, MAX_BYTES);
      } catch {
        if (controller.signal.aborted) {
          return jsonError("The board's server took too long to respond.", 504);
        }
        return jsonError("Paper unavailable", 502);
      }
      if (!body) return jsonError("This PDF is too large to open here.", 413);
    } else {
      void upstream.body?.cancel().catch(() => undefined);
    }

    const status = upstream.status;
    const fullSuccess = status === 200 && !isRange;
    const headers = new Headers();
    for (const key of PASSTHROUGH) {
      const value = upstream.headers.get(key);
      if (value) headers.set(key, value);
    }
    if (status !== 206) headers.delete("content-range");
    headers.set("content-type", "application/pdf");
    if (body) headers.set("content-length", String(body.byteLength));
    headers.set("access-control-allow-origin", "*");
    headers.set("cache-control", fullSuccess ? CACHE_CONTROL_FULL : CACHE_CONTROL_NO_STORE);
    headers.set("x-robots-tag", "noindex");
    if (wantsDownload) {
      headers.set("content-disposition", `attachment; filename="${filename}"`);
    }

    const response = withSecurityHeaders(
      new Response(method === "HEAD" ? null : body, {
        status,
        headers,
      }),
    );

    if (cache && cacheKey && status === 200 && body) {
      try {
        await cache.put(cacheKey, response.clone());
      } catch {
        // Best-effort caching; the PDF still opens if the edge cache rejects it.
      }
      return tagCache(response, "MISS");
    }

    return tagCache(response, "BYPASS");
  } finally {
    clearTimeout(timer);
  }
}
