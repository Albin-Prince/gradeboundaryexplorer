**Specification:** AQA A-Level Computer Science 7517 — 4.3.1 Graph-traversal.

## 1. Key facts

**Graph traversal** visits every vertex of a graph in a systematic order, using each vertex once. The two main algorithms are **breadth-first search (BFS)** and **depth-first search (DFS)**. Both need a way to record which vertices have already been visited so that loops do not cause infinite repetition.

## 2. Algorithms

- **Breadth-first search** uses a **queue**. Enqueue the start vertex and mark it visited. Repeatedly dequeue a vertex, visit it, then enqueue each unvisited neighbour and mark it visited. BFS explores vertices in order of distance from the start, so it finds a shortest path in an unweighted graph.
- **Depth-first search** uses a **stack** or recursion. Visit the start vertex, then follow one unvisited neighbour as far as possible before backtracking to explore other branches. DFS explores deep paths first and is useful for cycle detection, topological sorting and maze solving.

With an adjacency list, both take **O(V + E)** time; with an adjacency matrix they take **O(V²)** because every possible edge is checked. Ordering of neighbours affects the exact traversal sequence, so state the convention (for example alphabetical order).

## 3. Worked example

For a graph with edges A–B, A–C, B–D, C–D and D–E, start at A and use alphabetical neighbour order. BFS: visit A, enqueue B and C; visit B, enqueue D; visit C (D already seen); visit D, enqueue E; visit E. Order: A, B, C, D, E. DFS: visit A, go to B, then D, then E, backtrack to D, then visit C. Order: A, B, D, E, C.

## 4. Exam tips

- Show the queue or stack state alongside the visited list in a trace.
- Mark a vertex visited when it is pushed or enqueued, not when it is later popped, to avoid duplicates.
- Link BFS to shortest paths in unweighted graphs and DFS to exploring all routes or backtracking.

## 5. Common mistakes

- Using a stack for BFS or a queue for DFS.
- Forgetting the visited set and revisiting vertices.
- Claiming BFS finds the shortest path in a weighted graph; that needs Dijkstra's algorithm.

## 6. Specification link

AQA 7517, 4.3.1 Graph-traversal (4.3.1.1): simple graph-traversal algorithms, breadth-first search and depth-first search.
