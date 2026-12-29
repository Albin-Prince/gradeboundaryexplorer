**Specification:** AQA A-Level Further Mathematics 7367 — 3.5.1 DA: Graphs (DA1–DA7).

## 1. Graph terminology

A graph consists of vertices joined by edges. Learn the meanings of trail, cycle, connected, degree, subgraph, subdivision, multiple edge, loop, simple graph and tree. The degree of a vertex is the number of edge ends incident at it (a loop contributes 2). A tree is a connected graph with no cycles; a tree on $n$ vertices has $n-1$ edges. A graph is simple if it has no loops or multiple edges.

## 2. Eulerian and Hamiltonian graphs

A connected graph is **Eulerian** if it has a trail that uses every edge exactly once and returns to the start; this happens exactly when every vertex has even degree. It is **semi-Eulerian** if it has an Eulerian trail that starts and ends at different vertices; this happens exactly when there are exactly two vertices of odd degree. A **Hamiltonian** graph has a cycle that visits every vertex exactly once (not necessarily every edge). To prove a graph is not Hamiltonian, look for a vertex whose removal disconnects too many paths, or use degree/cut-vertex arguments.

## 3. Planarity, matrices and isomorphism

Euler's formula for a connected planar graph is $V-E+F=2$, where $F$ includes the exterior face. Kuratowski's theorem: a graph is non-planar if and only if it contains a subdivision of $K_5$ or $K_{3,3}$. The adjacency matrix has entry $a_{ij}=1$ if vertices $i,j$ are adjacent (with conventions for loops) and $0$ otherwise; it records the graph up to ordering of vertices. Two graphs are isomorphic if there is a one-to-one correspondence between vertices and edges preserving adjacency (same structure, possibly relabelled). Complete graphs $K_n$, bipartite graphs and complements are useful examples.

## 4. Worked example

A connected planar graph has $V=8$ and $E=13$. Euler's formula gives $F=2-V+E=2-8+13=7$ faces (including the exterior). If every vertex has even degree, the graph is Eulerian; if exactly two vertices have odd degree, the shortest route using every edge once is an Eulerian trail between those two vertices.

## 5. Exam tips and common mistakes

- Count degrees even for loops and repeated edges carefully.
- Remember Eulerian trails use every **edge** once; Hamiltonian cycles visit every **vertex** once.
- Check connectedness before applying Euler's formula; it applies to connected planar graphs.
- Common mistakes: thinking every Eulerian graph is Hamiltonian, and forgetting the exterior face when using $V-E+F=2$.
