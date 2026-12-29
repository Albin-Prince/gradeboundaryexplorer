import { renderNotFoundPage } from "./not-found-page";
import { withSecurityHeaders } from "./security-headers";

/**
 * Nitro middleware that keeps the SPA fallback honest.
 *
 * Cloudflare Pages serves real static files (and dist/404.html) for excluded
 * paths. Anything that still reaches the worker must be a real client-side
 * route; unknown paths get a proper 404 instead of the app shell with HTTP 200.
 * Known routes return undefined so Nitro continues to the SPA renderer, except
 * page URLs without the canonical trailing slash: those GET/HEAD requests get
 * a 308 redirect to the trailing-slash URL.
 */

const LEGACY_REDIRECTS: Record<string, string> = {
  "/mocks": "/study-tools/mock-tracker/",
  "/planner": "/study-tools/revision-planner/",
};

const EXACT_ROUTES = new Set([
  "/",
  "/gcse",
  "/explorer",
  "/predictor",
  "/courses",
  "/courses/gcse",
  "/courses/a-level",
  "/roadmap",
  "/auth",
  "/viewer",
  "/profile",
  "/admin",
  "/admin/analytics",
  "/admin/courses",
  "/admin/footer",
  "/admin/topics",
]);

const DYNAMIC_ROUTES = [
  /^\/gcse\/[^/]+$/,
  /^\/gcse\/[^/]+\/[^/]+$/,
  /^\/gcse\/[^/]+\/[^/]+\/calculator$/,
  /^\/courses\/gcse\/[^/]+$/,
  /^\/courses\/a-level\/[^/]+$/,
  /^\/courses\/a-level\/[^/]+\/[^/]+$/,
  /^\/p\/[^/]+$/,
  /^\/courses\/[^/]+$/,
  /^\/courses\/[^/]+\/[^/]+$/,
  /^\/courses\/[^/]+\/[^/]+\/[^/]+$/,
];

function isKnownRoute(pathname: string): boolean {
  if (EXACT_ROUTES.has(pathname)) return true;
  return DYNAMIC_ROUTES.some((pattern) => pattern.test(pathname));
}

/** Files written to the root of dist/ by the build. */
const ROOT_FILES = new Set([
  "/index.html",
  "/favicon.svg",
  "/og-default.png",
  "/robots.txt",
  "/sitemap.xml",
  "/404.html",
  "/pages.json",
  "/sw.js",
  "/manifest.webmanifest",
]);

function bypassesSpaFallback(pathname: string): boolean {
  if (
    pathname === "/api/paper" ||
    pathname === "/api/notes" ||
    pathname === "/api/note-image" ||
    pathname.startsWith("/_serverFn")
  )
    return true;
  if (
    pathname.startsWith("/assets/") ||
    pathname.startsWith("/data/") ||
    pathname.startsWith("/@") ||
    pathname.startsWith("/__") ||
    pathname.startsWith("/node_modules/") ||
    pathname.startsWith("/src/") ||
    pathname.startsWith("/.vite") ||
    pathname.startsWith("/_worker") ||
    pathname.startsWith("/_nitro")
  ) {
    return true;
  }
  // Only real root files pass through; a missing .js or .png is a 404, not
  // the app shell with HTTP 200.
  return ROOT_FILES.has(pathname);
}

type NitroRequestEvent = { req: Request };

export default function spaFallbackHandler(event: NitroRequestEvent): Response | undefined {
  let url: URL;
  try {
    url = new URL(event.req.url);
  } catch {
    return undefined;
  }
  const { pathname } = url;

  // Old tool URLs send visitors to the canonical study-tools pages with a
  // permanent redirect, keeping any query string intact.
  const legacyPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : "/";
  const legacyTarget = LEGACY_REDIRECTS[legacyPath];
  if (legacyTarget) {
    const method = event.req.method.toUpperCase();
    if (method === "GET" || method === "HEAD") {
      return withSecurityHeaders(
        new Response(null, {
          status: 308,
          headers: { location: `${legacyTarget}${url.search}` },
        }),
      );
    }
  }

  if (bypassesSpaFallback(pathname)) return undefined;

  const normalised = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : "/";
  if (isKnownRoute(normalised)) {
    // Canonical page URLs end with a slash. Redirect requests that arrive
    // without one (or with a doubled slash), so legacy links like /admin or
    // /auth match the router and canonical tags. Query strings are kept.
    const target = normalised === "/" ? "/" : `${normalised}/`;
    const method = event.req.method.toUpperCase();
    if (pathname !== target && (method === "GET" || method === "HEAD")) {
      return withSecurityHeaders(
        new Response(null, {
          status: 308,
          headers: { location: `${target}${url.search}` },
        }),
      );
    }
    return undefined;
  }

  return withSecurityHeaders(
    new Response(renderNotFoundPage(), {
      status: 404,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "x-robots-tag": "noindex",
      },
    }),
  );
}
