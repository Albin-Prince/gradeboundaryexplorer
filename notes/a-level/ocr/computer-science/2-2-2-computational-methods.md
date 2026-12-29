**Specification:** OCR A-Level Computer Science H446 — 2.2.2 Computational methods (Component 02, Algorithms and programming).

## 1. Computational solvability and recognition

A problem is **solvable by computational methods** when it has clearly defined inputs, outputs, rules and finite steps that a computer can perform. **Problem recognition** is identifying that a problem exists and that computation can help. Good candidates have repetitive or large-scale operations, clear rules, structured data and measurable outputs; poor candidates depend on vague human judgement, inaccessible data or unbounded creativity.

## 2. Decomposition and divide and conquer

**Problem decomposition** breaks a complex problem into smaller sub-problems that can be solved and tested separately, then combined. **Divide and conquer** repeatedly splits a problem into smaller instances, solves the base cases and merges the results. Merge sort is a classic example: split the list in half until single elements remain, then merge sorted halves. It gives $O(n \log n)$ time but uses extra space for merging. Divide and conquer suits independent sub-problems and parallel processing.

## 3. Abstraction and computational techniques

**Abstraction** removes irrelevant detail and models only what matters. In computational methods, learners should know:

- **Backtracking:** build a solution step by step and undo choices when they lead to a dead end; used in mazes, sudoku and constraint satisfaction.
- **Data mining:** find patterns and relationships in large datasets; used in marketing, science and fraud detection.
- **Heuristics:** rules of thumb that find good-enough solutions quickly when exact methods are too slow; used in routing, games and optimisation, but no guarantee of optimality.
- **Performance modelling:** predict how a system behaves under load using mathematical or simulation models, helping capacity planning without testing every scenario.
- **Pipelining:** overlap stages of a process so several items are in progress at once, increasing throughput.
- **Visualisation:** represent data graphically (charts, heat maps, simulations) to reveal patterns and support decisions.

## 4. Worked example

Finding a route on a map can be decomposed into graph representation, route search and route display. A heuristic such as straight-line distance helps A* search focus on promising nodes. Visualising traffic layers helps planners see bottlenecks, while performance modelling estimates whether the routing service can cope with morning demand. Each technique adds a different kind of support rather than replacing exact reasoning.

## 5. Exam tips and common mistakes

- Match the technique to the scenario: heuristic for speed with approximate results; backtracking for constraint puzzles; data mining for discovering patterns.
- A heuristic does not guarantee an optimal solution; say so when evaluating.
- Decomposition is about breaking the problem into parts; abstraction is about simplifying detail.
- Give a benefit and a limitation for each method you discuss.

## 6. Specification link

OCR A-Level Computer Science H446, 2.2.2 Computational methods.
