**Specification:** CCEA GCSE Statistics 2260 · **Topic:** Probability

## 1. At a glance

| Idea | Key rule | What it describes |
| --- | --- | --- |
| Probability scale | $0$ to $1$, or $0\%$ to $100\%$ | How likely an outcome is; $0$ is impossible and $1$ is certain |
| Experimental probability | $\dfrac{\text{number of times the event occurs}}{\text{number of trials}}$ | An estimate from data, also called relative frequency |
| Expected frequency | $\text{probability}\times\text{sample size}$ | Predicted count in a sample or population |
| Risk | $\dfrac{\text{number of adverse outcomes}}{\text{total number of outcomes}}$ | Probability of an unwanted event |
| Absolute risk | The risk of an event in one group on its own | Your actual chance in a group |
| Relative risk | $\dfrac{\text{risk of A}}{\text{risk of B}}$ | How many times more or less likely A is than B |
| Frequency tree | Branches show counts | Organises outcomes from a survey or experiment |
| Two-way table | Rows and columns show two characteristics | Calculates probabilities, including conditional probabilities |
| Venn diagram | Circles inside a universal set can show two or three sets | Shows overlaps and "only" regions as counts or probabilities |
| Tree diagram | Branches show probabilities along a sequence of events | Calculates combined and conditional probabilities |

Probability questions in CCEA GCSE Statistics usually sit in a real context: a survey, a medical test, a quality check, a weather forecast or a game. The arithmetic is only the start. You must also **interpret** the probability or risk in context.

## 2. What you need to know

### The probability scale and basic probability

Probability measures how likely an event is. It can be written as a fraction, a decimal or a percentage. The scale runs from $0$ (impossible) through $\frac12$ or $50\%$ (equally likely) to $1$ or $100\%$ (certain). Probabilities of all mutually exclusive outcomes add to $1$, so the probability that an event does **not** happen is:

$$P(\text{not }A)=1-P(A).$$

For equally likely outcomes, $P(A)=\dfrac{\text{number of favourable outcomes}}{\text{total number of equally likely outcomes}}$. In a combined event, list the sample space (all possible outcomes) in a table, grid or list. For example, when two fair dice are rolled there are $6\times6=36$ equally likely outcomes; the probability of a total of 7 is $\frac{6}{36}=\frac16$ because six outcomes give 7. Keep probabilities as fractions where possible for exact answers, and give decimals or percentages to a sensible degree of accuracy.

### Experimental probability and comparing with theory

When outcomes are not equally likely, estimate probability from data using **relative frequency**:

$$P(A)\approx\frac{\text{number of times }A\text{ occurs}}{\text{total number of trials}}.$$

This is an **experimental probability** or **relative frequency**. For example, if a machine produces 240 components and 18 are faulty, the estimated probability that a randomly chosen component is faulty is $\frac{18}{240}=0.075=7.5\%$.

Compare experimental results with theoretical predictions to judge whether the experiment or the theoretical model may be wrong. If a fair coin is tossed 100 times and 70 heads appear, that is far from the expected 50 and suggests either an unlucky sample, a biased coin or a problem with the tossing. Use the size of the difference compared with the number of trials: 7 heads in 10 tosses is less worrying than 70 in 100. Experimental probability tends to become closer to theoretical probability as the number of trials increases, **provided all trials are random and conditions stay the same**. This is why larger samples give more reliable estimates.

### Expected frequency

If the probability of an outcome is $p$ and there are $n$ trials or people, the expected frequency is:

$$\text{expected frequency}=p\times n.$$

For example, if $P(\text{defective})=0.04$ and 1,500 items are made, the expected number of defective items is $0.04\times1500=60$. Expected frequency is an average or prediction over many trials; the actual count may differ because of random variation. Interpret it in context: "We expect about 60 defective items in a batch of 1,500; if 95 are found, the defect rate is higher than expected and the production process should be checked."

### Risk, absolute risk and relative risk

**Risk** is the probability of an adverse event, such as illness or machine failure. It can be written as a decimal, a percentage or "1 in $n$". For example, if 15 out of 3,000 people experience a side effect, the risk is $\frac{15}{3000}=0.005=0.5\%$, which is equivalent to "1 in 200" because $1/0.005=200$. To change a percentage to "1 in $n$", write the percentage as a decimal $p$, then calculate $n=1/p$. To change "1 in $n$" to a percentage, calculate $100/n\%$.

**Absolute risk** describes the chance of an event in a single group. If 8 out of 1,000 people taking a medicine become ill, the absolute risk is $0.008=0.8\%$. **Relative risk** compares two absolute risks:

$$\text{relative risk of A compared with B}=\frac{\text{risk of A}}{\text{risk of B}}.$$

If the risk for group A is $0.8\%$ and the risk for group B is $0.2\%$, the relative risk is $0.008/0.002=4$. This means event A is **4 times as likely** in group A as in group B. Relative risk does not tell you the size of the actual chance; always report or consider the absolute risks as well. Expressing risks as expected frequencies in groups is often clearer: $0.8\%$ means 8 cases per 1,000 people, and $0.2\%$ means 2 cases per 1,000. A double risk of a very rare event can still be a very small absolute risk.

### Frequency trees, two-way tables and Venn diagrams

A **frequency tree** shows how a group splits into outcomes. Start with the total frequency on the left; split into branches such as "uses bus" and "does not use bus", then split each branch again if there is a second characteristic. Write counts on the branches so that counts at each split add to the branch total. Frequency trees are particularly good for showing how many people fall into each combination and for checking totals.

A **two-way table** classifies items by two categorical variables. For example:

| | Recycles regularly | Does not recycle regularly | Total |
| --- | --- | --- | --- |
| Under 40 | 28 | 32 | 60 |
| 40 and over | 52 | 38 | 90 |
| **Total** | **80** | **70** | **150** |

The probability that a randomly chosen person recycles regularly is $\frac{80}{150}=\frac{8}{15}\approx0.533$. The **conditional probability** that a person recycles regularly **given that** they are under 40 uses only the "Under 40" row: $\frac{28}{60}=\frac{7}{15}\approx0.467$. Conditional probability questions change the denominator to the group specified after "given that" or "among". Always identify the restricted sample.

A **Venn diagram** places circles inside a rectangle representing the universal set — all the objects or people in the question. With two circles, label the overlap (both), the parts that are "only A" and "only B", and the region outside both circles. With three circles, work out the central overlap first, then the two-set overlaps, then the "only one set" regions. CCEA does **not** require formal set theory notation such as $A\cap B$ or $A'$; you may describe regions in words ("both A and B", "A but not B"). Counts or probabilities can be placed in each region. To find a probability, divide the number of items in the required region by the total in the universal set. For a conditional probability, restrict the universal set to the given condition.

### Tree diagrams and conditional probability

A **tree diagram** shows a sequence of events. Each branch is labelled with the probability of that outcome **given the earlier outcomes**. Multiply probabilities along a branch to find the probability of a combination; add the probabilities of all branches that match the required event.

For independent events, the probability on a second branch does not change: for example, two spins of a fair spinner each have probability $0.3$ of success. For **dependent** events, such as drawing counters without replacement, the denominator and often the numerator change after the first draw. If a bag has 4 red and 6 blue counters, then:

- $P(\text{red then red})=\frac{4}{10}\times\frac{3}{9}=\frac{12}{90}=\frac{2}{15}$.
- $P(\text{red then blue})=\frac{4}{10}\times\frac{6}{9}=\frac{24}{90}=\frac{4}{15}$.
- $P(\text{one red and one blue in two draws})=\frac{4}{15}+\frac{4}{15}=\frac{8}{15}$, because red–blue and blue–red are separate branches.

Use the phrase "given that" to identify conditional probabilities. On a tree diagram, a conditional probability such as "the probability of passing the second test given that the student passed the first" is the probability on the second branch conditional on reaching that point. When interpreting a probability, write it as a sentence in context, for example: "The probability that a randomly chosen passenger waits more than 10 minutes is $0.18$, so about 18 in every 100 passengers wait more than 10 minutes."

## 3. What the examiner wants

- **AO1 (55% overall):** correct probability methods, accurate use of fractions, decimals and percentages, and clear tables, trees or Venn diagrams.
- **AO2 (25% overall):** probabilities interpreted in context, including risk expressed as "1 in $n$" or expected frequencies, and conditional probabilities explained in words.
- **AO3 (20% overall):** evaluation of whether probabilities are reliable, whether an experiment shows possible bias, and what assumptions (fairness, independence, representativeness) are needed. In Unit 2, probability is used alongside the pre-release context.

## 4. Mark scheme in plain words

- **Method marks:** for a correct fraction, product or sum. If you use a tree diagram, show the branch probabilities clearly. For "without replacement", method marks depend on changing the denominator after the first event.
- **Accuracy marks:** accept equivalent fractions, decimals or percentages unless a form is specified. Do not round a percentage to 1% when a 3-significant-figure answer is expected.
- **Two-way tables and Venn diagrams:** marks for correct entries in the regions, then for the probability. Show totals; they help you check.
- **Conditional probability:** use only the restricted group as the denominator. A common error is dividing by the overall total instead.
- **Risk:** marks for the correct risk calculation, correct conversion between decimal, percentage and "1 in $n$", and interpretation in context. Relative risk should be described as "times as likely", not as a percentage increase unless asked.
- **Evaluation:** compare experimental with expected frequencies, say whether the difference is large enough to suggest bias, and suggest a concrete check (more trials, fair random mechanism, equal conditions).

## 5. Worked example

**Practice question:** A local council surveys 200 residents about whether they use a household recycling collection.

| | Uses recycling collection | Does not use recycling collection | Total |
| --- | --- | --- | --- |
| Homeowner | 96 | 24 | 120 |
| Renter | 44 | 36 | 80 |
| **Total** | **140** | **60** | **200** |

(a) A resident is chosen at random. Find the probability that they use the recycling collection. (1 mark)  
(b) Find the probability that a resident uses the recycling collection given that they are a renter. (2 marks)  
(c) A resident says they do not use the collection. Find the probability that this resident is a homeowner. (2 marks)  
(d) The council expects the scheme to be used by 65% of all residents. In a town of 24,000 residents, how many users would that predict? Compare this with the survey's estimate and comment. (3 marks)

**Model answer:**

(a) $\dfrac{140}{200}=\dfrac{7}{10}=0.7$ (70%). **(1 mark)**

(b) Restrict to renters: 44 of the 80 renters use the collection. $\dfrac{44}{80}=\dfrac{11}{20}=0.55$. **(2 marks: correct numerator and denominator; answer)**

(c) Restrict to those who do not use the collection: 24 of the 60 non-users are homeowners. $\dfrac{24}{60}=\dfrac{2}{5}=0.4$. **(2 marks)**

(d) The survey estimate is $\frac{140}{200}=70\%$. Expected users if 65% of 24,000 use it: $0.65\times24000=15,600$. The survey suggests a higher rate ($70\%$), which would be $0.70\times24000=16,800$ users, 1,200 more than the council's prediction. However, the survey has only 200 residents, and its estimate is higher among homeowners ($96/120=80\%$) than renters ($44/80=55\%$). If the town has a different mix of homeowners and renters from the sample, the survey estimate may not represent the town. It is an estimate, not an exact count, and the survey should be repeated with a larger random sample to check. **(3 marks: expected frequency; comparison; comment on representativeness/sample size)**

**Why it earns marks:** Each probability uses the correct denominator, especially in the conditional parts. Part (d) calculates an expected frequency and compares it with the survey estimate in context, rather than treating the survey result as exact.

## 6. Exam tips

1. For "given that" questions, cover up the irrelevant row or column or restrict the Venn diagram; the denominator must be the group you are given.
2. Check that every probability lies between 0 and 1, and that probabilities for a complete set of outcomes sum to 1.
3. When drawing a tree diagram, show probabilities on every branch and label whether draws are with or without replacement.
4. Read the risk format required. If the question asks for "1 in $n$", calculate $1/p$; if it asks for a percentage, multiply by 100.
5. Give a sentence of interpretation for every risk or probability. Mention the group, the event and the time period if they are given.
6. In experimental probability, compare the observed frequency with the expected frequency in counts as well as percentages. Expected count = probability × number of trials.
7. Remember that a small difference between observed and expected counts may be due to chance; a very large difference over many trials suggests bias or a wrong model. More trials make the estimate more reliable.
8. Do not use set notation for Venn diagrams if you are not confident; describe the region in words.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Using the overall total for a conditional probability | Use only the row, column or region specified by "given that" |
| Adding probabilities along a branch instead of multiplying | Multiply along a branch; add across different branches that satisfy the event |
| Forgetting that "without replacement" changes the total | Reduce the denominator (and the relevant numerator) after each draw |
| Writing a probability greater than 1 or a negative probability | Check that the favourable count is not larger than the total and re-read the table |
| Confusing relative risk with absolute risk | Relative risk compares two risks; absolute risk is the chance in one group |
| Saying "relative risk is 4%, so it is 4% more likely" | A relative risk of 4 means 4 times as likely; compare the percentages carefully |
| Treating an experimental probability as exact | Say it is an estimate; more trials give a more reliable estimate |
| Assuming a difference from theory proves bias | Consider random variation; compare the size of the difference with the number of trials |
| Writing $\frac{44}{200}$ for "given that the resident is a renter" | Use $\frac{44}{80}$; the denominator is the renter total |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Probability | A number from 0 to 1 measuring how likely an event is |
| Experimental probability | Relative frequency from data: number of successes divided by number of trials |
| Relative frequency | Another name for an experimental probability estimate |
| Expected frequency | Probability × number of trials or people |
| Sample space | The set of all possible outcomes of an experiment |
| Mutually exclusive | Events that cannot happen at the same time |
| Independent events | Events where one outcome does not change the probability of the other |
| Dependent events | Events where one outcome changes the probability of the next |
| Risk | The probability of an adverse event |
| Absolute risk | The chance of an event in one group, without comparison |
| Relative risk | Risk of one group divided by risk of another; described as "times as likely" |
| Frequency tree | Diagram splitting a total count into outcome branches |
| Two-way table | Table classifying data by two categorical variables |
| Venn diagram | Diagram of circles inside a universal set showing overlaps between groups |
| Universal set | All the objects or people being considered in the question |
| Conditional probability | Probability of an event given that another condition is true |
| Tree diagram | Diagram of branches showing sequential probabilities |
| With replacement | An item is put back after selection, so totals stay the same |
| Without replacement | An item is not put back, so later probabilities change |
| Relative frequency comparison | Comparing experimental counts with theoretical predictions to check for possible bias |

## 9. Specification links

This note covers CCEA GCSE Statistics 2260 Section 3 strand **Probability**, including the probability scale; experimental probability from collected data and interpretation in context; expected frequency; risk of an adverse event and conversion between decimals, percentages and "1 in $n$"; relative and absolute risk and expected frequencies in groups; comparing experimental data with theoretical predictions to identify possible bias; experimental probability tending towards theoretical probability as trials increase; frequency trees; and two-way tables, Venn diagrams with two or three sets, and tree diagrams for probabilities including conditional probability. It also links to teacher guidance Part 2 (Probability) and supports the probability questions in Unit 1 and Unit 2. Teacher guidance states that formal set theory notation is not required for Venn diagrams and that the term "relative frequency" may be used.
