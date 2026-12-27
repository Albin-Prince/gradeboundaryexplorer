**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Probability · **Spec references:** 11.01, 11.02

Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain). In Higher tier you use sample space diagrams, two-way tables, Venn diagrams and tree diagrams, and you calculate conditional probabilities and test for independence.

## Key terms and formulas

- **Outcome:** one possible result of an experiment. The **sample space** is the set of all possible outcomes.
- **Event:** a set of outcomes. **Mutually exclusive** events cannot happen at the same time.
- **Independent events:** one event does not affect the probability of the other.
- **Exhaustive events:** together they cover every possible outcome.
- **Basic probability:** $P(\text{event}) = \dfrac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}$.
- **Complement rule:** $P(\text{not } A) = 1 - P(A)$.
- **Relative frequency:** $\dfrac{\text{number of times the event occurs}}{\text{total number of trials}}$. It estimates probability and becomes more reliable with more trials.
- **Expected frequency:** $P(\text{event}) \times \text{number of trials}$.
- **Addition law (Higher only):** $P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$.
- **Multiplication law (Higher only):** $P(A \text{ and } B) = P(A \mid B) \times P(B)$, where $P(A \mid B)$ is the probability of $A$ given that $B$ has happened.
- **Independence (Higher only):** events $A$ and $B$ are independent if $P(A \mid B) = P(A)$, which is equivalent to $P(A \text{ and } B) = P(A)P(B)$.

## Basic probability and experiments

List the sample space systematically. For two fair dice, a two-way grid has 36 equally likely outcomes. Count the outcomes that satisfy the event, then write the probability as a fraction in its simplest form, or as a decimal or percentage.

For a fair six-sided die, the prime outcomes are 2, 3 and 5, so:

$$P(\text{prime}) = \frac{3}{6} = \frac{1}{2}$$

The probability of not rolling a prime is $1 - \dfrac{1}{2} = \dfrac{1}{2}$.

Relative frequency is based on data. If a spinner lands on red 46 times in 200 spins, the relative frequency is $\dfrac{46}{200}=0.23$. It is an estimate of the probability, not a guarantee for the next spin. A larger number of trials usually gives a better estimate.

To find an expected frequency, multiply the probability by the number of trials. If the probability of a faulty item is 0.03, the expected number of faulty items in 500 is $0.03 \times 500 = 15$.

## Combined events and probability diagrams

For two independent events, multiply the probabilities along the branches. For events that are mutually exclusive, add their probabilities.

A two-way table organises outcomes by two categories. Read the row and column totals carefully before finding a probability. For example, if 30 students study French, 20 study Spanish and 10 study both, then $30+20-10=40$ students study at least one language.

### Tree diagrams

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

## Worked examples

### Worked example 1 (easy)

A fair six-sided die is rolled once. Find the probability of rolling a prime number and the probability of not rolling a prime number.

The prime outcomes are 2, 3 and 5, so there are 3 favourable outcomes out of 6:

$$P(\text{prime}) = \frac{3}{6} = \frac{1}{2}$$

Use the complement rule:

$$P(\text{not prime}) = 1 - \frac{1}{2} = \frac{1}{2}$$

Both probabilities are $\dfrac{1}{2}$.

### Worked example 2 (exam-style)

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
