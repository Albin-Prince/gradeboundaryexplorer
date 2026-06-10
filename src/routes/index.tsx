import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart3, Sparkles, BookOpen, LineChart } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grade Explorer — Exam revision tools for GCSE & A-Level" },
      {
        name: "description",
        content:
          "Grade boundaries, past papers, mock tracking, and predicted grades for UK students.",
      },
    ],
  }),
  component: HomePage,
});

const FEATURES = [
  {
    icon: BarChart3,
    title: "Grade Explorer",
    desc: "Browse historical grade boundaries for GCSE and A-Level across all major exam boards.",
    to: "/explorer",
  },
  {
    icon: Sparkles,
    title: "Mock Predictor",
    desc: "Enter your mock mark and see what grade it would have achieved in any year.",
    to: "/predictor",
  },
  {
    icon: BookOpen,
    title: "Courses & Past Papers",
    desc: "Revision notes, past papers, and mark schemes organised by subject.",
    to: "/courses",
  },
  {
    icon: LineChart,
    title: "My Mocks",
    desc: "Track your mock exam scores over time and spot your progress.",
    to: "/mocks",
  },
];

function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--card-bg)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-600 text-sm font-bold text-white">
              G
            </span>
            <span className="text-lg font-bold">Grade Explorer</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* Hero */}
        <section className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Ace your exams with confidence
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--text-muted)]">
            Grade boundaries, past papers, mock tracking, and predicted grades — everything you need
            to know where you stand and what to aim for.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/explorer"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Explore grade boundaries
            </Link>
            <Link
              to="/predictor"
              className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-6 py-3 font-semibold text-[var(--text-main)] hover:bg-[var(--card-alt-bg)]"
            >
              Try the predictor
            </Link>
          </div>
        </section>

        {/* Feature cards */}
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <Link
                key={f.title}
                to={f.to as any}
                className="group rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="mb-3 grid h-10 w-10 place-items-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{f.desc}</p>
              </Link>
            );
          })}
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--card-bg)] py-8 text-center text-sm text-[var(--text-muted)]">
        <p>Grade Explorer — Free revision tools for UK students.</p>
      </footer>
    </div>
  );
}
