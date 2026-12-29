import { useEffect } from "react";

/** Remove the fixed boot splash painted by the static HTML shell. */
export function removeBootSplash() {
  if (typeof document === "undefined") return;
  document.getElementById("boot")?.remove();
}

/**
 * Call from the first screen that renders (#root error/404 screens and the app
 * shell). Runs after commit so the app has painted before the splash goes away.
 */
export function useRemoveBootSplash() {
  useEffect(() => {
    removeBootSplash();
  }, []);
}
