import { describe, expect, it } from "vitest";

import { isAdminAnalyticsPath, isBotUserAgent } from "./analytics-filter";

describe("visitor analytics filters", () => {
  it("skips admin screens but keeps public paths", () => {
    expect(isAdminAnalyticsPath("/admin")).toBe(true);
    expect(isAdminAnalyticsPath("/admin/")).toBe(true);
    expect(isAdminAnalyticsPath("/admin/analytics")).toBe(true);
    expect(isAdminAnalyticsPath("/administrator-guide")).toBe(false);
    expect(isAdminAnalyticsPath("/gcse/aqa/mathematics/")).toBe(false);
    expect(isAdminAnalyticsPath("/")).toBe(false);
  });

  it("recognises crawler, link-preview and headless browser user agents", () => {
    expect(isBotUserAgent("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe(true);
    expect(isBotUserAgent("Mozilla/5.0 (compatible; bingbot/2.0)")).toBe(true);
    expect(isBotUserAgent("facebookexternalhit/1.1")).toBe(true);
    expect(isBotUserAgent("Mozilla/5.0 HeadlessChrome/120.0")).toBe(true);
    expect(
      isBotUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0 Safari/537.36"),
    ).toBe(false);
    expect(isBotUserAgent(null)).toBe(false);
    expect(isBotUserAgent("")).toBe(false);
  });
});
