import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { signPaperButton } from "@/lib/courses.functions";
import { isViewablePdf, isZipDocument } from "@/lib/papers";

type PaperButton = { id: string; label: string; url?: string | null; storage_path?: string | null };
type PaperRow = { id: string; title: string; buttons: PaperButton[] };
type PaperSubgroup = { id: string; title: string; rows: PaperRow[] };
type PaperGroup = { id: string; title: string; subgroups: PaperSubgroup[] };

// Keep signed URLs in memory for their one-hour lifetime so reopening a paper
// does not create another database + Storage operation.
const signedUrlCache = new Map<string, { url: string; expiresAt: number }>();

export function PapersView({ groups }: { groups?: PaperGroup[] | null }) {
  if (!groups || groups.length === 0)
    return <p className="text-sm text-[var(--text-muted)]">No content yet.</p>;
  return (
    <div className="space-y-8">
      {groups.map((g) => (
        <section key={g.id} className="space-y-4">
          <h2 className="font-serif-display border-b border-border pb-2 text-2xl font-semibold text-foreground">
            {g.title}
          </h2>
          {g.subgroups.length === 0 && (
            <p className="py-3 text-sm text-muted-foreground">
              No paper groups have been added here yet.
            </p>
          )}
          {g.subgroups.map((s) => (
            <div
              key={s.id}
              className="overflow-hidden rounded-lg border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <div className="border-b border-border bg-[#f8fafc] px-4 py-2.5">
                <h3 className="text-sm font-semibold text-foreground">{s.title}</h3>
              </div>
              <div className="divide-y divide-border">
                {s.rows.map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#f8fafc]/60"
                  >
                    <span className="text-sm font-medium text-foreground">{r.title}</span>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      {r.buttons.length === 0 && (
                        <span className="text-xs text-muted-foreground">No links yet</span>
                      )}
                      {r.buttons.map((b) => (
                        <PaperLink key={b.id} button={b} />
                      ))}
                    </div>
                  </div>
                ))}
                {s.rows.length === 0 && (
                  <p className="px-4 py-3 text-sm text-muted-foreground">
                    No papers have been added to this group yet.
                  </p>
                )}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

/** Board PDFs open in our own viewer; ZIP archives and other files open directly. */
function viewerUrl(url: string, label: string) {
  if (!isViewablePdf(url)) return url;
  return `/viewer/?src=${encodeURIComponent(url)}&title=${encodeURIComponent(label)}`;
}

function PaperLink({ button }: { button: PaperButton }) {
  const sign = useServerFn(signPaperButton);
  const [loading, setLoading] = useState(false);
  const zipLabel = isZipDocument(button.url ?? "") ? " (ZIP)" : "";

  async function openFile() {
    if (loading || (!button.url && !button.storage_path)) return;
    if (button.url) {
      window.open(viewerUrl(button.url, button.label), "_blank", "noopener,noreferrer");
      return;
    }

    const cached = signedUrlCache.get(button.id);
    if (cached && cached.expiresAt > Date.now()) {
      window.open(viewerUrl(cached.url, button.label), "_blank", "noopener,noreferrer");
      return;
    }

    const popup = window.open("about:blank", "_blank");
    if (!popup) return;
    setLoading(true);
    try {
      const result = await sign({ data: { id: button.id } });
      if (result?.url) {
        signedUrlCache.set(button.id, { url: result.url, expiresAt: Date.now() + 55 * 60 * 1000 });
        popup.location.href = viewerUrl(result.url, button.label);
      } else popup.close();
    } catch {
      popup.close();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={openFile}
      disabled={loading || (!button.url && !button.storage_path)}
      className="inline-flex items-center rounded-md border border-border bg-white px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:bg-accent hover:text-primary disabled:cursor-wait disabled:opacity-60"
    >
      {loading ? "Opening…" : `${button.label}${zipLabel}`}
    </button>
  );
}
