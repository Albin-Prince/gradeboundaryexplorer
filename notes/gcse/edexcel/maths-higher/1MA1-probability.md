**Specification:** Edexcel GCSE Mathematics 1MA1 · **Tier:** Higher · **Topic:** Probability · **Spec references:** P1–P9

Probability measures how likely an event is on a scale from 0 to 1. Higher tier includes conditional probability, tree diagrams and Venn diagrams.

## 1. Key terms and formulas

- **Event:** a set of outcomes.
- **Mutually exclusive events:** cannot happen at the same time; their probabilities add.
- **Exhaustive events:** cover all possible outcomes; their probabilities add to 1.
- **Independent events:** one event does not affect the probability of the other.
- **Dependent events:** one event changes the probability of the other.
- **Conditional probability:** the probability of one event given that another has happened.
- **Relative frequency:** experimental probability $=\frac{\text{number of times event happens}}{\text{total trials}}$.
- **Two-way table:** a table showing counts for two categories.
- **Venn diagram:** circles inside a rectangle showing sets and intersections.

Probability formulas:

$$P(\text{event})=\frac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}$$

$$P(\text{not }A)=1-P(A)$$

For mutually exclusive events: $P(A \text{ or } B)=P(A)+P(B)$.

For general events: $P(A \cup B)=P(A)+P(B)-P(A \cap B)$.

For independent events: $P(A \text{ and } B)=P(A)\times P(B)$.

Conditional probability:

$$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$$

Expected frequency $=$ probability $\times$ number of trials.

![Tree diagram for drawing two counters without replacement](images/edexcel/maths-higher/edexcel-h-probability-tree.png)

## 2. Experimental and theoretical probability

The relative frequency from an experiment estimates the theoretical probability. The more trials, the closer the relative frequency usually gets to the true probability. Expected frequency tells you how many times an event should occur in a given number of trials: if $P(\text{win})=0.2$, then in 250 games the expected number of wins is $0.2 \times 250=50$.

Probabilities are always between 0 and 1. An event with probability 0 is impossible; probability 1 is certain. An exhaustive set of mutually exclusive outcomes has probabilities summing to 1.

## 3. Sample spaces, tables and grids

A sample space lists all equally likely outcomes. For two fair dice, a two-way grid has $6 \times 6=36$ outcomes. Count the outcomes for the event, then divide by 36.

For example, the probability of a total of 7 with two dice is $\frac{6}{36}=\frac{1}{6}$, because the pairs are $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$.

## 4. Tree diagrams and combined events

Multiply probabilities along branches to find the probability of a combined event (AND). Add the probabilities of different branches that satisfy the event (OR).

- **Independent events:** probabilities stay the same on the second branch.
- **Dependent events:** update the denominator and numerator after the first event.

For a bag of 5 red and 3 blue counters, the probability of red on the second draw given that red was drawn first is $\frac{4}{7}$, because 4 red and 3 blue remain from 7 counters.

![Venn diagram with counts and conditional probability](images/edexcel/maths-higher/edexcel-h-venn.png)

## 5. Sets and Venn diagrams

Use set notation:

- $A \cap B$: in both $A$ and $B$.
- $A \cup B$: in $A$ or $B$ or both.
- $A'$: not in $A$.

For a Venn diagram with counts, $P(A)=\frac{n(A)}{\text{total in the universal set}}$. For conditional probability, restrict the denominator to the given event:

$$P(A\mid B)=\frac{n(A\cap B)}{n(B)}$$

For example, if $n(A\cap B)=4$, $n(B)=7$ and total is 20, then $P(A\mid B)=\frac{4}{7}$.

## 6. Worked examples

### Worked example 1 (easy)

A bag contains 5 red and 3 blue counters. One counter is chosen at random. Find the probability that it is red and the probability that it is not red.

Total counters: $5+3=8$.

$$P(\text{red})=\frac{5}{8} \qquad P(\text{not red})=1-\frac{5}{8}=\frac{3}{8}$$

### Worked example 2 (exam-style)

Two counters are chosen from the bag of 5 red and 3 blue counters without replacement. Using the tree diagram, find $P(\text{both red})$ and $P(\text{one red and one blue})$.

First draw: $P(R)=\frac{5}{8}$, $P(B)=\frac{3}{8}$. After a red, $P(R)=\frac{4}{7}$; after a blue, $P(R)=\frac{5}{7}$.

$$P(RR)=\frac{5}{8}\times\frac{4}{7}=\frac{20}{56}=\frac{5}{14}$$

One red and one blue can happen as RB or BR:

$$P(RB)=\frac{5}{8}\times\frac{3}{7}=\frac{15}{56}, \qquad P(BR)=\frac{3}{8}\times\frac{5}{7}=\frac{15}{56}$$

$$P(\text{one red and one blue})=\frac{15}{56}+\frac{15}{56}=\frac{30}{56}=\frac{15}{28}$$

## 7. Exam tips

- Check that probabilities on each set of branches add to 1.
- For "without replacement", always reduce the total by 1 on the second set of branches.
- Use "at least one" as the complement: $P(\text{at least one})=1-P(\text{none})$.
- In conditional probability, circle the given group and use its total as the denominator.
- Show fractions or decimals consistently; do not mix probabilities and percentages in one calculation.

## 8. Common mistakes

- Adding probabilities along a branch instead of multiplying for AND events.
- Multiplying probabilities for dependent events without changing the second probability.
- Using $P(A \text{ or } B)=P(A)+P(B)$ when the events overlap; subtract $P(A \cap B)$.
- Forgetting the outcome outside the circles when finding the total in a Venn diagram.
- Writing $P(A\mid B)$ as $\frac{P(B)}{P(A\cap B)}$; the denominator is $P(B)$.
- Assuming a larger sample is biased simply because it has more trials; larger unbiased samples usually give better estimates.

## 9. Higher tier notes

**Higher only:** conditional probability from two-way tables, tree diagrams and Venn diagrams (P9). Both tiers cover recording outcomes, relative frequency, theoretical probability, sample spaces, sets and Venn diagrams, and tree diagrams for independent and dependent combined events.

## 10. Spec references

- **P1:** recording, describing and analysing outcomes of probability experiments using tables and frequency trees.
- **P2:** randomness, fairness and expected outcomes of repeated experiments.
- **P3:** relative frequency, theoretical probability and the 0 to 1 probability scale.
- **P4:** probabilities of an exhaustive set of mutually exclusive events sum to 1.
- **P5:** unbiased samples tend towards theoretical probability as sample size increases.
- **P6:** listing sets and combinations systematically using tables, grids, Venn diagrams and tree diagrams.
- **P7:** sample spaces for single and combined events.
- **P8:** probability of independent and dependent combined events using tree diagrams and underlying assumptions.
- **P9:** Higher-only conditional probability using expected frequencies with two-way tables, tree diagrams and Venn diagrams.
