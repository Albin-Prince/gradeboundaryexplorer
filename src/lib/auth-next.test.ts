import { describe, expect, it } from "vitest";
import { safeNext } from "./auth-next";

describe("safeNext", () => {
  it("keeps same-origin paths", () => {
    expect(safeNext("/mocks")).toBe("/mocks");
    expect(safeNext("/profile?tab=results")).toBe("/profile?tab=results");
  });

  it("rejects external, protocol-relative and auth loops", () => {
    expect(safeNext("https://evil.example")).toBeUndefined();
    expect(safeNext("//evil.example")).toBeUndefined();
    expect(safeNext("/auth")).toBeUndefined();
    expect(safeNext("/auth?next=/mocks")).toBeUndefined();
    expect(safeNext(null)).toBeUndefined();
  });
});
