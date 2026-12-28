**Specification:** AQA A-Level Mathematics 7357 — 3.14 M: Probability, M1–M2 (mutually exclusive and independent events, conditional probability, tree and Venn diagrams).

## 1. Basic probability rules

For an event $A$, $0\le P(A)\le1$, $P(A')=1-P(A)$ and $P(\text{impossible})=0$, $P(\text{certain})=1$. The addition rule is

$$
P(A\cup B)=P(A)+P(B)-P(A\cap B).
$$

Events are **mutually exclusive** if they cannot happen together: $P(A\cap B)=0$, so $P(A\cup B)=P(A)+P(B)$.

Events are **independent** if the occurrence of one does not change the probability of the other:

$$
P(A\cap B)=P(A)P(B).
$$

Do not confuse the two ideas: mutually exclusive events with non-zero probability are not independent, because if one occurs the other cannot.

## 2. Conditional probability

For events $A$ and $B$ with $P(B)>0$, the conditional probability of $A$ given $B$ is

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

Rearranging gives the multiplication rule $P(A\cap B)=P(B)P(A\mid B)$. Also $P(A\cap B)=P(A)P(B\mid A)$, so

$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}.
$$

**Worked example.** In a class, 60% of students study Maths, 30% study Physics and 20% study both. The probability a student studies Physics given they study Maths is

$$
P(\text{Physics}\mid\text{Maths})=\frac{0.20}{0.60}=\frac13.
$$

Since $P(\text{Physics})=0.30\ne\frac13$, the events are not independent.

## 3. Tree diagrams, Venn diagrams and two-way tables

- **Tree diagrams:** multiply along branches for intersections, add across branches for unions. For two stages, the second-stage probabilities are conditional on the first outcome. Use the total probability rule: $P(B)=P(A\cap B)+P(A'\cap B)$.
- **Venn diagrams:** label the intersection first, then fill the other regions using $P(A\setminus B)=P(A)-P(A\cap B)$. The whole rectangle has probability 1.
- **Two-way tables:** read row and column totals carefully; a conditional probability restricts the denominator to a row or column total.

**Example.** A bag has 3 red and 2 blue counters. One is taken and not replaced, then a second is taken. $P(\text{RR})=\frac35\cdot\frac24=\frac3{10}$; $P(\text{different colours})=\frac35\cdot\frac24+\frac25\cdot\frac34=\frac35$.

## 4. Exam tips and common mistakes

- Check whether sampling is with or without replacement; probabilities change without replacement.
- For "given that" questions, the sample space reduces to the condition.
- Use $P(A\cap B)=P(A)P(B)$ only when independence is stated or can be justified.
- Remember $P(A\cup B)$ includes the overlap once, not twice.
- A tree diagram's branches from one node must sum to 1.

## 5. Common mistakes

- Assuming events are independent just because there are two outcomes.
- Using $P(A\mid B)=P(A\cap B)/P(A)$ with the wrong denominator.
- Treating mutually exclusive events as independent.
- Forgetting to include all routes to an event in a tree diagram.
