import { useEffect, useMemo, useState } from "react";
import DOMPurify from "dompurify";
import { ChevronDown, ChevronRight, Circle, CheckCircle2 } from "lucide-react";
import { fetchGDocContent } from "@/lib/gdoc-client";

type Node = {
  id: string;
  parent_id: string | null;
  title: string;
  content: string;
  sort_order: number;
  source_type?: string | null;
  source_url?: string | null;
};

function buildTree(nodes: Node[]) {
  const map = new Map<string, any>();
  nodes.forEach((n) => map.set(n.id, { ...n, children: [] }));
  const roots: any[] = [];
  nodes.forEach((n) => {
    if (n.parent_id && map.has(n.parent_id)) map.get(n.parent_id).children.push(map.get(n.id));
    else roots.push(map.get(n.id));
  });
  const sortRec = (arr: any[]) => {
    arr.sort((a, b) => a.sort_order - b.sort_order);
    arr.forEach((c) => sortRec(c.children));
  };
  sortRec(roots);
  return roots;
}

// Note content is admin-supplied HTML rendered with dangerouslySetInnerHTML,
// so it goes through a real parser-based sanitiser rather than regexes (which
// can be bypassed with entity encoding or malformed markup).
const PURIFY_CONFIG = {
  USE_PROFILES: { html: true },
  FORBID_TAGS: ["script", "style", "iframe", "object", "embed", "form", "input", "button"],
  FORBID_ATTR: ["srcdoc"],
  ALLOW_DATA_ATTR: false,
};

function sanitizeHtml(html: string): string {
  if (typeof window === "undefined") {
    // There is no DOM to parse against during SSR; render plain text rather
    // than trusting the source string.
    return html.replace(/<[^>]*>/g, " ");
  }
  return DOMPurify.sanitize(html, PURIFY_CONFIG);
}

export function NotesView({ nodes: initialNodes }: { nodes: Node[] }) {
  const tree = useMemo(() => buildTree(initialNodes), [initialNodes]);
  const firstLeaf = useMemo(() => {
    function find(arr: any[]): any | null {
      for (const n of arr) {
        if (n.content && n.content.trim()) return n;
        const f = find(n.children);
        if (f) return f;
      }
      return null;
    }
    return find(tree) || tree[0]?.children?.[0] || tree[0] || null;
  }, [tree]);

  const [selected, setSelected] = useState<any>(firstLeaf);
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const e: Record<string, boolean> = {};
    tree.forEach((n) => (e[n.id] = true));
    return e;
  });
  const [liveContent, setLiveContent] = useState<Record<string, { html: string; error?: string }>>({});

  // Fetch live Google Doc content client-side for selected note
  useEffect(() => {
    if (!selected?.source_url || selected.source_type !== "google_doc") return;

    const url = selected.source_url;
    const id = selected.id;

    // Use cached content if already fetched
    if (liveContent[id]) return;

    setLiveContent((prev) => ({ ...prev, [id]: { html: "", error: "" } }));

    fetchGDocContent(url)
      .then((html) => {
        setLiveContent((prev) => ({ ...prev, [id]: { html } }));
      })
      .catch((e) => {
        const msg = e instanceof Error ? e.message : "Failed to load Google Doc";
        setLiveContent((prev) => ({ ...prev, [id]: { html: "", error: msg } }));
      });
  }, [selected?.id, selected?.source_url, selected?.source_type, liveContent]);

  if (initialNodes.length === 0) return <p className="text-sm text-[var(--text-muted)]">No notes yet.</p>;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-1 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-3">
        {tree.map((n) => (
          <TreeBranch
            key={n.id}
            node={n}
            depth={0}
            expanded={expanded}
            setExpanded={setExpanded}
            selected={selected}
            setSelected={setSelected}
          />
        ))}
      </aside>
      <article className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6">
        {selected ? (
          <>
            <h2 className="mb-4 text-2xl font-bold text-[var(--text-main)]">{selected.title}</h2>
            <NoteContent selected={selected} liveContent={liveContent} />
          </>
        ) : (
          <p className="text-sm text-[var(--text-muted)]">Select a topic from the left.</p>
        )}
      </article>
    </div>
  );
}

function NoteContent({ selected, liveContent }: { selected: any; liveContent: Record<string, { html: string; error?: string }> }) {
  const isGoogleDoc = selected.source_type === "google_doc" && selected.source_url;
  const cached = liveContent[selected.id];

  if (isGoogleDoc) {
    if (!cached) {
      return (
        <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--border)] border-t-blue-500" />
          Loading live Google Doc content…
        </div>
      );
    }
    if (cached.error) {
      return (
        <div className="space-y-2">
          <p className="text-sm text-red-500">Could not load live Google Doc content: {cached.error}</p>
          <a
            href={selected.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-500 hover:underline"
          >
            View in Google Docs
          </a>
        </div>
      );
    }
    return (
      <div
        className="notes-content rich-text-content max-w-none text-[var(--text-main)]"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(cached.html) }}
      />
    );
  }

  // Fallback to database content
  if (selected.content?.trim()) {
    return (
      <div
        className="notes-content rich-text-content max-w-none text-[var(--text-main)]"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(selected.content) }}
      />
    );
  }

  return <p className="text-sm text-[var(--text-muted)]">Select a topic from the left.</p>;
}

function TreeBranch({ node, depth, expanded, setExpanded, selected, setSelected }: any) {
  const hasChildren = node.children?.length > 0;
  const isOpen = expanded[node.id];
  const isSelected = selected?.id === node.id;
  const isLeaf = !hasChildren;
  return (
    <div>
      <div
        className={`group flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
          isSelected ? "bg-blue-600/10 text-blue-500" : "hover:bg-[var(--card-alt-bg)]"
        }`}
        style={{ paddingLeft: 8 + depth * 14 }}
      >
        {hasChildren ? (
          <button
            onClick={() => setExpanded((e: any) => ({ ...e, [node.id]: !e[node.id] }))}
            className="grid h-5 w-5 place-items-center"
          >
            {isOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
          </button>
        ) : (
          <span className="grid h-5 w-5 place-items-center">
            <CheckCircle2 className="h-3 w-3 text-green-500" />
          </span>
        )}
        {!isLeaf && depth === 0 && <Circle className="h-3 w-3 text-[var(--text-muted)]" />}
        <button onClick={() => setSelected(node)} className="flex-1 truncate text-left">
          {node.title}
        </button>
      </div>
      {hasChildren && isOpen && (
        <div>
          {node.children.map((c: any) => (
            <TreeBranch
              key={c.id}
              node={c}
              depth={depth + 1}
              expanded={expanded}
              setExpanded={setExpanded}
              selected={selected}
              setSelected={setSelected}
            />
          ))}
        </div>
      )}
    </div>
  );
}
