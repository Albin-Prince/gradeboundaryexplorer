import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { UserMenu } from "@/components/UserMenu";
import { AppSidebar } from "@/components/AppSidebar";
import { SiteFooter } from "@/components/SiteFooter";
import { VisitTracker } from "@/components/VisitTracker";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Grade Explorer" },
      {
        name: "description",
        content:
          "Grade Explorer is a web application that visualizes grade boundaries for educational assessments.",
      },
      { name: "author", content: "Grade Explorer" },
      { property: "og:title", content: "Grade Explorer" },
      {
        property: "og:description",
        content:
          "Grade Explorer is a web application that visualizes grade boundaries for educational assessments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Grade Explorer" },
      {
        name: "twitter:description",
        content:
          "Grade Explorer is a web application that visualizes grade boundaries for educational assessments.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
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
  useEffect(() => setMounted(true), []);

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
  const [collapsed, setCollapsed] = useState(false);

  // Note: session sync to an HttpOnly cookie must be handled server-side
  // (e.g. in a middleware or edge function). Writing auth tokens from client
  // JS cannot set HttpOnly, so we rely on Supabase's own client persistence
  // and on the request Authorization header carried by server functions.

  const chromeless = pathname === "/auth" || pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster richColors position="top-right" />
      <VisitTracker />
      <UserMenu />
      {chromeless ? (
        <Outlet />
      ) : (
        <div className="flex min-h-screen w-full bg-[var(--bg)] text-[var(--text-main)]">
          <AppSidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
          <div className="flex min-h-screen flex-1 flex-col">
            <main className="flex-1">
              <Outlet />
            </main>
            <SiteFooter />
          </div>
        </div>
      )}
    </QueryClientProvider>
  );
}
