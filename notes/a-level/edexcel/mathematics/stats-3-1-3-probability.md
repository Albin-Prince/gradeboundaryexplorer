**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Statistics Topic 3 Probability (3.1–3.3)

## 1. Mutually exclusive and independent events

Two events $A$ and $B$ are **mutually exclusive** if they cannot happen together: $P(A\cap B)=0$, so $P(A\cup B)=P(A)+P(B)$.

Two events are **independent** if one does not affect the probability of the other:

$$P(A\cap B)=P(A)P(B),\qquad P(A\mid B)=P(A),\qquad P(B\mid A)=P(B).$$

Do not confuse the two ideas: mutually exclusive events with non-zero probability are not independent.

Use Venn diagrams, two-way tables and tree diagrams to organise information. The addition rule is

$$P(A\cup B)=P(A)+P(B)-P(A\cap B),$$

and the complement rule is $P(A')=1-P(A)$.

## 2. Conditional probability

The conditional probability of $A$ given $B$ is

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(B)>0.$$

The multiplication law is $P(A\cap B)=P(A)P(B\mid A)=P(B)P(A\mid B)$. In a tree diagram, multiply along branches for intersections and add probabilities of mutually exclusive routes for a union.

**Worked example.** A bag has 5 red and 3 blue counters. Two counters are taken without replacement. The probability both are red is $\frac58\times\frac47=\frac{5}{14}$. The probability the second is red is $\frac58\times\frac47+\frac38\times\frac57=\frac{5}{14}+\frac{15}{56}=\frac{35}{56}=\frac58$.

## 3. Continuous probability and modelling

For a continuous distribution, probability is represented by the **area under the curve** of its probability density function; no formal density-function calculation is required. In modelling, state assumptions (for example a fair coin or die, independent trials, constant probabilities) and critique them. If an assumption is unrealistic, say how the model would change and whether the probability would be higher or lower.

## 4. Exam tips and common mistakes

- Decide whether sampling is with or without replacement; probabilities change without replacement.
- Check independence by comparing $P(A)$ with $P(A\mid B)$, or $P(A\cap B)$ with $P(A)P(B)$.
- Draw a two-way table or Venn diagram and fill in all regions, using the total to check.
- Remember $P(A\cap B)\ne0$ for independent events in general.
- Interpret the final probability in the context of the question.
