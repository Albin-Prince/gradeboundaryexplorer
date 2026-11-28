import { safeNext } from "./auth-next";

export const TERMS_KEY = "gradeexplorer_terms_accepted";
export const TERMS_NEXT_KEY = "gradeexplorer_terms_next";
export const TERMS_VERSION = "2026-11-26";

export function hasLocalTermsAcceptance(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(TERMS_KEY) === TERMS_VERSION;
  } catch {
    return false;
  }
}

export function rememberTermsNext(path: string): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(TERMS_NEXT_KEY, path);
  } catch {
    // Storage can be unavailable in private mode; the default destination still works.
  }
}

export function takeTermsNext(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const value = sessionStorage.getItem(TERMS_NEXT_KEY);
    sessionStorage.removeItem(TERMS_NEXT_KEY);
    return safeNext(value);
  } catch {
    return undefined;
  }
}
