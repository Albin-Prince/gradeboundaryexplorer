import type { NotesManifest } from "./notes";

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

/**
 * Data embedded in static note list and note pages by the build. It lets the
 * hydrated page render its section, manifest and Markdown without any worker
 * request. Only used when the route matches the page that was built.
 */
export type StaticNoteHydration = {
  kind: "list" | "note";
  courseSlug: string;
  sectionSlug: string;
  courseTitle: string;
  sectionTitle: string;
  repoPath: string;
  manifest: NotesManifest;
  topicSlug?: string;
  markdown?: string;
  seo?: { title: string; description: string; dateModified?: string };
};

let hydrationCache: StaticNoteHydration | null | undefined;

export function readStaticNoteHydration(): StaticNoteHydration | null {
  if (typeof document === "undefined") return null;
  if (hydrationCache !== undefined) return hydrationCache;
  hydrationCache = null;
  try {
    const node = document.getElementById("gbe-static-hydration");
    if (!node) return hydrationCache;
    const data = JSON.parse(node.textContent ?? "") as Partial<StaticNoteHydration>;
    if (
      data &&
      (data.kind === "list" || data.kind === "note") &&
      typeof data.courseSlug === "string" &&
      typeof data.sectionSlug === "string" &&
      typeof data.courseTitle === "string" &&
      typeof data.sectionTitle === "string" &&
      typeof data.repoPath === "string" &&
      data.manifest &&
      Array.isArray(data.manifest.topics)
    ) {
      hydrationCache = data as StaticNoteHydration;
    }
  } catch {
    hydrationCache = null;
  }
  return hydrationCache;
}
