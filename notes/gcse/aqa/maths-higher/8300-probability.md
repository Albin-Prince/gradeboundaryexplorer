**Specification:** AQA GCSE Mathematics 8300 (Higher tier) · **Topic:** Probability · **Spec references:** P1–P9

Probability measures how likely an event is. This topic covers the probability scale, expected outcomes, relative frequency, combined events, tree diagrams, Venn diagrams and conditional probability. Higher tier includes conditional probability using two-way tables, tree diagrams and Venn diagrams.

## 1. Key terms and formulas

- **Outcome:** a possible result of an experiment.
- **Event:** a set of one or more outcomes.
- **Sample space:** the set of all possible outcomes.
- **Mutually exclusive events:** events that cannot happen at the same time.
- **Independent events:** events where the outcome of one does not affect the other.
- **Exhaustive events:** events that cover every possible outcome.
- **Theoretical probability:** the probability calculated from equally likely outcomes.
- **Relative frequency:** an estimate of probability from an experiment.
- **Conditional probability:** the probability of an event given that another event has already happened.

$$P(\text{event})=\frac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}$$

$$0 \le P(A) \le 1 \qquad P(\text{not }A)=1-P(A)$$

For mutually exclusive events: $P(A \text{ or } B)=P(A)+P(B)$.

For independent events: $P(A \text{ and } B)=P(A)\times P(B)$.

$$\text{Expected frequency}=P(\text{event})\times\text{number of trials}$$

## 2. Probability scale, sample spaces and expected outcomes

Probabilities can be written as fractions, decimals or percentages. A probability of 0 means impossible; 1 means certain; 0.5 means equally likely.

List outcomes systematically in a sample space. For two fair dice, there are $6 \times 6 = 36$ equally likely outcomes. The probability of a total of 7 is $\frac{6}{36}=\frac{1}{6}$, because the favourable pairs are $(1,6),(2,5),(3,4),(4,3),(5,2),(6,1)$.

Expected frequency: if the probability of winning is 0.15 and you play 80 games, the expected number of wins is $0.15 \times 80 = 12$.

Relative frequency from an experiment:

$$\text{relative frequency}=\frac{\text{frequency of outcome}}{\text{total number of trials}}$$

As the number of trials increases, relative frequency usually gets closer to theoretical probability. A fair coin may give 70% heads in 10 tosses, but it should give close to 50% in 1000 tosses.

## 3. Sets and Venn diagrams

Venn diagrams show sets and their overlaps. In a two-set Venn diagram:

- $A \cap B$ is "A and B" (the intersection).
- $A \cup B$ is "A or B" (the union).
- $A'$ is the complement of A (not A).
- The number outside both circles is in neither set.

For two sets, the total numbers must fill the whole rectangle. If there are 30 students, 18 play football, 12 play tennis and 7 play both, then:

- football only: $18-7=11$;
- tennis only: $12-7=5$;
- both: 7;
- neither: $30-(11+5+7)=7$.

So $P(\text{neither})=\frac{7}{30}$.

![Two-set Venn diagram with 30 students, showing football only 11, tennis only 5, both 7 and neither 7](images/aqa/maths-higher/aqa-h-venn-diagram.png)

## 4. Tree diagrams and combined events

Tree diagrams show two or more stages. Multiply along branches to find the probability of a combined outcome, then add the probabilities of the outcomes you want.

**With replacement (independent):** the probabilities stay the same on the second stage.

**Without replacement (dependent):** the numbers in the bag change, so the probabilities on the second set of branches change.

Check that the probabilities on each pair of branches add to 1.

![Two-stage tree diagram showing probabilities along the branches and combined outcome probabilities at the ends](images/aqa/maths-higher/aqa-h-probability-tree.png)

**Higher only (P9): conditional probability.** Use the condition to reduce the sample space.

- From a two-way table: $P(A|B)=\frac{\text{number in both }A\text{ and }B}{\text{number in }B}$.
- From a Venn diagram: divide the overlap by the whole circle or region given.
- From a tree diagram: restrict attention to the branch where the condition is true, and divide the wanted combined outcome by the total probability of the condition.

## Worked examples

### Worked example 1 (easy)

A bag has 5 red and 3 blue counters. One counter is chosen at random. Find the probability it is red and the probability it is not red.

There are 8 counters in total, 5 red:

$$P(\text{red})=\frac{5}{8} \qquad P(\text{not red})=1-\frac{5}{8}=\frac{3}{8}$$

### Worked example 2 (exam-style)

A bag has 5 red and 3 blue counters. Two counters are taken without replacement. Find the probability that one is red and one is blue.

Draw a tree diagram. The possible orders are red then blue, or blue then red.

$$P(RB)=\frac{5}{8}\times\frac{3}{7}=\frac{15}{56}$$

$$P(BR)=\frac{3}{8}\times\frac{5}{7}=\frac{15}{56}$$

Add the two mutually exclusive outcomes:

$$P(\text{one red, one blue})=\frac{15}{56}+\frac{15}{56}=\frac{30}{56}=\frac{15}{28}$$

### Worked example 3 (exam-style)

In a class of 25 students, 14 play football, 10 play tennis and 6 play both. A student who plays tennis is chosen at random. Find the probability that this student also plays football.

Use the conditional condition "plays tennis" as the denominator. The number of students who play tennis is 10; the number who play both is 6.

$$P(\text{football}|\text{tennis})=\frac{6}{10}=\frac{3}{5}$$

## Exam tips

- For tree diagrams, always show the branch probabilities and multiply along the branches.
- For "without replacement", reduce the total and the number of that colour on the second set of branches.
- If the question says "at least one", use the complement: $1-P(\text{none})$ is often faster.
- In Venn diagrams, start with the intersection and subtract it from the totals for each circle.
- For conditional probability, write the condition as the denominator before calculating.
- Check that probabilities are between 0 and 1, and that each set of exhaustive outcomes adds to 1.

## Common mistakes

- Adding probabilities for independent events when you should multiply them.
- Forgetting to change the denominator for a second selection without replacement.
- Adding probabilities of overlapping events without subtracting the overlap: $P(A \cup B)=P(A)+P(B)-P(A \cap B)$.
- Mixing up $P(A|B)$ with $P(B|A)$.
- Forgetting to add both orders (RB and BR) when one of each is wanted.
- Thinking that relative frequency is exactly the theoretical probability; it is only an estimate from data.

## Higher tier notes

Higher tier adds **conditional probabilities through expected frequencies with two-way tables, tree diagrams and Venn diagrams** (P9). Higher tier also expects fluent use of independent and dependent combined events (P8), tree diagrams, frequency trees and Venn diagrams. All Foundation content (P1–P8) can also be assessed on Higher papers.

## Spec references

- **P1–P5:** probability experiments, frequency tables and frequency trees, randomness and fairness, expected outcomes, relative frequency, exhaustive and mutually exclusive events, and unbiased samples.
- **P6–P7:** enumerate sets and combinations using tables, grids, Venn diagrams and tree diagrams; construct theoretical possibility spaces and calculate probabilities.
- **P8:** probabilities of independent and dependent combined events, including tree diagrams and the assumptions involved.
- **P9:** conditional probabilities using expected frequencies with two-way tables, tree diagrams and Venn diagrams (Higher only).
