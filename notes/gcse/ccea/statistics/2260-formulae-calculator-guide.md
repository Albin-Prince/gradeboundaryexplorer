**Specification:** CCEA GCSE Statistics 2260 · **Topic:** Formulae and Calculator Guide

## 1. At a glance

| Tier | What you get in the exam | What this means for revision |
| --- | --- | --- |
| Foundation | **No formula sheet** | Learn every formula you need, and practise using formulae that are given inside a question |
| Higher | **Formula sheet with two formulae only:** standard deviation (frequency table) and Spearman's rank correlation coefficient | Everything else is recalled or given in the question |
| Both tiers | Some formulae and equations are **given in the question** (for example regression line, binomial expansions, control-chart lines) | Read the question carefully; use the given version exactly |
| Both tiers | Scientific calculator expected in all papers | Know your calculator's statistics mode, clear its memory and show working |
| Data | No large data set; Unit 2 has an annual Northern Ireland pre-release case study | Data are in the question or pre-release; nothing is learned from a fixed data set |

This note is your single reference for **what is given and what must be learned**. The biggest trap in CCEA GCSE Statistics is assuming that a formula you use in class will appear on the paper. At Foundation there is no formula sheet at all, and at Higher the sheet holds only two formulae.

## 2. What you need to know

### The formula rules at a glance

![CCEA GCSE Statistics 2260 formula guide](images/ccea/statistics/2260-formula-guide.png)

CCEA's teacher guidance states clearly that the **standard deviation formula** is provided on the formula sheet and that the **Spearman's rank** formula is provided on the formula sheet. The current Higher tier formula sheet contains:

$$\text{Standard deviation}=\sqrt{\frac{\sum fx^2}{\sum f}-\left(\frac{\sum fx}{\sum f}\right)^2}$$

and

$$r_s=1-\frac{6\sum d^2}{n(n^2-1)}.$$

Foundation candidates have **no formula sheet**. If a question requires a formula that is not on a sheet, either you must recall it from your course or the question supplies it. The table below separates the formulae by what CCEA expects you to know. When in doubt, check with your teacher and the front of a past paper for your tier.

### Formulae you must learn and be able to use

| Topic | Formula or rule | Notes |
| --- | --- | --- |
| Probability | $P(\text{event})=\dfrac{\text{number of favourable outcomes}}{\text{total number of outcomes}}$ | For equally likely outcomes; basic probability scale and complement $1-P(A)$ |
| Experimental probability | $P(A)\approx\dfrac{\text{number of times }A\text{ occurs}}{\text{number of trials}}$ | Also called relative frequency; an estimate from data |
| Expected frequency | $\text{expected frequency}=p\times n$ | Used for samples, populations, risk and binomial probabilities |
| Risk | $\text{risk}=\dfrac{\text{number of adverse outcomes}}{\text{total number}}$ | Convert between decimal, percentage and "1 in $n$" |
| Relative risk | $\text{relative risk of A to B}=\dfrac{\text{risk of A}}{\text{risk of B}}$ | Interpret as "times as likely"; also consider absolute risk |
| Mean (ungrouped) | $\bar{x}=\dfrac{\sum x}{n}$ | Learn the meaning and calculation |
| Mean (grouped) | $\bar{x}\approx\dfrac{\sum fx}{\sum f}$ | Use class midpoints; the result is an estimate |
| Weighted mean | $\bar{x}_w=\dfrac{\sum wx}{\sum w}$ | Divide by the sum of weights, not the number of items |
| Geometric mean | $\sqrt[n]{x_1x_2\cdots x_n}$ | CCEA restricts geometric mean to index-number applications |
| Median position | Position $\dfrac{n+1}{2}$ in ordered data | Average the two middle values when $n$ is even |
| Grouped median | Linear interpolation within the median class: $L+\dfrac{\frac{n}{2}-c}{f_m}\times w$ | **No formula is provided**; candidates may use any appropriate method, and linear interpolation is one valid method |
| Range | $\text{maximum}-\text{minimum}$ | A single extreme value can distort it |
| Interquartile range | $\text{IQR}=Q_3-Q_1$ | Spread of the middle 50%; resistant to outliers |
| Outlier rules | Lower outlier $\lt \text{LQ}-1.5\,\text{IQR}$; upper outlier $\gt \text{UQ}+1.5\,\text{IQR}$; alternatively outside $\text{mean}\pm3\times\text{SD}$ | **Not given on the question paper**; learn both rules |
| Standardised score | $z=\dfrac{x-\text{mean}}{\text{standard deviation}}$ | Number of standard deviations above or below the mean |
| Simple index number | $\text{index}=\dfrac{\text{current value}}{\text{base value}}\times100$ | State the base period, whose index is 100 |
| Chain base index | $\dfrac{\text{current value}}{\text{previous value}}\times100$ | Compares with the immediately previous period |
| Weighted index | $\dfrac{\sum W\times I}{\sum W}$ | Weights reflect importance or share; justify them |
| Moving average | Mean of $k$ consecutive values, plotted at the appropriate middle period | Use an appropriate period; centring is not required by CCEA |
| Sample proportion | $\hat p=\dfrac{x}{n}$ | Estimate of the population proportion; expected count $=\hat p\times$ population |
| Petersen capture–recapture | $N\approx\dfrac{M\times C}{R}$ | $M$ marked initially, $C$ caught second, $R$ marked in second sample; learn assumptions |
| Comparative pie chart radii | $\dfrac{r_1}{r_2}=\sqrt{\dfrac{f_1}{f_2}}$ | Teacher guidance says the radii–frequency relationship is examined at Higher tier only |
| Probability of combined events | Multiply probabilities along a tree branch; add across valid branches | For dependent events, adjust the denominator after each draw |
| Conditional probability | $P(A\mid B)=\dfrac{\text{number with both A and B}}{\text{number with B}}$ | Use the restricted group as denominator; formal set notation is not required |

For standard deviation, Higher candidates can use the formula on the sheet. Learn what each part means: $\sum f$ is the total frequency, $\sum fx$ uses class midpoints or values, and $\sum fx^2$ uses the squares of those values. Foundation candidates have no formula sheet, so learn the standard deviation formula or the calculator method taught for the course and be ready to show working. Standard deviation is never negative, and adding a constant to every value leaves it unchanged; multiplying every value by a positive constant multiplies the standard deviation by that constant.

For Spearman's rank correlation coefficient, Higher candidates have the formula on the sheet. Learn the procedure: rank both data sets (smallest to largest, or largest to smallest consistently), average tied ranks, find the differences $d$ between ranks, square them, sum $\sum d^2$, then substitute $n$ and the sum into the formula. $r_s$ is always between $-1$ and $1$.

### What is given in the question

| Given in the question | What you must do |
| --- | --- |
| Regression line $y=a+bx$ | Use it to estimate $y$ for a given $x$; **interpret** $a$ and $b$ in context. You are not required to calculate $a$ or $b$ |
| Binomial expansion of $(p+q)^n$ for the required $n$ | Identify the term for the required number of successes and substitute $p$ and $q=1-p$ |
| Control-chart warning and/or action lines | Plot sample means or medians and interpret points against the given lines; do not plot individual values unless asked |
| Product moment correlation coefficient | Calculate with the calculator or spreadsheet function; no formula is required on the paper |
| Data for calculations | Read titles, units, definitions and time periods; use the values supplied, not invented ones |
| Outlier rules? | **No** — learn the IQR and mean $\pm3$ SD rules |
| Grouped median formula? | **No** — use an appropriate method such as linear interpolation |
| Standard deviation and Spearman's rank | **Higher only** — on the formula sheet; Foundation has no formula sheet |

The **regression line** is a frequent source of marks. If the equation for weekly waste collected is $y=12+0.8x$, where $x$ is the number of households in thousands and $y$ is tonnes, then $b=0.8$ means that each additional thousand households is associated with an increase of about 0.8 tonnes, and $a=12$ is the predicted amount when $x=0$ (only meaningful if $x=0$ is realistic). The equation can estimate $y$ inside the data range (interpolation), but estimates far outside the range are extrapolation and should be treated with caution.

### Calculator guide

You are expected to have an electronic **scientific calculator** for all examination papers. It must be battery or solar powered, of a suitable size, and free of lids, cases or covers with printed instructions or formulae. It must not be designed or adapted for language translation, symbolic algebra, differentiation or integration, or communication with other machines or the internet, and it must not contain retrievable databanks, dictionaries, formulae or text. You are responsible for its power supply, working condition and cleared memory. Do not borrow a calculator from another candidate during the exam.

Features worth learning before the exam:

- **Statistics mode:** enter data to calculate the mean and standard deviation of a list, and use the frequency/table mode for grouped data using class midpoints. Know how your model selects **population standard deviation** ($\sigma_x$ or $\sigma_n$) rather than the sample-standard-deviation setting ($s_x$ or $s_{n-1}$). The CCEA formula divides by $\sum f$, which is the population-style denominator; check your calculator's display and compare with the formula if unsure.
- **Product moment correlation coefficient:** know how to enter paired $x$ and $y$ data and read $r$. CCEA teacher guidance expects you to calculate it from a table of values using calculator or spreadsheet functions.
- **Fractions, percentages and powers:** use fraction buttons or brackets so that division applies to the whole numerator or denominator; use the $\sqrt{\phantom{x}}$, $x^2$ and power keys confidently.
- **Memory and recall:** check that stored data are cleared before starting a new question; use memory only if you can keep track of it.
- **Mode and clearing:** clear the statistics memory between data sets so old values are not included. Check the display indicator before you start.
- **Showing method:** calculator answers alone do not earn full marks. Write the formula, substitution and rounded answer; use the calculator to evaluate but show enough working for method marks.

### Rounding, units and accuracy

Keep full calculator accuracy through intermediate steps, then round only at the end. Unless a question says otherwise, give decimals to 3 significant figures or 1 decimal place, probabilities to 3 significant figures or as a fraction where exact, angles in degrees to a sensible accuracy, and money to the nearest penny or pound as appropriate. Always include units: minutes, kg per household, percentage points, tonnes, and so on. State "approximately" for grouped estimates, readings from graphs, normal-model percentages and values based on a sample. Check that answers are sensible: a probability is between 0 and 1, a standard deviation is non-negative, a correlation coefficient is between $-1$ and 1, a z-score can be positive or negative, and a population estimate must be at least the number initially marked in capture–recapture.

### Data sets and pre-release

CCEA does **not** set a large data set that you must learn. Unit 1 uses data in the question. Unit 2 uses the annual pre-release case study based on Northern Ireland data; for Summer 2027 the theme is **Waste Management in Northern Ireland**. The pre-release is replaced each series and should be downloaded from the CCEA microsite. Data are therefore supplied in the exam or in the pre-release, but you still need to know which formula or statistic is appropriate and how to interpret it.

## 3. What the examiner wants

- **AO1 (55% overall):** correct recall and use of formulae; correct substitution; accurate calculator work; correct units and rounding.
- **AO2 (25% overall):** interpretation of the result in context, including what the gradient or intercept means, what a z-score or index number says, and what a probability or risk means for the people or process involved.
- **AO3 (20% overall):** evaluation of assumptions, accuracy and model limitations; for example, commenting that a grouped estimate is approximate or that a linear prediction far outside the data range may not be valid.

## 4. Mark scheme in plain words

- **Method marks:** for writing a correct formula (or using an equivalent correct method), substituting the correct values and carrying out the calculation. Even if your calculator gives the wrong final value, a clear method can earn marks.
- **Accuracy marks:** for the correct rounded answer. Follow-through is often allowed if an earlier value is wrong. Do not lose accuracy by rounding early.
- **Formula-sheet questions:** know where each formula comes from. Standard deviation and Spearman's rank are on the Higher sheet; all other formulae must be recalled or supplied in the question.
- **Regression and interpretation:** a mark for substituting correctly, a mark for the prediction, and separate marks for interpreting $a$ and/or $b$ in context.
- **Calculator questions:** using a calculator is expected, but a bare answer with no working may miss method marks. Show the formula, substitution and result.

## 5. Worked example

**Practice question:** (a) A student's scores in three coursework tasks are 70, 80 and 90, with weights 2, 3 and 5. Calculate the weighted mean. (2 marks)  
(b) The times taken by a large sample of customers have mean 20 minutes and standard deviation 4 minutes. A customer takes 27 minutes. Calculate the z-score and interpret it. (2 marks)  
(c) A price index was 100 in 2020 and 125 in 2024. The 2026 index is 140 on the same base. Calculate the chain base index for 2026 relative to 2024 and interpret it. (2 marks)  
(d) In a mark scheme, a candidate uses the formula $s=\sqrt{\frac{\sum fx^2}{\sum f}-(\frac{\sum fx}{\sum f})^2}$. State whether this formula is provided on the Higher or Foundation formula sheet, and explain what the candidate must do at Foundation. (2 marks)

**Model answer:**

(a)

$$\bar{x}_w=\frac{\sum wx}{\sum w}=\frac{2(70)+3(80)+5(90)}{2+3+5}=\frac{140+240+450}{10}=\frac{830}{10}=83.$$

The weighted mean is 83 marks. **(2 marks: correct products and total weight; answer)**

(b) $z=\dfrac{x-\text{mean}}{\text{SD}}=\dfrac{27-20}{4}=\dfrac{7}{4}=1.75$. The customer waited 1.75 standard deviations above the mean waiting time, so this wait was longer than typical but not extreme (less than 2 standard deviations above the mean). **(2 marks: z-score; interpretation)**

(c) Chain base index $=\dfrac{140}{125}\times100=112$. This means the 2026 index is 12% higher than the 2024 index. Equivalently, prices rose by 12% between 2024 and 2026 on this index. **(2 marks: calculation; interpretation)**

(d) The formula is on the **Higher** tier formula sheet; Foundation has no formula sheet. At Foundation, the candidate must recall the standard deviation formula (or use the formula/calculator method taught for the course) and show the substitution and working. **(2 marks)**

**Why it earns marks:** Each formula is written before substitution, answers are rounded sensibly and interpreted in context, and the tier rule is stated precisely. The chain index uses 2024 (not 2020) as the comparison period, which is the key idea in part (c).

## 6. Exam tips

1. Make a personal formula sheet from memory at the start of revision. For Foundation, include every formula; for Higher, mark the two formulae you get on the sheet and learn the rest.
2. Learn the difference between formulae that are **recalled**, formulae **given in the question** and the two **Higher formula-sheet** formulae. Check the tier on your entry.
3. Write the formula before substituting. In questions using a given regression line or expansion, copy it accurately so you use the right numbers.
4. Practise calculator statistics mode with both ungrouped and grouped data. Check whether your calculator reports population SD ($\sigma_x$) or sample SD ($s_x$); the CCEA formula uses division by $\sum f$.
5. Do not round intermediate values. Keep the full display or use memory, then round the final answer to a sensible accuracy.
6. Check units and context: a standard deviation has the same units as the data; a z-score has no units; an index number has no units.
7. Use the pre-release as practice for choosing formulae, not as a formula sheet. The formula rules remain the same in Unit 2.
8. When a question gives you a formula, use it in the form given; do not replace it with a different version unless it is equivalent and you are confident.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Assuming the formula sheet has every formula | Higher has only standard deviation and Spearman's rank; Foundation has none |
| Dividing a weighted mean by the number of items | Divide by $\sum w$, the sum of the weights |
| Using class limits instead of midpoints for grouped mean | Midpoint = (lower limit + upper limit) ÷ 2; use midpoints for $x$ |
| Rounding too early in a multi-step calculation | Keep full accuracy until the final answer |
| Using the sample SD setting on the calculator for CCEA's formula | Check against the formula; CCEA divides by $\sum f$ (population-style SD) |
| Forgetting to adjust probabilities for dependent events | Reduce the denominator after each draw without replacement |
| Writing "relative risk = 4%" when the answer is 4 times | Relative risk is a ratio; say "4 times as likely" and give absolute risks too |
| Using a linear model far outside the data without comment | Call it extrapolation and note that the relationship may change |
| Giving a bare calculator answer with no working | Show formula, substitution and answer; method marks matter |
| Using rounded values from the question as if exact | Use the given values as stated, but do not re-round them before calculating |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Formula sheet | Higher tier sheet containing only standard deviation and Spearman's rank; Foundation has none |
| Weighted mean | Average using weights: $\sum wx/\sum w$ |
| Geometric mean | $n$th root of the product of $n$ positive values, used for index numbers |
| Outlier rule | Rule for extreme values: below $\text{LQ}-1.5\text{IQR}$, above $\text{UQ}+1.5\text{IQR}$, or outside $\text{mean}\pm3\text{SD}$ |
| Standardised score | $z=(x-\text{mean})/\text{SD}$ |
| Expected frequency | Probability × number of trials or population |
| Relative risk | Risk of one group divided by risk of another |
| Simple index | $(\text{value}/\text{base value})\times100$ |
| Chain base index | $(\text{current value}/\text{previous value})\times100$ |
| Weighted index | $\sum WI/\sum W$ |
| Sample proportion | $x/n$, an estimate of the population proportion |
| Petersen estimate | $N\approx MC/R$ for capture–recapture |
| Interpolation | Estimating inside the data range |
| Extrapolation | Estimating outside the data range |
| Population standard deviation | Standard deviation with divisor $\sum f$ or $n$, as in CCEA's formula |
| Regression line | Given line $y=a+bx$; interpret $a$ and $b$, use for estimates |
| Binomial expansion | Given $(p+q)^n$ expansion used to calculate binomial probabilities |
| Accuracy | Correctness of a rounded answer; do not round early |
| Pre-release | Annual Northern Ireland case study for Unit 2 |

## 9. Specification links

This note covers CCEA GCSE Statistics 2260 Section 3 formulae and techniques across all strands; teacher guidance Sections 1.8 (Calculators) and 1.7 (Pre-release); the elaboration notes on the formula sheet, outlier rules, grouped median, standard deviation, geometric mean, regression line, binomial expansion, control charts and comparative pie charts; and Section 6 (Guidance on the Pre-Release Case Study). It supports AO1 calculation and accuracy, AO2 interpretation and AO3 evaluation in Unit 1 and Unit 2. Always check the current CCEA specification and the front of your tier's past papers for the exact formula-sheet rules for your series.
