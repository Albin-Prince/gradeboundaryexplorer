import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Circle, CheckCircle2 } from "lucide-react";

type Node = { id: string; parent_id: string | null; title: string; content: string; sort_order: number };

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

export function NotesView({ nodes }: { nodes: Node[] }) {
  const tree = useMemo(() => buildTree(nodes), [nodes]);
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

  useEffect(() => {
    const currentActive = selected ? nodes.find((n) => n.id === selected.id) : null;
    if (currentActive) {
      setSelected(currentActive);
    } else if (firstLeaf) {
      setSelected(firstLeaf);
    } else {
      setSelected(null);
    }
  }, [firstLeaf, selected?.id, nodes]);

  useEffect(() => {
    if (tree.length > 0) {
      setExpanded((e) => {
        const next = { ...e };
        let changed = false;
        tree.forEach((n) => {
          if (next[n.id] === undefined) {
            next[n.id] = true;
            changed = true;
          }
        });
        return changed ? next : e;
      });
    }
  }, [tree]);

  if (nodes.length === 0)
    return <p className="text-sm text-[var(--text-muted)]">No notes yet.</p>;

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
            {selected.content?.trim() ? (
              <div
                className="prose prose-invert max-w-none text-[var(--text-main)]"
                dangerouslySetInnerHTML={{ __html: selected.content }}
              />
            ) : (
              <p className="text-sm text-[var(--text-muted)]">Select a topic from the left.</p>
            )}
          </>
        ) : (
          <p className="text-sm text-[var(--text-muted)]">Select a topic from the left.</p>
        )}
      </article>
    </div>
  );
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
