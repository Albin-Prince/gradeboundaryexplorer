import { useId, useMemo, useState } from "react";

import { subjectLabel } from "@/lib/catalog";
import { boardTheme } from "@/lib/board-theme";
import { DATA } from "@/lib/grade-utils";
import {
  defaultTierFor,
  resolveSelection,
  type DataSelection,
  type ResolvedSelection,
} from "@/lib/study-tools";

const BOARD_ORDER = ["AQA", "Edexcel", "OCR"];

export function sortBoards(boards: string[]): string[] {
  return [...boards].sort((a, b) => {
    const ai = BOARD_ORDER.indexOf(a);
    const bi = BOARD_ORDER.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi) || a.localeCompare(b);
  });
}

function pickSubject(qual: string, board: string, wanted?: string): string {
  const subjects = Object.keys(DATA[qual]?.[board] ?? {});
  if (wanted && subjects.includes(wanted)) return wanted;
  if (subjects.includes("Mathematics")) return "Mathematics";
  return [...subjects].sort((a, b) => a.localeCompare(b))[0] ?? "";
}

export function initialSelection(wanted?: Partial<DataSelection>): DataSelection {
  const qual = wanted?.qual && DATA[wanted.qual] ? wanted.qual : "GCSE";
  const boards = sortBoards(Object.keys(DATA[qual] ?? {}));
  const board =
    wanted?.board && boards.includes(wanted.board)
      ? wanted.board
      : boards.includes("AQA")
        ? "AQA"
        : boards[0] ?? "";
  const subject = pickSubject(qual, board, wanted?.subject);
  const raw = DATA[qual]?.[board]?.[subject] ?? null;
  return {
    qual,
    board,
    subject,
    tier: wanted?.tier ?? defaultTierFor(qual, subject, raw),
    option: wanted?.option ?? "",
  };
}

export function useSubjectSelection(wanted?: Partial<DataSelection>) {
  const [state, setState] = useState<DataSelection>(() => initialSelection(wanted));
  const resolved: ResolvedSelection = useMemo(() => resolveSelection(state), [state]);
  const boards = useMemo(() => sortBoards(Object.keys(DATA[state.qual] ?? {})), [state.qual]);
  const subjects = useMemo(
    () =>
      [...Object.keys(DATA[state.qual]?.[state.board] ?? {})].sort((a, b) =>
        a.localeCompare(b),
      ),
    [state.qual, state.board],
  );
  const name = state.qual === "GCSE" ? subjectLabel(state.board, state.subject) : state.subject;
  const theme = boardTheme(state.board);

  const setQual = (qual: string) => {
    setState((previous) => {
      const nextBoards = sortBoards(Object.keys(DATA[qual] ?? {}));
      const board =
        nextBoards.includes(previous.board)
          ? previous.board
          : nextBoards.includes("AQA")
            ? "AQA"
            : nextBoards[0] ?? "";
      const subject = pickSubject(qual, board, previous.subject);
      const raw = DATA[qual]?.[board]?.[subject] ?? null;
      return { qual, board, subject, tier: defaultTierFor(qual, subject, raw), option: "" };
    });
  };

  const setBoard = (board: string) => {
    setState((previous) => {
      const subject = pickSubject(previous.qual, board, previous.subject);
      const raw = DATA[previous.qual]?.[board]?.[subject] ?? null;
      return {
        ...previous,
        board,
        subject,
        tier: defaultTierFor(previous.qual, subject, raw),
        option: "",
      };
    });
  };

  const setSubject = (subject: string) => {
    setState((previous) => {
      const raw = DATA[previous.qual]?.[previous.board]?.[subject] ?? null;
      return {
        ...previous,
        subject,
        tier: defaultTierFor(previous.qual, subject, raw),
        option: "",
      };
    });
  };

  const setTier = (tier: string) => {
    setState((previous) => ({ ...previous, tier, option: "" }));
  };

  const setOption = (option: string) => {
    setState((previous) => ({ ...previous, option }));
  };

  return {
    state,
    resolved,
    boards,
    subjects,
    name,
    theme,
    subjectLabel: (subject: string) =>
      state.qual === "GCSE" ? subjectLabel(state.board, subject) : subject,
    setQual,
    setBoard,
    setSubject,
    setTier,
    setOption,
  };
}

export type SubjectSelectionController = ReturnType<typeof useSubjectSelection>;

export function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: (string | { value: string; label: string })[];
  placeholder?: string;
  disabled?: boolean;
  hint?: string;
}) {
  const id = useId();
  const normalized = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-full min-w-0 rounded-lg border border-violet-200 bg-white px-2.5 text-sm font-medium text-slate-800 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-200 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {normalized.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function SubjectControls({
  selection,
}: {
  selection: SubjectSelectionController;
}) {
  const {
    state,
    resolved,
    boards,
    subjects,
    subjectLabel,
    setQual,
    setBoard,
    setSubject,
    setTier,
    setOption,
  } = selection;
  const tierValue =
    resolved.selectedOption && resolved.routeTier && !resolved.tiers.includes(resolved.routeTier)
      ? state.tier
      : resolved.effectiveTier;
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      <SelectField
        label="Qualification"
        value={state.qual}
        onChange={setQual}
        options={Object.keys(DATA)}
      />
      <SelectField label="Board" value={state.board} onChange={setBoard} options={boards} />
      <SelectField
        label="Subject"
        value={state.subject}
        onChange={setSubject}
        options={subjects.map((subject) => ({ value: subject, label: subjectLabel(subject) }))}
      />
      <SelectField
        label="Tier"
        value={tierValue}
        onChange={setTier}
        options={resolved.tiers}
        disabled={resolved.tiers.length <= 1}
      />
      <SelectField
        label="Route / option"
        value={resolved.selectedOption}
        onChange={setOption}
        options={resolved.routes}
        placeholder={resolved.routes.length > 0 ? "Default route (mid-range)" : "No routes"}
        disabled={resolved.routes.length === 0}
      />
    </div>
  );
}
