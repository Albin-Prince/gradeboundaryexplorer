import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { getPagePublic } from "@/lib/pages.functions";
import { useSession } from "@/hooks/useSession";
import { acceptTerms, getTermsStatus } from "@/lib/terms.functions";
import { hasLocalTermsAcceptance, takeTermsNext, TERMS_KEY, TERMS_VERSION } from "@/lib/terms";
import { breadcrumbJsonLd, clipText, pageHead } from "@/lib/seo";
import { useState, useRef, useEffect, type ReactNode } from "react";

type PageFile = {
  id: string;
  name: string;
  mime: string;
  storage_path: string;
  is_image: boolean;
  url?: string;
};

type PageData = {
  id?: string;
  slug: string;
  title: string;
  text: string;
  files?: PageFile[];
};

const KNOWN_PAGE_META: Record<string, { title: string; description: string }> = {
  "terms-and-privacy": {
    title: "Terms and privacy",
    description: "Read the Grade Explorer terms of use and privacy policy.",
  },
  "report-a-bug-feedback": {
    title: "Report a bug or send feedback",
    description: "Report a bug, suggest a correction or send feedback about Grade Explorer.",
  },
};

export const Route = createFileRoute("/p/$slug")({
  head: ({ params }) => {
    const slug = /^[a-z0-9-]+$/.test(params.slug) ? params.slug : "page";
    const meta = KNOWN_PAGE_META[slug] ?? {
      title: "Information and policies",
      description: "Read information, guidance and policies from Grade Explorer.",
    };
    return pageHead({
      ...meta,
      path: `/p/${slug}`,
      ogType: "article",
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: meta.title, path: `/p/${slug}` },
      ]),
    });
  },
  component: PageView,
});

function errorText(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }
  return "";
}

function isNotFoundError(error: unknown): boolean {
  return /(^|\b)not found\b/i.test(errorText(error));
}

function setMetaContent(selector: string, content: string): () => void {
  const node = document.head.querySelector<HTMLMetaElement>(selector);
  if (!node) return () => undefined;
  const previous = node.getAttribute("content");
  node.setAttribute("content", content);
  return () => {
    if (previous == null) node.removeAttribute("content");
    else node.setAttribute("content", previous);
  };
}

/** Plain-text body with safe http(s) URLs turned into clickable links. */
function LinkedText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = /https?:\/\/[^\s<>"'`]+/gi;
  let last = 0;
  let match: RegExpExecArray | null;
  let index = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    let url = match[0];
    let trailing = "";
    const punctuation = /[.,;:!?]+$/.exec(url);
    if (punctuation) {
      trailing = punctuation[0];
      url = url.slice(0, -trailing.length);
    }
    while (url.endsWith(")") && (url.match(/\(/g)?.length ?? 0) < (url.match(/\)/g)?.length ?? 0)) {
      trailing = `)${trailing}`;
      url = url.slice(0, -1);
    }
    let safe = false;
    try {
      const parsed = new URL(url);
      safe = parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      safe = false;
    }
    if (safe) {
      nodes.push(
        <a
          key={`link-${index}`}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="break-words font-medium text-primary underline underline-offset-2"
        >
          {url}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>,
      );
      if (trailing) nodes.push(trailing);
    } else {
      nodes.push(match[0]);
    }
    last = match.index + match[0].length;
    index += 1;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}
const DETAILED_TERMS = `Terms of Service and Privacy Policy for Grade Boundary Explorer
Last Updated: November 2026

Welcome to Grade Boundary Explorer ("the App"). By logging in, signing up, or utilizing this website, you agree to comply with and be bound by the following Terms of Service and Privacy Policy. If you do not agree, please do not use the service.

Grade Boundary Explorer has recently migrated its hosting and database architecture to Cloudflare Pages and a dedicated Supabase cloud database instance to ensure maximum performance, low-latency globally, and robust security for all user data.

1. Purpose of the Service
Grade Boundary Explorer is an educational analysis tool designed to help students, parents, and educators analyze and track public educational grade boundaries (AQA, Pearson Edexcel and OCR). The predictor, mock scoring tracker, and grade visualization features are for educational estimation and planning purposes only.

2. Accuracy and Nature of Data
- Reference Only: While we strive to source all grade boundaries and past paper links directly from official exam board publications (covering published GCSE series from 2017 and A-Level series from 2019), all data is provided "as is" for informational and reference purposes.
- No Endorsement or Affiliation: Grade Boundary Explorer is an independent educational initiative. It is not affiliated with, endorsed by, or associated with AQA, Pearson Education, OCR, or any other school examination boards. All exam board logos, names, and past paper files are the intellectual property of their respective owners.
- No Academic Guarantees: Exam grade boundaries fluctuate every year based on cohort performance and national standards. Predictions or mock computations generated by the App are mathematical estimations and do not guarantee final official academic grades or exam results.

3. Privacy Policy & Information We Collect
We are committed to protecting your privacy and security. We only collect the minimal personal data necessary to securely run the App's personalized features:
- Authentication Data: When you sign up or log in (via Supabase Auth using email/password or Google Sign-In), we store your email address and basic profile attributes to securely manage your session.
- Saved Application Data: To power personalized features like "My progress" and the "Grade calculator," we securely store your mock exam scores, subject selections, cohort year, and pinned subjects.
- Technical Usage Logs: We may collect basic, anonymous system logs (such as page visit events) to monitor system health, database load, and prevent malicious access.
- No Data Selling or Sharing: We never sell, trade, rent, or monetize your personal information or mock exam records. We do not use third-party marketing or tracking pixels.
- Dedicated Infrastructure: All of your saved data is securely hosted in our dedicated relational cloud database on Supabase, guarded by Row-Level Security (RLS) policies.

4. Data Retention, Rights, and GDPR Compliance
Since Grade Boundary Explorer primarily serves students of UK and European curricula, we fully adhere to the General Data Protection Regulation (GDPR) and the UK Data Protection Act (DPA):
- Data Deletion: You have the complete right to request the deletion of your account and all associated mock exam data at any time.
- Data Portability & Access: You have the right to request a copy of your personal data.
- Requesting Removal: If you wish to delete your account or exercise your data rights, please contact the site administrator or use the support contact options on the platform.

5. Cookies and Web Storage
- Essential Storage Only: We use essential web storage (such as browser LocalStorage) and security cookies strictly to keep you securely signed in, authenticate API requests to Supabase, and remember that you have accepted these Terms. We do not use non-essential or marketing cookies.

6. Prohibited Conduct and System Integrity
You agree not to:
- Use automated scripts, spiders, or scrapers to extract bulk database records.
- Attempt to exploit, disrupt, or bypass administrative route rules, backend Server Functions, API endpoints, or database tables.
- Attempt unauthorized access to admin views or use system vulnerabilities for malicious intents.

7. Limitation of Liability
The creators, developers, and administrators of Grade Boundary Explorer shall not be held liable for any decisions made, or academic outcomes achieved, based on the information, estimations, or predictions provided by this App. Academic choices should always be verified with official school advisors and exam boards.

8. Changes to These Terms
We reserve the right to revise or update this document at any time as our features and system architecture evolve. Your continued use of Grade Boundary Explorer after changes are published constitutes your acceptance of the updated Terms and Privacy Policy.`;

function PageView() {
  const { slug } = Route.useParams();
  const getFn = useServerFn(getPagePublic);
  const page = useQuery({
    queryKey: ["page", slug],
    queryFn: () => getFn({ data: { slug } }),
    retry: false,
  });

  const isTermsPage = slug === "terms-and-privacy";
  const loadedPage = page.data as unknown as PageData | null | undefined;
  const pageTitle = loadedPage?.title;
  const pageDescription = clipText(loadedPage?.text, 155);
  const pageLoadFailed = page.isError && !isNotFoundError(page.error) && !isTermsPage;
  const pageMissing = !page.isLoading && !loadedPage && !isTermsPage && !pageLoadFailed;

  useEffect(() => {
    if (!pageTitle) return;
    const previousTitle = document.title;
    const finalTitle = clipText(`${pageTitle} — Grade Explorer`, 60);
    document.title = finalTitle;
    const restoreDescription = pageDescription
      ? setMetaContent('meta[name="description"]', pageDescription)
      : () => undefined;
    const restoreOgTitle = setMetaContent('meta[property="og:title"]', finalTitle);
    const restoreOgDescription = pageDescription
      ? setMetaContent('meta[property="og:description"]', pageDescription)
      : () => undefined;
    return () => {
      document.title = previousTitle;
      restoreDescription();
      restoreOgTitle();
      restoreOgDescription();
    };
  }, [pageTitle, pageDescription]);

  useEffect(() => {
    if (!pageMissing) return;
    const previousTitle = document.title;
    document.title = "Page not found — Grade Explorer";
    const robots = document.createElement("meta");
    robots.setAttribute("name", "robots");
    robots.setAttribute("content", "noindex");
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, [pageMissing]);
  const [scrolledToBottom, setScrolledToBottom] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [nextPath, setNextPath] = useState("/study-tools/mock-tracker/");
  const contentRef = useRef<HTMLDivElement>(null);
  const session = useSession();
  const getStatus = useServerFn(getTermsStatus);
  const saveAcceptance = useServerFn(acceptTerms);

  useEffect(() => {
    if (!isTermsPage) return;
    const savedNext = takeTermsNext();
    if (savedNext) setNextPath(savedNext);
    else if (session === null) setNextPath("/");
  }, [isTermsPage, session]);

  useEffect(() => {
    if (!isTermsPage || session === undefined) return;
    let alive = true;
    if (!session) {
      setAccepted(hasLocalTermsAcceptance());
      return;
    }
    void getStatus()
      .then((status) => {
        if (!alive) return;
        if (status.accepted) {
          localStorage.setItem(TERMS_KEY, TERMS_VERSION);
          setAccepted(true);
        } else {
          setAccepted(false);
        }
      })
      .catch(() => {
        // The database record is authoritative for a signed-in account; never
        // fall back to the anonymous browser cache here.
        if (alive) {
          setAccepted(false);
          setSaveError("We could not check your saved acceptance. Try accepting again.");
        }
      });
    return () => {
      alive = false;
    };
  }, [getStatus, isTermsPage, session]);
  function handleScroll() {
    const el = contentRef.current;
    if (el && el.scrollHeight - el.scrollTop - el.clientHeight < 5) setScrolledToBottom(true);
  }
  async function handleAccept() {
    if (!scrolledToBottom || saving) return;
    if (session === undefined) {
      setSaveError("Still checking your session. Try again in a moment.");
      return;
    }
    setSaving(true);
    setSaveError("");
    try {
      if (session) await saveAcceptance();
      localStorage.setItem(TERMS_KEY, TERMS_VERSION);
      setAccepted(true);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "We could not save your acceptance. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  }

  if (page.isLoading)
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-muted-foreground">
        Loading page…
      </div>
    );

  let p = loadedPage;

  // Fall back to the embedded terms text if the database row is missing so a
  // user can always accept the terms and continue (otherwise they are stuck in
  // a redirect loop from the authenticated layout).
  if (!p && isTermsPage) {
    p = { title: "Terms & Conditions", slug: "terms-and-privacy", text: DETAILED_TERMS, files: [] };
  }

  if (!p && pageLoadFailed) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="max-w-md text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Could not load
          </p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight">
            This page could not be loaded
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Check your connection and try again in a moment.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => void page.refetch()}
              disabled={page.isFetching}
              className="btn btn-primary"
            >
              {page.isFetching ? "Trying again…" : "Try again"}
            </button>
            <Link to="/" className="btn btn-outline">
              Back to Grade Explorer
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!p) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">404</p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight">Page not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This page may have moved or been removed.
          </p>
          <Link to="/" className="btn btn-primary mt-5">
            Back to Grade Explorer
          </Link>
        </div>
      </div>
    );
  }

  const pageText = p.text;
  const files = p.files ?? [];
  const imageFiles = files.filter((f) => f.is_image);
  const downloadFiles = files.filter((f) => !f.is_image);
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-12 sm:px-6">
      <p className="eyebrow">{isTermsPage ? "Policy" : "About Grade Explorer"}</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h1>

      {isTermsPage && !accepted ? (
        <div className="mt-8 space-y-4">
          <div
            ref={contentRef}
            onScroll={handleScroll}
            tabIndex={0}
            role="region"
            aria-label={`${p.title} text`}
            className="card-panel max-h-[55vh] overflow-y-auto whitespace-pre-wrap p-6 text-[14.5px] leading-7 text-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            {pageText}
          </div>
          <div className="card-panel p-5">
            {!scrolledToBottom ? (
              <p
                role="status"
                className="mb-3 text-sm font-medium text-amber-700 dark:text-amber-300"
              >
                Scroll to the bottom of the terms to continue.
              </p>
            ) : (
              <p className="mb-3 text-sm text-muted-foreground">
                You've read the terms. Accept them to continue.
              </p>
            )}
            {saveError ? (
              <p role="alert" className="mb-3 text-sm font-medium text-red-600 dark:text-red-400">
                {saveError}
              </p>
            ) : null}
            <button
              type="button"
              onClick={handleAccept}
              disabled={!scrolledToBottom || saving}
              className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "I have read and accept the terms"}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          {pageText ? (
            <div className="whitespace-pre-wrap text-[15px] leading-7 text-foreground/90">
              <LinkedText text={pageText} />
            </div>
          ) : null}
          {isTermsPage && accepted ? (
            <div className="mt-6 rounded-lg border border-green-500/40 bg-green-500/10 p-4 text-sm text-foreground">
              You've accepted the terms.{" "}
              <a
                href={nextPath}
                className="font-semibold text-primary underline underline-offset-4"
              >
                Continue to the site →
              </a>
            </div>
          ) : null}
        </div>
      )}

      {imageFiles.length > 0 ? (
        <section aria-label="Page images" className="mt-10 grid gap-4 md:grid-cols-2">
          {imageFiles.map((f) => (
            <img
              key={f.id}
              src={f.url}
              alt={f.name?.trim() ? `${p.title}: ${f.name}` : p.title}
              className="w-full rounded-xl border border-border bg-card"
            />
          ))}
        </section>
      ) : null}

      {downloadFiles.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-lg font-semibold">Downloads</h2>
          <ul className="mt-3 space-y-2">
            {downloadFiles.map((f) => (
              <li key={f.id}>
                <a
                  href={f.url}
                  download={f.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary/40"
                >
                  Download {f.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
