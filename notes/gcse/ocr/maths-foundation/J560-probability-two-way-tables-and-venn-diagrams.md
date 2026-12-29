**Specification:** OCR GCSE Mathematics J560 (Foundation tier) · **Topic:** Probability · **Spec references:** 11.01a–d, 11.02a–d

**Sub-topic:** Probability — Two-way tables and Venn diagrams.

## Two-way tables and Venn diagrams

A **two-way table** sorts data by two categories. Complete missing totals by adding rows and columns, then read probabilities from the table.

A **Venn diagram** uses overlapping circles to show two sets.

![Two-circle Venn diagram showing 11 football only, 7 both, 5 tennis only and 7 neither, with 30 outside in total](images/ocr/maths-foundation/ocr-f-venn.png)

For $30$ students, $18$ play football, $12$ play tennis and $7$ play both:

- football only: $18-7=11$;
- tennis only: $12-7=5$;
- neither: $30-(11+7+5)=7$.

So $P(\text{football only})=\frac{11}{30}$ and $P(\text{neither})=\frac{7}{30}$. Set notation such as $A=\{ \text{even numbers}\}$ and $\{x: 1\lt x\lt 3\}$ may be used to describe sets.

## Tree diagrams and combined events

A **tree diagram** shows two or more stages. On each branch, write the probability. For independent events:

- multiply probabilities **along** branches to find the probability of a sequence of outcomes;
- add probabilities of different branches that give the event you want.

For two spins of a spinner with $P(\text{red})=0.4$ and $P(\text{blue})=0.6$:

$$P(\text{red, red})=0.4 \times 0.4=0.16$$

$$P(\text{exactly one red})=0.4\times0.6+0.6\times0.4=0.24+0.24=0.48$$

The probabilities on the branches from one point must add to $1$. For mutually exclusive alternatives, add their probabilities: $P(\text{red or blue})=1$ when those are the only outcomes.

## Worked example 1 (easy)

**A fair spinner has $5$ equal sections: $2$ red, $1$ blue and $2$ green. It is spun once. (a) Find $P(\text{red})$. (b) Find $P(\text{not blue})$. (c) In $60$ spins, how many reds would you expect?**

(a) Two of the five equal sections are red:

$$P(\text{red})=\frac{2}{5}$$

(b) One section is blue, so

$$P(\text{not blue})=1-\frac{1}{5}=\frac{4}{5}$$

(c) Expected reds $=P(\text{red})\times 60$:

$$\frac{2}{5}\times 60=24$$

**Answer:** $\frac{2}{5}$, $\frac{4}{5}$, and $24$ reds.

## Worked example 2 (exam-style)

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
