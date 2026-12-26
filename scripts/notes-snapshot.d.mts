export const NOTES_ROOT: string;
export function loadNoteCourses(): Array<{
  courseSlug: string;
  sectionSlug: string;
  courseTitle: string;
  sectionTitle: string;
  repoPath: string;
  manifest: Record<string, unknown>;
  topics: Array<Record<string, unknown>>;
}>;
export function noteStaticPagePaths(): string[];
