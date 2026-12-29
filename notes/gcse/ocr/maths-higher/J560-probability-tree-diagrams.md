**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Probability · **Spec references:** 11.01, 11.02

**Sub-topic:** Probability — Tree diagrams.

## Tree diagrams

A tree diagram shows successive events. Multiply along each branch to find the probability of a combined outcome, then add the probabilities of all outcomes that match the event.

![Probability tree for drawing two counters from a bag of 4 red and 3 blue counters without replacement](images/ocr/maths-higher/ocr-h-probability-tree.png)

In the diagram, the first draw has $P(R)=\dfrac{4}{7}$ and $P(B)=\dfrac{3}{7}$. After a red counter is removed, 3 red and 3 blue remain out of 6, so the second-draw probabilities change. This is **without replacement**, so the events are dependent.

- $P(RR)=\dfrac{4}{7}\times\dfrac{3}{6}=\dfrac{2}{7}$
- $P(RB)=\dfrac{4}{7}\times\dfrac{3}{6}=\dfrac{2}{7}$
- $P(BR)=\dfrac{3}{7}\times\dfrac{4}{6}=\dfrac{2}{7}$
- $P(BB)=\dfrac{3}{7}\times\dfrac{2}{6}=\dfrac{1}{7}$

Check that the four probabilities add to 1: $\dfrac{2}{7}+\dfrac{2}{7}+\dfrac{2}{7}+\dfrac{1}{7}=1$. The probability of exactly one red is $P(RB)+P(BR)=\dfrac{2}{7}+\dfrac{2}{7}=\dfrac{4}{7}$.

## Venn diagrams and set notation

A Venn diagram shows sets inside a universal set $\xi$. The region where circles overlap is the intersection $A \cap B$. The union $A \cup B$ is everything in at least one circle. The complement $A'$ is everything outside circle $A$.

![Venn diagram with 14 in A only, 6 in A and B, 9 in B only and 11 outside](images/ocr/maths-higher/ocr-h-venn.png)

In the diagram, the totals are:

- $n(A)=14+6=20$
- $n(B)=9+6=15$
- $n(A \cap B)=6$
- $n(\xi)=14+6+9+11=40$

So:

$$P(A) = \frac{20}{40} = \frac{1}{2}$$

The conditional probability $P(A \mid B)$ means the probability of $A$ given that $B$ has happened. Restrict the sample space to $B$:

$$P(A \mid B) = \frac{n(A \cap B)}{n(B)} = \frac{6}{15} = \frac{2}{5}$$

## Conditional probability and independence (Higher only)

**Higher only:** for two events $A$ and $B$, the multiplication law is:

$$P(A \text{ and } B) = P(A \mid B) \times P(B)$$

This is useful when the probability of the second event changes after the first. For example, if $P(B)=0.4$, $P(A \mid B)=0.7$, then $P(A \text{ and } B)=0.7 \times 0.4 = 0.28$.

Events are independent if knowing that $B$ happened does not change the probability of $A$:

$$P(A \mid B) = P(A) \quad \text{or equivalently} \quad P(A \text{ and } B) = P(A)P(B)$$

For example, if $P(A)=0.3$, $P(B)=0.5$ and $P(A \cap B)=0.15$, then $0.3 \times 0.5 = 0.15$, so $A$ and $B$ are independent. If $P(A \cap B)=0.1$ instead, the events are not independent.

The addition law is:

$$P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$$

The subtraction is needed because the outcomes in both events have been counted twice.

## Worked example 1 (easy)

A fair six-sided die is rolled once. Find the probability of rolling a prime number and the probability of not rolling a prime number.

The prime outcomes are 2, 3 and 5, so there are 3 favourable outcomes out of 6:

$$P(\text{prime}) = \frac{3}{6} = \frac{1}{2}$$

Use the complement rule:

$$P(\text{not prime}) = 1 - \frac{1}{2} = \frac{1}{2}$$

Both probabilities are $\dfrac{1}{2}$.
