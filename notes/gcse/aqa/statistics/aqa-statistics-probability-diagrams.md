**Specification:** AQA GCSE Statistics 8382 · **Topic:** Probability and Probability Diagrams

## 1. At a glance

| Idea | Rule or method | Example |
| --- | --- | --- |
| Probability scale | $0\le P(A)\le1$, or $0\%$ to $100\%$ | 0 = impossible, 0.5 = even chance, 1 = certain |
| Basic probability | $P(A)=\frac{\text{number of favourable outcomes}}{\text{total number of outcomes}}$ | $P(\text{red})=\frac{5}{20}=0.25$ |
| Expected frequency | $\text{expected frequency}=P(A)\times\text{number of trials}$ | $0.25\times80=20$ reds |
| Experimental probability | $\frac{\text{number of times event occurs}}{\text{total number of trials}}$ | 18 heads in 50 tosses = 0.36 |
| Independent events | $P(A\cap B)=P(A)\times P(B)$; $P(A\mid B)=P(A)$; $P(B\mid A)=P(B)$ | Two dice: $P(\text{two sixes})=\frac16\times\frac16=\frac1{36}$ |
| Conditional probability | $P(B\mid A)=\frac{P(A\cap B)}{P(A)}$ | Restrict the sample space to $A$ |
| Mutually exclusive events | $P(A\cap B)=0$ | A single coin cannot show both heads and tails |
| Two-way table | Rows and columns give joint and marginal frequencies | $P(\text{pass}\mid\text{sport})$ uses only the sport row |
| Sample space diagram | List all equally likely outcomes | Two-dice grid |
| Tree diagram | Multiply along branches; add disjoint outcomes | With or without replacement |
| Venn diagram | Circles show sets, intersections, unions and complements | At most three events |
| Relative risk | Risk in one group ÷ risk in a comparison group | 4% vs 2% gives relative risk 2 |

## 2. What you need to know

### The probability scale and basic probability (E1a, E1b)

Probability measures how likely an event is on a scale from **0 to 1**, equivalently **0% to 100%**. Probabilities can be written as fractions, terminating or recurring decimals, or percentages. Be fluent at converting between them:

- $0.25=\frac14=25\%$
- $0.4=\frac25=40\%$
- $\frac13=0.333\ldots\approx33.3\%$
- $1\%=0.01=\frac1{100}$

To compare probabilities, convert them to the same form. For example, $0.35$ is greater than $30\%$ but less than $\frac25=0.4$.

For equally likely outcomes, the basic formula (Appendix 1, must know) is:

$$P(A)=\frac{\text{number of favourable outcomes}}{\text{total number of outcomes}}.$$

An event that is impossible has probability 0; an event that is certain has probability 1. The probabilities of all mutually exclusive outcomes add to 1, so $P(\text{not }A)=1-P(A)$.

The **expected frequency** of an event in a number of trials is:

$$\text{expected frequency}=P(A)\times\text{number of trials}.$$

For example, if the probability of a defected item is 0.03, the expected number of defective items in a batch of 400 is $0.03\times400=12$. This is an average expectation, not a guarantee: the actual number will vary from batch to batch.

### Absolute and relative risk (E1c, additional Foundation)

**Risk** is the probability of an undesirable outcome. **Absolute risk** is the actual probability for a group, often expressed as "4 in 1000" or "0.4%". **Relative risk** compares the risk in two groups by dividing one risk by the other.

For example, suppose a condition affects 4 people in 1000 in Group A and 2 people in 1000 in Group B:

- Absolute risk in Group A $=4/1000=0.4\%$ (4 per 1000).
- Absolute risk in Group B $=2/1000=0.2\%$ (2 per 1000).
- Relative risk $=\frac{4/1000}{2/1000}=2$. Group A's risk is twice Group B's risk.

The relative risk sounds large ("double the risk"), but the increase in **absolute risk** is only 2 extra cases per 1000 people (0.2 percentage points). AQA expects you to interpret both and to express risks as expected frequencies in groups, for example: "If 5000 people like those in Group A are screened, about $0.004\times5000=20$ cases are expected; in a similar Group B of 5000, about $0.002\times5000=10$ cases are expected." Always state the group, the time period if given, and the base ("per 1000") so the comparison is clear.

### Experimental and theoretical probability (E2a, E2b)

**Theoretical probability** is calculated from the structure of the situation, assuming equally likely outcomes: a fair coin has $P(\text{head})=0.5$; a fair six-sided die has $P(\text{six})=1/6$; a spinner with 8 equal sectors numbered 1–8 has $P(\text{even})=4/8=0.5$.

**Experimental probability** (also called relative frequency) is found from data:

$$P_{\text{experimental}}(A)=\frac{\text{number of times }A\text{ occurs}}{\text{total number of trials}}.$$

For example, if a drawing pin lands point-up 36 times in 100 trials, the experimental probability is 0.36. This is an estimate of the true probability, not a proof of it.

**As the number of trials increases**, experimental probability tends to approach the theoretical probability, provided all trials are random and conditions stay constant. This is why experiments with more trials generally give more reliable estimates. A small number of trials can easily give a result far from the theoretical value by chance.

**Comparing experimental data with theoretical predictions** can reveal possible bias in the experimental design:

- If a die is fair, each face should occur about $n/6$ times. Observing one face far more often than expected across many trials suggests the die may be biased, the tossing method may not be random, or the trials may not have been recorded consistently.
- If a spinner with unequal sectors is used, theoretical probabilities must be based on the sector angles or areas, not the number of labels.
- A small difference between observed and expected frequencies may be natural random variation; larger or consistent differences across repeated experiments suggest bias.
- Check the design: was the experiment random? Were conditions constant? Could observations have been missed or recorded in a biased way? Formal tests of significance are not required.

### Two-way tables (E2c, additional Foundation)

A **two-way table** classifies items by two categorical variables. Use it to find probabilities by restricting to the relevant row, column or cell:

- **Joint probability:** $P(A\cap B)$ is the count in the cell where $A$ and $B$ overlap divided by the grand total.
- **Marginal probability:** $P(A)$ is the total for row/column $A$ divided by the grand total.
- **Conditional probability:** $P(B\mid A)$ is the count in the $A$ and $B$ cell divided by the total for $A$, because the sample space is restricted to those with $A$.

For example, if 90 students play sport, 60 do not, 54 of the sport players pass a test and 24 of the non-players pass:

- $P(\text{pass})=\frac{54+24}{150}=\frac{78}{150}=0.52$.
- $P(\text{pass}\mid\text{sport})=\frac{54}{90}=0.6$.
- $P(\text{sport}\mid\text{pass})=\frac{54}{78}\approx0.692$.

Notice that $P(\text{pass}\mid\text{sport})$ and $P(\text{sport}\mid\text{pass})$ are different: the condition changes the denominator.

### Sample space diagrams (E2c, additional Foundation)

A **sample space diagram** lists all possible outcomes of an experiment, often in a grid for two events. It is useful when outcomes are equally likely and you need to count favourable outcomes.

For two fair dice, a $6\times6$ grid gives 36 equally likely outcomes. Count the outcomes for events such as "sum is 7" (6 outcomes) or "at least one six" (11 outcomes). Then apply $P(A)=\text{favourable}/\text{total}$. For three events, use a list, table or tree diagram to organise outcomes; AQA limits the requirement to **at most three events**. For a sample space diagram, always state whether outcomes are equally likely; if not, use probabilities directly rather than counting outcomes.

### Tree diagrams (E2c, E4a, E4b, additional Foundation)

A **tree diagram** shows the possible outcomes of a sequence of events as branches. Label each branch with its probability. To find the probability of a path through the tree, **multiply along the branches**; to find the probability of an event with several possible paths, **add the probabilities of the disjoint paths**.

**With replacement:** the probabilities on the second set of branches stay the same, so the events are independent. For example, drawing a red ball from a bag of 5 red and 3 blue balls, replacing it, then drawing again: $P(\text{red then red})=(5/8)^2=25/64$.

**Without replacement:** the first draw changes the contents for the second draw, so the probabilities change. For the same bag, $P(\text{red then red})=\frac58\times\frac47=\frac{20}{56}=\frac5{14}$. The events are not independent; this is conditional probability in action.

At most three events/stages are required. Always check that the probabilities on each set of branches add to 1, and state whether sampling is with or without replacement.

### Venn diagrams (E2c, E4a, E4b, additional Foundation)

A **Venn diagram** represents sets and their relationships. For two sets $A$ and $B$:

- $A\cap B$ (intersection) = outcomes in both;
- $A\cup B$ (union) = outcomes in at least one;
- $A'$ (complement) = outcomes not in $A$;
- the outside region = outcomes in neither.

Use the addition rule $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ so the overlap is not counted twice. For three sets, use three overlapping circles and fill every region, checking that the total is 1 (or $n$ counts). Venn diagrams are particularly useful for conditional probability: $P(B\mid A)=P(A\cap B)/P(A)$ is the probability of the overlap relative to the whole of $A$.

### Independence and conditional probability (E4a, E4b, additional Foundation)

Two events $A$ and $B$ are **independent** if the occurrence of one does not change the probability of the other. For independent events:

$$P(A\cap B)=P(A)\times P(B),$$

$$P(A\mid B)=P(A),\qquad P(B\mid A)=P(B).$$

Using set-builder-style notation, $P(A\text{ and }B)$ is also written $P(A\cap B)$, and $P(A\mid B)$ means "the probability of $A$ given that $B$ has occurred".

For any two events with $P(A)\gt 0$, the **conditional probability** formula is:

$$P(B\mid A)=\frac{P(A\cap B)}{P(A)}.$$

Rearranged, $P(A\cap B)=P(A)\times P(B\mid A)$.

**Independent does not mean mutually exclusive:**

- **Mutually exclusive** events cannot happen together: $P(A\cap B)=0$, and $P(A\cup B)=P(A)+P(B)$.
- **Independent** events can happen together and satisfy $P(A\cap B)=P(A)\times P(B)$.

For example, rolling a 2 and rolling a 3 on one die are mutually exclusive but not independent. Rolling a 2 on the first die and a 3 on the second are independent but not mutually exclusive.

To test independence from data, compare $P(A\mid B)$ with $P(A)$, or compare $P(A\cap B)$ with $P(A)\times P(B)$. If they are equal (allowing for reasonable sampling variation), the data are consistent with independence; if not, the events appear associated. Do not claim causation from an association.

## 3. What the examiner wants

The examiner wants:

- probabilities as fractions, decimals or percentages in their simplest form, with the chosen form stated where needed;
- correct identification of the sample space and denominator, especially in conditional probability;
- correct tree-diagram multiplication and addition, with changed probabilities for without-replacement questions;
- accurate use of notation and the independence/conditional formulae;
- expected frequencies calculated as probability × number, with sensible rounding for counts;
- interpretation of experimental versus theoretical probabilities in terms of bias, random variation and sample size;
- clear interpretation of absolute and relative risk in context.

For "show that" or "is the event independent?" questions, calculate both sides or compare conditional and marginal probabilities, then state the conclusion with a reason.

## 4. Mark scheme in plain words

- **Probability calculation marks:** correct numerator and denominator; simplified fraction/decimal/percentage; units not needed for probability, but the form may be specified.
- **Expected frequency marks:** probability × number of trials; rounded to a whole number where the context requires a count; interpretive comment.
- **Tree diagram marks:** correct branch probabilities at each stage; multiply along branches; add disjoint paths.
- **Conditional probability marks:** restrict to the given condition (correct denominator); correct intersection; accurate value; interpret in context.
- **Independence marks:** compare $P(A\cap B)$ with $P(A)P(B)$ or compare $P(A\mid B)$ with $P(A)$; reach a supported conclusion; do not confuse with mutually exclusive.
- **Experimental/theoretical marks:** compare observed and expected frequencies; discuss sample size, random variation and possible bias in the design.
- **Risk marks:** distinguish absolute from relative risk, express as expected frequencies in groups, and interpret the practical size of the risk.

## 5. Worked example

**Practice question:** In a survey of 150 students, 90 play sport and 60 do not. Of those who play sport, 54 passed a maths test and 36 did not. Of those who do not play sport, 24 passed and 36 did not. (a) Complete the two-way table. (b) A student is chosen at random. Find the probability that the student passed. (c) Find the probability that a student passed, given that they play sport. (d) Are playing sport and passing the test independent? Justify your answer. (e) In a larger group of 500 similar students, how many would you expect to pass? (5 marks)

**Model answer:** (a)

| | Passed | Did not pass | Total |
| --- | --- | --- | --- |
| Plays sport | 54 | 36 | 90 |
| Does not play sport | 24 | 36 | 60 |
| Total | 78 | 72 | 150 |

(b) $P(\text{passed})=\frac{78}{150}=\frac{13}{25}=0.52$ (52%). (c) Given that the student plays sport, the sample space is the 90 sport players: $P(\text{passed}\mid\text{plays sport})=\frac{54}{90}=\frac35=0.6$ (60%). (d) Compare $P(\text{passed}\mid\text{plays sport})=0.6$ with $P(\text{passed})=0.52$. They are not equal, so the events are **not independent**: sport players are more likely to pass in this sample. Alternatively, $P(\text{passed and plays sport})=\frac{54}{150}=0.36$, whereas $P(\text{passed})\times P(\text{plays sport})=0.52\times\frac{90}{150}=0.52\times0.6=0.312$; since $0.36\ne0.312$, the events are not independent. This is an association, not proof that sport causes higher pass rates. (e) Expected number $=0.52\times500=260$ students.

**Mark notes:** (a) correct table totals; (b) 1 mark for $78/150$ in any equivalent form; (c) 1 mark for using 90 as the denominator; (d) 1 mark for a correct comparison and conclusion; (e) 1 mark for 260. A common error in (c) is using 150 as the denominator instead of restricting to the 90 sport players.

## 6. Exam tips

1. Always write down the total number of outcomes and the favourable count before dividing.
2. For conditional probability, underline the condition and use the conditional group as the denominator.
3. For "without replacement", change the numerator and denominator after the first event.
4. Check probabilities on each set of tree branches add to 1; multiply along, add across.
5. Test independence using $P(A\cap B)=P(A)P(B)$ or $P(A\mid B)=P(A)$; explain the conclusion in context.
6. For expected frequencies, round sensibly and say "expected", not "exactly".
7. For experimental probability, mention sample size and possible bias; a small difference may be random variation.
8. For risk, give both absolute risk (per 1000 or %) and relative risk, and explain the real size of the difference.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Confusing independent and mutually exclusive events | Mutually exclusive: cannot both happen; independent: one does not change the other's probability |
| Using the grand total as the denominator for a conditional probability | Restrict the denominator to the condition group |
| Forgetting to adjust probabilities without replacement | Reduce the numerator or denominator after each draw as appropriate |
| Adding probabilities along a tree path | Multiply along branches; add across disjoint paths |
| Writing a probability greater than 1 or a negative probability | Check that favourable ≤ total and that probabilities are between 0 and 1 |
| Treating a small difference from expected as proof of bias | Consider sample size and random variation; look for systematic/large differences |
| Saying relative risk 2 means "twice as many people overall" | Explain the absolute risk and base group |
| Confusing $P(A\mid B)$ with $P(B\mid A)$ | State the condition clearly and identify the denominator |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Probability | A number from 0 to 1 measuring how likely an event is |
| Expected frequency | Probability of an event × number of trials |
| Relative frequency / experimental probability | Number of times an event occurs ÷ total number of trials |
| Theoretical probability | Probability calculated from equally likely outcomes |
| Absolute risk | The actual probability of an outcome in a group |
| Relative risk | The ratio of the risk in one group to the risk in another |
| Two-way table | A table classifying data by two categorical variables |
| Sample space diagram | A list or grid of all possible outcomes |
| Tree diagram | A branching diagram showing sequences of events and probabilities |
| Venn diagram | A diagram showing sets, intersections, unions and complements |
| Independent events | Events where one does not affect the probability of the other |
| Conditional probability | The probability of one event given that another has occurred |
| Mutually exclusive events | Events that cannot happen at the same time |
| Complement | The event that $A$ does not happen, $P(A')=1-P(A)$ |

## 9. Specification links

This note covers **3.4 Section D: D7** (using collected data to calculate estimates of probabilities and the basic probability formula in Appendix 1) and **3.5 Section E: E1a** (probability scale 0–1 or 0–100% using fractions, decimals and percentages), **E1b** (expected frequency), **E1c** (additional Foundation: relative and absolute risk and expected frequencies in groups), **E2a** (comparing experimental data with theoretical predictions to identify possible bias in experimental design), **E2b** (experimental probability tending towards theoretical probability as trials increase; estimating theoretical probability from a relative frequency table or diagram), **E2c** (additional Foundation: two-way tables, sample space diagrams, tree diagrams and Venn diagrams for at most three events), **E4a** (additional Foundation: formal notation for independent events), and **E4b** (additional Foundation: formal notation for conditional probability, including Venn, sample space, tree diagrams and two-way tables).
