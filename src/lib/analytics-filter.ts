/** Shared visitor-analytics filters used by the browser tracker and worker. */
export const BOT_USER_AGENT =
  /(?:bot|crawler|spider|crawling|slurp|bingpreview|facebookexternalhit|headlesschrome|puppeteer|playwright|lighthouse)/i;

export function isAdminAnalyticsPath(path: string): boolean {
  return path === "/admin" || path.startsWith("/admin/");
}

export function isBotUserAgent(userAgent: string | null | undefined): boolean {
  return Boolean(userAgent && BOT_USER_AGENT.test(userAgent));
}
