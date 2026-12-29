**Specification:** OCR A-Level Computer Science H446 — 2.3.1 Algorithms (Component 02, Algorithms and programming).

## 1. Analysis and design of algorithms

An algorithm is a finite, unambiguous sequence of steps that solves a problem for valid inputs. **Analysis** identifies inputs, outputs, constraints and edge cases; **design** chooses a method and expresses it as pseudocode, a flowchart or structured English. Test with normal, boundary and invalid data, and trace variables to verify logic. An algorithm should terminate, be correct for all valid inputs and use resources efficiently.

## 2. Efficiency and Big O

Algorithm efficiency considers **time** (number of operations) and **space** (memory used), usually for large inputs $n$. **Big O notation** gives an upper bound on growth:

- $O(1)$ constant: array index, hash table average lookup.
- $O(\log n)$ logarithmic: binary search, balanced tree search.
- $O(n)$ linear: linear search, summing a list.
- $O(n \log n)$: merge sort, quick sort average, efficient comparison sorts.
- $O(n^2)$ polynomial/quadratic: bubble sort, insertion sort worst case, nested loops over the same data.
- $O(2^n)$ exponential: naive recursive Fibonacci or brute-force subsets; grows too fast for large $n$.

To compare algorithms, consider growth as $n$ increases, worst-case and average-case behaviour, constants and memory. An $O(n \log n)$ sort beats $O(n^2)$ for large lists, but for tiny lists a simpler sort may be faster in practice.

## 3. Data structure algorithms

Each structure has characteristic operations:

- **Stack:** push/pop at the top; used for DFS, undo and call stacks.
- **Queue:** enqueue at the rear, dequeue at the front; used for BFS and scheduling.
- **Linked list:** traverse nodes via next pointers; insert/delete by relinking; search is $O(n)$.
- **Trees:** depth-first traversal (pre-order, in-order, post-order) uses recursion or a stack; breadth-first traversal uses a queue and visits level by level. In-order traversal of a BST gives sorted output.
- **Graphs:** DFS explores as far as possible before backtracking; BFS finds shortest paths in unweighted graphs.

## 4. Standard algorithms

- **Linear search:** check items in order; $O(n)$, works on unsorted data.
- **Binary search:** compare with the middle of a sorted list and discard half; $O(\log n)$, requires sorted data and random access.
- **Bubble sort:** repeatedly swap adjacent out-of-order items; $O(n^2)$ average/worst, easy to code, good with early-exit detection for nearly sorted data.
- **Insertion sort:** build a sorted prefix by inserting each item; $O(n^2)$ worst, efficient for small or nearly sorted lists.
- **Merge sort:** divide, sort halves and merge; $O(n \log n)$ guaranteed, stable, uses extra space.
- **Quick sort:** partition around a pivot and recursively sort; average $O(n \log n)$, worst $O(n^2)$ with poor pivot choice, usually in-place.
- **Dijkstra's algorithm:** finds shortest paths from a source in a weighted graph with non-negative weights using a priority queue; greedy relaxation.
- **A* algorithm:** Dijkstra with a heuristic estimate of remaining distance; finds an optimal path when the heuristic is admissible and is often faster on maps.

## 5. Exam tips and common mistakes

- Binary search requires sorted data; do not use it on unsorted lists.
- State the worst-case complexity and explain why, not just the formula.
- In Dijkstra, never finalise a node with a tentative distance that can still be improved; weights must be non-negative.
- Merge sort is stable and guaranteed $O(n \log n)$ but not in-place; quick sort is usually in-place but has a worst-case $O(n^2)$.

## 6. Specification link

OCR A-Level Computer Science H446, 2.3.1 Algorithms.
