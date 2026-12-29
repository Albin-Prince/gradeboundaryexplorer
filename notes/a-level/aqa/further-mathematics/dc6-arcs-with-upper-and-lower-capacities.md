**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 3 – discrete mathematics, DC6.

## Specification point

Specification content: Arcs with upper and lower capacities. The specification links this point to: Maximum flow and the labelling procedure; Flows in networks: cuts and capacity.

## Key facts and method

Multiple sources or sinks can be joined to a new supersource or supersink with arcs of appropriate capacity.

Arcs may have lower as well as upper capacities: subtract the lower bound, adjust vertex supplies/demands, and solve the resulting standard flow problem before adding the lower bound back.

## Worked example

Consider $S\to A$ (capacity 3), $S\to B$ (2), $A\to T$ (2), $B\to T$ (2), $A\to B$ (1).

Send flow 2 along $S\to A\to T$ and flow 2 along $S\to B\to T$, giving a total flow of 4.

No further flow can reach $T$, so the maximum flow is 4.

## Exam tip and common mistake

**Exam tip:** Common mistakes: exceeding an arc capacity when adding flow along a path, and forgetting that cut capacity counts only arcs from the source

**Common mistake:** Do not apply the rule for DC6 without checking its stated conditions or domain.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
