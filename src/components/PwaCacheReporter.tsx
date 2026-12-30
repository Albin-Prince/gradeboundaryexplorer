import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Tells the service worker which page the visitor is on and which assets and
 * note images that page loaded. The worker stores the last 20 note pages, their
 * JS/CSS/font assets and up to 40 note images so notes can be reopened without
 * a connection. Runs after load, never blocking first paint.
 */

const NOTE_IMAGE_PATH =
  /^\/gh\/Albin-Prince\/gbe-notes@[^/]+\/images\/[^?#]+\.(?:png|jpe?g|gif|webp|avif)$/i;

function isNoteImageUrl(name: string): boolean {
  try {
    const url = new URL(name);
    return url.hostname === "cdn.jsdelivr.net" && NOTE_IMAGE_PATH.test(url.pathname);
  } catch {
    return false;
  }
}

export function PwaCacheReporter() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
    const container = navigator.serviceWorker;
    let cancelled = false;
    const timers: number[] = [];

    const send = () => {
      if (cancelled) return;
      const worker = container.controller;
      if (!worker) return;
      const origin = window.location.origin;
      const resourceNames = performance.getEntriesByType("resource").map((entry) => entry.name);
      const domImages = [...document.querySelectorAll<HTMLImageElement>("article img, main img")]
        .map((img) => img.currentSrc || img.src || img.getAttribute("src") || "")
        .filter(Boolean);
      const allNames = [...new Set([...resourceNames, ...domImages])];
      const resources = allNames.filter(
        (name) => name.startsWith(`${origin}/assets/`) || name.startsWith(`${origin}/fonts/`),
      );
      const images = allNames.filter(isNoteImageUrl).slice(0, 80);
      worker.postMessage({
        type: "CACHE_PAGE",
        url: window.location.href,
        resources,
        images,
      });
    };

    const scheduleSend = (delay: number) => {
      const timer = window.setTimeout(send, delay);
      timers.push(timer);
    };

    const onLoad = () => {
      container.ready.then(() => scheduleSend(400)).catch(() => undefined);
    };

    const onControllerChange = () => scheduleSend(100);

    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    container.addEventListener("controllerchange", onControllerChange);
    scheduleSend(900);

    return () => {
      cancelled = true;
      for (const timer of timers) window.clearTimeout(timer);
      window.removeEventListener("load", onLoad);
      container.removeEventListener("controllerchange", onControllerChange);
    };
  }, [pathname]);

  return null;
}
