**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Formulae and Calculator Guide

## 1. At a glance

| Tier | Formula support in the exam | Must-learn formulae | Data rules |
| --- | --- | --- | --- |
| Foundation | **No formula sheet.** Rates-of-change formulae (e.g. birth rate) are given in the question when needed | All other formulae in Appendix 2, including stratification proportion, pie angle, mean, range/IQR, probability, 4-point moving average, double mean point, independent/conditional probability rules, mutually exclusive addition law and index number | No pre-release; no large data set; data given in the question |
| Higher | **Formula sheet on page 2** of each paper: skewness, standard deviation (both forms), Spearman's rank and rates of change | Frequency density, proportional pie radius, weighted mean, geometric mean, interpercentile/interdecile range, outlier rules, standardised score, n-point moving average, double mean point, addition laws, independent/conditional probability rules, index number, weighted index and Petersen capture–recapture | No pre-release; no large data set; data given in the question |

This note covers **Appendices 1–4** of the specification: the Foundation and Higher formulae arrangements, the formulae students must know, and the calculator rules. It is a reference note to use alongside every other topic note. The formulas are also shown in the diagram below.

![Edexcel GCSE Statistics 1ST0 formula guide](images/edexcel/statistics/1ST0-formula-guide.png)

## How formula support works at each tier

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

## Formulae you must learn: Foundation and Higher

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

## Additional formulae Higher tier students must learn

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
