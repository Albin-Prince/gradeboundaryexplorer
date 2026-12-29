import { SITE_URL, DATA_CHECKED } from "../../site.config.js";
import { ORGANIZATION_DESCRIPTION } from "./site-stats";

export { SITE_URL, SITE_HOST, DATA_CHECKED } from "../../site.config.js";

/** Absolute canonical URL for an in-app page path (Cloudflare Pages uses trailing slashes). */
export function canonicalUrl(path: string): string {
  const clean = String(path || "/")
    .split(/[?#]/)[0]
    .replace(/\/+$/, "");
  if (!clean || clean === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${clean.startsWith("/") ? clean : `/${clean}`}/`;
}

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;
export const SITE_NAME = "Grade Explorer";
export const SITE_DESCRIPTION = ORGANIZATION_DESCRIPTION;
