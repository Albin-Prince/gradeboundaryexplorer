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

## Experimental probability and the large-numbers idea

**Experimental probability** is estimated from data as relative frequency:

$$
P(\text{event})\approx\frac{\text{number of successful trials}}{\text{total number of trials}}.
$$

When all outcomes are random and equally likely, as the number of trials increases, the experimental probability tends to get closer to the **theoretical probability**. For example, if you roll a fair die 12 times, you might get four sixes (relative frequency $1/3$); if you roll it 1,200 times, the proportion of sixes is likely to be much closer to $1/6$. Increasing sample size therefore generally gives better estimates of probabilities and population parameters. A small experiment can show large random fluctuations; do not assume bias from a small difference.

## Two-way tables

A **two-way table** classifies data by two characteristics. For example:

| | Swims | Does not swim | Total |
| --- | --- | --- | --- |
| Male | 24 | 12 | 36 |
| Female | 18 | 26 | 44 |
| Total | 42 | 38 | 80 |

Use the table to find probabilities by dividing the relevant cell or row/column total by the grand total. For conditional probability, restrict the denominator to the row or column representing the given condition. For example, $P(\text{swims}\mid\text{male})=24/36=2/3$, because we consider only the 36 males.

## Sample space diagrams

A **sample space diagram** lists or tabulates all possible outcomes of an experiment. For two fair dice, a $6\times6$ grid shows 36 equally likely outcomes; the probability of a total of 7 is $6/36=1/6$. Sample space diagrams are useful for single events or successive events where outcomes are equally likely, and for checking that all outcomes have been counted.

## Tree diagrams

A **tree diagram** shows successive events, with probabilities on branches. Multiply probabilities along a path to find the probability of a sequence of outcomes, and add the probabilities of different paths that give the same overall event. For events without replacement, the probabilities on the second set of branches depend on the first outcome. For example, a bag has 3 red and 2 blue balls; for two draws without replacement:

$$
P(RR)=\frac{3}{5}\times\frac{2}{4}=\frac{3}{10}.
$$

Check that the probabilities on each set of branches add to 1. Tree diagrams are particularly useful for conditional probability because each branch is conditional on the path before it.

## Venn diagrams

A **Venn diagram** represents events as sets within a rectangle for the universal set. For two events $A$ and $B$, the overlap is $A\cap B$ ("A and B"), the combined region is $A\cup B$ ("A or B") and the region outside $A$ is $A'$ ("not A"). For three events, use three overlapping circles and label all eight regions, working from the centre outwards. Venn diagrams can show **at most three events** in this course. Remember that $P(A\text{ or }B)$ includes the overlap once; do not double-count it.
