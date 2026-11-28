import { describe, expect, it } from "vitest";
import { SITE_URL, canonicalUrl } from "./site";

describe("canonical site origin", () => {
  it("uses the live Cloudflare Pages host", () => {
    expect(SITE_URL).toBe("https://gradeboundaryexplorer.pages.dev");
  });

  it("builds absolute canonical URLs", () => {
    expect(canonicalUrl("/gcse")).toBe(`${SITE_URL}/gcse`);
    expect(canonicalUrl("gcse")).toBe(`${SITE_URL}/gcse`);
  });
});
