import { describe, expect, it } from "vitest";

import {
  GUEST_TRACKER_KEY,
  clearGuestTracker,
  createGuestMock,
  createGuestPin,
  dedupeMocks,
  dedupePins,
  emptyGuestTracker,
  guestHasData,
  guestMockKey,
  guestPinKey,
  loadGuestTracker,
  mergeGuestIntoAccount,
  normalizeGuestTracker,
  planGuestSync,
  removeGuestMock,
  removeGuestPin,
  saveGuestTracker,
  syncGuestToAccount,
  updateGuestMock,
  type GuestMockEntry,
  type GuestPinnedSubject,
  type GuestStorage,
  type GuestTrackerData,
} from "./mocks-guest";

function memoryStorage(): GuestStorage & { dump: () => Map<string, string> } {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
    removeItem: (key) => {
      map.delete(key);
    },
    dump: () => map,
  };
}

const PIN: GuestPinnedSubject = {
  id: "pin-1",
  qual: "GCSE",
  board: "AQA",
  subject: "Mathematics",
  tier: "Higher",
  created_at: "2026-01-01T00:00:00.000Z",
};

const MOCK: GuestMockEntry = {
  id: "mock-1",
  qual: "GCSE",
  board: "AQA",
  subject: "Mathematics",
  tier: "Higher",
  mock_label: "June 2025 Paper 1",
  mock_color: "#3b82f6",
  mock_date: "2026-01-10",
  marks: { overall: 62, paper1: 62 },
  max_marks: { overall: 80, paper1: 80 },
  notes: null,
  created_at: "2026-01-10T00:00:00.000Z",
};

const tracker = (pinned: GuestPinnedSubject[], mocks: GuestMockEntry[]): GuestTrackerData => ({
  version: 1,
  pinned,
  mocks,
});

describe("guest tracker storage", () => {
  it("loads an empty tracker when nothing is stored or the JSON is corrupt", () => {
    const storage = memoryStorage();
    expect(loadGuestTracker(storage)).toEqual(emptyGuestTracker());
    storage.setItem(GUEST_TRACKER_KEY, "{not json");
    expect(loadGuestTracker(storage)).toEqual(emptyGuestTracker());
    expect(guestHasData(emptyGuestTracker())).toBe(false);
  });

  it("saves, reloads and clears using the stable gbe:mock-tracker:v1 key", () => {
    const storage = memoryStorage();
    const saved = saveGuestTracker(tracker([PIN], [MOCK]), storage);
    expect(saved).toBe(true);
    expect(storage.dump().has("gbe:mock-tracker:v1")).toBe(true);
    expect(loadGuestTracker(storage)).toEqual(tracker([PIN], [MOCK]));
    expect(guestHasData(loadGuestTracker(storage))).toBe(true);
    clearGuestTracker(storage);
    expect(storage.dump().has(GUEST_TRACKER_KEY)).toBe(false);
    expect(loadGuestTracker(storage)).toEqual(emptyGuestTracker());
  });

  it("sanitises stored records and drops invalid rows", () => {
    const storage = memoryStorage();
    storage.setItem(
      GUEST_TRACKER_KEY,
      JSON.stringify({
        version: 1,
        pinned: [PIN, { ...PIN, id: "dup" }, { qual: "GCSE" }, null],
        mocks: [
          MOCK,
          { ...MOCK, id: "dup-mock" },
          { ...MOCK, id: "other", marks: { overall: 50 } },
          { id: "bad", qual: "GCSE" },
        ],
      }),
    );
    const data = loadGuestTracker(storage);
    expect(data.pinned).toHaveLength(1);
    expect(data.mocks).toHaveLength(2);
    expect(data.mocks[0].id).toBe("mock-1");
  });

  it("returns false when storage is blocked", () => {
    const blocked: GuestStorage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("full");
      },
      removeItem: () => {
        throw new Error("blocked");
      },
    };
    expect(loadGuestTracker(blocked)).toEqual(emptyGuestTracker());
    expect(saveGuestTracker(tracker([], []), blocked)).toBe(false);
    expect(() => clearGuestTracker(blocked)).not.toThrow();
  });
});

describe("guest tracker mutations", () => {
  it("adds a pin once and removes it by id", () => {
    const first = createGuestPin(emptyGuestTracker(), PIN);
    expect(first.created).toBe(true);
    expect(first.pin.id).toBeTruthy();
    const second = createGuestPin(first.data, { ...PIN, tier: " higher " });
    expect(second.created).toBe(false);
    expect(second.pin.id).toBe(first.pin.id);
    expect(second.data.pinned).toHaveLength(1);
    expect(removeGuestPin(first.data, first.pin.id).pinned).toEqual([]);
  });

  it("adds, edits and removes a mock result", () => {
    const created = createGuestMock(emptyGuestTracker(), MOCK);
    expect(created.mock.id).toBeTruthy();
    expect(created.mock.marks).toEqual({ overall: 62, paper1: 62 });
    expect(created.data.mocks).toHaveLength(1);

    const edited = updateGuestMock(created.data, created.mock.id, {
      mock_label: "June 2025 Paper 2",
      mock_date: "2026-02-01",
      marks: { overall: 70, paper2: 70 },
      max_marks: { overall: 80, paper2: 80 },
      notes: "Retake",
    });
    expect(edited.mocks[0].mock_label).toBe("June 2025 Paper 2");
    expect(edited.mocks[0].notes).toBe("Retake");
    expect(edited.mocks[0].marks).toEqual({ overall: 70, paper2: 70 });

    expect(removeGuestMock(edited, created.mock.id).mocks).toEqual([]);
  });

  it("canonicalises combined-science tier names that share one stored tier", () => {
    const a = {
      qual: "GCSE",
      board: "AQA",
      subject: "Combined Science: Trilogy",
      tier: "Double Higher",
    };
    const b = { ...a, tier: "Higher" };
    expect(guestPinKey(a)).toBe(guestPinKey(b));
  });
});

describe("guest dedupe and sync planning", () => {
  it("keys mocks by marks content regardless of mark key order", () => {
    const a = {
      ...MOCK,
      marks: { paper1: 62, overall: 62 },
      max_marks: { paper1: 80, overall: 80 },
    };
    const b = {
      ...MOCK,
      id: "mock-2",
      marks: { overall: 62, paper1: 62 },
      max_marks: { overall: 80, paper1: 80 },
    };
    const c = { ...b, marks: { overall: 63, paper1: 63 } };
    expect(guestMockKey(a)).toBe(guestMockKey(b));
    expect(guestMockKey(a)).not.toBe(guestMockKey(c));
    expect(dedupeMocks([a, b, c])).toHaveLength(2);
    expect(dedupePins([PIN, { ...PIN, id: "pin-2" }])).toHaveLength(1);
  });

  it("plans only the items missing from the account", () => {
    const guest = tracker(
      [PIN, { ...PIN, id: "pin-2", subject: "Physics" }],
      [MOCK, { ...MOCK, id: "mock-2", mock_label: "Mock 2" }],
    );
    const account = tracker([PIN], [MOCK]);
    const plan = planGuestSync(guest, account);
    expect(plan.pinsToAdd.map((pin) => pin.subject)).toEqual(["Physics"]);
    expect(plan.mocksToAdd.map((mock) => mock.mock_label)).toEqual(["Mock 2"]);
    expect(plan.duplicatePins).toBe(1);
    expect(plan.duplicateMocks).toBe(1);
  });

  it("returns an empty plan when the account already holds everything", () => {
    const plan = mergeGuestIntoAccount(tracker([PIN], [MOCK]), tracker([PIN], [MOCK]));
    expect(plan.pinsToAdd).toEqual([]);
    expect(plan.mocksToAdd).toEqual([]);
  });

  it("normalises a legacy payload with a missing version", () => {
    const data = normalizeGuestTracker({ pinned: [PIN], mocks: [MOCK] });
    expect(data.version).toBe(1);
    expect(data.pinned).toHaveLength(1);
  });
});

describe("syncGuestToAccount", () => {
  it("uploads guest items once and reports an empty remainder", async () => {
    const pins: unknown[] = [];
    const mocks: unknown[] = [];
    const ops = {
      addPinned: async (input: unknown) => {
        pins.push(input);
      },
      addMock: async (input: unknown) => {
        mocks.push(input);
      },
    };
    const result = await syncGuestToAccount(tracker([PIN], [MOCK]), tracker([], []), ops);
    expect(result.syncedPins).toBe(1);
    expect(result.syncedMocks).toBe(1);
    expect(result.errors).toEqual([]);
    expect(guestHasData(result.remaining)).toBe(false);
    expect(pins).toEqual([{ qual: "GCSE", board: "AQA", subject: "Mathematics", tier: "Higher" }]);
    expect(mocks[0]).toMatchObject({
      mock_label: "June 2025 Paper 1",
      mock_date: "2026-01-10",
      marks: { overall: 62, paper1: 62 },
      max_marks: { overall: 80, paper1: 80 },
    });

    // Signing in again with the synced account data uploads nothing.
    pins.length = 0;
    mocks.length = 0;
    const again = await syncGuestToAccount(tracker([PIN], [MOCK]), tracker([PIN], [MOCK]), ops);
    expect(pins).toEqual([]);
    expect(mocks).toEqual([]);
    expect(again.syncedPins + again.syncedMocks).toBe(0);
    expect(guestHasData(again.remaining)).toBe(false);
  });

  it("keeps only failed items in the remainder so a retry can finish", async () => {
    const pin2: GuestPinnedSubject = { ...PIN, id: "pin-2", subject: "Physics" };
    const mock2: GuestMockEntry = {
      ...MOCK,
      id: "mock-2",
      mock_label: "Mock 2",
      marks: { overall: 50, __test: 1 },
      max_marks: { overall: 60, __test: 1 },
    };
    let failPhysics = true;
    let failSecondMock = true;
    const calls = { pins: [] as string[], mocks: [] as string[] };
    const ops = {
      addPinned: async (input: { subject: string }) => {
        calls.pins.push(input.subject);
        if (input.subject === "Physics" && failPhysics) throw new Error("offline");
      },
      addMock: async (input: { mock_label: string }) => {
        calls.mocks.push(input.mock_label);
        if (input.mock_label === "Mock 2" && failSecondMock) throw new Error("offline");
      },
    };

    const first = await syncGuestToAccount(
      tracker([PIN, pin2], [MOCK, mock2]),
      tracker([], []),
      ops,
    );
    expect(first.syncedPins).toBe(1);
    expect(first.syncedMocks).toBe(1);
    expect(first.errors).toHaveLength(2);
    expect(first.remaining.pinned.map((pin) => pin.id)).toEqual(["pin-2"]);
    expect(first.remaining.mocks.map((mock) => mock.id)).toEqual(["mock-2"]);

    failPhysics = false;
    failSecondMock = false;
    const retry = await syncGuestToAccount(first.remaining, tracker([PIN], [MOCK]), ops);
    expect(retry.syncedPins).toBe(1);
    expect(retry.syncedMocks).toBe(1);
    expect(guestHasData(retry.remaining)).toBe(false);
    // The test marker survives the mock upload.
    expect(calls.mocks).toEqual(["June 2025 Paper 1", "Mock 2", "Mock 2"]);
  });

  it("keeps malformed guest results local instead of sending invalid rows", async () => {
    const broken: GuestMockEntry = { ...MOCK, id: "broken", mock_date: "not-a-date" };
    let called = false;
    const result = await syncGuestToAccount(tracker([], [broken]), tracker([], []), {
      addPinned: async () => undefined,
      addMock: async () => {
        called = true;
      },
    });
    expect(called).toBe(false);
    expect(result.syncedMocks).toBe(0);
    expect(result.remaining.mocks).toHaveLength(1);
    expect(result.errors).toHaveLength(1);
  });
});
