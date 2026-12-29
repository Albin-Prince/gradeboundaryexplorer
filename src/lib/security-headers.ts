/**
 * Cloudflare Pages applies `public/_headers` only to static assets. Pages
 * Functions and `_worker.js` responses bypass it, so every response generated
 * by the worker gets the same baseline headers here.
 */
export const CONTENT_SECURITY_POLICY =
  "default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; script-src 'self' 'wasm-unsafe-eval' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data:; connect-src 'self' https://*.supabase.co wss://*.supabase.co https://*.googleapis.com https://*.google.com https://cloudflareinsights.com; frame-src 'self' blob: https://www.youtube-nocookie.com; worker-src 'self' blob:; manifest-src 'self'";

/**
 * Vite's dev server injects an inline React Refresh preamble that the
 * production CSP blocks. Skip the CSP while `npm run dev` serves the page;
 * production builds still send it. `import.meta.env` can be undefined in the
 * worker bundle, so guard the access.
 */
const IS_DEV = import.meta.env?.DEV === true;

const SECURITY_HEADERS: Record<string, string> = {
  ...(IS_DEV ? {} : { "content-security-policy": CONTENT_SECURITY_POLICY }),
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "cross-origin-opener-policy": "same-origin",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
};

/** Add missing security headers without overwriting headers a handler chose. */
export function withSecurityHeaders(response: Response): Response {
  let headers = response.headers;
  try {
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      if (!headers.has(name)) headers.set(name, value);
    }
    return response;
  } catch {
    // Some runtimes hand back responses with immutable headers; copy instead.
    headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      if (!headers.has(name)) headers.set(name, value);
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
}
