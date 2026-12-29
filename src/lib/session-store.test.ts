import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Session } from "@supabase/supabase-js";

import type { SessionState } from "./session-store";

type AuthCallback = (event: string, session: Session | null) => void;

const auth = vi.hoisted(() => ({
  callbacks: [] as AuthCallback[],
  getSession: vi.fn(),
  unsubscribe: vi.fn(),
  onSubscribe: undefined as ((callback: AuthCallback) => void) | undefined,
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    auth: {
      onAuthStateChange: (callback: AuthCallback) => {
        auth.callbacks.push(callback);
        auth.onSubscribe?.(callback);
        return { data: { subscription: { unsubscribe: auth.unsubscribe } } };
      },
      getSession: (...args: unknown[]) => auth.getSession(...args),
    },
  },
}));

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function fakeSession(id: string): Session {
  return { user: { id } } as unknown as Session;
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("session store", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllGlobals();
    auth.callbacks.length = 0;
    auth.getSession.mockReset();
    auth.unsubscribe.mockReset();
    auth.onSubscribe = undefined;
  });

  function fakeStorage(keys: string[]) {
    const values = new Map(keys.map((key) => [key, "{}"]));
    return {
      get length() {
        return values.size;
      },
      key: (index: number) => [...values.keys()][index] ?? null,
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => void values.set(key, value),
      removeItem: (key: string) => void values.delete(key),
    };
  }

  it("skips the Supabase client when no stored auth token exists", async () => {
    vi.stubGlobal("window", { localStorage: fakeStorage([]) });
    const store = await import("./session-store");
    const seen: SessionState[] = [];
    const stop = store.subscribeSession((session) => seen.push(session));
    expect(seen).toEqual([null]);
    expect(store.getSessionSnapshot()).toBeNull();
    await flush();
    expect(auth.callbacks).toHaveLength(0);
    expect(auth.getSession).not.toHaveBeenCalled();
    stop();
    expect(auth.unsubscribe).not.toHaveBeenCalled();
  });

  it("loads Supabase when a stored auth token exists", async () => {
    vi.stubGlobal("window", {
      localStorage: fakeStorage(["sb-qvaeuzcnhlxelyfqxmqf-auth-token"]),
    });
    const lookup = deferred<{ data: { session: Session | null } }>();
    auth.getSession.mockReturnValue(lookup.promise);
    const store = await import("./session-store");
    const seen: SessionState[] = [];
    const stop = store.subscribeSession((session) => seen.push(session));
    await vi.waitFor(() => expect(auth.callbacks).toHaveLength(1));
    const session = fakeSession("stored");
    lookup.resolve({ data: { session } });
    await vi.waitFor(() => expect(seen).toEqual([session]));
    stop();
    expect(auth.unsubscribe).toHaveBeenCalledTimes(1);
  });

  it("refreshSession picks up a sign-in after starting signed out", async () => {
    vi.stubGlobal("window", { localStorage: fakeStorage([]) });
    const store = await import("./session-store");
    const seen: SessionState[] = [];
    const stop = store.subscribeSession((session) => seen.push(session));
    expect(seen).toEqual([null]);
    expect(auth.callbacks).toHaveLength(0);

    (window.localStorage as unknown as { setItem: (key: string, value: string) => void }).setItem(
      "sb-qvaeuzcnhlxelyfqxmqf-auth-token",
      "{}",
    );
    const lookup = deferred<{ data: { session: Session | null } }>();
    auth.getSession.mockReturnValue(lookup.promise);
    store.refreshSession();
    await vi.waitFor(() => expect(auth.callbacks).toHaveLength(1));
    const session = fakeSession("after-sign-in");
    lookup.resolve({ data: { session } });
    await vi.waitFor(() => expect(seen).toEqual([null, session]));
    stop();
  });

  it("shares one subscription and fans updates out to every subscriber", async () => {
    const store = await import("./session-store");
    const lookup = deferred<{ data: { session: Session | null } }>();
    auth.getSession.mockReturnValue(lookup.promise);

    const seenA: SessionState[] = [];
    const seenB: SessionState[] = [];
    const stopA = store.subscribeSession((session) => seenA.push(session));
    const stopB = store.subscribeSession((session) => seenB.push(session));

    await vi.waitFor(() => {
      expect(auth.callbacks).toHaveLength(1);
      expect(auth.getSession).toHaveBeenCalledTimes(1);
    });

    const first = fakeSession("one");
    lookup.resolve({ data: { session: first } });
    await vi.waitFor(() => {
      expect(seenA).toEqual([first]);
      expect(seenB).toEqual([first]);
    });

    const second = fakeSession("two");
    auth.callbacks[0]("TOKEN_REFRESHED", second);
    expect(seenA).toEqual([first, second]);
    expect(seenB).toEqual([first, second]);
    expect(store.getSessionSnapshot()).toBe(second);

    // Removing one listener stops its updates but not the other listener's.
    // A repeated stop call must not remove another subscriber.
    stopA();
    stopA();
    expect(auth.unsubscribe).not.toHaveBeenCalled();
    const third = fakeSession("three");
    auth.callbacks[0]("SIGNED_IN", third);
    expect(seenA).toEqual([first, second]);
    expect(seenB).toEqual([first, second, third]);

    // A late subscriber reads the current value without another request.
    const seenC: SessionState[] = [];
    const stopC = store.subscribeSession((session) => seenC.push(session));
    expect(store.getSessionSnapshot()).toBe(third);
    expect(auth.callbacks).toHaveLength(1);
    expect(auth.getSession).toHaveBeenCalledTimes(1);
    auth.callbacks[0]("SIGNED_OUT", null);
    expect(seenC).toEqual([null]);

    stopB();
    stopC();
    expect(auth.unsubscribe).toHaveBeenCalledTimes(1);
    expect(store.getSessionSnapshot()).toBeUndefined();
  });

  it("tears down with the last subscriber and starts fresh on remount", async () => {
    const store = await import("./session-store");

    // Leaving before the lazy Supabase import settles must not subscribe.
    const cancelEarly = store.subscribeSession(() => {});
    cancelEarly();
    await flush();
    expect(auth.callbacks).toHaveLength(0);
    expect(auth.getSession).not.toHaveBeenCalled();

    const firstLookup = deferred<{ data: { session: Session | null } }>();
    auth.getSession.mockReturnValue(firstLookup.promise);
    const seenA: SessionState[] = [];
    const stopA = store.subscribeSession((session) => seenA.push(session));
    await vi.waitFor(() => expect(auth.callbacks).toHaveLength(1));
    const staleCallback = auth.callbacks[0];

    stopA();
    expect(auth.unsubscribe).toHaveBeenCalledTimes(1);
    expect(store.getSessionSnapshot()).toBeUndefined();

    // Remount while the old getSession request is still in flight.
    const secondLookup = deferred<{ data: { session: Session | null } }>();
    auth.getSession.mockReturnValue(secondLookup.promise);
    const seenB: SessionState[] = [];
    const stopB = store.subscribeSession((session) => seenB.push(session));
    await vi.waitFor(() => expect(auth.callbacks).toHaveLength(2));
    expect(auth.getSession).toHaveBeenCalledTimes(2);

    // Stale results and events from the torn-down subscription are ignored.
    const stale = fakeSession("stale");
    firstLookup.resolve({ data: { session: stale } });
    staleCallback("SIGNED_IN", stale);
    await flush();
    expect(seenA).toEqual([]);
    expect(seenB).toEqual([]);
    expect(store.getSessionSnapshot()).toBeUndefined();

    const fresh = fakeSession("fresh");
    secondLookup.resolve({ data: { session: fresh } });
    await vi.waitFor(() => expect(seenB).toEqual([fresh]));
    expect(store.getSessionSnapshot()).toBe(fresh);

    stopB();
    expect(auth.unsubscribe).toHaveBeenCalledTimes(2);
  });

  it("unsubscribes when every subscriber leaves during registration", async () => {
    const store = await import("./session-store");
    const seen: SessionState[] = [];
    let stop = () => {};
    const eventSession = fakeSession("during-registration");
    auth.onSubscribe = (callback) => {
      callback("INITIAL_SESSION", eventSession);
    };
    stop = store.subscribeSession((session) => {
      seen.push(session);
      stop();
    });

    await vi.waitFor(() => expect(auth.unsubscribe).toHaveBeenCalledTimes(1));
    expect(seen).toEqual([eventSession]);
    expect(auth.getSession).not.toHaveBeenCalled();
    expect(store.getSessionSnapshot()).toBeUndefined();
  });

  it("publishes null when the initial getSession lookup fails", async () => {
    const store = await import("./session-store");
    auth.getSession.mockRejectedValue(new Error("network"));
    const seen: SessionState[] = [];
    const stop = store.subscribeSession((session) => seen.push(session));
    await vi.waitFor(() => expect(seen).toEqual([null]));
    expect(store.getSessionSnapshot()).toBeNull();
    stop();
    expect(auth.unsubscribe).toHaveBeenCalledTimes(1);
  });

  it("keeps an auth event that arrives before getSession resolves", async () => {
    const store = await import("./session-store");
    const lookup = deferred<{ data: { session: Session | null } }>();
    auth.getSession.mockReturnValue(lookup.promise);
    const seen: SessionState[] = [];
    const stop = store.subscribeSession((session) => seen.push(session));
    await vi.waitFor(() => expect(auth.callbacks).toHaveLength(1));

    const eventSession = fakeSession("event");
    auth.callbacks[0]("INITIAL_SESSION", eventSession);
    expect(seen).toEqual([eventSession]);

    // The late getSession result must not overwrite the newer auth event.
    lookup.resolve({ data: { session: fakeSession("older") } });
    await flush();
    expect(seen).toEqual([eventSession]);
    expect(store.getSessionSnapshot()).toBe(eventSession);
    stop();
  });

  it("ignores a getSession failure after an auth event", async () => {
    const store = await import("./session-store");
    const lookup = deferred<{ data: { session: Session | null } }>();
    auth.getSession.mockReturnValue(lookup.promise);
    const seen: SessionState[] = [];
    const stop = store.subscribeSession((session) => seen.push(session));
    await vi.waitFor(() => expect(auth.callbacks).toHaveLength(1));

    const eventSession = fakeSession("event");
    auth.callbacks[0]("SIGNED_IN", eventSession);
    lookup.reject(new Error("network"));
    await flush();
    expect(seen).toEqual([eventSession]);
    expect(store.getSessionSnapshot()).toBe(eventSession);
    stop();
  });

  it("publishes an initial getSession result before later auth events", async () => {
    const store = await import("./session-store");
    const lookup = deferred<{ data: { session: Session | null } }>();
    auth.getSession.mockReturnValue(lookup.promise);
    const seen: SessionState[] = [];
    const stop = store.subscribeSession((session) => seen.push(session));
    await vi.waitFor(() => expect(auth.callbacks).toHaveLength(1));

    const first = fakeSession("first");
    lookup.resolve({ data: { session: first } });
    await vi.waitFor(() => expect(seen).toEqual([first]));

    const second = fakeSession("second");
    const third = fakeSession("third");
    auth.callbacks[0]("TOKEN_REFRESHED", second);
    auth.callbacks[0]("SIGNED_IN", third);
    expect(seen).toEqual([first, second, third]);
    expect(store.getSessionSnapshot()).toBe(third);
    stop();
  });
});
