**Specification:** AQA A-Level Further Mathematics 7367 — 3.5.3 DC: Network flows (DC1–DC6).

## 1. Flow networks and cuts

A flow network has a source $S$, sink $T$, directed arcs with capacities, and a feasible flow satisfying capacity constraints and flow conservation at every intermediate vertex. A **cut** partitions the vertices into two sets, one containing $S$ and the other $T$. Its capacity is the sum of the capacities of arcs directed from the $S$-side to the $T$-side. The value of any flow is at most the capacity of every cut.

## 2. Max-flow min-cut theorem

The maximum flow from $S$ to $T$ equals the minimum cut capacity. To find a maximum flow, start with a feasible flow (often zero) and repeatedly find an augmenting path from $S$ to $T$ in the residual network, increasing flow along forward arcs and decreasing flow along backward arcs, until no augmenting path exists. Then the flow is maximum, and the set of vertices reachable from $S$ in the final residual network defines a minimum cut.

## 3. Supersources, supersinks and capacities

Multiple sources or sinks can be joined to a new supersource or supersink with arcs of appropriate capacity. Arcs may have lower as well as upper capacities: subtract the lower bound, adjust vertex supplies/demands, and solve the resulting standard flow problem before adding the lower bound back. Interpret the maximum flow in context (for example, maximum number of vehicles per hour or maximum supply through a pipeline network).

## 4. Worked example

Consider $S\to A$ (capacity 3), $S\to B$ (2), $A\to T$ (2), $B\to T$ (2), $A\to B$ (1). Send flow 2 along $S\to A\to T$ and flow 2 along $S\to B\to T$, giving a total flow of 4. No further flow can reach $T$, so the maximum flow is 4. The cut separating $\{S,A,B\}$ from $\{T\}$ has capacity $2+2=4$, which equals the flow, confirming the max-flow min-cut theorem.

## 5. Exam tips and common mistakes

- Track residual capacities carefully when augmenting along backward arcs.
- Show the final flow on each arc and state the value and a minimum cut.
- Check flow conservation at every intermediate vertex.
- Common mistakes: exceeding an arc capacity when adding flow along a path, and forgetting that cut capacity counts only arcs from the source side to the sink side.
