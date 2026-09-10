import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { isAdmin as isAdminFn } from "@/lib/pages.functions";
import { getDashboardStats } from "@/lib/analytics.functions";

export const Route = createFileRoute("/admin/analytics")({
  head: () => ({ meta: [{ title: "Visitor Analytics — Grade Explorer" }] }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [checking, setChecking] = useState(true);
  const [admin, setAdmin] = useState(false);
  const isAdminCall = useServerFn(isAdminFn);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (data.session) void isAdminCall().then((r) => setAdmin(!!r?.isAdmin)).catch(() => setAdmin(false));
      setChecking(false);
    });
  }, []);

  if (checking) return <Message>Loading...</Message>;
  if (!session) return <Message>Sign in to access analytics.</Message>;
  if (!admin) return <Message>Administrator privileges are required.</Message>;
  return <AnalyticsDashboard />;
}

function AnalyticsDashboard() {
  const statsFn = useServerFn(getDashboardStats);
  const query = useQuery({
    queryKey: ["admin-dashboard-stats"],
    queryFn: () => statsFn(),
    refetchInterval: 60_000,
  });
  const data = query.data as any;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-main)]">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--card-bg)] px-4 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <Link to="/admin" className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium shadow-sm transition hover:bg-[var(--bg)]">
            <span aria-hidden="true">←</span> Back to Admin
          </Link>
          <div>
            <h1 className="text-lg font-bold">Visitor Analytics</h1>
            <p className="text-xs text-[var(--text-muted)]">Last 30 days · Cloudflare request metadata</p>
          </div>
        </div>
        <button onClick={() => query.refetch()} className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-medium hover:bg-[var(--bg)]">
          Refresh
        </button>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 p-6">
        {query.isLoading && <p className="text-[var(--text-muted)]">Loading analytics…</p>}
        {query.error && <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500">Analytics could not be loaded.</p>}

        {data && (
          <>
            <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Stat title="Visits · 30 days" value={data.totalVisits30d} />
              <Stat title="Sign-ups · total" value={data.totalSignups} />
              <Stat title="Sign-ups · 7 days" value={data.signupsLast7} />
              <Stat title="Countries detected" value={data.topCountries?.length ?? 0} />
            </section>

            <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5">
              <h2 className="mb-4 text-lg font-semibold">Visits over the last 30 days</h2>
              <div className="grid grid-cols-10 items-end gap-1 sm:grid-cols-15 md:grid-cols-30" style={{ minHeight: 180 }}>
                {(data.visitsPerDay ?? []).map((item: any) => {
                  const max = Math.max(...(data.visitsPerDay ?? []).map((x: any) => x.count), 1);
                  const height = Math.max(4, (item.count / max) * 150);
                  return <div key={item.date} title={`${item.date}: ${item.count} visits`} className="rounded-t bg-blue-600/70" style={{ height }} />;
                })}
              </div>
            </section>

            <div className="grid gap-6 md:grid-cols-3">
              <ListCard title="Visitors by country">
                {(data.topCountries ?? []).map((x: any) => <Row key={x.country} label={x.country} value={x.count} />)}
              </ListCard>
              <ListCard title="Where visitors came from">
                {(data.topReferrers ?? []).map((x: any) => <Row key={x.referrer} label={x.referrer} value={x.count} />)}
                {!(data.topReferrers ?? []).length && <Empty>Direct visits or no referrer recorded.</Empty>}
              </ListCard>
              <ListCard title="Most visited pages">
                {(data.topPages ?? []).map((x: any) => <Row key={x.path} label={x.path} value={x.count} />)}
              </ListCard>
            </div>

            <p className="text-xs text-[var(--text-muted)]">
              Country is taken from Cloudflare's CF-IPCountry request header. The site does not store visitor IP addresses. Referrers are reduced to their hostname for the dashboard.
            </p>
          </>
        )}
      </main>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return <div className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5"><p className="text-sm text-[var(--text-muted)]">{title}</p><p className="mt-2 text-3xl font-bold">{value.toLocaleString()}</p></div>;
}

function ListCard({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-5"><h2 className="mb-4 text-lg font-semibold">{title}</h2><div className="space-y-2">{children}</div></section>;
}

function Row({ label, value }: { label: string; value: number }) {
  return <div className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border)] px-3 py-2 text-sm"><span className="truncate">{label}</span><span className="font-semibold">{value.toLocaleString()}</span></div>;
}

function Empty({ children }: { children: React.ReactNode }) { return <p className="text-sm text-[var(--text-muted)]">{children}</p>; }
function Message({ children }: { children: React.ReactNode }) { return <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] p-6 text-center text-[var(--text-main)]"><div className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-8">{children}</div></div>; }
