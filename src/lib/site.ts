import { SITE_URL } from "../../site.config.js";

export { SITE_URL, SITE_HOST } from "../../site.config.js";

/** Absolute canonical URL for an in-app path. */
export function canonicalUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
