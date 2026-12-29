import { useEffect, useState } from "react";

/**
 * Plain, always-visible status strip shown while the browser reports no
 * network connection. Pages cached by the service worker (revision notes,
 * home) still work; past-paper PDFs do not.
 */
export function OfflineBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const update = () => setOffline(window.navigator.onLine === false);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      data-offline-banner
      className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-center text-sm font-medium text-amber-950"
    >
      You are offline. Pages you opened before, such as revision notes, are still available.
      Past-paper PDFs and new pages need a connection.
    </div>
  );
}
