export type ViewMemory = { doc: string; split?: string; at: number };
export type DocPosition = { page: number; offset: number; at: number };

const VIEW_KEY = "ge.viewer.memory.v1";
const POSITION_KEY = "ge.viewer.positions.v1";
const LIMIT = 400;

function read<T>(key: string): Record<string, T> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? (parsed as Record<string, T>) : {};
  } catch {
    return {};
  }
}

function write<T extends { at: number }>(key: string, store: Record<string, T>) {
  if (typeof window === "undefined") return;
  try {
    const kept = Object.entries(store)
      .sort((a, b) => b[1].at - a[1].at)
      .slice(0, LIMIT);
    window.localStorage.setItem(key, JSON.stringify(Object.fromEntries(kept)));
  } catch {
    // Private mode or a full quota: remembering is a nicety, never a failure.
  }
}

/** Remember which document and split a paper was left on. */
export function rememberView(base: string, doc: string, split?: string) {
  if (!base) return;
  const store = read<ViewMemory>(VIEW_KEY);
  store[base] = { doc, split, at: Date.now() };
  write(VIEW_KEY, store);
}

/** What this paper was left on last time, if anything. */
export function recallView(base: string): ViewMemory | null {
  if (!base) return null;
  return read<ViewMemory>(VIEW_KEY)[base] ?? null;
}

/** The most recently opened paper whose base starts with the given prefix. */
export function lastViewedBase(prefix: string): { base: string; doc: string; at: number } | null {
  const store = read<ViewMemory>(VIEW_KEY);
  let best: { base: string; value: ViewMemory } | null = null;
  for (const [base, value] of Object.entries(store)) {
    if (!base.startsWith(prefix)) continue;
    if (!best || value.at > best.value.at) best = { base, value };
  }
  if (!best) return null;
  return { base: best.base, doc: best.value.doc, at: best.value.at };
}

/** Remember the page a document was left on, keyed by the document itself. */
export function rememberPosition(documentUrl: string, page: number, offset: number) {
  if (!documentUrl) return;
  const store = read<DocPosition>(POSITION_KEY);
  store[documentUrl] = { page, offset, at: Date.now() };
  write(POSITION_KEY, store);
}

export function recallPosition(documentUrl: string): DocPosition | null {
  if (!documentUrl) return null;
  return read<DocPosition>(POSITION_KEY)[documentUrl] ?? null;
}
