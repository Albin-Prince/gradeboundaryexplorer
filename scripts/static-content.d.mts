export type StaticPageResult = { html: string; page: Record<string, unknown> };
export function buildStaticHtml(shell: string, pathname: string): StaticPageResult | null;
export function notFoundPageHtml(): string;
