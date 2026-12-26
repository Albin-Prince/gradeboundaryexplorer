import { fetchViteEnv } from "nitro/vite/runtime";

import { withSecurityHeaders } from "./security-headers";
import { isMissingServerFunctionError } from "./server-fn-error";

type ViteEnvEvent = { req: Request };

const SERVER_FN_BASE = "/_serverFn/";
// Production server-function IDs are 64-character lowercase hex hashes.
const SERVER_FN_ID = /^[a-f0-9]{64}$/;
const IS_DEV = import.meta.env?.DEV === true;

/**
 * The Vite dev server uses base64url JSON IDs that name the source file and
 * export. Decode them so junk still gets the same JSON 404 as in production.
 */
function isDevServerFnId(id: string): boolean {
  if (!id.startsWith("eyJ")) return false;
  try {
    const base64 = id.replace(/-/g, "+").replace(/_/g, "/");
    const payload: unknown = JSON.parse(atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")));
    if (!payload || typeof payload !== "object") return false;
    const { file, export: name } = payload as { file?: unknown; export?: unknown };
    return (
      typeof file === "string" && file.length > 0 && typeof name === "string" && name.length > 0
    );
  } catch {
    return false;
  }
}

function jsonNotFound(): Response {
  return withSecurityHeaders(
    new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        "x-robots-tag": "noindex",
      },
    }),
  );
}

function errorStatus(error: unknown): number | undefined {
  if (!error || typeof error !== "object" || !("status" in error)) return undefined;
  const status = Number((error as { status?: unknown }).status);
  return Number.isFinite(status) ? status : undefined;
}

/**
 * Route `/_serverFn/*` to the TanStack Start server entry.
 *
 * The app is built as a client-rendered SPA, so Nitro installs its static
 * `index.html` renderer for page requests. That renderer answers every path
 * with the HTML shell, which meant server functions (auth, courses, admin,
 * analytics) never executed: the browser received HTML instead of the RPC
 * payload. This handler forwards only the server-function namespace to the
 * SSR environment that TanStack Start builds from `src/server.ts`.
 *
 * Unknown paths are rejected before SSR so they return a small JSON 404
 * instead of an HTML 500 error page. Real errors from known server functions
 * are passed through unchanged.
 */
export default async function serverFnHandler(event: ViteEnvEvent): Promise<Response> {
  const pathname = new URL(event.req.url).pathname;
  const id = pathname.startsWith(SERVER_FN_BASE)
    ? pathname.slice(SERVER_FN_BASE.length).replace(/\/$/, "")
    : "";
  if (IS_DEV ? !isDevServerFnId(id) : !SERVER_FN_ID.test(id)) return jsonNotFound();

  let response: Response;
  try {
    response = await fetchViteEnv("ssr", event.req);
  } catch (error) {
    if (errorStatus(error) === 404) return jsonNotFound();
    // TanStack Start throws a plain Error for a well-formed ID that is not in
    // its manifest. Treat that as a normal missing endpoint, not a 500.
    if (isMissingServerFunctionError(error)) return jsonNotFound();
    throw error;
  }
  if (response.status === 404) return jsonNotFound();
  return withSecurityHeaders(response);
}
