/**
 * Shared Cloudflare Pages routing rules.
 *
 * `_routes.json` is intentionally flat: server routes such as /api/*, one
 * `/courses/*` include for dynamic course and paper pages, and wildcard
 * exclusions for pre-rendered note pages and the static course hubs. The rule
 * count stays the same however many notes or courses exist.
 *
 * Both scripts/emit-static-html.mjs (which writes `_routes.json`) and
 * scripts/check-build.mjs (which verifies `dist/_routes.json`) import this
 * module, so the flat-routing contract has one source of truth.
 */

/** Routes that always need server-side code (APIs, auth, admin, CMS pages). */
export const BASE_INCLUDES = [
  "/api/*",
  "/_serverFn/*",
  "/p/*",
  "/auth",
  "/auth/*",
  "/viewer",
  "/viewer/*",
  "/profile",
  "/profile/*",
  "/admin",
  "/admin/*",
  // Legacy duplicate pages now redirect in the worker to their study-tools URLs.
  "/mocks",
  "/mocks/*",
  "/planner",
  "/planner/*",
];

/** The single include rule that sends dynamic course pages to the worker. */
export const COURSE_INCLUDES = ["/courses/*"];

/**
 * Wildcard exclusions: one keeps every notes list and note page on the CDN,
 * two keep the pre-rendered GCSE and A-Level course hubs on the CDN, and two
 * keep the static past-papers hub off the worker.
 */
export const COURSE_EXCLUDES = [
  "/courses/*/study-notes/*",
  "/courses/gcse/*",
  "/courses/a-level/*",
  "/courses",
  "/courses/",
];

export const NOTE_WILDCARD = "/courses/*/study-notes/*";
export const FLAT_INCLUDE_RULES = [...new Set([...BASE_INCLUDES, ...COURSE_INCLUDES])];
export const FLAT_EXCLUDE_RULES = [...new Set(COURSE_EXCLUDES)];
export const FLAT_RULE_LIMIT = 25;

function escapeRegExp(part) {
  return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Match a Cloudflare route pattern, supporting `*` anywhere and an optional `/`. */
export function matchesRule(pattern, pathname) {
  const source = pattern.split("*").map(escapeRegExp).join(".*");
  if (new RegExp(`^${source}$`).test(pathname)) return true;
  // Cloudflare's `/foo/*` also matches `/foo`; do the same for a trailing wildcard.
  if (pattern.endsWith("/*")) {
    const bare = pattern.slice(0, -2).split("*").map(escapeRegExp).join(".*");
    return new RegExp(`^${bare}$`).test(pathname);
  }
  return false;
}

/** Build include, exclude and worker matchers from a route config's rule arrays. */
export function createRouteMatcher(includeRules, excludeRules) {
  const matchesInclude = (pathname) =>
    includeRules.some((pattern) => matchesRule(pattern, pathname));
  const matchesExclude = (pathname) =>
    excludeRules.some((pattern) => matchesRule(pattern, pathname));
  return {
    matchesInclude,
    matchesExclude,
    routesToWorker: (pathname) => matchesInclude(pathname) && !matchesExclude(pathname),
  };
}
