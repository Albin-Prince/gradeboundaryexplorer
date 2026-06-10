export function PapersView({ groups }: { groups: any[] }) {
  if (!groups || groups.length === 0)
    return <p className="text-sm text-[var(--text-muted)]">No content yet.</p>;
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
                  <div
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <span className="text-sm text-[var(--text-main)]">{r.title}</span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      {r.buttons.map((b: any, i: number) => (
                        <span key={b.id} className="flex items-center gap-3">
                          {i > 0 && <span className="text-[var(--text-muted)]">|</span>}
                          <a
                            href={b.url || b.signed_url || "#"}
                            target="_blank"
                            rel="noreferrer"
                            className="font-medium text-green-500 hover:underline"
                          >
                            {b.label}
                          </a>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
                {s.rows.length === 0 && (
                  <p className="py-3 text-sm text-[var(--text-muted)]">No papers.</p>
                )}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
