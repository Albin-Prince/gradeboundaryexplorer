import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, FlaskConical, GraduationCap, Microscope, Wrench } from "lucide-react";
import { listCoursesPublic } from "@/lib/courses.functions";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/courses/")({
  head: () => ({ meta: [{ title: "Courses — Grade Explorer" }] }),
  component: CoursesIndex,
});

const DEFAULT_SUBJECTS = ["Physics", "Chemistry", "Biology", "Computer Science", "Engineering"];
const DEFAULT_BOARDS = ["AQA", "Edexcel", "OCR", "WJEC", "CCEA"];

function cleanSubject(course: any) {
  const title = String(course.title || "Subject").trim();
  const board = String(course.exam_board || "").trim();
  const qualification = String(course.qualification || "").trim();
  return title
    .replace(new RegExp(`^${escapeRegExp(board)}\\s*[-:]?\\s*`, "i"), "")
    .replace(new RegExp(`^${escapeRegExp(qualification)}\\s*[-:]?\\s*`, "i"), "")
    .replace(/^(GCSE|A[- ]?Level)\\s*[-:]?\\s*/i, "")
    .trim() || title;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\\]\\]/g, "\\$&");
}

function CoursesIndex() {
  const fn = useServerFn(listCoursesPublic);
  const q = useQuery({ queryKey: ["courses-public"], queryFn: () => fn(), retry: false });
  // The RPC returns an array; guard anyway so a failed or unexpected response
  // renders an empty state instead of crashing the whole page.
  const courses: any[] = Array.isArray(q.data) ? q.data : [];
  const loadFailed = q.isError;
  const [qualification, setQualification] = useState<string | null>(null);
  const [board, setBoard] = useState<string | null>(null);

  const qualifications = ["GCSE", "A-Level"];
  const boards = useMemo(() => {
    if (!qualification) return DEFAULT_BOARDS;
    const available = courses
      .filter((c) => (c.qualification || "GCSE") === qualification)
      .map((c) => c.exam_board)
      .filter(Boolean);
    return [...new Set([...DEFAULT_BOARDS, ...available])];
  }, [courses, qualification]);

  const subjects = useMemo(() => {
    if (!qualification || !board) return [];
    const matching = courses.filter(
      (c) => (c.qualification || "GCSE") === qualification && (c.exam_board || "") === board,
    );
    const bySubject = new Map<string, any>();
    matching.forEach((course) => {
      const subject = cleanSubject(course);
      if (!bySubject.has(subject)) bySubject.set(subject, course);
    });
    return DEFAULT_SUBJECTS.map((name) => ({ name, course: bySubject.get(name) || null }))
      .concat(
        [...bySubject.entries()]
          .filter(([name]) => !DEFAULT_SUBJECTS.includes(name))
          .map(([name, course]) => ({ name, course })),
      );
  }, [courses, qualification, board]);

  function resetToQualifications() {
    setQualification(null);
    setBoard(null);
  }

  function resetToBoards() {
    setBoard(null);
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      <header>
        <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-foreground">Courses</span>
        </nav>
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Revision library</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">Courses</h1>
        {loadFailed && (
          <p className="mt-3 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            Courses could not be loaded right now. Please refresh in a moment.
          </p>
        )}
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Choose your qualification, exam board and subject to reach the revision notes, past papers and
          mark schemes for that specification.
        </p>
      </header>

      {q.isLoading && <p className="text-sm text-[var(--text-muted)]">Loading courses…</p>}
      {q.isError && <p className="text-sm text-red-500">Unable to load courses right now.</p>}

      {!qualification && (
        <DashboardStep
          title="Choose a qualification"
          subtitle="Start by selecting the level you are studying."
          items={qualifications.map((name) => ({
            name,
            description: name === "GCSE" ? "GCSE subjects and resources" : "A-Level subjects and resources",
            icon: GraduationCap,
            onClick: () => setQualification(name),
          }))}
        />
      )}

      {qualification && !board && (
        <>
          <Breadcrumbs qualification={qualification} onQualification={resetToQualifications} />
          <DashboardStep
            title="Choose an exam board"
            subtitle={`Select an exam board for ${qualification}. Boards can be used even before courses have been added.`}
            items={boards.map((name) => ({
              name,
              description: courses.some((c) => (c.qualification || "GCSE") === qualification && c.exam_board === name)
                ? "Courses available"
                : "No subjects added yet",
              icon: BookOpen,
              onClick: () => setBoard(name),
            }))}
          />
        </>
      )}

      {qualification && board && (
        <>
          <Breadcrumbs qualification={qualification} board={board} onQualification={resetToQualifications} onBoard={resetToBoards} />
          <section>
            <div className="mb-5">
              <h2 className="text-2xl font-bold">{board} {qualification}</h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Select a subject. The default subjects are shown first, and admins can add more at any time.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {subjects.map(({ name, course }) => (
                course ? (
                  <Link
                    key={name}
                    to="/courses/$slug"
                    params={{ slug: course.slug }}
                    className="card-panel card-hover group flex items-center gap-4 p-5"
                  >
                    <SubjectIcon subject={name} />
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-semibold">{name}</div>
                      <div className="mt-1 text-xs text-[var(--text-muted)]">Course & past papers</div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1" />
                  </Link>
                ) : (
                  <div
                    key={name}
                    className="flex items-center gap-4 rounded-2xl border border-dashed border-border bg-card/60 p-5 opacity-70"
                  >
                    <SubjectIcon subject={name} />
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-semibold">{name}</div>
                      <div className="mt-1 text-xs text-[var(--text-muted)]">Not added yet</div>
                    </div>
                  </div>
                )
              ))}
            </div>
          </section>
        </>
      )}

      {!q.isLoading && !q.isError && courses.length === 0 && (
        <p className="text-sm text-[var(--text-muted)]">
          No course content has been added yet. The dashboard is ready — an admin can add subjects and their course/past-paper content from the admin dashboard.
        </p>
      )}
    </div>
  );
}

function Breadcrumbs({
  qualification,
  board,
  onQualification,
  onBoard,
}: {
  qualification: string;
  board?: string;
  onQualification: () => void;
  onBoard?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1 text-sm text-[var(--text-muted)]">
      <button onClick={onQualification} className="hover:text-[var(--text-main)] hover:underline">Courses</button>
      <ChevronRight className="h-4 w-4" />
      <button onClick={onQualification} className="hover:text-[var(--text-main)] hover:underline">{qualification}</button>
      {board && (
        <>
          <ChevronRight className="h-4 w-4" />
          <button onClick={onBoard} className="text-[var(--text-main)] hover:underline">{board}</button>
        </>
      )}
    </div>
  );
}

function DashboardStep({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: { name: string; description: string; icon: any; onClick: () => void }[];
}) {
  return (
    <section>
      <div className="mb-5">
        <h2 className="text-2xl font-extrabold tracking-tight">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ name, description, icon: Icon, onClick }) => (
          <button
            key={name}
            onClick={onClick}
            className="card-panel card-hover group flex items-center gap-4 p-5 text-left"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent text-primary">
              <Icon className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-base font-extrabold">{name}</span>
              <span className="mt-1 block text-xs text-muted-foreground">{description}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-1" />
          </button>
        ))}
      </div>
    </section>
  );
}

function SubjectIcon({ subject }: { subject: string }) {
  if (subject === "Engineering") return <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-600/10 text-blue-500"><Wrench className="h-6 w-6" /></span>;
  if (subject === "Physics") return <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-600/10 text-blue-500"><FlaskConical className="h-6 w-6" /></span>;
  if (subject === "Biology") return <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-600/10 text-blue-500"><Microscope className="h-6 w-6" /></span>;
  return <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-600/10 text-blue-500"><BookOpen className="h-6 w-6" /></span>;
}
