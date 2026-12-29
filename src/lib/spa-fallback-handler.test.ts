import { describe, expect, it } from "vitest";

import spaFallbackHandler from "./spa-fallback-handler";

function event(path: string, method = "GET") {
  return { req: new Request(`https://example.test${path}`, { method }) };
}

describe("legacy tool redirects", () => {
  it.each([
    ["/mocks", "/study-tools/mock-tracker/"],
    ["/mocks/", "/study-tools/mock-tracker/"],
    ["/mocks?year=2026", "/study-tools/mock-tracker/?year=2026"],
    ["/planner", "/study-tools/revision-planner/"],
    ["/planner/", "/study-tools/revision-planner/"],
    ["/planner?week=2", "/study-tools/revision-planner/?week=2"],
  ])("redirects %s to %s with 308", (path, location) => {
    const response = spaFallbackHandler(event(path));
    expect(response?.status).toBe(308);
    expect(response?.headers.get("location")).toBe(location);
  });

  it("redirects HEAD requests too", () => {
    const response = spaFallbackHandler(event("/mocks/", "HEAD"));
    expect(response?.status).toBe(308);
    expect(response?.headers.get("location")).toBe("/study-tools/mock-tracker/");
  });

  it("does not treat legacy paths as known app routes", () => {
    const response = spaFallbackHandler(event("/mocks/unknown", "POST"));
    expect(response?.status).toBe(404);
  });
});
