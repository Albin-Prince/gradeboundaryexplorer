**Specification:** AQA GCSE Mathematics 8300 (Foundation tier) · **Topic:** Probability · **Spec references:** P1–P8 (Foundation content)

Probability measures how likely an event is, using a scale from $0$ to $1$. You need to calculate theoretical probabilities, use relative frequency, list outcomes systematically, and find probabilities for combined events using tables, Venn diagrams and tree diagrams.

## 1. Key terms and formulas

- **Experiment:** a process with a set of possible results, such as rolling a die.
- **Outcome:** one possible result of an experiment.
- **Event:** a set of outcomes, such as "rolling an even number".
- **Sample space:** the set of all possible outcomes.
- **Theoretical probability:**

$$P(\text{event}) = \frac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}$$

- **Relative frequency:** the experimental probability found from results:

$$\text{relative frequency} = \frac{\text{number of times the event occurs}}{\text{total number of trials}}$$

- **Expected number of outcomes:** $P(\text{event}) \times \text{number of trials}$.
- **Mutually exclusive events:** events that cannot happen at the same time; their probabilities add to $1$ if they are exhaustive.
- **Independent events:** one event does not affect the other; multiply probabilities.
- **Dependent events:** one event affects the next, for example picking counters without replacement; adjust the denominator for the second event.

## 2. The probability scale and basic rules

Probabilities can be written as fractions, decimals or percentages, and always satisfy:

$$0 \le P(A) \le 1$$

A probability of $0$ means impossible; $1$ means certain; $0.5$ means equally likely.

The probability that an event does **not** happen is:

$$P(\text{not } A) = 1 - P(A)$$

For example, if the probability of rain is $0.3$, the probability of no rain is $1 - 0.3 = 0.7$.

The probabilities of an **exhaustive** set of mutually exclusive outcomes add to $1$. For a fair six-sided die, each outcome has probability $\frac{1}{6}$, and $\frac{1}{6} + \frac{1}{6} + \frac{1}{6} + \frac{1}{6} + \frac{1}{6} + \frac{1}{6} = 1$.

## 3. Theoretical probability and expected outcomes

For equally likely outcomes, count the favourable outcomes and divide by the total. For a bag with $5$ red, $3$ blue and $2$ green counters (10 counters in total):

$$P(\text{red}) = \frac{5}{10} = \frac{1}{2}, \qquad P(\text{blue}) = \frac{3}{10}, \qquad P(\text{green}) = \frac{2}{10} = \frac{1}{5}$$

The expected number of red counters in $60$ picks (with replacement) is:

$$P(\text{red}) \times 60 = \frac{1}{2} \times 60 = 30$$

Expected outcomes do not guarantee exact results in a small experiment. If you spin a fair coin $10$ times, you might get $6$ heads and $4$ tails; that does not mean the coin is unfair.

## 4. Relative frequency and experiments

Relative frequency is based on data collected in an experiment. For example, if a biased spinner lands on red $32$ times in $80$ spins, the estimated probability of red is:

$$\text{relative frequency} = \frac{32}{80} = 0.4$$

As the number of trials increases, the relative frequency of an unbiased experiment tends to get closer to the theoretical probability (P5). A bigger sample gives a more reliable estimate. Fairness means every outcome has the same chance; randomness means results are not predictable in the short term.

## 5. Listing outcomes and representing sets

List outcomes **systematically** using a table, grid or Venn diagram so none are missed.

- **Sample space diagram:** a table showing all outcomes of two events. For two dice, there are $6 \times 6 = 36$ outcomes.
- **Venn diagram:** shows sets and their overlap. For 25 students, if 12 play football, 9 play tennis and 4 play both:

![Venn diagram showing 25 students: football 12, tennis 9, both 4, neither 8](images/aqa/maths-foundation/aqa-f-venn-diagram.png)

The regions are: football only $= 12 - 4 = 8$; tennis only $= 9 - 4 = 5$; both $= 4$; neither $= 25 - (8 + 4 + 5) = 8$.

So $P(\text{football}) = \frac{12}{25}$ and $P(\text{neither}) = \frac{8}{25}$.

- **Frequency tree:** branches show frequencies splitting into groups, useful for recording results of surveys or experiments.
- **Two-way table:** rows and columns classify data by two categories.

## 6. Combined events and tree diagrams

For **two independent events**, multiply the probabilities along the branches. For two fair coin spins:

$$P(\text{Heads then Heads}) = \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$$

![Tree diagram for two spins of a fair coin](images/aqa/maths-foundation/aqa-f-tree-diagram.png)

For **mutually exclusive** events, add the probabilities of the different ways the event can happen:

$$P(\text{exactly one head}) = P(HT) + P(TH) = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}$$

For **dependent events** (without replacement), the probabilities on the second set of branches change because the first item is not put back. If a bag has $4$ red and $3$ blue counters (7 in total), then:

- $P(\text{red then red}) = \frac{4}{7} \times \frac{3}{6} = \frac{12}{42} = \frac{2}{7}$;
- $P(\text{red then blue}) = \frac{4}{7} \times \frac{3}{6} = \frac{2}{7}$;
- $P(\text{blue then red}) = \frac{3}{7} \times \frac{4}{6} = \frac{2}{7}$;
- $P(\text{blue then blue}) = \frac{3}{7} \times \frac{2}{6} = \frac{1}{7}$.

Check: $\frac{2}{7} + \frac{2}{7} + \frac{2}{7} + \frac{1}{7} = 1$.

**When to add or multiply:**

- multiply along branches for "AND" (both events happen);
- add different branches for "OR" (one way or another), provided the events are mutually exclusive.

## 7. Worked examples

### Worked example 1 (easy)

A bag contains $5$ red, $3$ blue and $2$ green counters. One counter is chosen at random.

(a) Find $P(\text{red})$.
(b) Find $P(\text{not red})$.
(c) The counter is replaced each time. How many red counters would you expect in $60$ picks?

(a) There are $5 + 3 + 2 = 10$ counters, so:

$$P(\text{red}) = \frac{5}{10} = \frac{1}{2}$$

(b) $P(\text{not red}) = 1 - P(\text{red}) = 1 - \frac{1}{2} = \frac{1}{2}$.

(c) Expected number $= \frac{1}{2} \times 60 = 30$ red counters.

### Worked example 2 (exam-style)

Two fair six-sided dice are rolled.

(a) Work out the probability that the total score is $7$.
(b) Work out the probability that the total score is $7$ or $11$.
(c) A bag contains $4$ red and $3$ blue counters. Two counters are taken without replacement. Work out the probability that both are red.

(a) There are $36$ equally likely outcomes. The totals of $7$ are $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$: $6$ outcomes.

$$P(\text{total } 7) = \frac{6}{36} = \frac{1}{6}$$

(b) A total of $11$ can happen as $(5,6)$ or $(6,5)$: $2$ outcomes. The events "total $7$" and "total $11$" are mutually exclusive, so add:

$$P(\text{total } 7 \text{ or } 11) = \frac{6}{36} + \frac{2}{36} = \frac{8}{36} = \frac{2}{9}$$

(c) For the first counter, $P(\text{red}) = \frac{4}{7}$. After removing one red, $3$ red counters remain out of $6$:

$$P(\text{red then red}) = \frac{4}{7} \times \frac{3}{6} = \frac{12}{42} = \frac{2}{7}$$

## 8. Exam tips

- Write probabilities as fractions, decimals or percentages, using the form asked for in the question.
- Always check that probabilities are between $0$ and $1$, and that mutually exclusive exhaustive probabilities add to $1$.
- Use a sample space grid for two events so you can count outcomes accurately.
- On tree diagrams, multiply along branches and add separate branches for "or".
- For "without replacement", remember to reduce the total number of items on the second pick.

## 9. Common mistakes

- Adding probabilities when you should multiply for two independent events.
- Forgetting to change the denominator for the second pick when selecting without replacement.
- Counting outcomes twice, or missing outcomes, when listing a sample space.
- Thinking relative frequency and theoretical probability are always exactly equal in a small experiment.
- Giving a probability greater than $1$ or negative, often from adding instead of multiplying.
- Confusing "independent" with "mutually exclusive"; mutually exclusive events cannot both happen, while independent events do not affect each other.

## 10. Tier notes

This note covers P1–P8 Foundation content. Higher tier adds conditional probability using two-way tables, tree diagrams and Venn diagrams (P9), including algebraic problems with unknown probabilities. Foundation students are expected to use tree diagrams for independent and dependent combined events (P8) and to understand that increasing sample size improves estimates (P5).

## 11. Spec references

- P1: record, describe and analyse outcomes using tables and frequency trees.
- P2: randomness, fairness, equally likely events and expected outcomes.
- P3: relative frequency and theoretical probability on the $0$ to $1$ scale.
- P4: exhaustive and mutually exclusive events; probabilities sum to $1$.
- P5: empirical unbiased samples tend towards theoretical probability as sample size increases (Foundation).
- P6: enumerate sets and combinations systematically using tables, grids, Venn diagrams and tree diagrams (Foundation).
- P7: construct theoretical possibility spaces for single and combined experiments.
- P8: probability of independent and dependent combined events using tree diagrams and other representations (Foundation).
