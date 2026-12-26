import { definePlugin } from "nitro";

import { withSecurityHeaders } from "./security-headers";

/**
 * Cloudflare's `_headers` file only covers static assets. Nitro's own
 * responses (the SPA shell, the static renderer and error pages) never reach
 * `_headers`, so attach the baseline security headers to every response here.
 */
export default definePlugin((nitroApp) => {
  nitroApp.hooks.hook("response", (res) => {
    withSecurityHeaders(res);
  });
});
