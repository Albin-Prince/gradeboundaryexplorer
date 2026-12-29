**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Probability · **Spec references:** 11.01, 11.02

**Sub-topic:** Probability — Worked example 2.

## Worked example 2 (exam-style)

A bag contains 4 red counters and 3 blue counters. Two counters are taken at random without replacement. Using the tree diagram, find the probability that exactly one counter is red and the probability that both counters are the same colour.

From the tree diagram:

- $P(RB)=\dfrac{4}{7}\times\dfrac{3}{6}=\dfrac{2}{7}$
- $P(BR)=\dfrac{3}{7}\times\dfrac{4}{6}=\dfrac{2}{7}$

Exactly one red means $RB$ or $BR$, and these are mutually exclusive:

$$P(\text{exactly one red}) = \frac{2}{7}+\frac{2}{7} = \frac{4}{7}$$

Both counters are the same colour means $RR$ or $BB$:

$$P(RR)=\frac{4}{7}\times\frac{3}{6}=\frac{2}{7}, \qquad P(BB)=\frac{3}{7}\times\frac{2}{6}=\frac{1}{7}$$

$$P(\text{same colour}) = \frac{2}{7}+\frac{1}{7} = \frac{3}{7}$$

The probability of exactly one red is $\dfrac{4}{7}$, and the probability of both the same colour is $\dfrac{3}{7}$.

## Exam tips

- Write probabilities as fractions in their simplest form unless a decimal or percentage is requested.
- For "without replacement", the denominator and the numerator can both change after the first event. Recalculate the second probability carefully.
- Remember that probabilities of all mutually exclusive outcomes add to 1. Use this to check a tree diagram.
- In conditional probability, read the condition after the "given" word. It tells you which set becomes the new denominator.
- In a Venn diagram, do not forget the number outside the circles when finding the total.

## Common mistakes

- Adding probabilities of events that are not mutually exclusive without subtracting the overlap.
- Multiplying probabilities for events that are not independent, such as drawing two counters without replacement.
- Using the original total as the denominator for the second draw when a counter has not been replaced.
- Finding $P(A \mid B)$ using $n(B)/n(A \cap B)$ instead of $n(A \cap B)/n(B)$.
- Confusing "independent" with "mutually exclusive". Mutually exclusive events with non-zero probability are not independent.
- Writing a probability greater than 1 or less than 0, which shows an error in the calculation.

## Higher tier notes

- **Higher only:** use the addition law $P(A \text{ or } B)=P(A)+P(B)-P(A \text{ and } B)$ and the multiplication law $P(A \text{ and } B)=P(A \mid B)P(B)$ (11.02e–f).
- **Higher only:** understand and use conditional probability from tree diagrams, Venn diagrams and two-way tables.
- **Higher only:** test whether two events are independent using $P(A \mid B)=P(A)$ or $P(A \text{ and } B)=P(A)P(B)$.
- Both tiers use sample space diagrams, two-way tables, tree diagrams, the complement rule and relative frequency.

## Spec references

- 11.01 Basic probability and experiments: sample spaces, relative frequency, expected frequency
- 11.02 Combined events and probability diagrams: two-way tables, Venn diagrams, tree diagrams
- 11.02e The addition law of probability (Higher only)
- 11.02f The multiplication law of probability and conditional probability; independence (Higher only)
