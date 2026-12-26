/**
 * Static pages are written by scripts/emit-static-html.mjs with this marker on
 * <html>. The React shell checks it to avoid calling worker functions for data
 * that is already in the static document (footer page list and visit tracking).
 */
export const STATIC_PAGE_ATTRIBUTE = "data-static-page";

export function isStaticPageDocument(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement?.getAttribute(STATIC_PAGE_ATTRIBUTE) === "1";
}
