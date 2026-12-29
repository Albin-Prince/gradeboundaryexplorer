**Specification:** Edexcel GCSE Mathematics 1MA1 (Foundation tier) · **Topic:** Probability · **Spec references:** P1–P8 (plus N5 systematic listing)

## 6. Dependent events and tree diagrams (P8)

When items are chosen **without replacement**, the number of items left changes, so the second probability changes.

![Tree diagram for taking two counters without replacement from 4 red and 3 blue counters](images/edexcel/maths-foundation/edexcel-f-tree-diagram.png)

**Example:** a bag has $4$ red and $3$ blue counters. Two counters are taken without replacement.

- First counter: $P(R) = \frac{4}{7}$, $P(B) = \frac{3}{7}$.
- If the first is red, $3$ red and $3$ blue remain: $P(R|R) = \frac{3}{6} = \frac{1}{2}$ and $P(B|R) = \frac{3}{6} = \frac{1}{2}$.
- If the first is blue, $4$ red and $2$ blue remain: $P(R|B) = \frac{4}{6} = \frac{2}{3}$ and $P(B|B) = \frac{2}{6} = \frac{1}{3}$.

Multiply along branches and add branches for the event you want:

$$P(RR) = \frac{4}{7} \times \frac{1}{2} = \frac{4}{14} = \frac{2}{7}$$

$$P(\text{one of each}) = P(RB) + P(BR) = \frac{4}{7} \times \frac{1}{2} + \frac{3}{7} \times \frac{2}{3} = \frac{4}{14} + \frac{6}{21} = \frac{12}{42} + \frac{12}{42} = \frac{24}{42} = \frac{4}{7}$$

Always state the assumption that choices are random and that "without replacement" means the second probability uses the reduced total.

## Worked examples — Worked example 1 (easy)

A fair six-sided dice is rolled once.

(a) Work out the probability of rolling an even number.  
(b) Work out the probability of not rolling a $6$.  
(c) The dice is rolled $60$ times. How many sixes would you expect?

**(a)** The even outcomes are $2, 4, 6$, so $3$ favourable outcomes out of $6$:

$$P(\text{even}) = \frac{3}{6} = \frac{1}{2}$$

**(b)** $P(6) = \frac{1}{6}$, so:

$$P(\text{not }6) = 1 - \frac{1}{6} = \frac{5}{6}$$

**(c)** Expected number $= P(6) \times 60 = \frac{1}{6} \times 60 = 10$.

**Answer:** (a) $\frac{1}{2}$  (b) $\frac{5}{6}$  (c) $10$

Specification link: check the current Pearson Edexcel GCSE Mathematics specification (1MA1 Foundation) for this topic.
