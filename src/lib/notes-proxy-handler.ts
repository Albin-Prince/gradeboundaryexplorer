import {
  NOTES_CACHE_SECONDS,
  NoteFetchError,
  fetchNoteText,
  normalizeNotesFetchPath,
} from "@/lib/notes";
import { withSecurityHeaders } from "./security-headers";

/**
 * Serves note markdown and subject manifests from the public gbe-notes repo.
 *
 * jsDelivr is tried first and raw.githubusercontent.com is the fallback. The
 * response is cached for ten minutes in worker memory, at the Cloudflare edge
 * and in the browser, so a clicked topic rarely touches the network twice.
 */

const FETCH_TIMEOUT_MS = 12_000;
const MEMORY_LIMIT = 200;
const CACHE_CONTROL = `public, max-age=${NOTES_CACHE_SECONDS}, s-maxage=${NOTES_CACHE_SECONDS}, stale-while-revalidate=60`;

type ProxyEvent = { req: Request };

type EdgeCache = {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
};

type CachedNote = {
  content: string;
  source: "jsdelivr" | "raw";
  path: string;
  expiresAt: number;
};

const memoryCache = new Map<string, CachedNote>();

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

function readMemory(path: string): CachedNote | null {
  const hit = memoryCache.get(path);
  if (!hit) return null;
  if (hit.expiresAt <= Date.now()) {
    memoryCache.delete(path);
    return null;
  }
  return hit;
}

function writeMemory(entry: CachedNote): void {
  if (memoryCache.size >= MEMORY_LIMIT && !memoryCache.has(entry.path)) {
    const oldest = memoryCache.keys().next().value;
    if (oldest) memoryCache.delete(oldest);
  }
  memoryCache.set(entry.path, entry);
}

/** Test helper: clears the in-memory note cache. */
export function clearNotesMemoryCache(): void {
  memoryCache.clear();
}

function jsonError(message: string, status: number, extraHeaders?: HeadersInit): Response {
  return withSecurityHeaders(
    new Response(JSON.stringify({ error: message }), {
      status,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        ...Object.fromEntries(new Headers(extraHeaders).entries()),
      },
    }),
  );
}

function noteResponse(
  payload: { content: string; source: string; path: string },
  cache: "HIT" | "MISS" | "MEMORY",
  cacheControl: string,
): Response {
  return withSecurityHeaders(
    new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": cacheControl,
        "x-notes-cache": cache,
      },
    }),
  );
}

export default async function notesProxy(event: ProxyEvent): Promise<Response> {
  const method = event.req.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    return jsonError("Method not allowed.", 405, { Allow: "GET, HEAD" });
  }

  let requestUrl: URL;
  try {
    requestUrl = new URL(event.req.url);
  } catch {
    return jsonError("Bad request.", 400);
  }
  const rawPath = requestUrl.searchParams.get("path");
  const path = normalizeNotesFetchPath(rawPath);
  if (!path) return jsonError("That note path is not valid.", 400);

  const cache = method === "GET" ? defaultEdgeCache() : null;
  const cacheKey = cache ? new Request(requestUrl.toString(), { method: "GET" }) : null;

  if (cache && cacheKey) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) {
        if (hit.status === 200) {
          const headers = new Headers(hit.headers);
          headers.set("x-notes-cache", "HIT");
          return withSecurityHeaders(new Response(hit.body, { status: 200, headers }));
        }
        void hit.body?.cancel().catch(() => undefined);
      }
    } catch {
      // Edge cache is best-effort; the note can still load.
    }
  }

  const memory = readMemory(path);
  if (memory) {
    const payload = { content: memory.content, source: memory.source, path: memory.path };
    const response = noteResponse(payload, "MEMORY", CACHE_CONTROL);
    if (method === "HEAD") return new Response(null, { status: 200, headers: response.headers });
    return response;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const result = await fetchNoteText(path, { signal: controller.signal });
    writeMemory({
      content: result.content,
      source: result.source,
      path,
      expiresAt: Date.now() + NOTES_CACHE_SECONDS * 1000,
    });
    const payload = { content: result.content, source: result.source, path };
    const response = noteResponse(payload, "MISS", CACHE_CONTROL);
    if (cache && cacheKey) {
      try {
        await cache.put(cacheKey, response.clone());
      } catch {
        // Best-effort edge caching.
      }
    }
    if (method === "HEAD") return new Response(null, { status: 200, headers: response.headers });
    return response;
  } catch (error) {
    if (error instanceof NoteFetchError) {
      if (error.kind === "missing") {
        return jsonError("This note has not been published yet.", 404);
      }
      return jsonError("The notes server could not be reached. Please try again.", 502);
    }
    if (controller.signal.aborted) {
      return jsonError("The notes server took too long to respond. Please try again.", 504);
    }
    return jsonError("The notes server could not be reached. Please try again.", 502);
  } finally {
    clearTimeout(timer);
  }
}
