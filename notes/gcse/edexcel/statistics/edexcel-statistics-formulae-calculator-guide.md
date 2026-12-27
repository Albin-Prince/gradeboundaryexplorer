**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Formulae and Calculator Guide

## 1. At a glance

| Tier | Formula support in the exam | Must-learn formulae | Data rules |
| --- | --- | --- | --- |
| Foundation | **No formula sheet.** Rates-of-change formulae (e.g. birth rate) are given in the question when needed | All other formulae in Appendix 2, including stratification proportion, pie angle, mean, range/IQR, probability, 4-point moving average, double mean point, independent/conditional probability rules, mutually exclusive addition law and index number | No pre-release; no large data set; data given in the question |
| Higher | **Formula sheet on page 2** of each paper: skewness, standard deviation (both forms), Spearman's rank and rates of change | Frequency density, proportional pie radius, weighted mean, geometric mean, interpercentile/interdecile range, outlier rules, standardised score, n-point moving average, double mean point, addition laws, independent/conditional probability rules, index number, weighted index and Petersen capture–recapture | No pre-release; no large data set; data given in the question |

This note covers **Appendices 1–4** of the specification: the Foundation and Higher formulae arrangements, the formulae students must know, and the calculator rules. It is a reference note to use alongside every other topic note. The formulas are also shown in the diagram below.

![Edexcel GCSE Statistics 1ST0 formula guide](images/edexcel/statistics/1ST0-formula-guide.png)

## 2. What you need to know

### How formula support works at each tier

At **Foundation tier** there is **no formulae sheet**. The only formulae given in the exam are context-specific **rates-of-change** formulae, such as

$$
\text{birth rate}=\frac{\text{number of births}}{\text{total population}}\times1000,
$$

which appear in the question when needed. Everything else must be learned.

At **Higher tier**, a **formulae sheet is printed on page 2** of each question paper. You must not write on it; anything written there gains no credit. It lists only:

- **Skewness:** $\text{skewness}=\dfrac{3(\text{mean}-\text{median})}{\text{standard deviation}}$.
- **Standard deviation:** $\sigma=\sqrt{\dfrac{\sum(x-\bar{x})^2}{n}}$ and the alternative form $\sigma=\sqrt{\dfrac{\sum x^2}{n}-\left(\dfrac{\sum x}{n}\right)^2}$.
- **Spearman's rank correlation coefficient:** $r_s=1-\dfrac{6\sum d^2}{n(n^2-1)}$.
- **Rates of change:** for example, $\text{birth rate}=\dfrac{\text{number of births}}{\text{total population}}\times1000$.

The standard deviation formulae on the sheet are for a **set of values**. For grouped or frequency data you must know how to apply them using $\sum f$, $\sum fx$ and $\sum fx^2$:

$$
\sigma=\sqrt{\frac{\sum f(x-\bar{x})^2}{\sum f}}
\qquad\text{or}\qquad
\sigma=\sqrt{\frac{\sum fx^2}{\sum f}-\left(\frac{\sum fx}{\sum f}\right)^2}.
$$

You must also remember that the **standardised score** formula $z=\dfrac{x-\bar{x}}{\sigma}$ is **not** given on either tier. The regression line $y=a+bx$ is given when needed; you are not required to calculate $a$ and $b$ from raw data.

### Formulae you must learn: Foundation and Higher

These are **not given** in either tier (unless a question explicitly supplies a context-specific version):

| Topic | Formula to learn | Specification link |
| --- | --- | --- |
| Stratification | $\text{stratum size}=\frac{\text{stratum population}}{\text{total population}}\times\text{sample size}$, or $\frac{x}{100}\times\text{amount}$ | 1c.06 |
| Pie chart angle | $\theta=\frac{\text{frequency}}{\text{total}}\times360^\circ$ | 2a.01 |
| Arithmetic mean | $\bar{x}=\frac{\sum fx}{\sum f}$ | 2b.01 |
| Range and IQR | Range $=$ highest $-$ lowest; IQR $=Q_3-Q_1$ | 2c.01 |
| Probability | $P(\text{event})=\frac{\text{favourable outcomes}}{\text{total outcomes}}$ | 3p.01 |
| 4-point moving average | $\frac{x_1+x_2+x_3+x_4}{4}$ | 2f.01 |
| Double mean point | $(\bar{x},\bar{y})=\left(\frac{\sum fx}{\sum f},\frac{\sum fy}{\sum f}\right)$ | 2e.04 |
| Independent events | $P(A\cap B)=P(A)\times P(B)$; $P(A\mid B)=P(A)$; $P(B\mid A)=P(B)$ | 3p.08 |
| Conditional probability | $P(B\mid A)=\frac{P(A\cap B)}{P(A)}$ | 3p.09 |
| Mutually exclusive addition | $P(A\cup B)=P(A)+P(B)$ | 3p.07 |
| Index number | $\text{index}=\frac{\text{current value}}{\text{base value}}\times100$ | 2d.01 |

### Additional formulae Higher tier students must learn

These are listed in Appendix 2 for Higher tier and are **not** on the formula sheet:

| Topic | Formula or rule | Specification link |
| --- | --- | --- |
| Frequency density | $\text{frequency density}=\frac{\text{frequency}}{\text{class width}}$ | 2a.04 |
| Proportional pie chart radius | $r_{\text{new}}=\sqrt{\frac{\text{new total}}{\text{old total}}}\times r_{\text{old}}$ | 2a.01 |
| Weighted mean | $\frac{\sum(\text{value}\times\text{weight})}{\sum\text{weights}}$ | 2b.01 |
| Geometric mean | $\sqrt[n]{\text{value}_1\times\text{value}_2\times\cdots\times\text{value}_n}$ | 2b.01 |
| Interpercentile/interdecile range | $P_{\text{upper}}-P_{\text{lower}}$ or $D_{\text{upper}}-D_{\text{lower}}$, using percentage positions | 2c.01 |
| Outlier boundaries | Small: $\lt LQ-1.5\times IQR$; large: $\gt UQ+1.5\times IQR$; outside $\bar{x}\pm3\sigma$ | 2c.02 |
| Standardised score | $z=\frac{x-\bar{x}}{\sigma}$ (**formula not given**) | 2c.06 |
| n-point moving average | $\frac{x_1+x_2+\cdots+x_n}{n}$ | 2f.01 |
| General addition law | $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ | 3p.07 |
| Weighted index number | $\frac{\sum(\text{index}\times\text{weight})}{\sum\text{weights}}$ | 2d.01 |
| Petersen capture–recapture | $N=\frac{\text{sample 1 size}\times\text{sample 2 size}}{\text{number marked in sample 2}}$ | 2h.02 |

### Probability and distribution facts not on the sheet

Some essential knowledge is a fact or condition rather than a formula:

- Experimental probability tends towards theoretical probability as the number of trials increases.
- $P(A\text{ or }B)=P(A)+P(B)$ only when $A$ and $B$ are mutually exclusive.
- For a binomial distribution $B(n,p)$, the mean is $np$; the trials must be fixed in number, independent, have two outcomes and constant $p$.
- For a normal distribution $N(\mu,\sigma^2)$, mean = median = mode; about 68% of values lie within 1 SD, 95% within 2 SD, and values more than 3 SD from the mean are very unusual.
- Quality assurance: warning lines are at $\pm2$ SD and action lines at $\pm3$ SD from the expected value.
- Regression line $y=a+bx$: $b$ is the change in $y$ per unit increase in $x$; $a$ is the intercept.

### Calculator rules (Appendix 4)

You may use a **scientific calculator** in both papers. You are expected to be familiar with its **statistical function keys**. The rules are:

- The calculator must be of a size suitable for desk use, battery or solar powered, and free of lids, cases or covers with printed instructions or formulae.
- It must **not** be designed or adapted to offer language translation, symbolic algebraic manipulation, symbolic differentiation or integration, or communication with other machines or the internet.
- It must not have retrievable information stored in it, including databanks, dictionaries, mathematical formulae or text.
- You are responsible for its power supply, working condition and for clearing anything stored in it.
- Calculators must not be borrowed from another candidate during an examination; an invigilator may provide a replacement.

Practise before the exam:

- entering data into statistical mode and reading mean, standard deviation, correlation and regression values;
- using the fraction, percentage, power, root, negative-number and memory functions;
- checking the calculator is in the correct angle mode for trigonometry (not usually needed in Statistics, but check);
- writing down intermediate values or using memory so you do not lose accuracy by rounding;
- showing the formula and substitution even when you use a calculator — method marks are available and a wrong calculator entry can still earn method credit.

## 3. What the examiner wants

- Correct formula selected for the tier and question, with the formula stated or clear substitution shown.
- Accurate values carried through calculations, with sensible rounding at the end and units stated.
- Awareness that Higher formula-sheet formulas are provided, while Foundation has none and rates-of-change formulas are given in questions.
- Correct calculator use without relying on it for explanations or interpretations.
- No stored data or restricted facilities on the calculator.

## 4. Mark scheme in plain words

- **Method marks:** award for choosing the correct formula, substituting correct values and carrying out a valid sequence of operations, even if the final answer is wrong.
- **Accuracy marks:** award for a correct final answer with appropriate rounding and units. Follow the required degree of accuracy; if none is given, 2–3 significant figures is usually acceptable.
- **Interpretation marks:** the final sentence explaining the result in context; this is not a calculator output.
- **Formula-sheet mistakes:** using a Foundation-only method on Higher is acceptable only if it is mathematically valid; using a formula for the wrong quantity loses method and accuracy marks.

## 5. Worked example

**Practice question:**

(a) Foundation: 18 out of 72 students in a year group walk to college. Calculate the sector angle for "walk" in a pie chart. (1 mark)

(b) Higher: five values are 2, 4, 6, 8 and 10. Calculate the standard deviation and the standardised score for the value 10. (4 marks)

(c) Higher: a town has 40 marked fish released; a second sample of 60 fish has 8 marked fish. Use the Petersen formula to estimate the population. (2 marks)

**Model answer:**

(a) Sector angle $=\frac{18}{72}\times360^\circ=90^\circ$. This formula must be learned at both tiers and is not given in the exam.

(b) The mean is $\frac{2+4+6+8+10}{5}=6$. Using the standard deviation formula from the Higher formula sheet:
$$
\sum(x-\bar{x})^2=(2-6)^2+(4-6)^2+(6-6)^2+(8-6)^2+(10-6)^2=16+4+0+4+16=40.
$$
$$
\sigma=\sqrt{\frac{40}{5}}=\sqrt8\approx2.83.
$$
The standardised score for 10 is
$$
z=\frac{10-6}{2.83}\approx1.41,
$$
so 10 is about 1.41 standard deviations above the mean. The standardised-score formula is **not** on the formula sheet.

(c) $N=\frac{n_1\times n_2}{m}=\frac{40\times60}{8}=300$, so the estimated population is approximately **300 fish**. The Petersen formula is must-learn at Higher tier and is not on the formula sheet.

**Why it earns marks:** It uses the correct must-learn formula for the pie angle, the given standard deviation formula with clear substitution, the must-learn z-score formula with interpretation, and the must-learn Petersen formula with correct labelling.

## 6. Exam tips

1. Check your tier: Foundation has no formula sheet; Higher has page 2 with four formula sets.
2. Learn the must-learn formulae as active recall: cover the sheet and write them from memory.
3. For Higher standard deviation, remember the sheet formulas are for raw values; write the grouped forms with $\sum f$ yourself.
4. The standardised score, outlier boundaries, frequency density, weighted index, weighted/geometric mean and Petersen formula are not given at Higher; learn them.
5. Copy the formula before substituting — it earns method marks and helps you avoid errors.
6. Check calculator mode (statistics vs normal calculation), clear stored data between questions if necessary, and keep full precision until the final rounding.
7. Rates-of-change formulas appear in the question at both tiers; read the given formula carefully and keep the units.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Expecting a Foundation formula sheet | Foundation has none; only rates-of-change formulae are supplied in questions |
| Forgetting grouped forms of standard deviation | Apply the given formulas using $\sum f$, $\sum fx$ and $\sum fx^2$ |
| Using the standardised-score formula without learning it | It is not given; memorise $z=(x-\bar{x})/\sigma$ |
| Mixing up area and radius for comparative pie charts | Area is proportional to frequency; radius scales by the square root of the ratio of totals |
| Using $P(A\cup B)=P(A)+P(B)$ for overlapping events | Use the general addition law at Higher; the simple law only for mutually exclusive events |
| Rounding intermediate values too early | Store full values in calculator memory or write them down |
| Forgetting to clear calculator memory/data | Clear stored data before the exam and between questions if needed |
| Relying on calculator output without interpretation | Write a concluding sentence in context |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Formula sheet | A page of formulae provided in the exam; Higher tier has one on page 2, Foundation has none |
| Must-learn formula | A formula that is not given and must be recalled |
| Rates-of-change formula | A context-specific formula (e.g. birth rate) given in the question at both tiers |
| Appendix 1 | Specification appendix listing the formulae sheets for Foundation and Higher |
| Appendix 2 | Specification appendix listing formulae students must know, by tier |
| Appendix 3 | Prior knowledge expected from GCSE Mathematics |
| Appendix 4 | Calculator regulations for Edexcel GCSE Statistics |
| Standard deviation | Measure of spread calculated from squared deviations from the mean |
| Standardised score | $(x-\bar{x})/\sigma$; number of standard deviations from the mean |

## 9. Specification links

This note covers Edexcel GCSE Statistics 1ST0 **Appendix 1 (Formulae sheets)**, **Appendix 2 (Formulae included in subject content)**, **Appendix 3 (Prior knowledge)** and **Appendix 4 (Calculators)**, together with the formula-related content statements across sections 1c, 2a–2h and 3p. It explains that Foundation has no formula sheet and receives rates-of-change formulae in questions, while Higher has a page 2 formula sheet containing skewness, standard deviation, Spearman's rank and rates of change; all other formulae listed in Appendix 2 are must-learn at the appropriate tier. It also confirms there is no pre-release and no large data set for this specification. Check the current Pearson Edexcel specification and your calculator against the rules before the exam.
