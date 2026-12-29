**Specification:** AQA A-Level Computer Science 7517 — 4.2.4 Graphs.

## 1. Key facts

A **graph** is a set of **vertices** (nodes) connected by **edges**. A graph can be **undirected** (edges have no direction) or **directed** (edges have arrows). A **weighted** graph gives each edge a number such as distance or cost. Other terms include adjacent vertices, degree, path, cycle and connected graph.

## 2. Representations

- **Adjacency matrix:** a 2D array where matrix[i][j] = 1 (or the weight) if there is an edge from vertex i to vertex j. It uses **O(V²)** space and checks whether an edge exists in O(1). It is good for dense graphs.
- **Adjacency list:** for each vertex, a list of its neighbours (with weights). It uses **O(V + E)** space and is better for sparse graphs. Checking an edge can take O(degree).

## 3. Worked example

For vertices A, B, C with undirected edges A–B (weight 4), B–C (weight 2) and A–C (weight 5), an adjacency matrix is:

|   | A | B | C |
| --- | --- | --- | --- |
| A | 0 | 4 | 5 |
| B | 4 | 0 | 2 |
| C | 5 | 2 | 0 |

An adjacency list is A: [(B, 4), (C, 5)]; B: [(A, 4), (C, 2)]; C: [(A, 5), (B, 2)]. The matrix is symmetric because the graph is undirected; a directed graph need not be symmetric.

## 4. Applications

Graphs model social networks, road networks, computer networks, dependency graphs in project planning, state spaces in search and weighted route planning. Weighted graphs are used with shortest-path algorithms such as Dijkstra's algorithm.

## 5. Exam tips

- State whether the graph is directed or undirected before drawing its representation.
- In an undirected graph, a self-loop contributes 2 to the degree of its vertex.
- Choose an adjacency list for sparse graphs and a matrix when fast edge lookup or dense data matters.

## 6. Common mistakes

- Forgetting that an undirected edge appears twice in an adjacency matrix.
- Confusing a path with a cycle, or mixing up in-degree and out-degree in directed graphs.
- Storing weights as 1 in a weighted graph's matrix.

## 7. Specification link

AQA 7517, 4.2.4 Graphs (4.2.4.1): vertices, edges, directed and weighted graphs, adjacency matrix and adjacency list representations.
