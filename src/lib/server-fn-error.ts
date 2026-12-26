const MISSING_SERVER_FN = "Server function info not found for ";

/**
 * TanStack Start throws a plain Error with this message when a well-formed
 * server-function ID is not in its manifest. That is a missing endpoint, not
 * a server fault.
 */
export function isMissingServerFunctionError(error: unknown): boolean {
  const message =
    error != null && typeof error === "object" && "message" in error
      ? String((error as { message?: unknown }).message)
      : "";
  return message.startsWith(MISSING_SERVER_FN);
}
