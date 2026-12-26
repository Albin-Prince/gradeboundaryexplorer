import {
  NOTES_IMAGE_CACHE_SECONDS,
  NoteFetchError,
  fetchNoteBinary,
  normalizeNoteImagePath,
} from "@/lib/notes";
import { withSecurityHeaders } from "./security-headers";

/**
 * Serves images referenced by notes from the public gbe-notes repo.
 * Used as a fallback when jsDelivr is unavailable. Cached for one day in worker
 * memory, at the edge and in the browser.
 */

const FETCH_TIMEOUT_MS = 15_000;
const MAX_BYTES = 8 * 1024 * 1024;
const CACHE_CONTROL = `public, max-age=${NOTES_IMAGE_CACHE_SECONDS}, s-maxage=${NOTES_IMAGE_CACHE_SECONDS}, stale-while-revalidate=3600`;
const MIME_BY_EXT: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
};

type ProxyEvent = { req: Request };

type EdgeCache = {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
};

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

function errorResponse(message: string, status: number): Response {
  return withSecurityHeaders(
    new Response(JSON.stringify({ error: message }), {
      status,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
      },
    }),
  );
}

export default async function noteImageProxy(event: ProxyEvent): Promise<Response> {
  const method = event.req.method.toUpperCase();
  if (method !== "GET" && method !== "HEAD") {
    return errorResponse("Method not allowed.", 405);
  }
  let requestUrl: URL;
  try {
    requestUrl = new URL(event.req.url);
  } catch {
    return errorResponse("Bad request.", 400);
  }
  const path = normalizeNoteImagePath(requestUrl.searchParams.get("path"));
  if (!path) return errorResponse("That image path is not valid.", 400);

  const cache = defaultEdgeCache();
  const cacheKey = cache ? new Request(requestUrl.toString(), { method: "GET" }) : null;
  if (cache && cacheKey) {
    try {
      const hit = await cache.match(cacheKey);
      if (hit) {
        if (hit.status === 200) {
          const headers = new Headers(hit.headers);
          headers.set("x-notes-image-cache", "HIT");
          return withSecurityHeaders(new Response(hit.body, { status: 200, headers }));
        }
        void hit.body?.cancel().catch(() => undefined);
      }
    } catch {
      // Best effort.
    }
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const { response: upstream } = await fetchNoteBinary(path, { signal: controller.signal });
    const declaredLength = Number(upstream.headers.get("content-length"));
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BYTES) {
      void upstream.body?.cancel().catch(() => undefined);
      return errorResponse("This image is too large.", 413);
    }
    const body = new Uint8Array(await upstream.arrayBuffer());
    if (body.byteLength > MAX_BYTES) return errorResponse("This image is too large.", 413);
    const ext = path.slice(path.lastIndexOf(".") + 1).toLowerCase();
    const upstreamType = (upstream.headers.get("content-type") ?? "")
      .split(";")[0]
      .trim()
      .toLowerCase();
    const contentType =
      upstreamType.startsWith("image/") && upstreamType !== "image/svg+xml"
        ? upstreamType
        : (MIME_BY_EXT[ext] ?? "application/octet-stream");
    if (!contentType.startsWith("image/")) return errorResponse("That file is not an image.", 415);

    const response = withSecurityHeaders(
      new Response(method === "HEAD" ? null : body, {
        status: 200,
        headers: {
          "content-type": contentType,
          "content-length": String(body.byteLength),
          "cache-control": CACHE_CONTROL,
          "x-content-type-options": "nosniff",
          "x-notes-image-cache": "MISS",
        },
      }),
    );
    if (cache && cacheKey) {
      try {
        await cache.put(cacheKey, response.clone());
      } catch {
        // Best-effort edge caching.
      }
    }
    return response;
  } catch (error) {
    if (error instanceof NoteFetchError) {
      if (error.kind === "missing") return errorResponse("Image not found.", 404);
      return errorResponse("The image server could not be reached.", 502);
    }
    if (controller.signal.aborted) return errorResponse("The image server timed out.", 504);
    return errorResponse("The image server could not be reached.", 502);
  } finally {
    clearTimeout(timer);
  }
}
