import { canonicalTierKey } from "@/lib/science-tiers";

/**
 * Guest mock tracker storage and account-sync planning.
 *
 * Signed-out visitors keep their subjects and results in localStorage under
 * GUEST_TRACKER_KEY. When they sign in, the pure helpers below work out which
 * items are missing from the account so a retry never creates duplicates.
 */
export const GUEST_TRACKER_KEY = "gbe:mock-tracker:v1";
export const GUEST_TRACKER_VERSION = 1 as const;

export type GuestPinnedSubject = {
  id: string;
  qual: string;
  board: string;
  subject: string;
  tier: string;
  created_at?: string | null;
};

export type GuestMockEntry = {
  id: string;
  qual: string;
  board: string;
  subject: string;
  tier: string;
  mock_label: string;
  mock_color?: string | null;
  mock_date: string;
  marks?: unknown;
  max_marks?: unknown;
  notes?: string | null;
  created_at?: string | null;
};

export type GuestTrackerData = {
  version: typeof GUEST_TRACKER_VERSION;
  pinned: GuestPinnedSubject[];
  mocks: GuestMockEntry[];
};

export type GuestAccountPinned = Omit<GuestPinnedSubject, "id"> & { id?: string };
export type GuestAccountMock = Omit<GuestMockEntry, "id"> & { id?: string };
export type GuestAccountData = {
  pinned?: GuestAccountPinned[] | null;
  mocks?: GuestAccountMock[] | null;
};

export type GuestStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

export type GuestPinInput = {
  qual: string;
  board: string;
  subject: string;
  tier: string;
};

export type GuestMockInput = {
  qual: string;
  board: string;
  subject: string;
  tier: string;
  mock_label: string;
  mock_color?: string | null;
  mock_date: string;
  marks?: unknown;
  max_marks?: unknown;
  notes?: string | null;
};

export type GuestSyncPlan = {
  pinsToAdd: GuestPinnedSubject[];
  mocksToAdd: GuestMockEntry[];
  duplicatePins: number;
  duplicateMocks: number;
};

export type GuestSyncOps = {
  addPinned: (input: GuestPinInput) => Promise<unknown>;
  addMock: (input: {
    qual: string;
    board: string;
    subject: string;
    tier: string;
    mock_label: string;
    mock_color: string;
    mock_date: string;
    marks: Record<string, number>;
    max_marks: Record<string, number>;
    notes?: string;
  }) => Promise<unknown>;
};

export type GuestSyncResult = {
  syncedPins: number;
  syncedMocks: number;
  remaining: GuestTrackerData;
  errors: string[];
};

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function getDefaultStorage(): GuestStorage | null {
  try {
    if (typeof window !== "undefined" && window.localStorage) return window.localStorage;
  } catch {
    // Access to localStorage can throw in private or sandboxed contexts.
  }
  try {
    const candidate = (globalThis as { localStorage?: GuestStorage }).localStorage;
    if (candidate) return candidate;
  } catch {
    // Treat blocked storage as unavailable.
  }
  return null;
}

/** Plain numeric record with sorted keys so equal marks always serialise alike. */
export function guestNumberRecord(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const source = value as Record<string, unknown>;
  const out: Record<string, number> = {};
  for (const key of Object.keys(source).sort()) {
    const raw = source[key];
    if (typeof raw === "number" && Number.isFinite(raw)) out[key] = raw;
  }
  return out;
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function keyText(value: unknown): string {
  return text(value).replace(/\s+/g, " ").toLowerCase();
}

export function createGuestId(prefix = "guest"): string {
  const cryptoApi = globalThis.crypto as Crypto | undefined;
  if (cryptoApi && typeof cryptoApi.randomUUID === "function") return cryptoApi.randomUUID();
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function emptyGuestTracker(): GuestTrackerData {
  return { version: GUEST_TRACKER_VERSION, pinned: [], mocks: [] };
}

function canonicalTier(qual: string, subject: string, tier: string): string {
  try {
    return canonicalTierKey(qual, subject, tier);
  } catch {
    return tier;
  }
}

/** Dedupe key for pinned subjects: qual, board, subject and real tier. */
export function guestPinKey(pin: GuestPinInput): string {
  const qual = text(pin.qual);
  const subject = text(pin.subject);
  const tier = canonicalTier(qual, subject, text(pin.tier));
  return [keyText(qual), keyText(pin.board), keyText(subject), keyText(tier)].join("|");
}

/** Dedupe key for results, independent of mark key order or label spacing. */
export function guestMockKey(mock: GuestMockInput): string {
  return [
    guestPinKey(mock),
    keyText(mock.mock_label),
    keyText(mock.mock_date),
    JSON.stringify(guestNumberRecord(mock.marks)),
    JSON.stringify(guestNumberRecord(mock.max_marks)),
  ].join("|");
}

export function dedupePins(pins: GuestPinnedSubject[]): GuestPinnedSubject[] {
  const seen = new Set<string>();
  const out: GuestPinnedSubject[] = [];
  for (const pin of pins) {
    const key = guestPinKey(pin);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(pin);
  }
  return out;
}

export function dedupeMocks(mocks: GuestMockEntry[]): GuestMockEntry[] {
  const seen = new Set<string>();
  const out: GuestMockEntry[] = [];
  for (const mock of mocks) {
    const key = guestMockKey(mock);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(mock);
  }
  return out;
}

function sanitizePin(raw: unknown): GuestPinnedSubject | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const item = raw as Record<string, unknown>;
  const qual = text(item.qual);
  const board = text(item.board);
  const subject = text(item.subject);
  const tier = text(item.tier);
  if (!qual || !board || !subject || !tier) return null;
  const id = text(item.id) || createGuestId("pin");
  const createdAt = typeof item.created_at === "string" ? item.created_at : null;
  return { id, qual, board, subject, tier, created_at: createdAt };
}

function sanitizeMock(raw: unknown): GuestMockEntry | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const item = raw as Record<string, unknown>;
  const qual = text(item.qual);
  const board = text(item.board);
  const subject = text(item.subject);
  const tier = text(item.tier);
  const mockLabel = text(item.mock_label);
  const mockDate = text(item.mock_date);
  if (!qual || !board || !subject || !tier || !mockLabel || !mockDate) return null;
  const id = text(item.id) || createGuestId("mock");
  const color =
    typeof item.mock_color === "string" && HEX_COLOR.test(item.mock_color)
      ? item.mock_color
      : "#3b82f6";
  const createdAt = typeof item.created_at === "string" ? item.created_at : null;
  const notes = typeof item.notes === "string" ? item.notes : null;
  return {
    id,
    qual,
    board,
    subject,
    tier,
    mock_label: mockLabel,
    mock_color: color,
    mock_date: mockDate,
    marks: guestNumberRecord(item.marks),
    max_marks: guestNumberRecord(item.max_marks),
    notes,
    created_at: createdAt,
  };
}

/** Safe, deduped view of any stored or imported tracker payload. */
export function normalizeGuestTracker(raw: unknown): GuestTrackerData {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return emptyGuestTracker();
  const data = raw as Record<string, unknown>;
  const pinned = Array.isArray(data.pinned)
    ? dedupePins(
        data.pinned.map(sanitizePin).filter((item): item is GuestPinnedSubject => item !== null),
      )
    : [];
  const mocks = Array.isArray(data.mocks)
    ? dedupeMocks(
        data.mocks.map(sanitizeMock).filter((item): item is GuestMockEntry => item !== null),
      )
    : [];
  return { version: GUEST_TRACKER_VERSION, pinned, mocks };
}

export function guestHasData(data: GuestTrackerData | null | undefined): boolean {
  return Boolean(data && (data.pinned.length > 0 || data.mocks.length > 0));
}

export function loadGuestTracker(
  storage: GuestStorage | null = getDefaultStorage(),
): GuestTrackerData {
  if (!storage) return emptyGuestTracker();
  try {
    const rawText = storage.getItem(GUEST_TRACKER_KEY);
    if (!rawText) return emptyGuestTracker();
    return normalizeGuestTracker(JSON.parse(rawText));
  } catch {
    return emptyGuestTracker();
  }
}

/** Returns false when browser storage is unavailable or full. */
export function saveGuestTracker(
  data: GuestTrackerData,
  storage: GuestStorage | null = getDefaultStorage(),
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(GUEST_TRACKER_KEY, JSON.stringify(normalizeGuestTracker(data)));
    return true;
  } catch {
    return false;
  }
}

export function clearGuestTracker(storage: GuestStorage | null = getDefaultStorage()): void {
  if (!storage) return;
  try {
    storage.removeItem(GUEST_TRACKER_KEY);
  } catch {
    // Nothing else to clear when storage is blocked.
  }
}

/** Add a subject locally unless the same subject and tier is already saved. */
export function createGuestPin(
  data: GuestTrackerData,
  input: GuestPinInput,
): { data: GuestTrackerData; pin: GuestPinnedSubject; created: boolean } {
  const normalized = normalizeGuestTracker(data);
  const key = guestPinKey(input);
  const existing = normalized.pinned.find((pin) => guestPinKey(pin) === key);
  if (existing) return { data: normalized, pin: existing, created: false };
  const pin: GuestPinnedSubject = {
    id: createGuestId("pin"),
    qual: text(input.qual),
    board: text(input.board),
    subject: text(input.subject),
    tier: text(input.tier),
    created_at: new Date().toISOString(),
  };
  return {
    data: { ...normalized, pinned: [...normalized.pinned, pin] },
    pin,
    created: true,
  };
}

export function removeGuestPin(data: GuestTrackerData, id: string): GuestTrackerData {
  const normalized = normalizeGuestTracker(data);
  return { ...normalized, pinned: normalized.pinned.filter((pin) => pin.id !== id) };
}

export function createGuestMock(
  data: GuestTrackerData,
  input: GuestMockInput,
): { data: GuestTrackerData; mock: GuestMockEntry } {
  const normalized = normalizeGuestTracker(data);
  const mock = sanitizeMock({
    ...input,
    id: createGuestId("mock"),
    created_at: new Date().toISOString(),
  });
  if (!mock) throw new Error("Could not save this result: it is missing required fields.");
  return { data: { ...normalized, mocks: [...normalized.mocks, mock] }, mock };
}

export function updateGuestMock(
  data: GuestTrackerData,
  id: string,
  updates: {
    mock_label: string;
    mock_color?: string | null;
    mock_date: string;
    marks: Record<string, number>;
    max_marks: Record<string, number>;
    notes?: string | null;
  },
): GuestTrackerData {
  const normalized = normalizeGuestTracker(data);
  const next: GuestMockEntry[] = [];
  for (const mock of normalized.mocks) {
    if (mock.id !== id) {
      next.push(mock);
      continue;
    }
    const updated = sanitizeMock({
      ...mock,
      mock_label: updates.mock_label,
      mock_color: updates.mock_color ?? mock.mock_color,
      mock_date: updates.mock_date,
      marks: updates.marks,
      max_marks: updates.max_marks,
      notes: updates.notes ?? null,
    });
    next.push(updated ?? mock);
  }
  return { ...normalized, mocks: next };
}

export function removeGuestMock(data: GuestTrackerData, id: string): GuestTrackerData {
  const normalized = normalizeGuestTracker(data);
  return { ...normalized, mocks: normalized.mocks.filter((mock) => mock.id !== id) };
}

/**
 * Work out what a sign-in should upload. Account items and duplicate guest
 * items are skipped, so signing in twice never creates extra rows.
 */
export function mergeGuestIntoAccount(
  guest: GuestTrackerData,
  account: GuestAccountData,
): GuestSyncPlan {
  const guestData = normalizeGuestTracker(guest);
  const accountData = normalizeGuestTracker({
    version: GUEST_TRACKER_VERSION,
    pinned: account.pinned ?? [],
    mocks: account.mocks ?? [],
  });
  const accountPins = new Set(accountData.pinned.map(guestPinKey));
  const accountMocks = new Set(accountData.mocks.map(guestMockKey));

  const pinsToAdd = guestData.pinned.filter((pin) => !accountPins.has(guestPinKey(pin)));
  const mocksToAdd = guestData.mocks.filter((mock) => !accountMocks.has(guestMockKey(mock)));

  return {
    pinsToAdd,
    mocksToAdd,
    duplicatePins: guestData.pinned.length - pinsToAdd.length,
    duplicateMocks: guestData.mocks.length - mocksToAdd.length,
  };
}

export function planGuestSync(guest: GuestTrackerData, account: GuestAccountData): GuestSyncPlan {
  return mergeGuestIntoAccount(guest, account);
}

/**
 * Upload missing guest items through the account's existing add functions.
 * Items that fail stay in `remaining` so the caller can retry later; synced
 * and duplicate items are removed. The caller clears storage only when
 * `remaining` is empty.
 */
export async function syncGuestToAccount(
  guest: GuestTrackerData,
  account: GuestAccountData,
  ops: GuestSyncOps,
): Promise<GuestSyncResult> {
  const plan = planGuestSync(guest, account);
  const remainingPins: GuestPinnedSubject[] = [];
  const remainingMocks: GuestMockEntry[] = [];
  const errors: string[] = [];
  let syncedPins = 0;
  let syncedMocks = 0;

  for (const pin of plan.pinsToAdd) {
    try {
      await ops.addPinned({
        qual: pin.qual,
        board: pin.board,
        subject: pin.subject,
        tier: pin.tier,
      });
      syncedPins += 1;
    } catch {
      remainingPins.push(pin);
      errors.push(`Could not sync subject ${pin.subject}.`);
    }
  }

  for (const mock of plan.mocksToAdd) {
    const label = text(mock.mock_label).slice(0, 50);
    const date = text(mock.mock_date);
    const marks = guestNumberRecord(mock.marks);
    const maxMarks = guestNumberRecord(mock.max_marks);
    const color =
      typeof mock.mock_color === "string" && HEX_COLOR.test(mock.mock_color)
        ? mock.mock_color
        : "#3b82f6";
    if (
      !label ||
      !DATE_PATTERN.test(date) ||
      Object.keys(marks).length === 0 ||
      Object.keys(maxMarks).length === 0
    ) {
      remainingMocks.push(mock);
      errors.push(`Could not sync "${label || "untitled result"}": missing or invalid marks.`);
      continue;
    }
    try {
      await ops.addMock({
        qual: mock.qual,
        board: mock.board,
        subject: mock.subject,
        tier: mock.tier,
        mock_label: label,
        mock_color: color,
        mock_date: date,
        marks,
        max_marks: maxMarks,
        notes: mock.notes ? mock.notes.slice(0, 500) : undefined,
      });
      syncedMocks += 1;
    } catch {
      remainingMocks.push(mock);
      errors.push(`Could not sync "${label}".`);
    }
  }

  return {
    syncedPins,
    syncedMocks,
    remaining: {
      version: GUEST_TRACKER_VERSION,
      pinned: remainingPins,
      mocks: remainingMocks,
    },
    errors,
  };
}
