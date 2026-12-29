import { ArrowRight, GraduationCap } from "lucide-react";

import {
  openOnboardingDialog,
  profileSubjectKey,
  subjectDisplayName,
  subjectHref,
  useOnboardingProfile,
  type OnboardingProfile,
} from "@/lib/onboarding";

/**
 * Home-page shortcut list for the subjects chosen in onboarding. Renders
 * nothing until the visitor has at least one subject, so signed-out first-time
 * visitors see no empty box. Pass `profile` when the parent already has it;
 * otherwise the shared onboarding store is used.
 */
export function YourSubjects({
  profile: profileProp,
  title = "Your subjects",
  className = "",
}: {
  profile?: OnboardingProfile | null;
  title?: string;
  className?: string;
} = {}) {
  const onboarding = useOnboardingProfile();
  const profile = profileProp === undefined ? onboarding.profile : profileProp;
  const subjects = profile?.subjects ?? [];
  if (subjects.length === 0) return null;

  return (
    <section
      aria-labelledby="your-subjects-heading"
      className={`rounded-lg border border-[#e2e8f0] bg-white p-4 sm:p-5 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-[#1e40af]" aria-hidden="true" />
          <h2
            id="your-subjects-heading"
            className="text-sm font-bold uppercase tracking-wider text-[#0f172a]"
          >
            {title}
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openOnboardingDialog()}
            className="inline-flex min-h-11 items-center text-xs font-semibold text-[#1e40af] hover:underline sm:min-h-0"
          >
            Edit subjects
          </button>
          <a
            href="/study-tools/mock-tracker/"
            className="inline-flex min-h-11 items-center text-xs font-semibold text-[#1e40af] hover:underline sm:min-h-0"
          >
            Track mock results →
          </a>
        </div>
      </div>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <li key={profileSubjectKey(subject)}>
            <a
              href={subjectHref(subject)}
              className="flex min-h-11 items-center justify-between gap-2 rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5 text-sm transition-colors hover:border-[#94a3b8] hover:bg-white"
            >
              <span className="min-w-0">
                <span className="block truncate font-semibold text-[#0f172a]">
                  {subjectDisplayName(subject)}
                </span>
                <span className="mt-0.5 block text-[11px] text-[#475569]">
                  {subject.qual} · {subject.board}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#94a3b8]" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
