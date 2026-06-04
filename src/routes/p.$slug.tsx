import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getPage, loadPages, type CustomPage } from "@/lib/pages-store";

export const Route = createFileRoute("/p/$slug")({
  component: ViewPage,
});

function ViewPage() {
  const { slug } = Route.useParams();
  const [page, setPage] = useState<CustomPage | null | undefined>(undefined);
  const [allPages, setAllPages] = useState<CustomPage[]>([]);

  useEffect(() => {
    setPage(getPage(slug) ?? null);
    setAllPages(loadPages());
  }, [slug]);

  if (page === undefined) return <div className="p-10">Loading…</div>;
  if (page === null) {
    return (
      <div className="flex min-h-screen items-center justify-center p-10 text-center">
        <div>
          <h1 className="text-2xl font-bold">Page not found</h1>
          <Link to="/" className="mt-4 inline-block text-blue-600 hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  const download = (name: string, dataUrl: string) => {
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = name;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <header className="border-b bg-white px-6 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link to="/" className="text-sm text-blue-600 hover:underline">
            ← Home
          </Link>
          <nav className="flex gap-3 text-sm">
            {allPages.map((p) => (
              <Link
                key={p.slug}
                to="/p/$slug"
                params={{ slug: p.slug }}
                className={p.slug === slug ? "font-semibold" : "text-gray-600 hover:underline"}
              >
                {p.title}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl p-6">
        <h1 className="mb-6 text-4xl font-bold">{page.title}</h1>

        {page.text && (
          <div className="prose mb-8 whitespace-pre-wrap text-gray-800">{page.text}</div>
        )}

        {page.images.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-3 text-xl font-semibold">Photos</h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {page.images.map((img, i) => (
                <img
                  key={i}
                  src={img.dataUrl}
                  alt={img.name}
                  className="w-full rounded-lg object-cover shadow"
                />
              ))}
            </div>
          </section>
        )}

        {page.files.length > 0 && (
          <section>
            <h2 className="mb-3 text-xl font-semibold">Downloads</h2>
            <ul className="space-y-2">
              {page.files.map((f, i) => (
                <li key={i}>
                  <button
                    onClick={() => download(f.name, f.dataUrl)}
                    className="flex w-full items-center gap-3 rounded-lg border bg-white p-3 text-left shadow-sm hover:bg-gray-50"
                  >
                    <span className="text-2xl">📎</span>
                    <div>
                      <div className="font-medium">{f.name}</div>
                      <div className="text-xs text-gray-500">Click to download</div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
