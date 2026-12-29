**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 3 – discrete mathematics, DC3.

## Specification point

Specification content: The maximum flow minimum cut theorem. The specification links this point to: Maximum flow and the labelling procedure.

## Key facts and method

The maximum flow from $S$ to $T$ equals the minimum cut capacity.

To find a maximum flow, start with a feasible flow (often zero) and repeatedly find an augmenting path from $S$ to $T$ in the residual network, increasing flow along forward arcs and decreasing flow along backward arcs, until no augmenting path exists.

## Worked example

Consider $S\to A$ (capacity 3), $S\to B$ (2), $A\to T$ (2), $B\to T$ (2), $A\to B$ (1).

Send flow 2 along $S\to A\to T$ and flow 2 along $S\to B\to T$, giving a total flow of 4.

No further flow can reach $T$, so the maximum flow is 4.

## Exam tip and common mistake

**Exam tip:** Show the final flow on each arc and state the value and a minimum cut.

**Common mistake:** Common mistakes: exceeding an arc capacity when adding flow along a path, and forgetting that cut capacity counts only arcs from the source

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
