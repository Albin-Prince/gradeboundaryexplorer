**Specification:** AQA A-Level Further Mathematics 7367 — 3.5.5 DE: Critical path analysis (DE1–DE6).

## 1. Activity-on-node networks

Each activity is represented by a node with its duration. Directed arcs show precedence constraints: an arc from activity $A$ to activity $B$ means $B$ cannot start until $A$ is complete. Dummy activities may be needed in activity-on-arc representations to show precedence without consuming time or resources. Construct the network from the immediate predecessors given in the question, and check that all precedence relations are represented.

## 2. Earliest and latest times

For each activity, the **earliest start time (EST)** is the latest of the earliest finish times of its predecessors; the **earliest finish time (EFT)** is EST plus duration. For the project, work backwards: the **latest finish time (LFT)** of an activity is the earliest of the latest start times of its successors; the **latest start time (LST)** is LFT minus duration. Set the LFT of final activities equal to the project completion time (the maximum EFT).

## 3. Critical path, float and resources

Activities with zero float (LST $=$ EST, or LFT $=$ EFT) lie on the **critical path**, the longest path through the network; any delay on a critical activity delays the whole project. The total float of an activity is LST $-$ EST (equivalently LFT $-$ EFT). Gantt (cascade) charts show activities on a time axis; resource histograms show total resource use over time. Resource levelling uses float to shift non-critical activities so that resource demand is smoother or within limits, without extending the project beyond its critical path length.

## 4. Worked example

Activities: $A$ duration 3 (no predecessor); $B$ duration 2 (after $A$); $C$ duration 4 (after $A$); $D$ duration 2 (after $B$ and $C$). ESTs: $A=0$, $B=3$, $C=3$, $D=\max(3+2,3+4)=7$. Project duration $=7+2=9$. Backwards, LFT $D=9$, so LFT $B=7$, LFT $C=7$, LFT $A=\min(7-2,7-4)=3$. Critical activities: $A,C,D$ (zero float); $B$ has float $7-3-2=2$.

## 5. Exam tips and common mistakes

- Draw the network carefully from precedence information; check every activity's predecessors.
- Remember EST uses max over predecessors, while LFT uses min over successors.
- State the critical path by listing activities in order, and calculate float using consistent definitions.
- Common mistakes: treating float as a property of every activity on the critical path, and forgetting that resource levelling cannot shorten the critical path.
