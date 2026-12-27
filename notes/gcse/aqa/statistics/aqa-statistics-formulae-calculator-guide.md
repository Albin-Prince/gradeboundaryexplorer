**Specification:** AQA GCSE Statistics 8382 · **Topic:** Formulae and Calculator Guide

## 1. At a glance

| Category | What it means | Examples |
| --- | --- | --- |
| Must know (not given) — Foundation and Higher | Learn these by heart; they must not be given in the exam | Pie-chart angle, frequency density, arithmetic mean, range, IQR, probability, index number, independent/conditional probability, 4-point moving average, double mean point |
| Must know (not given) — Higher only | Additional formulae that must not be given | Weighted mean, geometric mean, proportional pie-chart radius, interpercentile/interdecile range, outlier fences, $n$-point moving average, weighted index, Petersen capture–recapture |
| May be given (need not memorise, but be able to use) | **Can** be given in the question or in a list; not guaranteed | Skewness, standard deviation (both forms), Spearman's rank correlation coefficient, rates of change (for example, birth rate) |
| No formula sheet | AQA 8382 does not provide a formula sheet | Some formulae may appear in individual questions, but you cannot rely on it |
| Calculator | Allowed in both papers; must meet JCQ requirements | Minimum: four rules, square, square root, reciprocal, power, brackets, memory |

![AQA GCSE Statistics 8382 formula guide](images/aqa/statistics/8382-formula-guide.png)

## 2. What you need to know

### How AQA Appendix 1 is organised

AQA's Appendix 1 is split into two groups:

1. **Formulae students are expected to know** — these must not be given in the assessment. Some are carried over from GCSE Mathematics; others are specific to GCSE Statistics.
2. **Formulae students should be able to use, but need not memorise** — these can be given in the appropriate question or in a list from which students select and apply as appropriate.

The second group is often called "may be given", but **may** is not **will**. The safest preparation is to learn these formulae too, or at least learn their structure and when to use them, so that you are not dependent on the question providing them. The formulae that may be given are: skewness, standard deviation (both forms), Spearman's rank correlation coefficient and rates of change.

There is **no formula sheet** in AQA GCSE Statistics. In the exam, some questions may include a formula in the question stem, especially for context-specific rates or for formulae from the "may be given" group. Always check the question stem before assuming you must recall a formula.

### Foundation and Higher: must-know formulae

| Specification area | Formula | Notes |
| --- | --- | --- |
| B3f — stratification | $\text{percentage of amount}=\frac{x}{100}\times\text{amount}$; stratum sample size $=\frac{\text{stratum size}}{\text{population size}}\times\text{sample size}$ | Proportional allocation; check the sample counts sum to the sample size |
| C1a, C1b — pie chart | $\text{sector angle}=\frac{x}{\text{total}}\times360^\circ$ | Check angles sum to $360^\circ$; frequency $=\frac{\text{angle}}{360^\circ}\times\text{total}$ |
| C2 — histogram | $\text{frequency density}=\frac{\text{frequency}}{\text{class width}}$ | Required when class widths are unequal; area = frequency |
| D1a — arithmetic mean | $\bar{x}=\frac{\sum fx}{\sum f}$ (or $\frac{\sum x}{n}$ for raw data) | For grouped data, $x$ is the class midpoint; the mean is an estimate |
| D3a — range | $\text{range}=\text{highest value}-\text{lowest value}$ | Sensitive to outliers |
| D3a — interquartile range | $\text{IQR}=Q_3-Q_1$ | Spread of the middle 50% |
| D7 — basic probability | $P(A)=\frac{\text{number of favourable outcomes}}{\text{total number of outcomes}}$ | For equally likely outcomes |
| D4 — 4-point moving average | $\text{m.a.}=\frac{x_1+x_2+x_3+x_4}{4}$ | Associate with the middle of the four periods; centre if needed |
| D5 — double mean point | $\bar{x}=\frac{\sum fx}{\sum f},\quad \bar{y}=\frac{\sum fy}{\sum f}$ | Plot the point and draw the line of best fit through it |
| E4a — independent events | $P(A\cap B)=P(A)\times P(B)$; $P(A\mid B)=P(A)$; $P(B\mid A)=P(B)$ | Do not confuse with mutually exclusive |
| E4b — conditional probability | $P(B\mid A)=\frac{P(A\cap B)}{P(A)}$ | Restrict the denominator to $A$ |
| E7c — index number | $\text{index number}=\frac{\text{current value}}{\text{value in base year}}\times100$ | Base year = 100 |

**Higher-only must-know formulae:**

| Specification area | Formula | Notes |
| --- | --- | --- |
| C1b — proportional pie chart | $r_{\text{new}}=r_{\text{old}}\times\sqrt{\frac{\text{new total}}{\text{old total}}}$ | Area is proportional to total, so radius scales by the square root of the total ratio |
| D1a — weighted mean | $\text{weighted mean}=\frac{\sum(\text{weight}\times\text{value})}{\sum\text{weight}}$ | Weights may be frequencies, percentages or importance measures |
| D1a — geometric mean | $\sqrt[n]{x_1x_2\cdots x_n}$ | Only for positive data; used for multiplicative change |
| D3a — interpercentile / interdecile range | Difference between two percentiles or deciles (for example, $P_{90}-P_{10}$) | Use the stated percentiles/deciles |
| D3b — outliers | Small outlier $\lt Q_1-1.5\,\text{IQR}$; large outlier $\gt Q_3+1.5\,\text{IQR}$; also outside $\bar{x}\pm3s$ | Use the appropriate rule and comment in context |
| D4 — moving averages | $n$-point moving average $=\frac{x_1+x_2+\cdots+x_n}{n}$ | Choose $n$ to match the seasonal period |
| E7c — weighted index | $\text{weighted index}=\frac{\sum(\text{weight}\times\text{index})}{\sum\text{weight}}$ | Weights reflect component importance |
| E12d — Petersen capture–recapture | $N=\frac{n_1\times n_2}{m_2}$ | $N$ = population estimate; $n_1$ = first sample marked; $n_2$ = second sample; $m_2$ = marked in second sample |

### Formulae that may be given

These are in the "need not memorise" group, but you must know how to use them. Learn them anyway if you can.

**Skewness (Higher tiers, D2/E5a):**

$$\text{skewness}=\frac{3(\text{mean}-\text{median})}{\text{standard deviation}}.$$

Positive value → positive skew (mean > median); negative → negative skew (mean < median); near 0 → approximately symmetric. AQA requires direction, not a judgement of strength.

**Standard deviation (Higher tier, D3a/E3b):**

$$s=\sqrt{\frac{\sum(x-\bar{x})^2}{N}}\qquad\text{or}\qquad s=\sqrt{\frac{\sum x^2}{N}-\left(\frac{\sum x}{N}\right)^2}.$$

Here $N$ is the number of values (or $\sum f$ for frequency data). Use $x$ as the value or class midpoint and weight by $f$ for grouped data. The standard deviation has the same units as the data. Check whether your calculator's statistics mode uses the population divisor $N$ or the sample divisor $n-1$: AQA's formula uses $N$, so choose the correct setting or use the formula directly.

**Spearman's rank correlation coefficient (Higher tier, D6/E9a):**

$$r_s=1-\frac{6\sum d^2}{n(n^2-1)}.$$

Rank both variables, average tied ranks, find $d$ (difference in ranks), square and sum, then substitute $n$ (number of pairs). $r_s$ lies between $-1$ and $+1$. Calculator functions are permitted, but show working if asked.

**Rates of change (E7b, additional Foundation and Higher):** the formula is context-specific and will be given, for example:

$$\text{birth rate}=\frac{\text{number of births}}{\text{total population}}\times1000.$$

Read the definition in the question carefully, check the multiplier (per 1000, per 100,000, percentage), and give units. The same logic applies to death rates, unemployment rates and other rates of change.

### Symbols, rounding and units

- Use clear symbols: $\sum$ means "sum of"; $n$ or $N$ is the number of values; $f$ is frequency; $\bar{x}$ is the mean.
- In grouped data, class midpoints are used as representative values: midpoint $=\frac{\text{lower boundary}+\text{upper boundary}}{2}$.
- Do not round intermediate values too early; keep full calculator values and round the final answer. AQA generally accepts answers rounded to 3 significant figures unless the question specifies otherwise, but follow any stated rounding instruction. For money, give pence or an appropriate currency rounding; for counts of people, round to whole numbers.
- Always include units in context (cm, kg, seconds, £, minutes) and state "per 1000" for rates where relevant.
- Check the reasonableness of your answer: probabilities must be between 0 and 1, frequencies cannot be negative, pie-chart angles must sum to 360°, and a mean must lie between the minimum and maximum values.

### Calculator use (Section 5.9)

You may use a calculator in both papers. AQA's minimum calculator requirements are the four rules, square, square root, reciprocal, power, brackets and a memory facility. Your calculator must meet JCQ's Instructions for conducting examinations; check with your teacher that it is permitted and that you know how to use it in the exam.

AQA allows statistical functions where appropriate, but they are not required. Useful practices:

- Learn how to enter a frequency table and read the mean and standard deviation, but write the formula and substitution as well so method marks are secure.
- Use brackets for multi-step calculations (for example, $\sqrt{\sum(x-\bar{x})^2/N}$ and $6\sum d^2/(n(n^2-1))$).
- Use the memory or store values to avoid transcription errors.
- Check your calculator is in the correct mode (degrees not required for statistics, but normal calculation mode; standard deviation $N$ vs $n-1$ caveat).
- Estimate the answer first so you can spot an implausible calculator result.
- Do not rely on a calculator for simple arithmetic if it is quicker to do mentally; use time efficiently.
- Show enough working for every method mark: a single final answer with no working earns answer marks but cannot earn method marks if wrong.

## 3. What the examiner wants

The examiner wants the **correct formula**, **correct substitution**, **accurate arithmetic** and **interpretation in context**. For "may be given" formulae, the examiner expects you to select the right one and use it correctly, not simply copy a formula sheet. For "must know" formulae, you need to recall and apply them accurately. If you cannot remember a formula, write down the method in words or try to derive it from a simpler case; you may still earn method marks.

In questions that ask "use the formula", show the formula, substitute the values and give the final answer with units. In questions that ask "interpret", add a sentence about what the value means in the context and whether it is plausible.

## 4. Mark scheme in plain words

- **Formula recall:** correct formula written or used; if you write it down and substitute correctly, you can earn method marks even if arithmetic slips.
- **Substitution:** values in the correct places, including denominator (for example, marked recaptures in Petersen) and weight total in a weighted mean/index.
- **Accuracy:** correct answer within tolerance; sensible rounding; correct units.
- **Interpretation:** skewness direction, correlation strength/direction, IQR as typical spread, outlier in context, index as percentage of base.
- **Calculator:** use permitted; statistical functions optional; method still needs showing for method marks. A wrong calculator setting (population vs sample standard deviation) may give an answer outside tolerance.

## 5. Worked example

**Practice question:** (a) Calculate the population standard deviation of the values 4, 6, 8 and 10 using $s=\sqrt{\frac{\sum(x-\bar{x})^2}{N}}$. (b) A student has a coursework mark of 72 with weight 30 and an exam mark of 64 with weight 70. Calculate the weighted mean. (c) A food price index is 130 with weight 3 and a housing price index is 110 with weight 2. Calculate the weighted index. (6 marks)

**Model answer:** (a) Mean $\bar{x}=\frac{4+6+8+10}{4}=\frac{28}{4}=7$. Deviations: $4-7=-3$, $6-7=-1$, $8-7=1$, $10-7=3$. Squared deviations: 9, 1, 1, 9. Sum $=20$. $s=\sqrt{\frac{20}{4}}=\sqrt5=2.236\ldots\approx2.24$ (3 s.f.), in the same units as the data. (b) Weighted mean $=\frac{\sum(w\times x)}{\sum w}=\frac{30\times72+70\times64}{30+70}=\frac{2160+4480}{100}=\frac{6640}{100}=66.4$. (c) Weighted index $=\frac{\sum(w\times i)}{\sum w}=\frac{3\times130+2\times110}{3+2}=\frac{390+220}{5}=\frac{610}{5}=122$.

**Mark notes:** (a) 2 marks for mean/squared deviations method and 1 for the correct SD; (b) 1 mark for method and 1 for 66.4; (c) 1 mark for method and 1 for 122. Check: the significance-coded SD uses $N=4$ (population), not $n-1=3$; the weighted mean uses weights 30 and 70, which sum to 100; the weighted index uses weights 3 and 2, which sum to 5.

## 6. Exam tips

1. Make two formula flashcards: "must know" and "may be given"; test yourself until you can write both from memory.
2. For "may be given" formulae, learn their structure and what each symbol means, even if they appear in the question.
3. Write the formula, substitute, then calculate; this secures method marks.
4. Check denominators carefully: $\sum w$ in weighted means/indices, $m_2$ in Petersen, $P(A)$ in conditional probability, $n(n^2-1)$ in Spearman.
5. Keep units and state what a statistic means in context.
6. Practise calculator use for standard deviation and frequency tables, but write the method too.
7. Do not rely on a formula sheet: AQA 8382 does not have one.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Thinking a formula sheet is provided | AQA 8382 has no formula sheet; learn the must-know list |
| Assuming a "may be given" formula will always appear | It may be given, not guaranteed; learn how to use it and memorise where possible |
| Using frequency instead of frequency density for unequal classes | $\text{FD}=\text{frequency}/\text{class width}$ |
| Using the wrong denominator in weighted mean/index | Divide by the sum of the weights |
| Rounding intermediate values too early | Keep full values until the final answer |
| Using the calculator's $n-1$ standard deviation when $N$ is required | AQA's formula divides by $N$; check calculator mode or use the formula |
| Forgetting units or context | Include units and interpret the statistic in context |
| Using the wrong Petersen denominator | Divide by marked animals in the second sample, not the whole second sample |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Formula sheet | A printed list of formulae provided in some exams; AQA 8382 does not have one |
| Must-know formula | A formula students must recall; it will not be given in the exam |
| May-be-given formula | A formula students must be able to use but need not memorise; it may be given in the question or a list |
| Double mean point | The point $(\bar{x},\bar{y})$ through which a line of best fit can be drawn |
| Weighted mean | Average using weights: $\sum(wx)/\sum w$ |
| Geometric mean | The $n$th root of the product of $n$ positive values |
| Frequency density | Frequency divided by class width |
| Proportional pie chart | Pie charts with areas proportional to totals, so radius scales by the square root of the total ratio |
| Petersen capture–recapture | Population estimate $N=n_1n_2/m_2$ |
| Population standard deviation | Standard deviation dividing the sum of squared deviations by $N$ |

## 9. Specification links

This note covers **Appendix 1: Formulae** (the Foundation and Higher lists of formulae students must know and formulae they should be able to use but need not memorise), **5.9 Use of calculators** (minimum calculator requirements and optional statistical functions), and the formula-based specification content: **B3f** (stratification), **C1a–C1b** (pie charts and proportional pie charts), **C2** (frequency density), **D1a** (arithmetic, weighted and geometric means), **D2** (skewness), **D3a–D3b** (spread, interpercentile/interdecile range, standard deviation and outliers), **D4** (moving averages), **D5** (double mean point and regression), **D6** (Spearman's rank), **D7** and **E1–E4** (probability, independence and conditional probability), **E7b–E7c** (rates of change and index numbers) and **E12d** (Petersen capture–recapture).
