import { PapersSection } from "@/components/hub/PapersSection";
import { subjectLabel } from "@/lib/catalog";
import { SCIENCE_TIERS, isScienceCourse, scienceTierGapNote } from "@/lib/science-tiers";
import { boardSlug } from "@/lib/subject-urls";

const BOARD_SOURCES: Record<string, string> = {
  AQA: "https://www.aqa.org.uk/exams-administration/results-days/grade-boundaries",
  Edexcel:
    "https://qualifications.pearson.com/en/support/support-topics/results-certification/grade-boundaries.html",
  OCR: "https://www.ocr.org.uk/administration/grade-boundaries/",
};

const REPORT_EMAIL = "albinprinceashok@gmail.com";

/**
 * Hub page for a GCSE subject that has official past papers but no boundary
 * table. Combined Science is a double award marked with paired grades
 * (9-9 to 1-1), which the boundary dataset does not hold yet; the page shows
 * the paper archive and says plainly why the calculator is absent.
 */
export function PaperOnlyHub({
  board,
  subject,
  backPath,
}: {
  board: string;
  subject: string;
  backPath: string;
}) {
  const name = subjectLabel(board, subject);
  const boardPath = `/gcse/${boardSlug(board)}/`;
  const sourceUrl = BOARD_SOURCES[board] ?? BOARD_SOURCES.AQA;
  const reportHref = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(
    `Paper link correction: ${board} GCSE ${name}`,
  )}`;

  return (
    <div>
      <section className="hero-surface">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <a href="/" className="hover:text-primary">
              Home
            </a>
            <span aria-hidden="true"> / </span>
            <a href="/gcse/" className="hover:text-primary">
              GCSE
            </a>
            <span aria-hidden="true"> / </span>
            <a href={boardPath} className="hover:text-primary">
              {board}
            </a>
            <span aria-hidden="true"> / </span>
            <span className="font-medium text-foreground">{name}</span>
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded border border-border bg-white px-2 py-0.5 text-[11px] font-semibold text-foreground">
              {board} GCSE
            </span>
            <span className="chip font-mono-num">Double award</span>
            <span className="chip font-mono-num">Paired grades 9-9 to 1-1</span>
          </div>

          <h1 className="mt-3 max-w-4xl">
            {board} GCSE {name} past papers
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Official {board} question papers, mark schemes and examiner reports for {name}. Every
            link opens {board}&rsquo;s own PDF in the split-pane viewer.
          </p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <div className="space-y-8">
          <section className="card-panel border-l-4 border-primary p-5 sm:p-6">
            <h2 className="section-title">About the boundaries for this subject</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {name} is a double award. {board} publishes its grade boundaries as paired grades
              (9-9, 9-8 &hellip; 1-1), and paired-grade boundary tables are not in Grade Explorer
              yet. This page lists the past papers instead of a boundary table or mark-to-grade
              calculator.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The official grade boundaries are on{" "}
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary hover:underline"
              >
                {board}&rsquo;s grade boundaries page ↗
              </a>
              . The paper archive below is grouped by exam series.
            </p>
            {isScienceCourse(subject) && (
              <div className="mt-4 border-t border-border pt-4">
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  Grade boundaries by tier
                </h3>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {SCIENCE_TIERS.map((tier) => (
                    <div
                      key={tier}
                      className="rounded-md border border-dashed border-border bg-background px-3 py-2.5"
                    >
                      <p className="text-sm font-semibold text-foreground">{tier}</p>
                      <p className="mt-1 text-xs font-medium text-muted-foreground">
                        No {tier} grade boundaries yet
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {scienceTierGapNote(tier, subject)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          <PapersSection board={board} subject={subject} subjectName={name} backPath={backPath} />

          <section id="reading-guide" className="card-panel scroll-mt-24 p-6">
            <h2 className="section-title">How these links are checked</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Every question paper, mark scheme and examiner report links to the exam board&rsquo;s
              own PDF. Where {board} has not published a document, the row says so instead of
              linking a substitute.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Grade Explorer is an independent academic reference and is not endorsed by {board}.
              Spotted a broken or missing link?{" "}
              <a href={reportHref} className="font-semibold text-primary hover:underline">
                Report it for this subject
              </a>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a href={boardPath} className="btn btn-outline btn-sm">
                All {board} GCSE subjects
              </a>
              <a href="/explorer/" className="btn btn-outline btn-sm">
                Compare grade boundaries
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
