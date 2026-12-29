import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import GCSE_CATALOG_RAW from "@/data/gcse-catalog.json";
import A_LEVEL_INDEX_RAW from "@/data/a-level-papers-index.json";
import { useSession } from "@/hooks/useSession";
import { hubPath } from "@/lib/subject-urls";

/**
 * Short onboarding profile: year group, exam board and up to six subjects.
 * The profile lives in localStorage first, then syncs to Supabase auth
 * user_metadata.onboarding when the visitor is signed in, so it follows the
 * account across devices without needing a new database table.
 */
export const ONBOARDING_STORAGE_KEY = "gbe:onboarding:v1";
export const ONBOARDING_METADATA_KEY = "onboarding";
export const MAX_ONBOARDING_SUBJECTS = 6;

export const YEAR_GROUP_OPTIONS = [
  "Year 9",
  "Year 10",
  "Year 11",
  "Year 12",
  "Year 13",
  "Other",
] as const;
export type YearGroup = (typeof YEAR_GROUP_OPTIONS)[number];

export const BOARD_OPTIONS = ["AQA", "Edexcel", "OCR", "Not sure"] as const;
export type OnboardingBoard = (typeof BOARD_OPTIONS)[number];
export type RealBoard = "AQA" | "Edexcel" | "OCR";

export const QUALIFICATION_OPTIONS = ["GCSE", "A-Level"] as const;
export type OnboardingQual = (typeof QUALIFICATION_OPTIONS)[number];

export type OnboardingSubject = {
  qual: OnboardingQual;
  board: RealBoard;
  /** Catalogue subject key (GCSE) or paper-library name (A-Level). */
  subject: string;
  /** Display label without component codes, when known. */
  label?: string;
  /** A-Level paper-library slug, used for its past-papers route. */
  slug?: string;
};

export type OnboardingProfile = {
  yearGroup: YearGroup | "";
  board: OnboardingBoard | "";
  subjects: OnboardingSubject[];
  completed: boolean;
  updatedAt?: string;
};

export type SubjectOption = {
  key: string;
  qual: OnboardingQual;
  board: RealBoard;
  subject: string;
  label: string;
  slug?: string;
  href: string;
  popular: boolean;
};

type GcseCatalog = {
  boards: { name: string; subjects: string[]; labels?: Record<string, string> }[];
};
type ALevelIndex = {
  boards: Record<string, { name: string; subjects: { name: string; slug: string }[] }>;
};

type StorageLike = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

const GCSE_CATALOG = GCSE_CATALOG_RAW as unknown as GcseCatalog;
const A_LEVEL_INDEX = A_LEVEL_INDEX_RAW as unknown as ALevelIndex;
const REAL_BOARDS: readonly RealBoard[] = ["AQA", "Edexcel", "OCR"];

const POPULAR_SUBJECT =
  /^(?:Mathematics|Further Mathematics|English Language|English Literature(?: [AB])?|Biology|Chemistry|Physics|Combined Science|Science|History|Geography|Computer Science|Psychology|Sociology|Business|Economics|Law|French|Spanish|German|Italian|Chinese|Urdu|Bengali|Polish|Arabic|Russian|Religious Studies|Design (?:&|and) Technology|Physical Education|Drama|Music|Art)/i;

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function isYearGroup(value: unknown): value is YearGroup {
  return typeof value === "string" && (YEAR_GROUP_OPTIONS as readonly string[]).includes(value);
}

export function isBoardOption(value: unknown): value is OnboardingBoard {
  return typeof value === "string" && (BOARD_OPTIONS as readonly string[]).includes(value);
}

export function isRealBoard(value: unknown): value is RealBoard {
  return typeof value === "string" && (REAL_BOARDS as readonly string[]).includes(value);
}

export function isOnboardingQual(value: unknown): value is OnboardingQual {
  return value === "GCSE" || value === "A-Level";
}

export function emptyOnboardingProfile(): OnboardingProfile {
  return { yearGroup: "", board: "", subjects: [], completed: false };
}

/** Year 12/13 default to A-Level; Year 9-11 (and Other) default to GCSE. */
export function qualificationForYearGroup(yearGroup: string): OnboardingQual {
  return yearGroup === "Year 12" || yearGroup === "Year 13" ? "A-Level" : "GCSE";
}

export function profileSubjectKey(subject: Pick<OnboardingSubject, "qual" | "board" | "subject">) {
  return `${subject.qual}|${subject.board}|${subject.subject}`;
}

function optionKey(option: Pick<SubjectOption, "qual" | "board" | "subject">) {
  return profileSubjectKey(option);
}

export function optionToOnboardingSubject(option: SubjectOption): OnboardingSubject {
  return {
    qual: option.qual,
    board: option.board,
    subject: option.subject,
    label: option.label,
    ...(option.slug ? { slug: option.slug } : {}),
  };
}

function buildSubjectOptions(): SubjectOption[] {
  const options: SubjectOption[] = [];

  for (const board of GCSE_CATALOG.boards) {
    if (!isRealBoard(board.name)) continue;
    for (const subject of board.subjects) {
      const label = board.labels?.[subject] ?? subject;
      options.push({
        key: optionKey({ qual: "GCSE", board: board.name, subject }),
        qual: "GCSE",
        board: board.name,
        subject,
        label,
        href: hubPath(board.name, subject),
        popular: POPULAR_SUBJECT.test(label),
      });
    }
  }

  for (const board of Object.values(A_LEVEL_INDEX.boards)) {
    if (!isRealBoard(board.name)) continue;
    for (const subject of board.subjects) {
      options.push({
        key: optionKey({ qual: "A-Level", board: board.name, subject: subject.name }),
        qual: "A-Level",
        board: board.name,
        subject: subject.name,
        label: subject.name,
        slug: subject.slug,
        href: `/courses/a-level/${board.name.toLowerCase()}/${subject.slug}/`,
        popular: POPULAR_SUBJECT.test(subject.name),
      });
    }
  }

  return options.sort(
    (a, b) =>
      Number(b.popular) - Number(a.popular) ||
      a.label.localeCompare(b.label, "en") ||
      a.board.localeCompare(b.board, "en"),
  );
}

/** Every onboardable subject from the site's real GCSE catalogue and A-Level index. */
export const SUBJECT_OPTIONS: SubjectOption[] = buildSubjectOptions();
const OPTIONS_BY_KEY = new Map(SUBJECT_OPTIONS.map((option) => [option.key, option]));

export function subjectOptions(
  qual: OnboardingQual,
  board: OnboardingBoard | "" = "Not sure",
  query = "",
): SubjectOption[] {
  // "maths" is the usual student spelling; treat it like "math" for search.
  const needle = query
    .trim()
    .toLowerCase()
    .replace(/\bmaths\b/g, "math");
  return SUBJECT_OPTIONS.filter((option) => {
    if (option.qual !== qual) return false;
    if (board && board !== "Not sure" && option.board !== board) return false;
    if (!needle) return true;
    return (
      option.label.toLowerCase().includes(needle) ||
      option.subject.toLowerCase().includes(needle) ||
      option.board.toLowerCase().includes(needle)
    );
  });
}

export function subjectDisplayName(subject: OnboardingSubject): string {
  const stored = subject.label?.trim();
  if (stored) return stored;
  const option = OPTIONS_BY_KEY.get(profileSubjectKey(subject));
  if (option) return option.label;
  return subject.subject;
}

export function subjectHref(subject: OnboardingSubject): string {
  const option = OPTIONS_BY_KEY.get(profileSubjectKey(subject));
  if (option) return option.href;
  if (subject.qual === "GCSE") return hubPath(subject.board, subject.subject);
  const list = A_LEVEL_INDEX.boards[subject.board]?.subjects ?? [];
  const slug =
    subject.slug ??
    list.find((item) => item.name.toLowerCase() === subject.subject.toLowerCase())?.slug;
  return slug
    ? `/courses/a-level/${subject.board.toLowerCase()}/${slug}/`
    : `/courses/a-level/${subject.board.toLowerCase()}/`;
}

export function parseOnboarding(value: unknown): OnboardingProfile | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const raw = value as Record<string, unknown>;
  const yearGroup = isYearGroup(raw.yearGroup) ? raw.yearGroup : "";
  const board = isBoardOption(raw.board) ? raw.board : "";
  const rawSubjects = Array.isArray(raw.subjects) ? raw.subjects : [];
  const subjects: OnboardingSubject[] = [];
  const seen = new Set<string>();

  for (const item of rawSubjects) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const row = item as Record<string, unknown>;
    const qual = isOnboardingQual(row.qual) ? row.qual : null;
    const subjectBoard = isRealBoard(row.board) ? row.board : null;
    const subject = asString(row.subject);
    if (!qual || !subjectBoard || !subject) continue;
    const label = asString(row.label);
    const slug = asString(row.slug);
    const next: OnboardingSubject = {
      qual,
      board: subjectBoard,
      subject,
      ...(label ? { label } : {}),
      ...(slug ? { slug } : {}),
    };
    const key = profileSubjectKey(next);
    if (seen.has(key)) continue;
    seen.add(key);
    subjects.push(next);
    if (subjects.length >= MAX_ONBOARDING_SUBJECTS) break;
  }

  const updatedAt = asString(raw.updatedAt);
  return {
    yearGroup,
    board,
    subjects,
    completed: raw.completed === true,
    ...(updatedAt ? { updatedAt } : {}),
  };
}

export function hasOnboardingData(profile: OnboardingProfile | null | undefined): boolean {
  if (!profile) return false;
  return Boolean(
    profile.yearGroup || profile.board || profile.subjects.length || profile.completed,
  );
}

function browserStorage(): StorageLike | null {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function loadOnboarding(storage: StorageLike | null = browserStorage()): OnboardingProfile {
  try {
    const raw = storage?.getItem(ONBOARDING_STORAGE_KEY);
    if (!raw) return emptyOnboardingProfile();
    return parseOnboarding(JSON.parse(raw)) ?? emptyOnboardingProfile();
  } catch {
    return emptyOnboardingProfile();
  }
}

export function saveOnboarding(
  profile: OnboardingProfile,
  storage: StorageLike | null = browserStorage(),
): void {
  try {
    storage?.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Storage can be blocked or full; onboarding still works for this page view.
  }
}

/**
 * Merge a signed-in account's saved profile with this device's copy.
 * Remote wins whenever it has content; blank remote fields fall back to local.
 * A completed flag from either side counts as completed, so someone who
 * finished onboarding as a guest is not asked again after signing in.
 */
export function mergeOnboarding(
  local: OnboardingProfile | null | undefined,
  remote: OnboardingProfile | null | undefined,
): OnboardingProfile {
  const base = local ?? emptyOnboardingProfile();
  if (remote && hasOnboardingData(remote)) {
    const updatedAt = remote.updatedAt || base.updatedAt;
    return {
      yearGroup: remote.yearGroup || base.yearGroup,
      board: remote.board || base.board,
      subjects: remote.subjects.length > 0 ? remote.subjects : base.subjects,
      completed: remote.completed || base.completed,
      ...(updatedAt ? { updatedAt } : {}),
    };
  }
  return base;
}

function profileSignature(profile: OnboardingProfile): string {
  return JSON.stringify([
    profile.yearGroup,
    profile.board,
    profile.completed,
    profile.updatedAt ?? "",
    profile.subjects.map((subject) => [
      subject.qual,
      subject.board,
      subject.subject,
      subject.slug ?? "",
      subject.label ?? "",
    ]),
  ]);
}

function normSubjectName(value: string): string {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Put the onboarded subjects first (in the order the student picked them),
 * keeping the rest of the home-page list in its original order.
 */
export function prioritizeSubjects<
  T extends { board?: string | null; subject?: string | null; label?: string | null },
>(profile: OnboardingProfile | null | undefined, list: T[]): T[] {
  if (!profile || profile.subjects.length === 0 || list.length === 0) return [...list];
  const used = new Set<number>();
  const ordered: T[] = [];

  for (const chosen of profile.subjects) {
    const chosenName = normSubjectName(subjectDisplayName(chosen));
    const chosenBoard = chosen.board.toLowerCase();
    const index = list.findIndex((item, itemIndex) => {
      if (used.has(itemIndex)) return false;
      if (String(item.board ?? "").toLowerCase() !== chosenBoard) return false;
      const names = [item.subject, item.label].filter(
        (value): value is string => typeof value === "string" && value.length > 0,
      );
      return names.some((name) => normSubjectName(name) === chosenName);
    });
    if (index >= 0) {
      used.add(index);
      ordered.push(list[index]);
    }
  }

  list.forEach((item, index) => {
    if (!used.has(index)) ordered.push(item);
  });
  return ordered;
}

export const orderedSubjects = prioritizeSubjects;

/* ---------- shared live state across hook instances ---------- */

const profileListeners = new Set<(profile: OnboardingProfile) => void>();
const openRequestListeners = new Set<() => void>();
let pendingOpenRequest = false;
const pushedSignatures = new Map<string, string>();

/** Ask the root onboarding dialog to reopen so the visitor can edit their choices. */
export function openOnboardingDialog() {
  pendingOpenRequest = true;
  for (const listener of openRequestListeners) listener();
}

/** True once if the dialog was asked to open before its lazy chunk mounted. */
export function consumePendingOpenRequest(): boolean {
  const pending = pendingOpenRequest;
  pendingOpenRequest = false;
  return pending;
}

function publishProfile(profile: OnboardingProfile) {
  for (const listener of profileListeners) listener(profile);
}

async function pushProfileToAccount(profile: OnboardingProfile, userId: string) {
  if (!userId) return;
  const signature = profileSignature(profile);
  if (pushedSignatures.get(userId) === signature) return;
  pushedSignatures.set(userId, signature);
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    await supabase.auth.updateUser({ data: { [ONBOARDING_METADATA_KEY]: profile } });
  } catch {
    if (pushedSignatures.get(userId) === signature) pushedSignatures.delete(userId);
  }
}

export type UseOnboardingProfileResult = {
  profile: OnboardingProfile;
  loaded: boolean;
  completed: boolean;
  showDialog: boolean;
  open: () => void;
  close: () => void;
  saveProfile: (input: Partial<OnboardingProfile>) => void;
  dismiss: () => void;
  /** Available subject options for the current year group and board. */
  subjects: SubjectOption[];
};

export function useOnboardingProfile(): UseOnboardingProfileResult {
  const session = useSession();
  const [profile, setProfileState] = useState<OnboardingProfile>(emptyOnboardingProfile);
  const [loaded, setLoaded] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const profileRef = useRef<OnboardingProfile>(profile);
  const decisionKeyRef = useRef<string | null>(null);

  const applyProfile = useCallback((next: OnboardingProfile) => {
    if (profileSignature(next) === profileSignature(profileRef.current)) return false;
    profileRef.current = next;
    setProfileState(next);
    return true;
  }, []);

  // Keep every hook instance (root dialog, home shortcuts) on the same copy.
  useEffect(() => {
    const listener = (next: OnboardingProfile) => {
      applyProfile(next);
    };
    const onOpenRequest = () => setShowDialog(true);
    profileListeners.add(listener);
    openRequestListeners.add(onOpenRequest);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== ONBOARDING_STORAGE_KEY) return;
      applyProfile(loadOnboarding());
    };
    if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
    return () => {
      profileListeners.delete(listener);
      openRequestListeners.delete(onOpenRequest);
      if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
    };
  }, [applyProfile]);

  const userId = session?.user?.id ?? null;

  useEffect(() => {
    // Wait for the shared session store before deciding whether onboarding is
    // needed, otherwise a returning signed-in student sees a brief flash.
    if (session === undefined) return;
    const local = loadOnboarding();
    applyProfile(local);

    if (userId) {
      const remote = parseOnboarding(session?.user?.user_metadata?.[ONBOARDING_METADATA_KEY]);
      if (remote && hasOnboardingData(remote)) {
        const merged = mergeOnboarding(local, remote);
        saveOnboarding(merged);
        applyProfile(merged);
        // Local completion (or other extra local fields) can fill gaps in an
        // older account profile; push the merged copy once.
        if (profileSignature(merged) !== profileSignature(remote)) {
          void pushProfileToAccount(merged, userId);
        }
      } else if (hasOnboardingData(local)) {
        // First sign-in after using the site as a guest: copy local choices up.
        void pushProfileToAccount(local, userId);
      }
    }

    setLoaded(true);
    const decisionKey = userId ?? "guest";
    if (decisionKeyRef.current !== decisionKey) {
      decisionKeyRef.current = decisionKey;
      setShowDialog(!profileRef.current.completed);
    }
  }, [session, userId, applyProfile]);

  const persist = useCallback(
    (next: OnboardingProfile) => {
      saveOnboarding(next);
      applyProfile(next);
      publishProfile(next);
      if (userId) void pushProfileToAccount(next, userId);
    },
    [applyProfile, userId],
  );

  const open = useCallback(() => setShowDialog(true), []);
  const close = useCallback(() => setShowDialog(false), []);

  const saveProfile = useCallback(
    (input: Partial<OnboardingProfile>) => {
      const current = profileRef.current;
      const parsed = parseOnboarding({
        ...current,
        ...input,
        completed: true,
        updatedAt: new Date().toISOString(),
      });
      persist(parsed ?? { ...current, completed: true, updatedAt: new Date().toISOString() });
      setShowDialog(false);
    },
    [persist],
  );

  const dismiss = useCallback(() => {
    const current = profileRef.current;
    persist({ ...current, completed: true, updatedAt: new Date().toISOString() });
    setShowDialog(false);
  }, [persist]);

  const subjects = useMemo(() => {
    const board = profile.board || "Not sure";
    if (profile.yearGroup === "Other") {
      return [...subjectOptions("GCSE", board), ...subjectOptions("A-Level", board)];
    }
    return subjectOptions(qualificationForYearGroup(profile.yearGroup), board);
  }, [profile.yearGroup, profile.board]);

  return {
    profile,
    loaded,
    completed: profile.completed,
    showDialog,
    open,
    close,
    saveProfile,
    dismiss,
    subjects,
  };
}
