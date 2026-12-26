import { useEffect, useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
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

type NoteNode = Node & { children: NoteNode[] };
type LiveContent = Record<string, { html: string; error?: string }>;

function buildTree(nodes: Node[]): NoteNode[] {
  const map = new Map<string, NoteNode>();
  nodes.forEach((n) => map.set(n.id, { ...n, children: [] }));
  const roots: NoteNode[] = [];
  nodes.forEach((n) => {
    const item = map.get(n.id);
    if (!item) return;
    const parent = n.parent_id ? map.get(n.parent_id) : undefined;
    if (parent) parent.children.push(item);
    else roots.push(item);
  });
  const sortRec = (arr: NoteNode[]) => {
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
    function find(arr: NoteNode[]): NoteNode | null {
      for (const n of arr) {
        if (n.content && n.content.trim()) return n;
        const f = find(n.children);
        if (f) return f;
      }
      return null;
    }
    return find(tree) || tree[0]?.children?.[0] || tree[0] || null;
  }, [tree]);

  const [selected, setSelected] = useState<NoteNode | null>(firstLeaf);
  const [expanded, setExpanded] = useState<Record<string, boolean>>(() => {
    const e: Record<string, boolean> = {};
    tree.forEach((n) => (e[n.id] = true));
    return e;
  });
  const [liveContent, setLiveContent] = useState<LiveContent>({});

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

  if (initialNodes.length === 0)
    return <p className="text-sm text-[var(--text-muted)]">No notes yet.</p>;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[290px_1fr]">
      <aside className="space-y-1 rounded-lg border border-border bg-card p-3 shadow-[var(--shadow-card)] lg:sticky lg:top-20">
        <p className="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Syllabus Topics
        </p>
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
      <article className="rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
        {selected ? (
          <div className="max-w-3xl">
            <h2 className="font-serif-display mb-4 border-b border-border pb-3 text-2xl font-semibold text-foreground sm:text-3xl">
              {selected.title}
            </h2>
            <NoteContent selected={selected} liveContent={liveContent} />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Select a topic from the syllabus tree.</p>
        )}
      </article>
    </div>
  );
}

function NoteContent({ selected, liveContent }: { selected: NoteNode; liveContent: LiveContent }) {
  const googleDocUrl =
    selected.source_type === "google_doc" && selected.source_url ? selected.source_url : null;
  const cached = liveContent[selected.id];

  if (googleDocUrl) {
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
          <p className="text-sm text-red-500">
            Could not load live Google Doc content: {cached.error}
          </p>
          <a
            href={googleDocUrl}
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

type TreeBranchProps = {
  node: NoteNode;
  depth: number;
  expanded: Record<string, boolean>;
  setExpanded: Dispatch<SetStateAction<Record<string, boolean>>>;
  selected: NoteNode | null;
  setSelected: Dispatch<SetStateAction<NoteNode | null>>;
};

function TreeBranch({
  node,
  depth,
  expanded,
  setExpanded,
  selected,
  setSelected,
}: TreeBranchProps) {
  const hasChildren = node.children.length > 0;
  const isOpen = expanded[node.id];
  const isSelected = selected?.id === node.id;
  const isLeaf = !hasChildren;
  return (
    <div>
      <div
        className={`group flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
          isSelected ? "bg-accent font-semibold text-primary" : "text-foreground/85 hover:bg-muted"
        }`}
        style={{ paddingLeft: 8 + depth * 14 }}
      >
        {hasChildren ? (
          <button
            type="button"
            onClick={() => setExpanded((e) => ({ ...e, [node.id]: !e[node.id] }))}
            aria-expanded={Boolean(isOpen)}
            aria-label={`${isOpen ? "Collapse" : "Expand"} ${node.title}`}
            className="grid h-5 w-5 place-items-center"
          >
            {isOpen ? (
              <ChevronDown className="h-3 w-3" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
            )}
          </button>
        ) : (
          <span className="grid h-5 w-5 place-items-center">
            <CheckCircle2 className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
          </span>
        )}
        {!isLeaf && depth === 0 && <Circle className="h-3 w-3 text-[var(--text-muted)]" />}
        <button
          type="button"
          onClick={() => setSelected(node)}
          aria-current={isSelected ? "true" : undefined}
          className="flex-1 truncate text-left"
        >
          {node.title}
        </button>
      </div>
      {hasChildren && isOpen && (
        <div>
          {node.children.map((c) => (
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
