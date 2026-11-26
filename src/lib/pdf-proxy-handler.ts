import { isViewablePdf } from "@/lib/papers";

/**
 * Streams an official board PDF through our own origin.
 *
 * The boards serve their PDFs without CORS headers, so an in-page PDF viewer
 * cannot read them; and the viewer needs byte ranges to jump straight to the
 * page a student left off on. This route fetches only allow-listed board hosts
 * and mirrors the range response back, so the browser caches the file once and
 * the reader keeps its place on every paper, mark scheme and examiner report.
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

async function follow(src: string, range: string | null): Promise<Response | null> {
  let target = src;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop += 1) {
    const response = await fetch(target, {
      headers: range ? { Range: range } : {},
      redirect: "manual",
    });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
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

export default async function paperProxy(event: { req: Request }): Promise<Response> {
  const src = new URL(event.req.url).searchParams.get("src");
  if (!src || !isViewablePdf(src)) {
    return new Response("Only official exam board PDFs can be opened here.", { status: 400 });
  }

  let upstream: Response | null = null;
  try {
    upstream = await follow(src, event.req.headers.get("range"));
  } catch {
    return new Response("The board's server did not respond.", { status: 502 });
  }
  if (!upstream) return new Response("Paper unavailable", { status: 502 });
  if (!upstream.ok) {
    return new Response("Paper unavailable", { status: upstream.status === 404 ? 404 : 502 });
  }

  const type = upstream.headers.get("content-type") ?? "";
  if (!type.includes("pdf")) {
    return new Response("That link is not a PDF.", { status: 415 });
  }

  const headers = new Headers();
  for (const key of PASSTHROUGH) {
    const value = upstream.headers.get(key);
    if (value) headers.set(key, value);
  }
  headers.set("content-type", "application/pdf");
  headers.set("access-control-allow-origin", "*");
  headers.set("cache-control", "public, max-age=3600");
  headers.set("x-robots-tag", "noindex");

  return new Response(upstream.body, { status: upstream.status, headers });
}
