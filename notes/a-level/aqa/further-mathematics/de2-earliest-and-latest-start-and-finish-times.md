**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 3 – discrete mathematics, DE2.

## Specification point

Specification content: Earliest and latest start and finish times. The specification links this point to: Critical path analysis.

## Key facts and method

For each activity, the **earliest start time (EST)** is the latest of the earliest finish times of its predecessors; the **earliest finish time (EFT)** is EST plus duration.

Set the LFT of final activities equal to the project completion time (the maximum EFT).

## Worked example

Activities: $A$ duration 3 (no predecessor); $B$ duration 2 (after $A$); $C$ duration 4 (after $A$); $D$ duration 2 (after $B$ and $C$). ESTs: $A=0$, $B=3$, $C=3$, $D=\max(3+2,3+4)=7$. Project duration $=7+2=9$. Backwards, LFT $D=9$, so LFT $B=7$, LFT $C=7$, LFT $A=\min(7-2,7-4)=3$. Critical activities: $A,C,D$ (zero float); $B$ has float $7-3-2=2$.

## Exam tip and common mistake

**Exam tip:** State the critical path by listing activities in order, and calculate float using consistent definitions.

**Common mistake:** Common mistakes: treating float as a property of every activity on the critical path, and forgetting that resource levelling cannot shorten the critical path.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
