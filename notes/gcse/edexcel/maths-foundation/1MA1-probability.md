**Specification:** Edexcel GCSE Mathematics 1MA1 (Foundation tier) · **Topic:** Probability · **Spec references:** P1–P8 (plus N5 systematic listing)

Probability measures how likely an event is. It is always between $0$ (impossible) and $1$ (certain). In this topic you learn theoretical probability, relative frequency, expected outcomes, sample space diagrams, Venn diagrams and tree diagrams for independent and dependent events.

## 1. Key terms and formulas

- **Outcome:** one possible result of an experiment or event.
- **Sample space:** the set of all possible outcomes.
- **Equally likely outcomes:** outcomes with the same chance, such as the six faces of a fair dice.
- **Theoretical probability:**
  $$P(\text{event}) = \frac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}$$
- **Relative frequency (experimental probability):**
  $$\text{relative frequency} = \frac{\text{frequency of the outcome}}{\text{total number of trials}}$$
- **Expected number of outcomes:** $\text{expected frequency} = P(\text{event}) \times \text{number of trials}$.
- **Complement rule:** $P(\text{not }A) = 1 - P(A)$.
- **Exhaustive events:** all possible outcomes together have probabilities summing to $1$.
- **Mutually exclusive events:** cannot happen at the same time, so $P(A \text{ or } B) = P(A) + P(B)$.
- **Independent events:** one event does not affect the other, so $P(A \text{ and } B) = P(A) \times P(B)$.
- **Dependent events:** the first event affects the second, such as drawing counters without replacement.

## 2. The probability scale and basic probability (P3, P4)

Probabilities can be written as fractions, decimals or percentages. For example, the probability of a fair coin landing heads is $\frac{1}{2} = 0.5 = 50\%$.

![Probability scale from 0 impossible to 1 certain with words and example probabilities](images/edexcel/maths-foundation/edexcel-f-probability-scale.png)

For a fair six-sided dice:

- $P(6) = \frac{1}{6}$;
- $P(\text{even}) = \frac{3}{6} = \frac{1}{2}$;
- $P(\text{not }6) = 1 - \frac{1}{6} = \frac{5}{6}$.

The probabilities of all mutually exclusive outcomes add to $1$. For example, if $P(\text{win}) = 0.35$ and $P(\text{draw}) = 0.25$, then $P(\text{lose}) = 1 - 0.35 - 0.25 = 0.40$.

## 3. Relative frequency, expected outcomes and fairness (P1, P2, P5)

Record outcomes in a table using tally marks and frequencies. Relative frequency is found by dividing the frequency by the total number of trials.

**Example:** a drawing pin is dropped $50$ times and lands point-up $18$ times:

$$\text{relative frequency} = \frac{18}{50} = 0.36$$

The estimated probability for a future drop is $0.36$. In $200$ drops, the expected number of point-up landings is:

$$0.36 \times 200 = 72$$

As the number of trials increases, the relative frequency of an unbiased experiment usually gets closer to the theoretical probability (P5). For example, rolling a dice $600$ times should give roughly $100$ sixes. Use ideas of fairness and equally likely events to calculate expected outcomes of multiple experiments (P2). Remember to state assumptions, such as "the dice is fair" or "each outcome is equally likely".

A **frequency tree** records how many items fall into categories at each stage. The frequencies on each branch add to the total at the start of the branch.

## 4. Listing outcomes, sample spaces and Venn diagrams (P6, P7)

Use a systematic method so you do not miss outcomes. Tables, grids, Venn diagrams, tree diagrams and lists are all suitable (P6).

For two fair coins, the sample space is $HH, HT, TH, TT$. There are $4$ equally likely outcomes, so:

$$P(\text{one head}) = \frac{2}{4} = \frac{1}{2}$$

For two dice, use a $6 \times 6$ grid. There are $36$ equally likely totals. The number of ways to score a total of $7$ is $6$, so $P(\text{total }7) = \frac{6}{36} = \frac{1}{6}$.

![Venn diagram with sets A and B labelled, showing intersection and union](images/edexcel/maths-foundation/edexcel-f-venn-diagram.png)

In a Venn diagram, the intersection $A \cap B$ means "in both $A$ and $B$", and the union $A \cup B$ means "in $A$ or $B$ or both". The region outside the circles represents outcomes in neither set. Use the total frequency to find probabilities.

## 5. Independent combined events and tree diagrams (P6, P8)

If two events are independent, multiply probabilities along branches to find the probability of a sequence of outcomes. Add the probabilities of different branches that give the same overall event.

**Example:** a fair spinner has sectors $R$ and $B$ with $P(R) = \frac{2}{3}$ and $P(B) = \frac{1}{3}$. It is spun twice.

$$P(RR) = \frac{2}{3} \times \frac{2}{3} = \frac{4}{9}, \qquad P(BR) = \frac{1}{3} \times \frac{2}{3} = \frac{2}{9}$$

$$P(\text{one red and one blue}) = P(RB) + P(BR) = \frac{2}{9} + \frac{2}{9} = \frac{4}{9}$$

A useful check: the probabilities on all final branches add to $1$. For "at least one" questions, find $1 - P(\text{none})$ when that is quicker.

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

## 7. Worked examples

### Worked example 1 (easy)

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

### Worked example 2 (exam-style)

A bag contains $4$ red counters and $3$ blue counters. Two counters are taken at random, without replacement.

(a) Draw a tree diagram to show the probabilities.  
(b) Work out the probability that both counters are red.  
(c) Work out the probability that the two counters are different colours.

**(a)** First draw: $P(R) = \frac{4}{7}$ and $P(B) = \frac{3}{7}$.  
Second draw after red: $P(R) = \frac{3}{6}$, $P(B) = \frac{3}{6}$.  
Second draw after blue: $P(R) = \frac{4}{6}$, $P(B) = \frac{2}{6}$.  
The tree diagram is shown above.

**(b)** Multiply along the red–red branch:

$$P(RR) = \frac{4}{7} \times \frac{3}{6} = \frac{12}{42} = \frac{2}{7}$$

**(c)** The counters are different colours for $RB$ or $BR$:

$$P(RB) = \frac{4}{7} \times \frac{3}{6} = \frac{12}{42}$$

$$P(BR) = \frac{3}{7} \times \frac{4}{6} = \frac{12}{42}$$

$$P(\text{different}) = \frac{12}{42} + \frac{12}{42} = \frac{24}{42} = \frac{4}{7}$$

**Answer:** (b) $\frac{2}{7}$  (c) $\frac{4}{7}$

## Exam tips

- Probabilities must be between $0$ and $1$; a probability greater than $1$ or negative is a sign of an error.
- Use "without replacement" clues to change the denominator and numerator on the second branch.
- Always check that the probabilities of all outcomes add to $1$.
- Show your method on tree diagrams by writing the probabilities on each branch and multiplying along, adding across.
- For "at least one" questions, use $1 - P(\text{none})$ when it saves time.

## Common mistakes

- Adding probabilities for independent events when you should multiply for "and".
- Forgetting to reduce the total for the second draw in without-replacement problems.
- Writing a probability as a ratio or as a number greater than $1$.
- Mixing up the union and intersection in a Venn diagram.
- Assuming more trials make the experimental probability exactly equal to the theoretical probability; it only tends to get closer.

## Tier notes

- **Foundation tier:** covers the probability scale, relative frequency, expected outcomes, exhaustive and mutually exclusive events, sample space diagrams, Venn diagrams, frequency trees, and tree diagrams for independent and dependent combined events.
- **Higher tier adds:** conditional probability using two-way tables, tree diagrams and Venn diagrams (P9), and more complex probability problems.

## Spec references

- **P1** record, describe and analyse outcomes using tables and frequency trees
- **P2** randomness, fairness and equally likely events; expected outcomes of multiple experiments
- **P3** relative expected frequency and theoretical probability; the 0–1 probability scale
- **P4** exhaustive outcomes sum to 1; mutually exclusive events sum to 1
- **P5** relative frequency tends towards theoretical probability as sample size increases
- **P6** enumerate sets systematically using tables, grids, Venn diagrams and tree diagrams
- **P7** construct theoretical possibility spaces and calculate probabilities
- **P8** probability of independent and dependent combined events using tree diagrams and other representations; assumptions
- **N5** apply systematic listing strategies
