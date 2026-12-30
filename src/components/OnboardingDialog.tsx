import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BOUNDARY_BOARDS_TEXT } from "@/lib/site-stats";
import { ArrowLeft, ArrowRight, Check, GraduationCap, X } from "lucide-react";

import {
  BOARD_OPTIONS,
  MAX_ONBOARDING_SUBJECTS,
  QUALIFICATION_OPTIONS,
  YEAR_GROUP_OPTIONS,
  consumePendingOpenRequest,
  optionToOnboardingSubject,
  profileSubjectKey,
  qualificationForYearGroup,
  subjectDisplayName,
  subjectOptions,
  useOnboardingProfile,
  type OnboardingBoard,
  type OnboardingProfile,
  type OnboardingQual,
  type OnboardingSubject,
  type SubjectOption,
  type YearGroup,
} from "@/lib/onboarding";

export type OnboardingDialogProps = {
  /** When set, visibility is controlled by the parent instead of the hook. */
  open?: boolean;
  /** Called whenever the dialog closes (close button, backdrop, Escape, Skip, Finish). */
  onClose?: () => void;
  /** Called after the visitor finishes or skips onboarding. */
  onDone?: () => void;
};

function normaliseLabel(value: string): string {
  return value
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Short, phone-first onboarding: year group + board, then up to six subjects.
 * Everything saves locally first and syncs to Supabase user metadata when the
 * visitor is signed in, so "Skip for now" never blocks the site.
 */
export function OnboardingDialog({
  open: controlledOpen,
  onClose,
  onDone,
}: OnboardingDialogProps = {}) {
  const { profile, showDialog, open, dismiss, saveProfile } = useOnboardingProfile();
  const isOpen = controlledOpen ?? showDialog;

  const [step, setStep] = useState<1 | 2>(1);
  const [yearGroup, setYearGroup] = useState<YearGroup | "">("");
  const [board, setBoard] = useState<OnboardingBoard | "">("");
  const [qual, setQual] = useState<OnboardingQual>("GCSE");
  const [selected, setSelected] = useState<OnboardingSubject[]>([]);
  const [query, setQuery] = useState("");

  const panelRef = useRef<HTMLDivElement>(null);
  const yearRef = useRef<HTMLSelectElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const initialisedRef = useRef(false);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // A request made before this lazy chunk mounted (for example a fast tap on
  // "Pick subjects") must still open the dialog.
  useEffect(() => {
    if (consumePendingOpenRequest()) open();
  }, [open]);

  useEffect(() => {
    if (isOpen) consumePendingOpenRequest();
  }, [isOpen]);

  // Copy the saved profile into the form each time the dialog opens.
  useEffect(() => {
    if (!isOpen) {
      initialisedRef.current = false;
      return;
    }
    if (initialisedRef.current) return;
    initialisedRef.current = true;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setStep(1);
    setYearGroup(profile.yearGroup);
    setBoard(profile.board);
    const firstQual = profile.subjects[0]?.qual;
    setQual(
      profile.yearGroup === "Other"
        ? (firstQual ?? "GCSE")
        : qualificationForYearGroup(profile.yearGroup),
    );
    setSelected(profile.subjects);
    setQuery("");
  }, [isOpen, profile]);

  const closeDialog = useCallback(() => {
    // Closing with X, Escape or the backdrop is the same as skipping: do not
    // bring the dialog back on the next visit.
    dismiss();
    onClose?.();
  }, [dismiss, onClose]);

  // Escape closes; Tab stays inside the dialog while it is open. The Tab
  // handler is on the window so focus can never walk out to the page behind.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDialog();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) => element.offsetParent !== null || element === document.activeElement,
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !panel.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !panel.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDialog]);

  // Make the rest of the page inert while the dialog is open, so keyboard
  // and screen-reader users cannot wander behind the modal.
  useEffect(() => {
    if (!isOpen) return;
    const overlay = panelRef.current?.parentElement;
    const host = overlay?.parentElement;
    if (!overlay || !host) return;
    const siblings = Array.from(host.children).filter(
      (element): element is HTMLElement => element instanceof HTMLElement && element !== overlay,
    );
    for (const sibling of siblings) sibling.setAttribute("inert", "");
    return () => {
      for (const sibling of siblings) sibling.removeAttribute("inert");
    };
  }, [isOpen]);

  // Return keyboard focus to the control that opened the dialog.
  useEffect(() => {
    if (!isOpen) return;
    return () => {
      const previous = previousFocusRef.current;
      if (previous && previous.isConnected && previous !== document.body) previous.focus();
    };
  }, [isOpen]);

  // Stop the page behind the dialog from scrolling on phones.
  useEffect(() => {
    if (!isOpen || typeof document === "undefined") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  // Move focus to the first field of the current step.
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      if (step === 1) yearRef.current?.focus();
      else searchRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [isOpen, step]);

  const activeQual: OnboardingQual =
    yearGroup === "Other" || !yearGroup ? qual : qualificationForYearGroup(yearGroup);
  const activeBoard: OnboardingBoard = board || "Not sure";
  const options = useMemo(
    () => subjectOptions(activeQual, activeBoard, query),
    [activeQual, activeBoard, query],
  );

  if (!isOpen) return null;

  const canNext = Boolean(yearGroup && board);
  const canFinish = selected.length > 0;

  function chooseYearGroup(next: YearGroup) {
    setYearGroup(next);
    if (next !== "Other") {
      const nextQual = qualificationForYearGroup(next);
      setQual(nextQual);
      setSelected((prev) =>
        prev.filter(
          (subject) =>
            subject.qual === nextQual &&
            (board === "Not sure" || board === "" || subject.board === board),
        ),
      );
    } else if (selected.length > 0) {
      setQual(selected[0].qual);
    }
  }

  function chooseBoard(next: OnboardingBoard) {
    setBoard(next);
    if (next !== "Not sure") {
      setSelected((prev) => prev.filter((subject) => subject.board === next));
    }
  }

  function toggleOption(option: SubjectOption) {
    setSelected((prev) => {
      if (prev.some((subject) => profileSubjectKey(subject) === option.key)) {
        return prev.filter((subject) => profileSubjectKey(subject) !== option.key);
      }
      if (prev.length >= MAX_ONBOARDING_SUBJECTS) return prev;
      const nextSubject = optionToOnboardingSubject(option);
      // With "Not sure", picking the same subject on another board swaps it
      // instead of adding a duplicate.
      if (activeBoard === "Not sure") {
        const duplicate = prev.find(
          (subject) =>
            subject.qual === nextSubject.qual &&
            normaliseLabel(subjectDisplayName(subject)) ===
              normaliseLabel(nextSubject.label ?? nextSubject.subject),
        );
        if (duplicate) {
          return [
            ...prev.filter(
              (subject) => profileSubjectKey(subject) !== profileSubjectKey(duplicate),
            ),
            nextSubject,
          ];
        }
      }
      return [...prev, nextSubject];
    });
  }

  function removeSubject(subject: OnboardingSubject) {
    setSelected((prev) =>
      prev.filter((item) => profileSubjectKey(item) !== profileSubjectKey(subject)),
    );
  }

  function handleSkip() {
    dismiss();
    onDone?.();
    onClose?.();
  }

  function handleFinish() {
    if (!canFinish) return;
    const next: Partial<OnboardingProfile> = {
      yearGroup,
      board,
      subjects: selected,
    };
    saveProfile(next);
    onDone?.();
    onClose?.();
  }

  const atLimit = selected.length >= MAX_ONBOARDING_SUBJECTS;

  return (
    <div className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-4">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-slate-950/55"
        onMouseDown={closeDialog}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        aria-describedby="onboarding-description"
        className="relative z-10 flex max-h-[94dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] text-left shadow-2xl sm:max-h-[90dvh] sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-200 px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-start gap-2.5">
            <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#eff6ff] text-[#1e40af]">
              <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 id="onboarding-title" className="text-base font-bold text-[#0f172a] sm:text-lg">
                {step === 1 ? "Welcome to Grade Explorer" : "Choose your subjects"}
              </h2>
              <p
                id="onboarding-description"
                aria-live="polite"
                className="mt-0.5 text-xs leading-relaxed text-slate-600"
              >
                {step === 1
                  ? "Step 1 of 2 · Takes about 20 seconds."
                  : `Step 2 of 2 · Pick up to ${MAX_ONBOARDING_SUBJECTS} subjects to show first.`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close onboarding"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {step === 1 ? (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-slate-600">
                Tell us your year group and exam board. We&rsquo;ll put the right subjects and past
                papers first. You can skip and change this later.
              </p>

              <div>
                <label
                  htmlFor="onboarding-year"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  Year group
                </label>
                <select
                  ref={yearRef}
                  id="onboarding-year"
                  value={yearGroup}
                  onChange={(event) => {
                    if (event.target.value) chooseYearGroup(event.target.value as YearGroup);
                  }}
                  className="mt-1.5 h-11 w-full rounded-lg border border-slate-500 bg-white px-3 text-sm font-medium text-[#0f172a] outline-none focus:border-[#1e40af] focus:ring-2 focus:ring-[#1e40af]/15"
                >
                  <option value="">Choose your year group</option>
                  {YEAR_GROUP_OPTIONS.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Exam board
                </legend>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {BOARD_OPTIONS.map((option) => {
                    const checked = board === option;
                    return (
                      <label
                        key={option}
                        className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                          checked
                            ? "border-[#1e40af] bg-[#eff6ff] text-[#1e3a8a]"
                            : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="onboarding-board"
                          value={option}
                          checked={checked}
                          onChange={() => chooseBoard(option)}
                          className="h-4 w-4 shrink-0 accent-[#1e40af]"
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
                {board === "Not sure" ? (
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    No problem. We&rsquo;ll show subjects from {BOUNDARY_BOARDS_TEXT}.
                  </p>
                ) : null}
              </fieldset>

              {yearGroup ? (
                <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-600">
                  {yearGroup === "Other"
                    ? "Next you can choose GCSE or A-Level subjects."
                    : `Next we'll show ${qualificationForYearGroup(yearGroup)} subjects.`}
                </p>
              ) : null}
            </div>
          ) : (
            <div className="space-y-3">
              {yearGroup === "Other" ? (
                <div>
                  <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                    Qualification
                  </p>
                  <div role="group" aria-label="Qualification" className="grid grid-cols-2 gap-2">
                    {QUALIFICATION_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={activeQual === option}
                        onClick={() => setQual(option)}
                        className={`min-h-11 rounded-lg border px-3 text-sm font-semibold transition-colors ${
                          activeQual === option
                            ? "border-[#1e40af] bg-[#eff6ff] text-[#1e3a8a]"
                            : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="flex items-start justify-between gap-2">
                <p className="text-sm leading-relaxed text-slate-600">
                  Pick up to {MAX_ONBOARDING_SUBJECTS} subjects
                  {board && board !== "Not sure" ? ` for ${board}` : ""}. Your choices show first on
                  the home page.
                </p>
                <span
                  className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold tabular-nums text-slate-600"
                  aria-label={`${selected.length} of ${MAX_ONBOARDING_SUBJECTS} subjects selected`}
                >
                  {selected.length}/{MAX_ONBOARDING_SUBJECTS}
                </span>
              </div>

              {selected.length > 0 ? (
                <ul className="flex flex-wrap gap-1.5" aria-label="Selected subjects">
                  {selected.map((subject) => (
                    <li key={profileSubjectKey(subject)}>
                      <button
                        type="button"
                        onClick={() => removeSubject(subject)}
                        aria-label={`Remove ${subjectDisplayName(subject)} (${subject.board})`}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-blue-200 bg-[#eff6ff] px-3 text-xs font-semibold text-[#1e3a8a] transition-colors hover:border-blue-400"
                      >
                        <span className="max-w-[11rem] truncate" aria-hidden="true">
                          {subjectDisplayName(subject)}
                        </span>
                        <span className="text-[10px] font-medium text-slate-600" aria-hidden="true">
                          {subject.board}
                        </span>
                        <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}

              <label htmlFor="onboarding-subject-search" className="sr-only">
                Search subjects
              </label>
              <input
                ref={searchRef}
                id="onboarding-subject-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search subjects (for example Maths or Biology)"
                className="h-11 w-full rounded-lg border border-slate-500 bg-white px-3 text-sm text-[#0f172a] outline-none placeholder:text-slate-600 focus:border-[#1e40af] focus:ring-2 focus:ring-[#1e40af]/15"
              />

              <ul
                aria-label="Subjects"
                className="max-h-60 space-y-0.5 overflow-y-auto rounded-lg border border-slate-200 p-1.5 sm:max-h-72"
              >
                {options.length === 0 ? (
                  <li className="px-2.5 py-3 text-sm text-slate-600">
                    No subjects match &ldquo;{query.trim()}&rdquo;.
                  </li>
                ) : (
                  options.map((option) => {
                    const checked = selected.some(
                      (subject) => profileSubjectKey(subject) === option.key,
                    );
                    const disabled = !checked && atLimit;
                    return (
                      <li key={option.key}>
                        <label
                          className={`flex min-h-11 items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                            checked ? "bg-[#eff6ff] text-[#1e3a8a]" : "hover:bg-slate-50"
                          } ${disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={disabled}
                            onChange={() => toggleOption(option)}
                            className="h-4 w-4 shrink-0 accent-[#1e40af]"
                          />
                          <span className="min-w-0 flex-1 truncate font-medium">
                            {option.label}
                          </span>
                          <span className="shrink-0 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                            {option.board}
                          </span>
                        </label>
                      </li>
                    );
                  })
                )}
              </ul>

              <p className="text-[11px] leading-relaxed text-slate-600">
                Saved on this device first. Sign in to sync your subjects to your account.
              </p>
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={handleSkip}
            className="min-h-11 rounded-lg px-2 text-xs font-semibold text-slate-600 underline-offset-2 transition-colors hover:text-slate-900 hover:underline"
          >
            Skip for now
          </button>

          <div className="ml-auto flex items-center gap-2">
            {step === 2 ? (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
            ) : null}

            {step === 1 ? (
              <button
                type="button"
                disabled={!canNext}
                onClick={() => setStep(2)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[#1e40af] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Choose subjects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!canFinish}
                onClick={handleFinish}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-[#1e40af] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1e3a8a] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                Show my subjects
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
