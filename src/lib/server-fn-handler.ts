import { fetchViteEnv } from "nitro/vite/runtime";

type ViteEnvEvent = { req: Request };

/**
 * Route `/_serverFn/*` to the TanStack Start server entry.
 *
 * The app is built as a client-rendered SPA, so Nitro installs its static
 * `index.html` renderer for page requests. That renderer answers every path
 * with the HTML shell, which meant server functions (auth, courses, admin,
 * analytics) never executed: the browser received HTML instead of the RPC
 * payload. This handler forwards only the server-function namespace to the
 * SSR environment that TanStack Start builds from `src/server.ts`.
 */
export default function serverFnHandler(event: ViteEnvEvent): Promise<Response> {
  return fetchViteEnv("ssr", event.req);
}
