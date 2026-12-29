**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 3 – discrete mathematics, DE1.

## Specification point

Specification content: Constructing a precedence network with activity-on-node. The specification links this point to: Critical path analysis.

## Key facts and method

Each activity is represented by a node with its duration.

Directed arcs show precedence constraints: an arc from activity $A$ to activity $B$ means $B$ cannot start until $A$ is complete.

Dummy activities may be needed in activity-on-arc representations to show precedence without consuming time or resources.

## Worked example

Activities: $A$ duration 3 (no predecessor); $B$ duration 2 (after $A$); $C$ duration 4 (after $A$); $D$ duration 2 (after $B$ and $C$). ESTs: $A=0$, $B=3$, $C=3$, $D=\max(3+2,3+4)=7$. Project duration $=7+2=9$. Backwards, LFT $D=9$, so LFT $B=7$, LFT $C=7$, LFT $A=\min(7-2,7-4)=3$. Critical activities: $A,C,D$ (zero float); $B$ has float $7-3-2=2$.

## Exam tip and common mistake

**Exam tip:** Draw the network carefully from precedence information; check every activity's predecessors.

**Common mistake:** State the critical path by listing activities in order, and calculate float using consistent definitions.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
