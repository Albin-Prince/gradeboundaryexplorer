**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 3 – discrete mathematics, DE4.

## Specification point

Specification content: Refining models and the implications of changes. The specification links this point to: Critical path analysis; Float; Gantt charts and scheduling.

## Key facts and method

Activities with zero float (LST $=$ EST, or LFT $=$ EFT) lie on the **critical path**, the longest path through the network; any delay on a critical activity delays the whole project.

The total float of an activity is LST $-$ EST (equivalently LFT $-$ EFT).

## Worked example

Activities: $A$ duration 3 (no predecessor); $B$ duration 2 (after $A$); $C$ duration 4 (after $A$); $D$ duration 2 (after $B$ and $C$). ESTs: $A=0$, $B=3$, $C=3$, $D=\max(3+2,3+4)=7$. Project duration $=7+2=9$. Backwards, LFT $D=9$, so LFT $B=7$, LFT $C=7$, LFT $A=\min(7-2,7-4)=3$. Critical activities: $A,C,D$ (zero float); $B$ has float $7-3-2=2$.

## Exam tip and common mistake

**Exam tip:** State the critical path by listing activities in order, and calculate float using consistent definitions.

**Common mistake:** Common mistakes: treating float as a property of every activity on the critical path, and forgetting that resource levelling cannot shorten the critical path.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
