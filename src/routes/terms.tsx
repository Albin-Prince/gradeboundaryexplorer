import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms & Conditions — Grade Explorer" }] }),
  component: TermsPage,
});

const TERMS_KEY = "gradeexplorer_terms_accepted";

function TermsPage() {
  const navigate = useNavigate();
  const [scrolledToBottom, setScrolledToBottom] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Skip if already accepted in this browser
  useEffect(() => {
    if (localStorage.getItem(TERMS_KEY)) {
      navigate({ to: "/mocks" });
      return;
    }
    // Must be signed in to see terms
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) navigate({ to: "/auth" });
    });
  }, [navigate]);

  function handleScroll() {
    const el = contentRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 5;
    if (atBottom) setScrolledToBottom(true);
  }

  function handleAccept() {
    if (!scrolledToBottom) return;
    localStorage.setItem(TERMS_KEY, new Date().toISOString());
    navigate({ to: "/mocks" });
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col bg-[var(--bg)] p-6 text-[var(--text-main)]">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">Terms & Conditions</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Please read through these terms carefully before using the platform.
        </p>
      </div>

      <div
        ref={contentRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-6 leading-relaxed"
        style={{ maxHeight: "60vh" }}
      >
        <h2 className="mb-3 text-lg font-semibold">1. Acceptance of Terms</h2>
        <p className="mb-4 text-sm">
          By creating an account and using this platform, you agree to be bound by these Terms & Conditions.
          If you do not agree, do not use the service.
        </p>

        <h2 className="mb-3 text-lg font-semibold">2. Description of Service</h2>
        <p className="mb-4 text-sm">
          This website provides educational resources including grade boundary data, revision notes,
          past papers, and mock exam tracking tools for UK secondary school students. All content is
          provided for personal, non-commercial educational use only.
        </p>

        <h2 className="mb-3 text-lg font-semibold">3. User Accounts</h2>
        <p className="mb-4 text-sm">
          You are responsible for maintaining the confidentiality of your account credentials and
          for all activities that occur under your account. You must notify us immediately of any
          unauthorised use of your account.
        </p>

        <h2 className="mb-3 text-lg font-semibold">4. Acceptable Use</h2>
        <p className="mb-4 text-sm">You agree not to:</p>
        <ul className="mb-4 ml-6 list-disc text-sm">
          <li>Use the service for any unlawful purpose</li>
          <li>Attempt to access, modify, or disrupt the platform's underlying systems</li>
          <li>Share, resell, or redistribute premium content without authorisation</li>
          <li>Create multiple accounts to circumvent access restrictions</li>
          <li>Upload malicious code or attempt to compromise the security of the platform</li>
        </ul>

        <h2 className="mb-3 text-lg font-semibold">5. Intellectual Property</h2>
        <p className="mb-4 text-sm">
          All content, materials, and data available on this platform are owned by or licensed to us
          and are protected by copyright and other intellectual property laws. You may not reproduce,
          distribute, or create derivative works without explicit permission.
        </p>

        <h2 className="mb-3 text-lg font-semibold">6. Privacy</h2>
        <p className="mb-4 text-sm">
          We collect and store personal information (name, email address) solely for account management
          and service improvement. We do not sell your data to third parties. Your data is processed
          in accordance with applicable data protection laws.
        </p>

        <h2 className="mb-3 text-lg font-semibold">7. Limitation of Liability</h2>
        <p className="mb-4 text-sm">
          This platform provides educational reference materials and tools. While we strive for accuracy,
          we do not guarantee that grade boundary data, predictions, or other content is error-free. Use
          of the platform is at your own risk. We are not liable for any academic outcomes or results
          arising from use of this service.
        </p>

        <h2 className="mb-3 text-lg font-semibold">8. Modifications</h2>
        <p className="mb-4 text-sm">
          We reserve the right to modify these terms at any time. Continued use of the platform after
          changes constitutes acceptance of the updated terms.
        </p>

        <h2 className="mb-3 text-lg font-semibold">9. Termination</h2>
        <p className="mb-4 text-sm">
          We may suspend or terminate your access to the platform if you violate these terms or engage
          in behaviour that harms the service or its users.
        </p>

        <p className="mt-6 text-xs text-[var(--text-muted)]">Last updated: June 2025</p>
      </div>

      <div className="mt-4">
        {!scrolledToBottom && (
          <p className="mb-2 text-sm text-amber-500">
            ↓ Scroll to the bottom of the terms to enable acceptance
          </p>
        )}
        <button
          onClick={handleAccept}
          disabled={!scrolledToBottom}
          className="w-full rounded-md bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          I have read and accept the Terms & Conditions
        </button>
      </div>
    </div>
  );
}