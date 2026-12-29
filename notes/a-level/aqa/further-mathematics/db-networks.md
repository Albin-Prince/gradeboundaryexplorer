**Specification:** AQA A-Level Further Mathematics 7367 — 3.5.2 DB: Networks (DB1–DB5).

## 1. Networks and spanning trees

A network is a graph with weighted arcs (edges) whose weights represent quantities such as distance or cost. A spanning tree connects all vertices with no cycles; a minimum spanning tree minimises total weight. **Kruskal's algorithm** selects edges in increasing weight, rejecting any that forms a cycle; **Prim's algorithm** starts at a vertex and repeatedly adds the shortest edge connecting the growing tree to a new vertex. Both produce a minimum spanning tree for a connected network.

## 2. Route inspection

The route inspection (Chinese postman) problem seeks a shortest closed route using every edge at least once. If all vertices have even degree, an Eulerian circuit is optimal. If there are an even number (usually two or four) of odd vertices, identify the odd vertices, find a minimum-weight perfect matching between them using shortest-path distances, and duplicate those paths. The minimum route length is the sum of all edge weights plus the minimum total weight of the duplicated paths.

## 3. Travelling salesperson bounds

The travelling salesperson problem seeks a shortest Hamiltonian cycle. Exact solution is impractical for large networks, so use bounds. **Upper bounds** come from any valid tour, such as the nearest-neighbour algorithm (start at a vertex, repeatedly visit the nearest unvisited vertex, then return to start). A **lower bound** is a value no tour can beat: for example, half the sum of the two smallest edge weights at each vertex, rounded up when weights are integers. A minimum spanning tree gives another lower bound; adding edges to complete a cycle refines the bound. Evaluate and refine models by checking whether assumptions such as symmetric distances are realistic.

## 4. Worked example

For a network whose edges sum to 20 and whose only odd vertices are $A$ and $B$ at shortest-path distance 4, the shortest route inspection length is $20+4=24$. For a travelling salesperson tour from a nearest-neighbour heuristic of length 27, 27 is an upper bound; a lower bound might be 22, so the optimum lies between 22 and 27.

## 5. Exam tips and common mistakes

- Show the order in which edges are chosen in Kruskal's or Prim's algorithm.
- For route inspection, pair odd vertices using shortest-path distances, not just direct edge weights.
- State clearly that an upper bound comes from a valid tour and a lower bound is a value no tour can beat.
- Common mistakes: confusing minimum spanning tree with travelling salesperson tour, and forgetting to round a lower bound up to an integer when weights are integers.
