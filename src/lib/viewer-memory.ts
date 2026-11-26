export type ViewMemory = { doc: string; split?: string; at: number };

const KEY = "ge.viewer.memory.v1";
const LIMIT = 400;

type Store = Record<string, ViewMemory>;

function readStore(): Store {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? (parsed as Store) : {};
  } catch {
    return {};
  }
}

function writeStore(store: Store) {
  if (typeof window === "undefined") return;
  try {
    const kept = Object.entries(store)
      .sort((a, b) => b[1].at - a[1].at)
      .slice(0, LIMIT);
    window.localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(kept)));
  } catch {
    // Private mode or a full quota: remembering is a nicety, never a failure.
  }
}

/** Remember which document and split a paper was left on. */
export function rememberView(base: string, doc: string, split?: string) {
  if (!base) return;
  const store = readStore();
  store[base] = { doc, split, at: Date.now() };
  writeStore(store);
}

/** What this paper was left on last time, if anything. */
export function recallView(base: string): ViewMemory | null {
  if (!base) return null;
  return readStore()[base] ?? null;
}

/** The most recently opened paper whose base starts with the given prefix. */
export function lastViewedBase(prefix: string): { base: string; doc: string; at: number } | null {
  const store = readStore();
  let best: { base: string; value: ViewMemory } | null = null;
  for (const [base, value] of Object.entries(store)) {
    if (!base.startsWith(prefix)) continue;
    if (!best || value.at > best.value.at) best = { base, value };
  }
  if (!best) return null;
  return { base: best.base, doc: best.value.doc, at: best.value.at };
}
