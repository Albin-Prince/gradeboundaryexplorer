/** Only allow same-origin, in-app paths through the post-auth redirect. */
export function safeNext(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) {
    return undefined;
  }
  if (value === "/auth" || value.startsWith("/auth?") || value.startsWith("/auth/")) {
    return undefined;
  }
  return value;
}
