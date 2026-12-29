**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Probability Diagrams, Conditional Probability and Experimental Probability

Part 2 of the Probability Diagrams, Conditional Probability and Experimental Probability revision notes for Edexcel GCSE Statistics (1ST0).

## Mutually exclusive and exhaustive events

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

## Independent events and conditional probability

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

## Comparing experimental and theoretical values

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
