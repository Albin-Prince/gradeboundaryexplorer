**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 3 – discrete mathematics, DC2.

## Specification point

Specification content: The value of a cut. The specification links this point to: Flows in networks: cuts and capacity.

## Key facts and method

A flow network has a source $S$, sink $T$, directed arcs with capacities, and a feasible flow satisfying capacity constraints and flow conservation at every intermediate vertex.

A **cut** partitions the vertices into two sets, one containing $S$ and the other $T$.

The value of any flow is at most the capacity of every cut.

## Worked example

Consider $S\to A$ (capacity 3), $S\to B$ (2), $A\to T$ (2), $B\to T$ (2), $A\to B$ (1).

Send flow 2 along $S\to A\to T$ and flow 2 along $S\to B\to T$, giving a total flow of 4.

No further flow can reach $T$, so the maximum flow is 4.

## Exam tip and common mistake

**Exam tip:** Show the final flow on each arc and state the value and a minimum cut.

**Common mistake:** Common mistakes: exceeding an arc capacity when adding flow along a path, and forgetting that cut capacity counts only arcs from the source

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
