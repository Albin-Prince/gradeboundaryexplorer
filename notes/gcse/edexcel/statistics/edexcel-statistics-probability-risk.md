**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Probability and Risk

## 1. At a glance

| Idea | Rule or meaning | Tier |
| --- | --- | --- |
| Probability from collected data | Relative frequency $=\frac{\text{number of times event occurs}}{\text{total number of trials}}$ | Both |
| Probability scale | From 0 (impossible) to 1 (certain), or 0% to 100% | Both |
| Likelihood language | Impossible, very unlikely, unlikely, evens, likely, very likely, certain | Both |
| Expected frequency | Expected frequency $=$ probability $\times$ total number of trials or group size | Both |
| Absolute risk | The probability of the event in a group, e.g. pass rate for instructor A | Both |
| Relative risk | Risk in group A ÷ risk in group B | Both |
| Comparing with theory | Compare observed frequencies with expected frequencies to identify possible bias in the experiment or model | Both |
| Bias judgement | Differences may be due to chance, especially with small samples; larger samples give stronger evidence | Both |

This note covers **3p.01–3p.05**: calculating probabilities from collected data, comparing probabilities on the 0–1/0–100% scale, expected frequencies, absolute and relative risk, and comparing experimental results with theoretical predictions.

## 2. What you need to know

### Probability from data and the probability scale

Probability measures how likely an event is. It can be written as a fraction, decimal or percentage. The **relative frequency** (experimental probability) from data is

$$
P(\text{event})\approx\frac{\text{number of times the event occurs}}{\text{total number of trials}}.
$$

This formula is **not given**; learn it. The probability of an impossible event is 0; the probability of a certain event is 1 (or 100%). An event with probability 0.5 is equally likely to happen or not ("evens"). Learn the language of likelihood: impossible, very unlikely, unlikely, even/evens, likely, very likely, certain. For example, a probability of 0.05 is very unlikely; 0.95 is very likely.

The probabilities of all mutually exclusive outcomes add to 1, so $P(\text{not }A)=1-P(A)$. Use the scale to order events by likelihood and to compare the risks of different outcomes.

### Expected frequency

If the probability of an event is $p$ and there are $n$ trials or people, the **expected frequency** is

$$
\text{expected frequency}=p\times n.
$$

For example, if the probability of a seed germinating is 0.85, in 200 seeds the expected number germinating is $0.85\times200=170$. Expected frequencies are predictions based on a probability or model; observed frequencies are the actual counts. Compare them to judge whether the model is plausible.

### Absolute risk and relative risk

**Absolute risk** is the probability of an event occurring in a specified group — for example, the proportion of learner drivers who pass their test with a particular instructor, or the proportion of patients who recover with a treatment. It is a probability between 0 and 1, often written as a percentage.

**Relative risk** compares the risk in one group with the risk in another:

$$
\text{relative risk}=\frac{\text{risk in group A}}{\text{risk in group B}}.
$$

If the relative risk is 1, both groups have the same risk. If it is greater than 1, group A has a higher risk; for example, a relative risk of 1.5 means group A is 50% more likely to experience the event. If it is less than 1, group A has a lower risk; a relative risk of 0.8 means group A's risk is 80% of group B's risk (20% lower). Always state both absolute risks before drawing conclusions: two groups could have very different relative risk but low absolute risk, or a high relative risk on a small baseline.

**Expected frequencies in groups:** once you have an absolute risk, multiply by group size to express it as an expected count. For example, if the risk of passing with instructor A is 0.8, out of 250 learners you would expect 200 to pass.

### Comparing experimental data with theoretical predictions

When you compare observed results with theoretical probabilities, calculate the **expected frequencies** for each outcome and compare them with the observed frequencies. For a fair six-sided die rolled 600 times, each face has probability $1/6$, so the expected frequency of each face is $600/6=100$. If the observed counts are 92, 104, 101, 97, 112 and 94, the differences are small and could reasonably be due to chance: there is no strong evidence of bias. If face 6 appeared 180 times, the difference is large and suggests the die may be biased — or that the experiment was not fair/random.

When judging possible bias, consider:

- **Sample size:** in a small experiment, random fluctuations can be large; in a large experiment, a substantial difference is more convincing evidence of bias.
- **Experimental design:** check whether all outcomes were equally likely (fair die, random sampling, no recording error, no missing trials).
- **Direction and size of differences:** are most large differences in one direction? Is one outcome much more frequent?
- **Formal tests of significance are not required**, but you can say the evidence suggests possible bias or is consistent with random variation.

## 3. What the examiner wants

- Relative frequency calculated from the data with the correct denominator (total trials, not number of outcomes).
- Probabilities given on the correct scale and interpreted using likelihood words.
- Expected frequency calculated by multiplying probability by the number at risk/trials.
- Absolute risks clearly identified for each group; relative risk calculated as a ratio and interpreted as "times as likely" or a percentage increase/decrease.
- A reasoned comparison of observed and expected frequencies, including sample size and possible design issues, rather than automatically claiming bias from any difference.

## 4. Mark scheme in plain words

- **Probability marks:** correct fraction/decimal/percentage; simplify if asked; for "estimate from data" use relative frequency.
- **Expected frequency marks:** show $p\times n$, with units (people, seeds, rolls).
- **Risk marks:** give both absolute risks and the ratio; interpret relative risk in context, not just as a number.
- **Bias comparison marks:** compute expected frequencies, compare with observed, comment on the size of differences and sample size, and state whether bias is suggested.
- **Explanation marks:** link the conclusion to the experimental design or to chance variation.

## 5. Worked example

**Practice question:** A driving school records test results for two instructors.

| Instructor | Learners | Passes |
| --- | --- | --- |
| A | 80 | 68 |
| B | 50 | 35 |

(a) Calculate the absolute risk of passing for each instructor. (2 marks)

(b) Calculate the relative risk of passing with instructor A compared with instructor B, and interpret it. (2 marks)

(c) The driving school expects a pass rate of 70% for both instructors. Out of 400 learners taught by instructor A, how many would be expected to pass? (1 mark)

(d) The school also tests a claim that a coin is fair. In 100 tosses, heads appears 62 times. Calculate the expected number of heads and comment on whether the coin appears biased. (2 marks)

**Model answer:**

(a) Instructor A: $68/80=0.85$, so absolute risk $=85\%$. Instructor B: $35/50=0.70$, so absolute risk $=70\%$.

(b) Relative risk $=0.85/0.70\approx1.21$. Learners taught by instructor A are about 1.21 times as likely to pass as those taught by instructor B, i.e. about 21% more likely to pass. (The absolute difference is 15 percentage points; the relative risk is based on the ratio of the risks.)

(c) Expected passes $=0.70\times400=280$ learners.

(d) For a fair coin, the expected number of heads is $0.5\times100=50$. The observed 62 heads is 12 above expected. This is a fairly large difference for 100 tosses, so it suggests the coin may not be fair (or that the tossing/recording was not random). However, random variation can occasionally produce 62 heads, so the evidence is not conclusive; a larger number of tosses would give a stronger indication of bias.

**Why it earns marks:** It calculates and interprets absolute risk and relative risk in context, uses expected frequency correctly, and compares observed with expected results while considering chance and sample size.

## 6. Exam tips

1. Relative frequency uses **total trials** in the denominator; check the table totals.
2. Learn the probability scale and likelihood words: 0.5 is evens, 0.95 is very likely, 0.05 is very unlikely.
3. Expected frequency = probability × number of trials or people; round sensibly for counts (for example, nearest whole number where appropriate).
4. Define the risk for each group before calculating relative risk; interpret relative risk as "times as likely" or as a percentage difference.
5. When comparing observed and expected frequencies, comment on the **size** of differences relative to the number of trials.
6. Do not say "the die is biased" from a small difference; say whether the evidence suggests bias and mention sample size/random variation.
7. Formal significance tests are not required by Edexcel 1ST0.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Dividing by the number of outcomes instead of total trials | Relative frequency = event frequency ÷ total trials |
| Confusing absolute and relative risk | Absolute = probability in one group; relative = ratio of two absolute risks |
| Interpreting a relative risk of 1.2 as a 1.2% increase | It is 20% more likely (1.2 times as likely) |
| Saying a relative risk of 0.5 means 50% less likely without specifying baseline | Interpret carefully: half the risk; state both absolute risks |
| Rounding expected frequency to a whole number too early | Keep decimals through the calculation, then round sensibly for counts |
| Claiming bias from any difference between observed and expected | Consider random variation and sample size; large differences in large samples are stronger evidence |
| Forgetting to compare observed and expected frequencies numerically | Calculate expected frequencies for all outcomes and show the differences |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Probability | A measure of how likely an event is, from 0 to 1 |
| Relative frequency | The proportion of trials in which an event occurs; an estimate of probability from data |
| Expected frequency | Probability × number of trials or people |
| Absolute risk | The probability of an event in a specific group |
| Relative risk | The ratio of the absolute risk in one group to the absolute risk in another |
| Mutually exclusive events | Events that cannot happen at the same time |
| Bias (in an experiment) | A systematic departure from theoretical probabilities caused by the setup or selection |
| Theoretical probability | The probability predicted by a model, such as $1/6$ for each face of a fair die |
| Experimental probability | The probability estimated from observed data |

## 9. Specification links

This note covers Edexcel GCSE Statistics 1ST0 **3p.01–3p.05**: using collected data to calculate estimates of probabilities (relative frequency); comparing the probability of different outcomes using the 0–1 or 0–100% scale and statements of likelihood; using probability values to calculate expected frequency; determining and interpreting absolute and relative risks and expressing them as expected frequencies in groups; and comparing experimental data with theoretical predictions to identify possible bias in the experimental design. It applies at both Foundation and Higher tier; section 3p.06 (experimental probability tending to theoretical probability as trials increase) and later probability topics are covered in the next note.
