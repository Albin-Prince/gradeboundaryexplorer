import { canonicalUrl, DEFAULT_OG_IMAGE, SITE_NAME } from "./site";

type PageHeadOptions = {
  title: string;
  description: string;
  path: string;
  /** Private or transient pages are kept out of search indexes. */
  noindex?: boolean;
  ogType?: "website" | "article";
};

/**
 * Complete head metadata for a page. Supplying every tag on each route keeps
 * canonical, Open Graph and Twitter tags intact during client-side navigation
 * instead of letting the router clear tags the previous route owned.
 */
export function pageHead({
  title,
  description,
  path,
  noindex = false,
  ogType = "website",
}: PageHeadOptions) {
  const url = canonicalUrl(path);
  const imageAlt = "Grade Explorer — know the mark, know the grade";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
