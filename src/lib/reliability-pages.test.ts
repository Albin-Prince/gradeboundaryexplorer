import { describe, expect, it } from "vitest";

import { renderErrorPage } from "./error-page";
import { renderNotFoundPage } from "./not-found-page";

describe("standalone reliability pages", () => {
  it("renders a 404 with links to Courses and Study tools", () => {
    const html = renderNotFoundPage();
    expect(html).toContain("<h1>Page not found</h1>");
    expect(html).toContain('name="robots" content="noindex"');
    expect(html).toContain('href="/courses/"');
    expect(html).toContain("Courses");
    expect(html).toContain('href="/study-tools/"');
    expect(html).toContain("Study tools");
    expect(html).toContain("focus-visible");
  });

  it("renders a short reload screen for unexpected errors", () => {
    const html = renderErrorPage();
    expect(html).toContain("<h1>Something broke</h1>");
    expect(html).toContain("Reload to try again");
    expect(html).toContain(">Reload</a>");
    expect(html).toContain('href=""');
    expect(html).toContain('href="/"');
    expect(html).toContain("focus-visible");
  });
});
