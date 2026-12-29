import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import { installPressFeedback } from "./lib/press-feedback";
import { getRouter } from "./router";
import { startInstance } from "./start";

declare global {
  interface Window {
    __TSS_START_OPTIONS__?: unknown;
  }
}

// Client entry for the Cloudflare Pages shell. The HTML document is served by
// the worker; the router resolves the current path and renders it here.
const container = document.getElementById("root");

// The site has a single light theme. Clear any dark class left by an older
// build or a stored preference so every visit looks the same.
document.documentElement.classList.remove("dark");
document.documentElement.style.colorScheme = "light";

// One delegated listener gives every button the shared tactile press effect.
installPressFeedback();

// Static builds ship real content and metadata for crawlers and no-JS
// visitors. Remove that layer before React mounts so the app head is the only
// title/description on the page and the fallback cannot linger.
for (const node of document.querySelectorAll("[data-static-head], [data-static-css]")) {
  node.remove();
}

// Register the service worker after the page has loaded and the main thread is
// idle, so install/asset caching never competes with the first paint.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  const register = () => {
    navigator.serviceWorker.register("/sw.js").catch((error) => {
      console.warn("[pwa] service worker registration failed", error);
    });
  };
  const schedule = () => {
    if (document.readyState !== "complete") {
      window.addEventListener("load", () => schedule(), { once: true });
      return;
    }
    const idle = (
      window as Window & {
        requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      }
    ).requestIdleCallback;
    if (typeof idle === "function") idle(register, { timeout: 3000 });
    else window.setTimeout(register, 1200);
  };
  schedule();
}

if (container) {
  const render = () => createRoot(container).render(<RouterProvider router={getRouter()} />);

  // This hand-written entry replaces Start's generated one, so the start options
  // have to be published here. createServerFn reads this global to run its client
  // middleware — without it the Supabase bearer token is never attached and every
  // authenticated server function is sent as a guest.
  Promise.resolve(startInstance.getOptions())
    .then((options) => {
      window.__TSS_START_OPTIONS__ = options;
    })
    .catch((error) => {
      console.error("[start] could not read start options", error);
    })
    .finally(render);
}
