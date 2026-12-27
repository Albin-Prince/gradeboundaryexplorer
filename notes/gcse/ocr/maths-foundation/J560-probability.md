**Specification:** OCR GCSE Mathematics J560 (Foundation tier) · **Topic:** Probability · **Spec references:** 11.01a–d, 11.02a–d

Probability measures how likely an event is to happen. It is written as a number from $0$ to $1$, or as a fraction, decimal or percentage. This topic covers basic probability, relative frequency, sample spaces, Venn diagrams, two-way tables and tree diagrams.

![Tree diagram for two independent spins with probabilities on each branch and outcome probabilities at the ends](images/ocr/maths-foundation/ocr-f-probability-tree.png)

## 1. Key terms and formulas

- **Outcome:** one possible result of an experiment, such as rolling a $4$.
- **Event:** a set of one or more outcomes, such as rolling an even number.
- **Sample space:** the set of all possible outcomes.
- **Equally likely outcomes:** each outcome has the same chance, such as faces of a fair dice.
- **Mutually exclusive:** events that cannot both happen at the same time.
- **Independent events:** one event does not affect the probability of the other.
- **Relative frequency:** the experimental probability found from trials.
- **Expected frequency:** the number of times an outcome is expected in a number of trials.

Formulas:

$$P(\text{event})=\frac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}$$

$$P(\text{not }A)=1-P(A), \qquad \text{expected frequency}=P(A)\times \text{number of trials}$$

$$\text{relative frequency}=\frac{\text{number of times the event occurs}}{\text{total number of trials}}$$

For mutually exclusive events: $P(A\text{ or }B)=P(A)+P(B)$. For independent events: $P(A\text{ and }B)=P(A)\times P(B)$.

## 2. The probability scale and equally likely outcomes

- $0$ means impossible, $0.5$ means evens, and $1$ means certain. All probabilities satisfy $0 \le P \le 1$.
- A fair dice has $6$ equally likely outcomes. $P(\text{even})=\frac{3}{6}=\frac{1}{2}$ because $2,4,6$ are even.
- A bag has $3$ red, $5$ blue and $2$ green counters ($10$ in total). $P(\text{red})=\frac{3}{10}$, and $P(\text{not red})=1-\frac{3}{10}=\frac{7}{10}$.
- Probabilities can be written as fractions, decimals or percentages: $\frac{1}{4}=0.25=25\%$.

## 3. Relative frequency and expectation

**Relative frequency** is found by repeating an experiment. If a biased coin lands on heads $28$ times in $50$ tosses, the relative frequency is

$$\frac{28}{50}=0.56$$

This is an **estimate** of the probability. More trials generally give a more reliable estimate.

**Expected frequency:** expected number $=$ probability $\times$ number of trials. If the probability of winning a game is $0.2$, in $150$ games you expect

$$0.2 \times 150=30 \text{ wins}$$

This is an expectation, not a guarantee. Actual results vary.

## 4. Sample spaces and systematic listing

A **sample space** lists all possible outcomes. For two events, use a table or grid so no outcome is missed.

For two fair coins:

| | Head | Tail |
| --- | --- | --- |
| **Head** | HH | HT |
| **Tail** | TH | TT |

There are $4$ equally likely outcomes. $P(\text{two heads})=\frac{1}{4}$ and $P(\text{one head and one tail})=\frac{2}{4}=\frac{1}{2}$ (HT and TH are different outcomes).

**Systematic listing:** list outcomes in a clear order, such as alphabetical or by first event, so you do not repeat or miss any. For two dice, the grid has $6 \times 6=36$ outcomes.

## 5. Two-way tables and Venn diagrams

A **two-way table** sorts data by two categories. Complete missing totals by adding rows and columns, then read probabilities from the table.

A **Venn diagram** uses overlapping circles to show two sets.

![Two-circle Venn diagram showing 11 football only, 7 both, 5 tennis only and 7 neither, with 30 outside in total](images/ocr/maths-foundation/ocr-f-venn.png)

For $30$ students, $18$ play football, $12$ play tennis and $7$ play both:

- football only: $18-7=11$;
- tennis only: $12-7=5$;
- neither: $30-(11+7+5)=7$.

So $P(\text{football only})=\frac{11}{30}$ and $P(\text{neither})=\frac{7}{30}$. Set notation such as $A=\{ \text{even numbers}\}$ and $\{x: 1\lt x\lt 3\}$ may be used to describe sets.

## 6. Tree diagrams and combined events

A **tree diagram** shows two or more stages. On each branch, write the probability. For independent events:

- multiply probabilities **along** branches to find the probability of a sequence of outcomes;
- add probabilities of different branches that give the event you want.

For two spins of a spinner with $P(\text{red})=0.4$ and $P(\text{blue})=0.6$:

$$P(\text{red, red})=0.4 \times 0.4=0.16$$

$$P(\text{exactly one red})=0.4\times0.6+0.6\times0.4=0.24+0.24=0.48$$

The probabilities on the branches from one point must add to $1$. For mutually exclusive alternatives, add their probabilities: $P(\text{red or blue})=1$ when those are the only outcomes.

### Worked example 1 (easy)

**A fair spinner has $5$ equal sections: $2$ red, $1$ blue and $2$ green. It is spun once. (a) Find $P(\text{red})$. (b) Find $P(\text{not blue})$. (c) In $60$ spins, how many reds would you expect?**

(a) Two of the five equal sections are red:

$$P(\text{red})=\frac{2}{5}$$

(b) One section is blue, so

$$P(\text{not blue})=1-\frac{1}{5}=\frac{4}{5}$$

(c) Expected reds $=P(\text{red})\times 60$:

$$\frac{2}{5}\times 60=24$$

**Answer:** $\frac{2}{5}$, $\frac{4}{5}$, and $24$ reds.

### Worked example 2 (exam-style)

**A spinner has $P(\text{red})=0.4$ and $P(\text{blue})=0.6$. It is spun twice. (a) Find the probability of two reds. (b) Find the probability of exactly one red. (c) Find the probability of at least one red.**

(a) The spins are independent, so multiply along the branch:

$$P(\text{red, red})=0.4 \times 0.4=0.16$$

(b) “Exactly one red” can happen as red then blue or blue then red:

$$P(\text{red, blue})=0.4\times0.6=0.24, \qquad P(\text{blue, red})=0.6\times0.4=0.24$$

$$P(\text{exactly one red})=0.24+0.24=0.48$$

(c) “At least one red” is the complement of “no reds”:

$$P(\text{no reds})=0.6 \times 0.6=0.36$$

$$P(\text{at least one red})=1-0.36=0.64$$

**Answer:** $0.16$, $0.48$ and $0.64$.

## Exam tips

- Check that probabilities on branches from the same point add to $1$.
- For “at least one”, find the complement “none” and subtract from $1$; this is usually quicker and safer.
- Remember that HT and TH are different outcomes when listing two coins.
- In Venn diagram questions, start with the overlap (“both”), then work out “only” and “neither”.
- Give probability as a fraction in simplest form unless a decimal or percentage is requested.
- Relative frequency is an estimate; use it to compare with theoretical probability but do not expect exact agreement in small samples.
- In two-way tables, fill in all totals before answering probability questions.

## Common mistakes

- Writing a probability greater than $1$ or less than $0$.
- Adding probabilities along branches when you should multiply: for two independent events, multiply.
- Forgetting the two orders for exactly one red (red then blue, blue then red).
- Treating HT and TH as the same outcome and writing $P(\text{one head and one tail})=\frac{1}{3}$.
- Putting the “both” value in the overall total twice; start with the overlap.
- Computing $P(\text{not }A)$ as $P(A)$ or as a negative value; use $1-P(A)$.
- Rounding a relative frequency too early or treating it as the exact probability.
- Multiplying expected frequency by trials in the wrong order; expected frequency is $P\times n$.

## Tier notes

**Foundation tier:** the probability scale, equally likely outcomes, relative frequency, expected frequency, sample space diagrams, systematic listing, two-way tables, two-circle Venn diagrams, tree diagrams for independent events, and the rules for “and” (multiply) and “or” for mutually exclusive events.

**Higher tier adds:** systematic listing using the product rule for counting; formal set notation including intersection, union and complement; conditional probability; the general multiplication rule $p(A\text{ and }B)=p(A\text{ given }B)p(B)$; and solving more complex probability problems with dependent events and trees.

## Spec references

- 11.01a The probability scale from $0$ to $1$
- 11.01b Relative frequency from repeated experiments
- 11.01c Relative frequency as an estimate of probability and expected frequency
- 11.01d Probabilities from equally likely outcomes
- 11.02a Sample spaces and tables for single and combined events
- 11.02b Systematic listing of outcomes
- 11.02c Two-circle Venn diagrams, classifying outcomes and simple set notation
- 11.02d Tree diagrams and two-way tables for independent combined events
