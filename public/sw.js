/*
 * Grade Explorer service worker.
 *
 * - Precaches the app shell (home, offline page, manifest, icons) on install.
 * - Caches hashed JS/CSS/font assets cache-first as the visitor browses.
 * - Keeps the last 20 visited revision note pages (network-first, then cache).
 * - Keeps up to 40 revision note images (max 1.5 MB each, 20 MB total) so
 *   diagrams in cached notes still show offline.
 * - Never caches past-paper PDFs (/api/paper, *.pdf), viewer pages or auth/admin
 *   responses. Unseen pages opened offline get the clear /offline/ page.
 */
const VERSION = "v1";
const SHELL_CACHE = `gbe-shell-${VERSION}`;
const ASSET_CACHE = `gbe-assets-${VERSION}`;
const PAGE_CACHE = `gbe-pages-${VERSION}`;
const NOTE_CACHE = `gbe-notes-${VERSION}`;
const NOTE_IMAGE_CACHE = `gbe-note-images-${VERSION}`;
const META_CACHE = `gbe-meta-${VERSION}`;

const NOTE_INDEX_PATH = "/__gbe/note-index";
const NOTE_IMAGE_META_PATH = "/__gbe/note-image-meta";
const MAX_NOTE_PAGES = 20;
const MAX_NOTE_IMAGES = 40;
const MAX_NOTE_IMAGE_BYTES = 1.5 * 1024 * 1024;
const MAX_NOTE_IMAGE_TOTAL_BYTES = 20 * 1024 * 1024;
const MAX_PAGES = 30;
const MAX_ASSETS = 250;
const NOTE_IMAGE_HOST = "cdn.jsdelivr.net";
const NOTE_IMAGE_PATH =
  /^\/gh\/Albin-Prince\/gbe-notes@[^/]+\/images\/[^?#]+\.(?:png|jpe?g|gif|webp|avif)$/i;

const SHELL_PATHS = [
  "/",
  "/offline/",
  "/css-async.js",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  "/icons/apple-touch-icon.png",
];

/** Note detail pages: /courses/<course>/study-notes/<topic>/. */
const NOTE_PAGE_PATTERN = /^\/courses\/[^/]+\/study-notes\/[^/]+\/$/;
const BYPASS_PREFIXES = ["/api/", "/_serverFn", "/admin", "/auth", "/profile", "/viewer"];
const ASSET_DESTINATIONS = new Set(["script", "style", "font", "image", "worker"]);

function urlFor(path) {
  return new URL(path, self.location.origin).href;
}

function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") + "/";
}

function isBypassPath(pathname) {
  if (pathname === "/sw.js") return true;
  return BYPASS_PREFIXES.some(
    (prefix) =>
      pathname === prefix || pathname.startsWith(prefix.endsWith("/") ? prefix : prefix + "/"),
  );
}

function isNotePage(pathname) {
  return NOTE_PAGE_PATTERN.test(normalizePath(pathname));
}

function neverCache(pathname) {
  return /^\/api\/paper(?:\/|$)/i.test(pathname) || /\.pdf$/i.test(pathname);
}

function trimCache(cacheName, maxEntries) {
  return caches.open(cacheName).then(async (cache) => {
    const keys = await cache.keys();
    if (keys.length <= maxEntries) return;
    await Promise.all(keys.slice(0, keys.length - maxEntries).map((key) => cache.delete(key)));
  });
}

async function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(request, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ */
/* Note page history (last 20 visited note pages, most recent first)   */
/* ------------------------------------------------------------------ */

let noteCacheChain = Promise.resolve();

/**
 * Store one note page and update the most-recent-first index in one serialized
 * step. Keeping the cache write and the index trim on the same chain stops two
 * rapid visits from deleting a page that the other visit just indexed.
 */
function storeNotePage(path, response) {
  const run = noteCacheChain.then(async () => {
    const noteCache = await caches.open(NOTE_CACHE);
    await noteCache.put(urlFor(path), response);

    const meta = await caches.open(META_CACHE);
    let order = [];
    try {
      const indexResponse = await meta.match(urlFor(NOTE_INDEX_PATH));
      if (indexResponse) {
        const parsed = await indexResponse.json();
        if (Array.isArray(parsed)) order = parsed.filter((item) => typeof item === "string");
      }
    } catch {
      order = [];
    }
    order = [path, ...order.filter((item) => item !== path)].slice(0, MAX_NOTE_PAGES);
    const keep = new Set(order.map((item) => urlFor(item)));
    const keys = await noteCache.keys();
    await Promise.all(keys.filter((key) => !keep.has(key.url)).map((key) => noteCache.delete(key)));
    await meta.put(
      urlFor(NOTE_INDEX_PATH),
      new Response(JSON.stringify(order), {
        headers: { "content-type": "application/json; charset=utf-8" },
      }),
    );
  });
  noteCacheChain = run.catch(() => undefined);
  return noteCacheChain;
}

/* ------------------------------------------------------------------ */
/* Revision note images (capped count, per-file and total bytes)       */
/* ------------------------------------------------------------------ */

function isNoteImageUrl(url) {
  return (
    url.origin === `https://${NOTE_IMAGE_HOST}` &&
    NOTE_IMAGE_PATH.test(url.pathname) &&
    !neverCache(url.pathname)
  );
}

let noteImageChain = Promise.resolve();

/**
 * Store one note image and enforce the image cache limits in one serialized
 * step. The metadata index is newest-first, so eviction removes the oldest
 * entry first and keeps both cache keys and metadata in sync.
 */
function storeNoteImage(url, response, bytes) {
  const run = noteImageChain.then(async () => {
    const cache = await caches.open(NOTE_IMAGE_CACHE);
    await cache.put(url, response);

    const meta = await caches.open(META_CACHE);
    let entries = [];
    try {
      const metaResponse = await meta.match(urlFor(NOTE_IMAGE_META_PATH));
      if (metaResponse) {
        const parsed = await metaResponse.json();
        if (Array.isArray(parsed)) {
          entries = parsed.filter(
            (item) =>
              item &&
              typeof item.url === "string" &&
              typeof item.bytes === "number" &&
              Number.isFinite(item.bytes),
          );
        }
      }
    } catch {
      entries = [];
    }
    entries = [{ url, bytes }, ...entries.filter((item) => item.url !== url)];
    let total = entries.reduce((sum, item) => sum + item.bytes, 0);
    while (entries.length > MAX_NOTE_IMAGES || total > MAX_NOTE_IMAGE_TOTAL_BYTES) {
      const removed = entries.pop();
      if (!removed) break;
      total -= removed.bytes;
      await cache.delete(removed.url);
    }
    const keep = new Set(entries.map((item) => item.url));
    for (const key of await cache.keys()) {
      if (!keep.has(key.url)) await cache.delete(key);
    }
    await meta.put(
      urlFor(NOTE_IMAGE_META_PATH),
      new Response(JSON.stringify(entries), {
        headers: { "content-type": "application/json; charset=utf-8" },
      }),
    );
  });
  noteImageChain = run.catch(() => undefined);
  return noteImageChain;
}

/** Fetch a note image with CORS so its size can be checked before caching. */
async function fetchNoteImageForCache(url) {
  const response = await fetch(
    new Request(url.href, { mode: "cors", credentials: "omit", cache: "force-cache" }),
  );
  if (!response || !response.ok || response.status !== 200) return response;
  if (response.type !== "cors" && response.type !== "basic") return response;
  const lengthHeader = Number(response.headers.get("content-length") || 0);
  if (lengthHeader > MAX_NOTE_IMAGE_BYTES) return response;
  const copy = response.clone();
  let bytes = lengthHeader;
  if (!bytes) {
    try {
      bytes = (await copy.blob()).size;
    } catch {
      return response;
    }
  }
  if (bytes > 0 && bytes <= MAX_NOTE_IMAGE_BYTES) {
    await storeNoteImage(url.href, response.clone(), bytes);
  }
  return response;
}

async function cacheNoteImageIfNeeded(url) {
  const cache = await caches.open(NOTE_IMAGE_CACHE);
  if (await cache.match(url.href)) return;
  try {
    const response = await fetchNoteImageForCache(url);
    if (response && !response.ok) {
      // Network errors are retried on the next visit; nothing is stored for them.
    }
  } catch {
    // Best effort: an image that fails to fetch is left for the page fallback.
  }
}

async function cacheFirstNoteImage(request, url) {
  const cache = await caches.open(NOTE_IMAGE_CACHE);
  const cached = await cache.match(url.href);
  if (cached) return cached;
  try {
    return await fetchNoteImageForCache(url);
  } catch {
    const fallback = await cache.match(url.href);
    if (fallback) return fallback;
    throw new Error("Note image not available offline");
  }
}

async function storeShellPage(key, response) {
  const cache = await caches.open(SHELL_CACHE);
  await cache.put(key, response);
}

async function storePage(key, response) {
  const cache = await caches.open(PAGE_CACHE);
  await cache.put(key, response);
  await trimCache(PAGE_CACHE, MAX_PAGES);
}

/* ------------------------------------------------------------------ */
/* Fetch handling                                                      */
/* ------------------------------------------------------------------ */

function offlineFallbackHtml() {
  return (
    '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    "<title>You are offline — Grade Explorer</title>" +
    "<style>body{margin:0;background:#f8fafc;color:#0f172a;font:16px/1.6 system-ui,sans-serif}" +
    "main{max-width:560px;margin:0 auto;padding:64px 20px}h1{font-size:32px;line-height:1.15;margin:0 0 12px}" +
    "p{color:#475569}a{color:#1e40af;font-weight:600;margin-right:16px}a:focus-visible{outline:2px solid #1e40af;outline-offset:2px}</style>" +
    "</head><body><main><h1>You are offline</h1>" +
    "<p>This page needs an internet connection. Pages you opened earlier, such as revision notes, are still saved on this device.</p>" +
    '<p><a href="">Try again</a><a href="/">Home</a><a href="/courses/">Courses</a><a href="/study-tools/">Study tools</a></p>' +
    "</main></body></html>"
  );
}

async function offlineFallback(path) {
  const exact = await caches.match(urlFor(path));
  if (exact) return exact;
  const offline = await caches.match(urlFor("/offline/"));
  if (offline) return offline;
  return new Response(offlineFallbackHtml(), {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
}

async function handleNavigation(request, url) {
  const path = normalizePath(url.pathname);
  try {
    const response = await fetchWithTimeout(request, 4500);
    if (response && response.ok && response.type === "basic") {
      const copy = response.clone();
      if (isNotePage(path)) {
        await storeNotePage(path, copy);
      } else if (path === "/offline/") {
        await storeShellPage(urlFor(path), copy);
      } else {
        await storePage(urlFor(path), copy);
      }
    }
    return response;
  } catch {
    return offlineFallback(path);
  }
}

async function cacheFirstAsset(request) {
  const cache = await caches.open(ASSET_CACHE);
  const cached = (await cache.match(request)) || (await caches.match(request));
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response && response.ok && response.status !== 206 && response.type === "basic") {
      await cache.put(request, response.clone());
      await trimCache(ASSET_CACHE, MAX_ASSETS);
    }
    return response;
  } catch {
    const fallback = await cache.match(request);
    if (fallback) return fallback;
    throw new Error("Asset not available offline");
  }
}

async function precacheShellAssets() {
  try {
    const response = await fetch(new Request(urlFor("/"), { cache: "reload" }));
    if (!response || !response.ok) return;
    const html = await response.text();
    const assetCache = await caches.open(ASSET_CACHE);
    const urls = new Set();
    for (const match of html.matchAll(/(?:src|href)="(\/(?:assets|fonts)\/[^"]+)"/g)) {
      urls.add(urlFor(match[1]));
    }
    await Promise.all(
      [...urls].map(async (assetUrl) => {
        try {
          if (await assetCache.match(assetUrl)) return;
          const assetResponse = await fetch(new Request(assetUrl, { cache: "reload" }));
          if (assetResponse && assetResponse.ok && assetResponse.type === "basic") {
            await assetCache.put(assetUrl, assetResponse);
          }
        } catch {
          // A missing asset must not block installation.
        }
      }),
    );
  } catch {
    // The runtime fetch handler still caches assets as the visitor browses.
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      await Promise.all(
        SHELL_PATHS.map(async (path) => {
          try {
            const response = await fetch(new Request(urlFor(path), { cache: "reload" }));
            if (response && response.ok) await cache.put(urlFor(path), response);
          } catch {
            // A missing optional shell file must not block installation.
          }
        }),
      );
      await precacheShellAssets();
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  const keep = new Set([
    SHELL_CACHE,
    ASSET_CACHE,
    PAGE_CACHE,
    NOTE_CACHE,
    NOTE_IMAGE_CACHE,
    META_CACHE,
  ]);
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("gbe-") && !keep.has(key))
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

/* ------------------------------------------------------------------ */
/* Page-context message: cache the page the visitor just opened       */
/* ------------------------------------------------------------------ */

async function cacheVisitedPage(data) {
  try {
    let pageUrl;
    try {
      pageUrl = new URL(typeof data.url === "string" ? data.url : "", self.location.origin);
    } catch {
      return;
    }
    if (pageUrl.origin !== self.location.origin) return;
    const path = normalizePath(pageUrl.pathname);
    if (isBypassPath(path) || neverCache(path) || path === "/offline/") return;

    // Cache the page document. SPA note-to-note navigation never triggers a
    // navigation fetch, so the page must ask the worker to store the document.
    try {
      const pageResponse = await fetch(
        new Request(urlFor(path), {
          credentials: "same-origin",
          headers: { accept: "text/html" },
        }),
      );
      if (pageResponse && pageResponse.ok && pageResponse.type === "basic") {
        const copy = pageResponse.clone();
        if (isNotePage(path)) {
          await storeNotePage(path, copy);
        } else if (path === "/") {
          await storeShellPage(urlFor(path), copy);
        } else {
          await storePage(urlFor(path), copy);
        }
      }
    } catch {
      // Offline: keep whatever is already cached.
    }

    // Cache the assets this page loaded (entry JS, route chunks, CSS, fonts),
    // including assets that loaded before the worker took control.
    const resources = Array.isArray(data.resources) ? data.resources.slice(0, 80) : [];
    const assetCache = await caches.open(ASSET_CACHE);
    for (const raw of resources) {
      try {
        const assetUrl = new URL(String(raw), self.location.origin);
        if (assetUrl.origin !== self.location.origin) continue;
        if (isBypassPath(assetUrl.pathname) || neverCache(assetUrl.pathname)) continue;
        const isAsset =
          assetUrl.pathname.startsWith("/assets/") ||
          assetUrl.pathname.startsWith("/fonts/") ||
          /\.(?:css|js|mjs|woff2?|png|svg|ico)$/i.test(assetUrl.pathname);
        if (!isAsset) continue;
        if (await assetCache.match(assetUrl.href)) continue;
        const assetResponse = await fetch(
          new Request(assetUrl.href, { credentials: "same-origin" }),
        );
        if (
          assetResponse &&
          assetResponse.ok &&
          assetResponse.status !== 206 &&
          assetResponse.type === "basic"
        ) {
          await assetCache.put(assetUrl.href, assetResponse);
        }
      } catch {
        // Skip individual assets that fail to fetch.
      }
    }
    await trimCache(ASSET_CACHE, MAX_ASSETS);

    // Cache this note's images (including lazy ones from the DOM), capped by
    // count, per-file size and total bytes in storeNoteImage.
    const images = Array.isArray(data.images) ? data.images.slice(0, 80) : [];
    for (const raw of images) {
      try {
        const imageUrl = new URL(String(raw), self.location.origin);
        if (!isNoteImageUrl(imageUrl)) continue;
        await cacheNoteImageIfNeeded(imageUrl);
      } catch {
        // Skip individual images that fail to fetch.
      }
    }
  } catch {
    // Caching is best-effort; never surface errors to the page.
  }
}

let visitChain = Promise.resolve();

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "CACHE_PAGE") return;
  // Run page visits in arrival order so the note history reflects the order
  // the visitor opened pages, even when two saves overlap.
  const work = visitChain.then(() => cacheVisitedPage(data));
  visitChain = work.catch(() => undefined);
  if (typeof event.waitUntil === "function") event.waitUntil(work);
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }
  if (isNoteImageUrl(url)) {
    event.respondWith(cacheFirstNoteImage(request, url));
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (neverCache(url.pathname)) return;

  if (request.mode === "navigate" || request.destination === "document") {
    if (isBypassPath(url.pathname)) return;
    event.respondWith(handleNavigation(request, url));
    return;
  }

  if (isBypassPath(url.pathname)) return;
  if (
    ASSET_DESTINATIONS.has(request.destination) ||
    url.pathname === "/manifest.webmanifest" ||
    url.pathname.startsWith("/assets/") ||
    url.pathname.startsWith("/fonts/")
  ) {
    event.respondWith(cacheFirstAsset(request));
  }
});
