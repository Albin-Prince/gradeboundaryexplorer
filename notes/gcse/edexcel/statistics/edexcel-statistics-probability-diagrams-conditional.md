**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Probability Diagrams, Conditional Probability and Experimental Probability

## 1. At a glance

| Idea | What you need to know | Tier |
| --- | --- | --- |
| Experimental probability | Relative frequency tends towards theoretical probability as the number of random trials increases | Both |
| Two-way tables | Show counts for two characteristics; use them to find probabilities and conditional probabilities | Both |
| Sample space diagrams | List or tabulate all possible outcomes for one or more events | Both |
| Tree diagrams | Show successive events; multiply along branches, add across mutually exclusive outcomes | Both |
| Venn diagrams | Show sets, intersections, unions and complements for up to three events | Both |
| Mutually exclusive events | Cannot happen together; $P(A\text{ or }B)=P(A)+P(B)$ | Both |
| Exhaustive events | Together cover all possible outcomes | Both |
| General addition law | $P(A\text{ or }B)=P(A)+P(B)-P(A\cap B)$ | Higher |
| Independent events | One event does not affect the other; $P(A\cap B)=P(A)\times P(B)$; $P(A\mid B)=P(A)$ | Both |
| Conditional probability | $P(B\mid A)=\dfrac{P(A\cap B)}{P(A)}$; the probability of B given that A has happened | Both |
| Experimental vs theoretical | Comment on differences in terms of possible bias; formal tests of significance are not required | Higher for 3p.10 |

This note covers **3p.06–3p.10**: experimental probability and large numbers of trials, probability diagrams, mutually exclusive and exhaustive events, addition and multiplication laws, independence, conditional probability, and commenting on experimental versus theoretical values.

## 2. What you need to know

### Experimental probability and the large-numbers idea

**Experimental probability** is estimated from data as relative frequency:

$$
P(\text{event})\approx\frac{\text{number of successful trials}}{\text{total number of trials}}.
$$

When all outcomes are random and equally likely, as the number of trials increases, the experimental probability tends to get closer to the **theoretical probability**. For example, if you roll a fair die 12 times, you might get four sixes (relative frequency $1/3$); if you roll it 1,200 times, the proportion of sixes is likely to be much closer to $1/6$. Increasing sample size therefore generally gives better estimates of probabilities and population parameters. A small experiment can show large random fluctuations; do not assume bias from a small difference.

### Two-way tables

A **two-way table** classifies data by two characteristics. For example:

| | Swims | Does not swim | Total |
| --- | --- | --- | --- |
| Male | 24 | 12 | 36 |
| Female | 18 | 26 | 44 |
| Total | 42 | 38 | 80 |

Use the table to find probabilities by dividing the relevant cell or row/column total by the grand total. For conditional probability, restrict the denominator to the row or column representing the given condition. For example, $P(\text{swims}\mid\text{male})=24/36=2/3$, because we consider only the 36 males.

### Sample space diagrams

A **sample space diagram** lists or tabulates all possible outcomes of an experiment. For two fair dice, a $6\times6$ grid shows 36 equally likely outcomes; the probability of a total of 7 is $6/36=1/6$. Sample space diagrams are useful for single events or successive events where outcomes are equally likely, and for checking that all outcomes have been counted.

### Tree diagrams

A **tree diagram** shows successive events, with probabilities on branches. Multiply probabilities along a path to find the probability of a sequence of outcomes, and add the probabilities of different paths that give the same overall event. For events without replacement, the probabilities on the second set of branches depend on the first outcome. For example, a bag has 3 red and 2 blue balls; for two draws without replacement:

$$
P(RR)=\frac{3}{5}\times\frac{2}{4}=\frac{3}{10}.
$$

Check that the probabilities on each set of branches add to 1. Tree diagrams are particularly useful for conditional probability because each branch is conditional on the path before it.

### Venn diagrams

A **Venn diagram** represents events as sets within a rectangle for the universal set. For two events $A$ and $B$, the overlap is $A\cap B$ ("A and B"), the combined region is $A\cup B$ ("A or B") and the region outside $A$ is $A'$ ("not A"). For three events, use three overlapping circles and label all eight regions, working from the centre outwards. Venn diagrams can show **at most three events** in this course. Remember that $P(A\text{ or }B)$ includes the overlap once; do not double-count it.

### Mutually exclusive and exhaustive events

**Mutually exclusive** events cannot happen at the same time, so $P(A\cap B)=0$. The addition law for mutually exclusive events is

$$
P(A\text{ or }B)=P(A)+P(B).
$$

**Exhaustive** events together cover every possible outcome, so their probabilities add to 1. Events can be mutually exclusive without being exhaustive (for example, rolling a 1 and rolling a 2 on a die are mutually exclusive but not exhaustive), or exhaustive without being mutually exclusive.

At **Higher tier**, the **general addition law** applies to any two events, including overlapping ones:

$$
P(A\text{ or }B)=P(A)+P(B)-P(A\cap B).
$$

This formula is **not given**; learn it. For mutually exclusive events, $P(A\cap B)=0$, so it reduces to the simpler rule. For the two-way table above, $P(\text{male or swims})=36/80+42/80-24/80=54/80=0.675$.

### Independent events and conditional probability

Two events are **independent** if the occurrence of one does not change the probability of the other. For independent events:

$$
P(A\text{ and }B)=P(A)\times P(B),
$$

and

$$
P(A\mid B)=P(A),\qquad P(B\mid A)=P(B).
$$

These formulas are **not given**; learn them. Do not assume independence when sampling without replacement, because the first outcome changes the composition for the second.

**Conditional probability** is the probability of one event given that another has occurred:

$$
P(B\mid A)=\frac{P(A\text{ and }B)}{P(A)}.
$$

The vertical bar is read "given". This formula is **not given**; learn it. Rearranged, it gives the multiplication law $P(A\text{ and }B)=P(A)\times P(B\mid A)$, which is the basis of tree diagrams. To test independence, check whether $P(A\mid B)=P(A)$, or equivalently whether $P(A\text{ and }B)=P(A)P(B)$.

### Comparing experimental and theoretical values

At Higher tier, comment on differences between experimental and theoretical values in terms of possible bias. Formal tests of significance are not required. Compare observed frequencies with expected frequencies from the model. Differences may be due to:

- **Random variation** (chance), especially when the number of trials is small;
- **Bias** in the equipment, procedure or sampling — for example, an unbalanced die, non-random selection or recording errors;
- **A model that does not fit**, for example assuming a binomial model when trials are not independent or $p$ is not constant.

A large difference in a large number of trials is stronger evidence of bias than the same percentage difference in a small experiment. State the evidence carefully.

## 3. What the examiner wants

- Correct probabilities from tables, trees, sample spaces and Venn diagrams, including conditional probabilities with the correct restricted denominator.
- Clear notation: $P(A)$, $P(A\cap B)$, $P(A\cup B)$, $P(A\mid B)$.
- Correct use of the addition and multiplication laws, and recognition of when events are mutually exclusive or independent.
- Correct tree diagram branch probabilities that change for sampling without replacement.
- A reasoned comment on experimental versus theoretical results, mentioning chance, sample size and possible bias.
- Accurate interpretation in context rather than only a numerical answer.

## 4. Mark scheme in plain words

- **Probability calculation marks:** award for correct numerator and denominator, cancelling/simplifying where appropriate, and correct notation.
- **Diagram marks:** tree branches must be labelled with correct probabilities conditional on the previous branch; Venn regions must total the universal set; tables must show totals.
- **Conditional probability marks:** identify the given condition, restrict the denominator to that row/column/region, and calculate the ratio. A common error is using the grand total instead of the given group.
- **Independence marks:** check $P(A\mid B)=P(A)$ or $P(A\cap B)=P(A)P(B)$ and state the conclusion in context.
- **Comparison marks:** compare observed and expected frequencies numerically, discuss random variation and sample size, and state whether bias is suggested.

## 5. Worked example

**Practice question:** In a sports club, 80 members were asked whether they swim. The results are in the two-way table above.

(a) A member is chosen at random. Find $P(\text{swims})$. (1 mark)

(b) Find the probability that a randomly chosen member is male and swims. (1 mark)

(c) A member who swims is chosen at random. Find the probability that the member is male. (2 marks)

(d) Are the events "is male" and "swims" independent? Show your reasoning. (2 marks)

(e) Higher tier: find $P(\text{male or swims})$ using the general addition law. (1 mark)

**Model answer:**

(a) $P(\text{swims})=\frac{42}{80}=\frac{21}{40}=0.525$ (52.5%).

(b) $P(\text{male and swims})=\frac{24}{80}=\frac{3}{10}=0.3$.

(c) Given that the member swims, restrict the sample to the 42 swimmers: $P(\text{male}\mid\text{swims})=\frac{24}{42}=\frac{4}{7}\approx0.571$.

(d) Check whether $P(\text{male}\mid\text{swims})=P(\text{male})$. $P(\text{male})=36/80=0.45$, whereas $P(\text{male}\mid\text{swims})=4/7\approx0.571$. These are not equal, so the events are **not independent**. Equivalently, $P(\text{male and swims})=0.3$, while $P(\text{male})\times P(\text{swims})=0.45\times0.525=0.23625$; since $0.3\ne0.23625$, the events are not independent. Swimming is more common among males in this club than among members overall.

(e) $P(\text{male or swims})=P(\text{male})+P(\text{swims})-P(\text{male and swims})=\frac{36}{80}+\frac{42}{80}-\frac{24}{80}=\frac{54}{80}=0.675$. (Check: 54 members are male or swim, or both: 24 male swimmers + 12 non-swimming males + 18 female swimmers = 54.)

**Why it earns marks:** It reads the table correctly, distinguishes a joint probability from a conditional probability, tests independence with values on both sides, and applies the general addition law with the overlap subtracted once.

## 6. Exam tips

1. For conditional probability, underline the given group ("given that…") and use its total as the denominator.
2. For tree diagrams, check each set of branches adds to 1; for without replacement, reduce the denominator and the relevant numerator on the second branch.
3. For Venn diagrams, fill in the intersection first, then the non-overlapping regions, then the outside; check the total.
4. Remember $P(A\text{ or }B)=P(A)+P(B)-P(A\cap B)$ at Higher tier; use the simple addition rule only when events are mutually exclusive.
5. Do not assume independence without evidence; test it using the multiplication law or by comparing conditional and marginal probabilities.
6. When comparing experimental results with theory, calculate expected frequencies first; then comment on sample size and possible sources of bias.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Using the grand total for a conditional probability | Use the total of the given row/column/region |
| Adding probabilities on a path in a tree diagram | Multiply along branches; add probabilities of alternative paths |
| Forgetting to adjust probabilities without replacement | Reduce both the total and the numerator for the item removed |
| Double-counting the overlap in $P(A\text{ or }B)$ | Subtract $P(A\cap B)$, or use Venn region counts |
| Assuming events are independent when they are not | Check $P(A\mid B)=P(A)$ or $P(A\cap B)=P(A)P(B)$ |
| Calling mutually exclusive events independent | Mutually exclusive events cannot happen together; if their probabilities are positive, they are not independent |
| Claiming bias from a small difference in a few trials | Consider random variation; a larger number of trials gives stronger evidence |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Experimental probability | Relative frequency from observed trials |
| Theoretical probability | Probability predicted by a model or equally likely outcomes |
| Two-way table | A table classifying counts by two variables |
| Sample space diagram | A list or grid of all possible outcomes of an experiment |
| Tree diagram | A diagram showing successive events with probabilities on branches |
| Venn diagram | A diagram showing sets as overlapping regions |
| Mutually exclusive | Events that cannot happen at the same time |
| Exhaustive | Events that together cover all possible outcomes |
| Independent events | Events where one does not affect the probability of the other |
| Conditional probability | The probability of one event given that another has occurred, $P(B\mid A)$ |
| General addition law | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ |
| Intersection $A\cap B$ | The event that both A and B occur |
| Union $A\cup B$ | The event that A or B (or both) occurs |

## 9. Specification links

This note covers Edexcel GCSE Statistics 1ST0 **3p.06–3p.10**: recognising that experimental probability tends towards theoretical probability as trials increase when all variables are random; using two-way tables, sample space diagrams, tree diagrams and Venn diagrams for at most three events; understanding mutually exclusive and exhaustive events; the addition law for mutually exclusive events (both tiers) and the general addition law (Higher); formal notation and laws for independent events; conditional probability; and (Higher) commenting on differences between experimental and theoretical values in terms of possible bias without formal tests of significance. Formulae for the addition laws, independent events and conditional probability are **not given** on either tier and must be learned (see the Formulae and Calculator Guide).
