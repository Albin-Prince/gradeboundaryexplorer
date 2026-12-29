import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouterState,
  HeadContent,
} from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { VisitTracker } from "@/components/VisitTracker";
import { OfflineBanner } from "@/components/OfflineBanner";
import { PwaCacheReporter } from "@/components/PwaCacheReporter";
import { useRemoveBootSplash } from "@/lib/boot";
import { DEFAULT_OG_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// The onboarding dialog brings in Radix Dialog and the full form. It is only
// shown after the first visit, so load it as a separate chunk after the shell.
const OnboardingDialog = lazy(() =>
  import("@/components/OnboardingDialog").then((module) => ({
    default: module.OnboardingDialog,
  })),
);

// Sonner is only used by the admin screens; public pages do not need it.
const Toaster = lazy(() => import("@/components/LazyToaster"));

// Keep the onboarding chunk off the first-paint critical path. It loads on the
// first tap/key press, or after 3.5 seconds, whichever comes first.
function DeferredOnboarding() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setReady(true);
    };
    const timer = window.setTimeout(enable, 3500);
    window.addEventListener("pointerdown", enable);
    window.addEventListener("keydown", enable);
    window.addEventListener("touchstart", enable);
    window.addEventListener("wheel", enable, { passive: true });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("keydown", enable);
      window.removeEventListener("touchstart", enable);
      window.removeEventListener("wheel", enable);
    };
  }, [ready]);

  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <OnboardingDialog />
    </Suspense>
  );
}

function NotFoundComponent() {
  useRemoveBootSplash();
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12 text-foreground outline-none"
    >
      <div className="w-full max-w-lg rounded-xl border border-border bg-card p-8 text-center shadow-sm">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#1e3a8a]">404</p>
        <h1 className="mt-3 font-serif-display text-3xl font-semibold tracking-tight text-foreground">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          The page you are looking for does not exist or has been moved. Try one of these links
          instead.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <a
            href="/"
            className="pressable inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </a>
          <a
            href="/courses/"
            className="pressable inline-flex min-h-11 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Courses
          </a>
          <a
            href="/study-tools/"
            className="pressable inline-flex min-h-11 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Study tools
          </a>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error }: ErrorComponentProps) {
  useRemoveBootSplash();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12 text-foreground outline-none"
    >
      <div
        role="alert"
        className="w-full max-w-lg rounded-xl border border-border bg-card p-8 text-center shadow-sm"
      >
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#b91c1c]">Error</p>
        <h1 className="mt-3 font-serif-display text-3xl font-semibold tracking-tight text-foreground">
          Something broke
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
          Something broke on this page. Reload to try again. Your saved data on this device is not
          affected.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            autoFocus
            onClick={() => window.location.reload()}
            className="pressable inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Reload
          </button>
          <a
            href="/"
            className="pressable inline-flex min-h-11 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SITE_NAME },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: SITE_NAME },
      { name: "theme-color", content: "#0f172a" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: SITE_NAME },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Grade Explorer — know the mark, know the grade" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_NAME },
      { name: "twitter:description", content: SITE_DESCRIPTION },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// This app is client-rendered into <div id="root">, so the document already
// exists: rendering <html>/<head>/<body> here would nest a second document
// inside the body, which crashed the renderer as soon as a controlled input
// updated. The shell therefore only portals the route-managed head tags into
// the real <head> and leaves the document alone.
function RootShell({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useRemoveBootSplash();
  useEffect(() => setMounted(true), []);

  // Static pages carry pre-rendered meta, canonical and JSON-LD tags. Once
  // HeadContent has rendered the route-managed equivalents, remove the static
  // copies so the hydrated document has one set of head tags.
  useEffect(() => {
    if (!mounted) return;
    for (const node of Array.from(document.querySelectorAll("[data-static-head]"))) {
      node.remove();
    }
  }, [mounted]);

  return (
    <>
      {mounted ? createPortal(<HeadContent />, document.head) : null}
      {children}
    </>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Presence is only shown on the admin dashboard, so only that page opens the
  // single shared realtime channel. Public pages do not connect to Realtime.

  // Note: session sync to an HttpOnly cookie must be handled server-side
  // (e.g. in a middleware or edge function). Writing auth tokens from client
  // JS cannot set HttpOnly, so we rely on Supabase's own client persistence
  // and on the request Authorization header carried by server functions.

  const chromeless =
    pathname === "/auth" ||
    pathname === "/auth/" ||
    pathname.startsWith("/admin") ||
    pathname === "/viewer" ||
    pathname === "/viewer/";

  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  return (
    <QueryClientProvider client={queryClient}>
      {isAdmin ? (
        <Suspense fallback={null}>
          <Toaster />
        </Suspense>
      ) : null}
      <VisitTracker />
      <PwaCacheReporter />
      {chromeless ? (
        <Outlet />
      ) : (
        <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-[#0f172a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-[#93c5fd]"
          >
            Skip to main content
          </a>
          <OfflineBanner />
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <Outlet />
          </main>
          <SiteFooter />
          <DeferredOnboarding />
        </div>
      )}
    </QueryClientProvider>
  );
}
