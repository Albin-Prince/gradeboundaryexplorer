import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { isViewablePdf } from "@/lib/papers";

/**
 * Opens an allow-listed board PDF in the in-site viewer and returns to the
 * current page from the viewer's Back button. Non-PDF URLs stay external links.
 */
export function ViewerPdfLink({
  url,
  label,
  backPath,
  className,
  children,
  ariaLabel,
}: {
  url: string;
  label: string;
  backPath?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  if (!isViewablePdf(url)) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      to="/viewer/"
      search={{
        src: url,
        title: label.slice(0, 180),
        back: backPath ?? pathname,
      }}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
