**Specification:** OCR A-Level Computer Science H446 — 1.4.2 Data structures (Component 01, Computer systems).

## 1. Arrays, records, lists and tuples

An **array** stores elements of the same type in contiguous memory, accessed by index; 1D arrays are lists, 2D arrays are grids or tables, and 3D arrays are cubes or tables of grids. Indexing gives $O(1)$ access but insertion or deletion may need shifting.

A **record** groups fields of different types under one name, such as a student record with ID, name and date of birth. A **list** is an ordered collection that may grow or shrink; in Python lists can hold mixed types. A **tuple** is an ordered, usually immutable collection, useful for fixed groups such as coordinates. Choosing a structure depends on access pattern, mutability, ordering requirements and memory.

## 2. Linked lists, stacks and queues

A **linked list** stores nodes with data and a pointer/next reference. Insertion and deletion are efficient once the position is known, because only pointers change, but traversal is sequential and extra memory stores pointers.

A **stack** is last-in, first-out (LIFO): push adds to the top, pop removes from the top, and peek reads the top. Stacks are used for function calls, undo, expression evaluation and depth-first search. A **queue** is first-in, first-out (FIFO): enqueue adds at the rear and dequeue removes from the front. Queues are used for scheduling, buffers and breadth-first search. Both can be implemented with arrays (using pointers) or linked lists.

## 3. Trees, binary search trees and graphs

A **tree** is a connected acyclic structure with a root and parent-child relationships; **binary trees** have at most two children per node. A **binary search tree (BST)** keeps smaller keys in the left subtree and larger keys in the right. In-order traversal visits left subtree, node, right subtree and produces keys in sorted order; pre-order and post-order are used for copying and expression trees. Average search is $O(\log n)$ when balanced, but a skewed BST becomes $O(n)$.

A **graph** has vertices and edges; edges can be **directed** (one-way) or **undirected** (two-way) and may be weighted. Graphs model networks, maps and dependencies. Traversal uses depth-first search (DFS, often with a stack/recursion) or breadth-first search (BFS, with a queue); Dijkstra's algorithm finds shortest paths in non-negative weighted graphs.

## 4. Hash tables

A **hash table** stores key-value pairs by computing a hash of the key to choose a bucket. Average lookup, insertion and deletion are $O(1)$, making hash tables excellent for dictionaries, sets and caches. Collisions occur when two keys map to the same bucket and are handled by chaining (a list per bucket) or open addressing (probing). Performance degrades if the table is too full; rehashing restores load factor. Hash tables do not keep keys sorted.

## 5. Exam tips and common mistakes

- Stack = LIFO; queue = FIFO. Do not mix up push/pop and enqueue/dequeue.
- In a BST, duplicates need a stated rule (for example, right subtree holds greater-or-equal keys).
- Array access is fast, but insertion in the middle requires shifting elements.
- Hash tables trade ordering for speed and need collision handling.

## 6. Specification link

OCR A-Level Computer Science H446, 1.4.2 Data structures.
