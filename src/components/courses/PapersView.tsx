import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { signPaperButton } from "@/lib/courses.functions";

type PaperButton = { id: string; label: string; url?: string | null; storage_path?: string | null };

export function PapersView({ groups }: { groups: any[] }) {
  if (!groups || groups.length === 0) return <p className="text-sm text-[var(--text-muted)]">No content yet.</p>;
  return (
    <div className="space-y-10">
      {groups.map((g) => (
        <section key={g.id} className="space-y-4">
          <h2 className="text-2xl font-bold text-[var(--text-main)]">{g.title}</h2>
          {g.subgroups.map((s: any) => (
            <div key={s.id} className="space-y-1">
              <h3 className="text-lg font-semibold text-[var(--text-main)]">{s.title}</h3>
              <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {s.rows.map((r: any) => (
                  <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <span className="text-sm text-[var(--text-main)]">{r.title}</span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      {r.buttons.map((b: PaperButton, i: number) => (
                        <span key={b.id} className="flex items-center gap-3">
                          {i > 0 && <span className="text-[var(--text-muted)]">|</span>}
                          <PaperLink button={b} />
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
                {s.rows.length === 0 && <p className="py-3 text-sm text-[var(--text-muted)]">No papers.</p>}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

function PaperLink({ button }: { button: PaperButton }) {
  const sign = useServerFn(signPaperButton);
  const [loading, setLoading] = useState(false);

  async function openFile() {
    if (loading || (!button.url && !button.storage_path)) return;
    if (button.url) {
      window.open(button.url, "_blank", "noopener,noreferrer");
      return;
    }

    // Open the tab synchronously so browsers do not treat the later signed URL
    // navigation as a popup. The actual file URL is filled in after signing.
    const popup = window.open("about:blank", "_blank");
    if (!popup) return;
    setLoading(true);
    try {
      const result = await sign({ data: { id: button.id } });
      if (result?.url) popup.location.href = result.url;
      else popup.close();
    } catch {
      popup.close();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button type="button" onClick={openFile} disabled={loading || (!button.url && !button.storage_path)} className="font-medium text-green-500 hover:underline disabled:cursor-wait disabled:opacity-60">
      {loading ? "Opening…" : button.label}
    </button>
  );
}
