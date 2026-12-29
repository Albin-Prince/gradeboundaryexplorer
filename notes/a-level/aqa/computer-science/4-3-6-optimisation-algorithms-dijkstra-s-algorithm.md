**Specification:** AQA A-Level Computer Science 7517 — 4.3.6 Optimisation algorithms (4.3.6.1 Dijkstra's shortest path algorithm).

## 1. Key facts

**Dijkstra's algorithm** finds the shortest path from a start vertex to every other vertex in a **weighted graph with non-negative edge weights**. It is an example of a greedy optimisation algorithm: at each step it finalises the unvisited vertex with the smallest known distance from the start. AQA does not require you to memorise the steps, but you must understand and trace the algorithm.

## 2. Method

1. Set the distance to the start vertex to 0 and all other distances to infinity. Mark all vertices unvisited.
2. Choose the unvisited vertex with the smallest tentative distance and mark it visited.
3. For each unvisited neighbour, calculate the distance through the current vertex. If this is smaller than the neighbour's current tentative distance, update it and record the predecessor.
4. Repeat until all vertices are visited or the target is finalised.

The predecessor pointers reconstruct the shortest path. With a simple array implementation, Dijkstra takes **O(V²)** time. With a binary heap priority queue it takes **O((V + E) log V)**. The algorithm fails with negative weights because a shorter route could be found later through a vertex already finalised.

## 3. Worked example

Graph: A–B = 4, A–C = 1, C–B = 2, B–D = 5, C–D = 8. Start at A. Distances initially A 0, B ∞, C ∞, D ∞. Finalise A (0): update B = 4, C = 1. Finalise C (1): update B via C to 1 + 2 = 3 (better than 4), D via C to 9. Finalise B (3): update D via B to 3 + 5 = 8 (better than 9). Finalise D (8). Shortest distances: B 3 via A–C–B, C 1, D 8 via A–C–B–D.

## 4. Apps and exam tips

Dijkstra is used in satellite navigation, network routing and games. Show a distance table and predecessor column after each step; state which vertex is finalised next. A common mistake is updating a visited vertex or using an unweighted BFS for weighted edges.

## 5. Specification link

AQA 7517, 4.3.6 Optimisation algorithms (4.3.6.1): tracing Dijkstra's shortest path algorithm and its applications.
