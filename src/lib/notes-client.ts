import DOMPurify from "dompurify";
import {
  NOTES_CACHE_MS,
  manifestRepoPath,
  normalizeNotesRepoPath,
  notesProxyUrl,
  parseNotesManifest,
  type NotesManifest,
} from "./notes";

export type NotesRequestFailureKind = "missing" | "unavailable";

export class NotesRequestError extends Error {
  kind: NotesRequestFailureKind;
  status?: number;

  constructor(kind: NotesRequestFailureKind, message: string, status?: number) {
    super(message);
    this.name = "NotesRequestError";
    this.kind = kind;
    this.status = status;
  }
}

async function requestNoteResource(repoPath: string, signal?: AbortSignal): Promise<string> {
  let response: Response;
  try {
    response = await fetch(notesProxyUrl(repoPath), {
      signal,
      headers: { Accept: "application/json" },
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new NotesRequestError(
      "unavailable",
      "Could not reach the notes server. Check your connection and try again.",
    );
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const serverMessage =
      payload &&
      typeof payload === "object" &&
      typeof (payload as { error?: unknown }).error === "string"
        ? (payload as { error: string }).error
        : "";
    if (response.status === 404) {
      throw new NotesRequestError(
        "missing",
        serverMessage || "This note has not been published yet.",
        404,
      );
    }
    throw new NotesRequestError(
      "unavailable",
      serverMessage || "The notes server could not be reached. Please try again.",
      response.status,
    );
  }

  const content = (payload as { content?: unknown } | null)?.content;
  if (typeof content !== "string") {
    throw new NotesRequestError("unavailable", "The notes server sent an unexpected response.");
  }
  return content;
}

export function notesManifestQueryKey(repoPath: string): readonly unknown[] {
  return ["notes-manifest", normalizeNotesRepoPath(repoPath)];
}

/** Load and validate a subject's manifest.json through the caching worker route. */
export async function loadNotesManifest(
  repoPath: string,
  signal?: AbortSignal,
): Promise<NotesManifest> {
  const base = normalizeNotesRepoPath(repoPath);
  if (!base) {
    throw new NotesRequestError("missing", "This subject does not have notes set up yet.");
  }
  let content: string;
  try {
    content = await requestNoteResource(manifestRepoPath(base), signal);
  } catch (error) {
    if (error instanceof NotesRequestError && error.kind === "missing") {
      throw new NotesRequestError(
        "missing",
        "Notes for this subject have not been published yet.",
        404,
      );
    }
    throw error;
  }
  try {
    return parseNotesManifest(content);
  } catch {
    throw new NotesRequestError(
      "unavailable",
      "The notes list could not be read. Please try again in a moment.",
    );
  }
}

/** Load one topic's markdown through the caching worker route. */
export async function loadNoteMarkdown(noteFile: string, signal?: AbortSignal): Promise<string> {
  try {
    return await requestNoteResource(noteFile, signal);
  } catch (error) {
    if (error instanceof NotesRequestError && error.kind === "missing") {
      throw new NotesRequestError("missing", "This note has not been published yet.", 404);
    }
    throw error;
  }
}

export const notesManifestQueryOptions = (repoPath: string) => ({
  queryKey: notesManifestQueryKey(repoPath),
  queryFn: ({ signal }: { signal: AbortSignal }) => loadNotesManifest(repoPath, signal),
  staleTime: NOTES_CACHE_MS,
  gcTime: 30 * 60 * 1000,
  retry: (failureCount: number, error: unknown) =>
    !(error instanceof NotesRequestError && error.kind === "missing") && failureCount < 1,
});

export const noteQueryOptions = (noteFile: string) => ({
  queryKey: ["note", noteFile],
  queryFn: ({ signal }: { signal: AbortSignal }) => loadNoteMarkdown(noteFile, signal),
  staleTime: NOTES_CACHE_MS,
  gcTime: 30 * 60 * 1000,
  retry: (failureCount: number, error: unknown) =>
    !(error instanceof NotesRequestError && error.kind === "missing") && failureCount < 1,
});

const PURIFY_CONFIG = {
  USE_PROFILES: { html: true, mathMl: true, svg: true },
  FORBID_TAGS: [
    "script",
    "style",
    "iframe",
    "object",
    "embed",
    "form",
    "input",
    "button",
    "textarea",
    "select",
    "option",
    "link",
    "meta",
    "base",
  ],
  FORBID_ATTR: ["srcdoc"],
  ADD_ATTR: ["data-note-fallback", "target", "rel"],
  ALLOW_DATA_ATTR: true,
};

/**
 * Second line of defence in the browser: DOMPurify cleans the HTML produced by
 * renderNoteMarkdown before React inserts it into the page.
 */
export function sanitizeNoteHtml(html: string): string {
  if (typeof window === "undefined") {
    return html.replace(/<[^>]*>/g, " ");
  }
  return DOMPurify.sanitize(html, PURIFY_CONFIG) as string;
}

export function notesErrorMessage(error: unknown): string {
  if (error instanceof NotesRequestError) return error.message;
  if (error instanceof Error && error.message) return error.message;
  return "Something went wrong while loading the notes. Please try again.";
}
