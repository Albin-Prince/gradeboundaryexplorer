import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Loader2, Minus, Plus } from "lucide-react";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from "pdfjs-dist";

import { recallPosition, rememberPosition } from "@/lib/viewer-memory";

const PAD = 12;
const GAP = 12;
const ZOOM_STEP = 0.2;
const LOAD_TIMEOUT_MS = 30_000;
const LOAD_ERROR = "This document could not be loaded here.";
const OFFLINE_ERROR = "This file is not online from the board yet.";

const proxyUrl = (src: string) => `/api/paper?src=${encodeURIComponent(src)}`;

/**
 * Renders a board PDF ourselves (the boards send no CORS headers, so the file
 * comes through /api/paper) which is what lets the reader remember the exact
 * page it was left on for every question paper, mark scheme and examiner report.
 */
export function PdfPane({ src }: { src: string }) {
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pageSize, setPageSize] = useState({ w: 0, h: 0 });
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [page, setPage] = useState(1);
  const [visible, setVisible] = useState({ from: 1, to: 3 });
  const [attempt, setAttempt] = useState(0);

  const scroller = useRef<HTMLDivElement | null>(null);
  const restored = useRef(false);
  const saveTimer = useRef<number | null>(null);
  const anchor = useRef<number | null>(null);
  const latest = useRef({ page: 1, offset: 0 });
  const loadedRef = useRef(false);

  const numPages: number = pdf?.numPages ?? 0;
  const fitScale = width > 0 && pageSize.w > 0 ? (width - PAD * 2) / pageSize.w : 1;
  const scale = Math.max(0.2, fitScale * zoom);
  const pageW = Math.round(pageSize.w * scale);
  const pageH = Math.round(pageSize.h * scale);
  const stride = pageH + GAP;

  useEffect(() => {
    let cancelled = false;
    let controller: AbortController | null = null;
    let loadingTask: PDFDocumentLoadingTask | null = null;
    let doc: PDFDocumentProxy | null = null;
    loadedRef.current = false;
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    latest.current = { page: 1, offset: 0 };
    setPdf(null);
    setError(null);
    setPage(1);
    setZoom(1);
    restored.current = false;

    (async () => {
      try {
        const pdfjs: typeof import("pdfjs-dist") = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;
        // Fetch one full response so /api/paper can cache the complete PDF at
        // the Cloudflare edge and the browser can reuse it for seven days,
        // instead of issuing many uncached Range requests per document.
        controller = new AbortController();
        const timer = window.setTimeout(() => controller?.abort(), LOAD_TIMEOUT_MS);
        let response: Response;
        try {
          response = await fetch(proxyUrl(src), { signal: controller.signal });
        } catch {
          if (cancelled) return;
          setError(
            controller.signal.aborted
              ? "The board's server took too long to respond. Try again in a moment."
              : LOAD_ERROR,
          );
          return;
        } finally {
          window.clearTimeout(timer);
        }
        if (cancelled) return;
        if (!response.ok) {
          // A missing file always gets the plain "not online" message, never
          // the proxy's internal wording.
          let message = response.status === 404 ? OFFLINE_ERROR : LOAD_ERROR;
          if (response.status !== 404) {
            try {
              const type = response.headers.get("content-type") ?? "";
              if (type.toLowerCase().includes("json")) {
                const data = (await response.json()) as { error?: unknown };
                if (typeof data?.error === "string" && data.error.trim().length > 0) {
                  message = data.error;
                }
              }
            } catch {
              // Keep the status-based message when the body is not readable JSON.
            }
          }
          if (!cancelled) setError(message);
          return;
        }
        const data = new Uint8Array(await response.arrayBuffer());
        if (cancelled) return;
        loadingTask = pdfjs.getDocument({ data });
        doc = await loadingTask.promise;
        if (cancelled) return;
        const first = await doc.getPage(1);
        const viewport = first.getViewport({ scale: 1 });
        if (cancelled) return;
        setPageSize({ w: viewport.width, h: viewport.height });
        loadedRef.current = true;
        setPdf(doc);
      } catch {
        if (!cancelled) setError(LOAD_ERROR);
      }
    })();

    return () => {
      cancelled = true;
      try {
        controller?.abort();
      } catch {
        // already torn down
      }
      try {
        const task = loadingTask;
        if (task) void task.destroy().catch(() => {});
      } catch {
        // already torn down
      }
    };
  }, [src, attempt]);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const measure = () => {
      setWidth(el.clientWidth);
      setHeight(el.clientHeight);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const updateFromScroll = useCallback(() => {
    const el = scroller.current;
    if (!restored.current || !el || !numPages || !stride) return;
    const raw = (el.scrollTop - PAD) / stride;
    const next = Math.min(Math.max(1, Math.floor(raw) + 1), numPages);
    const offset = Math.min(1, Math.max(0, raw - (next - 1)));
    latest.current = { page: next, offset };
    setPage((current) => (current === next ? current : next));
    setVisible((current) => {
      const from = Math.max(1, next - 1);
      const to = Math.min(numPages, next + 2);
      return current.from === from && current.to === to ? current : { from, to };
    });
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => rememberPosition(src, next, offset), 500);
  }, [numPages, stride, src]);

  // Start on a whole page, then reopen on the page (and fraction of that page)
  // this document was left on.
  useEffect(() => {
    if (!pdf || !width || !height || !pageSize.w || restored.current) return;
    restored.current = true;
    const widthFit = (width - PAD * 2) / pageSize.w;
    const heightFit = (height - PAD * 2) / pageSize.h;
    const initialZoom = Math.min(1, Math.max(0.5, heightFit / widthFit));
    setZoom(initialZoom);

    const saved = recallPosition(src);
    const target = Math.min(Math.max(1, saved?.page ?? 1), numPages);
    const offset = saved?.offset ?? 0;
    const openedPageH = pageSize.h * widthFit * initialZoom;
    const el = scroller.current;
    if (el) el.scrollTop = PAD + (target - 1) * (openedPageH + GAP) + offset * openedPageH;
    latest.current = { page: target, offset };
    setPage(target);
    setVisible({
      from: Math.max(1, target - 1),
      to: Math.min(numPages, target + 2),
    });
  }, [pdf, width, height, pageSize, numPages, src]);

  useEffect(() => {
    if (anchor.current == null) return;
    const target = anchor.current;
    anchor.current = null;
    const el = scroller.current;
    if (el) el.scrollTop = PAD + (target - 1) * stride;
  }, [stride]);

  useEffect(
    () => () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
      if (loadedRef.current) rememberPosition(src, latest.current.page, latest.current.offset);
    },
    [src],
  );

  const jumpTo = (next: number) => {
    const el = scroller.current;
    if (!el || !numPages) return;
    const target = Math.min(Math.max(1, next), numPages);
    el.scrollTop = PAD + (target - 1) * stride;
    setPage(target);
  };

  const changeZoom = (delta: number) => {
    anchor.current = page;
    setZoom((current) => Math.min(3, Math.max(0.6, Math.round((current + delta) * 100) / 100)));
  };

  return (
    <div className="flex h-full min-h-0 w-full min-w-0 flex-col bg-[#34383e]">
      {/* On phones every control is a 44px tap target and the row can scroll
          sideways if a device is narrower still. Desktop keeps the compact row. */}
      <div className="flex min-h-12 shrink-0 items-center gap-0.5 overflow-x-auto border-b border-border bg-card px-1.5 text-xs sm:h-10 sm:min-h-0 sm:gap-1 sm:overflow-visible sm:px-2">
        <button
          type="button"
          onClick={() => jumpTo(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40 sm:h-7 sm:w-7"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <input
          key={page}
          defaultValue={page}
          inputMode="numeric"
          aria-label="Page number"
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            jumpTo(Number(event.currentTarget.value));
            event.currentTarget.blur();
          }}
          onBlur={(event) => jumpTo(Number(event.currentTarget.value))}
          className="h-11 w-11 shrink-0 rounded-md border border-border bg-background text-center font-semibold tabular-nums outline-none focus:border-primary sm:h-7 sm:w-10"
        />
        <span className="shrink-0 tabular-nums text-muted-foreground">/ {numPages || "–"}</span>
        <button
          type="button"
          onClick={() => jumpTo(page + 1)}
          disabled={!numPages || page >= numPages}
          aria-label="Next page"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40 sm:h-7 sm:w-7"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <span className="mx-0.5 h-4 w-px shrink-0 bg-border sm:mx-1" aria-hidden="true" />

        <button
          type="button"
          onClick={() => changeZoom(-ZOOM_STEP)}
          aria-label="Zoom out"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:h-7 sm:w-7"
        >
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => changeZoom(ZOOM_STEP)}
          aria-label="Zoom in"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:h-7 sm:w-7"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => {
            anchor.current = page;
            setZoom(1);
          }}
          title="Fit to width"
          aria-label="Fit to width"
          className="ml-0.5 inline-flex min-h-11 shrink-0 items-center rounded-md px-2 font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:min-h-0 sm:py-1"
        >
          {Math.round(scale * 100)}%
        </button>

        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto hidden items-center gap-1 rounded-md px-2 py-1 font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:flex"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          Original
        </a>
      </div>

      <div
        ref={scroller}
        onScroll={updateFromScroll}
        className="relative min-h-0 w-full flex-1 overflow-auto overscroll-contain"
      >
        {!pdf && !error && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 grid place-items-center gap-2 text-sm text-white/70"
          >
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Loading document…
            </span>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 grid place-items-center p-6">
            <div
              role="alert"
              className="max-w-sm rounded-xl bg-card p-5 text-center shadow-lg"
            >
              <p className="text-sm font-semibold">{error}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {error === OFFLINE_ERROR
                  ? "The board has not published this file, or has removed it. Try again later."
                  : "Try again, or open the file directly on the board's own site."}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setAttempt((value) => value + 1)}
                  className="pressable btn btn-primary btn-sm min-h-11 sm:min-h-0"
                >
                  Retry
                </button>
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm min-h-11 sm:min-h-0"
                >
                  Open in new tab
                </a>
              </div>
            </div>
          </div>
        )}

        {pdf && (
          <div className="mx-auto min-w-0 py-3" style={{ width: pageW }}>
            {Array.from({ length: numPages }, (_, index) => {
              const number = index + 1;
              const inRange = number >= visible.from && number <= visible.to;
              return (
                <div
                  key={number}
                  className="relative mb-3 overflow-hidden bg-white shadow-[0_2px_12px_rgba(0,0,0,0.35)]"
                  style={{ width: pageW, height: pageH }}
                >
                  {inRange ? (
                    <PageCanvas pdf={pdf} pageNumber={number} scale={scale} />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-xs text-slate-400">
                      {number}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function PageCanvas({
  pdf,
  pageNumber,
  scale,
}: {
  pdf: PDFDocumentProxy;
  pageNumber: number;
  scale: number;
}) {
  const canvas = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let task: RenderTask | null = null;

    (async () => {
      const page = await pdf.getPage(pageNumber);
      if (cancelled) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: scale * dpr });
      const element = canvas.current;
      if (!element) return;
      element.width = Math.floor(viewport.width);
      element.height = Math.floor(viewport.height);
      const context = element.getContext("2d", { alpha: false });
      if (!context) return;
      task = page.render({ canvasContext: context, viewport, canvas: element });
      try {
        await task.promise;
      } catch {
        // cancelled while scrolling
      }
    })();

    return () => {
      cancelled = true;
      try {
        task?.cancel();
      } catch {
        // render already finished
      }
    };
  }, [pdf, pageNumber, scale]);

  return <canvas ref={canvas} className="block h-full w-full" aria-label={`Page ${pageNumber}`} />;
}
