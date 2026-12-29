import {
  ArrowLeftRight,
  Calculator,
  CalendarDays,
  ListChecks,
  Scale,
  Search,
  Target,
} from "lucide-react";

const ICONS: Record<string, typeof Calculator> = {
  "grade-calculator": Calculator,
  "boundary-explorer": Scale,
  "boundary-lookup": Search,
  "mark-needed": Target,
  "grade-converter": ArrowLeftRight,
  "grade-converter-old-new": ArrowLeftRight,
  "exam-timetable": CalendarDays,
  "revision-planner": CalendarDays,
  "mock-tracker": ListChecks,
  planner: CalendarDays,
  mocks: ListChecks,
};

export function StudyToolIcon({ id, className = "h-4 w-4" }: { id: string; className?: string }) {
  const Icon = ICONS[id] ?? Calculator;
  return <Icon className={className} aria-hidden="true" />;
}
