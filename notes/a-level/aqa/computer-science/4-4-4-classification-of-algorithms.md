**Specification:** AQA A-Level Computer Science 7517 — 4.4.4 Classification of algorithms.

## 1. Comparing algorithms

Algorithms can be compared by **time complexity** (how running time grows with input size n) and **space complexity** (how memory use grows). Big-O notation describes the upper bound of growth while ignoring constants and lower-order terms. Common orders are O(1) constant, O(log n) logarithmic, O(n) linear, O(n log n), O(n²) polynomial, O(2ⁿ) exponential and O(n!) factorial.

A function maps a domain to a co-domain. A **permutation** of n distinct objects is an ordering of them, and there are n! permutations. Recognising functions such as linear, polynomial, exponential and logarithmic helps identify complexity classes.

## 2. Tractability and limits

- **Tractable problems** have a polynomial-time (or better) solution. Sorting is tractable because O(n log n) is better than polynomial.
- **Intractable problems** have no known polynomial-time solution, such as many combinatorial problems solved approximately by heuristics.
- Some problems are **non-computable**: no algorithm can solve them at all. The **Halting problem** asks whether a program will eventually halt on a given input. Turing proved that no general algorithm can answer this for every program and input. It shows there are limits to what computers can do, independent of hardware speed or memory.

## 3. Worked example

An algorithm that checks every pair of n items performs n(n - 1)/2 comparisons, so it is O(n²). Doubling n roughly quadruples the work. If each additional input doubles the number of steps (for example generating all subsets), the growth is O(2ⁿ); adding one item doubles the work again, which quickly becomes impractical. A constant-time array lookup is O(1) because the time does not depend on n.

## 4. Exam tips

- Drop constants and lower-order terms: 3n² + 5n + 2 is O(n²).
- State whether best, average or worst case is being described.
- Describe the Halting problem as undecidable; do not attempt to prove it in the exam.

## 5. Common mistakes

- Thinking O(log n) grows faster than O(n).
- Claiming a problem is non-computable just because it is hard in practice.
- Confusing intractable (no efficient known algorithm) with non-computable (no algorithm at all).

## 6. Specification link

AQA 7517, 4.4.4 Classification of algorithms (4.4.4.1–4.4.4.7): comparing algorithms, functions and permutations, Big-O, limits of computation, tractable and intractable problems, non-computable problems and the Halting problem.
