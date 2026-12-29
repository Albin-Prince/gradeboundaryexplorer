**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Scatter Diagrams and Correlation

Part 2 of the Scatter Diagrams and Correlation revision notes for Edexcel GCSE Statistics (1ST0).

## Pearson's product moment correlation coefficient (Higher tier)

The **Pearson product moment correlation coefficient (PMCC)** measures the strength of **linear** correlation using the actual data values. You only need to **interpret a given PMCC**; you do not calculate it. Like Spearman's $r_s$, it ranges from $-1$ to $+1$, with $+1$ perfect positive linear correlation, $-1$ perfect negative linear correlation and 0 no linear correlation.

You must understand the **distinction** between Spearman's rank and PMCC:

- **Spearman** uses ranks, so it is less affected by extreme values and can detect a monotonic relationship (one variable tends to increase as the other increases, even if not linearly). It is useful for ordinal data or when data contain outliers.
- **PMCC** uses actual values and measures **linear** correlation only. It can be strongly affected by outliers and may miss a clear curved relationship.
- For a **non-linear** relationship, Spearman's rank may be higher than the PMCC. For example, if $y$ rises steadily with $x$ but curves, ranks may agree closely while the linear PMCC is lower.

## 3. What the examiner wants

- A correctly plotted scatter diagram with the explanatory variable on $x$ and the response on $y$, axes labelled and units shown.
- Correlation described with direction and strength, followed by interpretation in context.
- Clear explanation that correlation is not causation, naming an alternative explanation where possible.
- A line of best fit that passes through the double mean point and has roughly equal points on each side.
- Predictions read from the graph or calculated from the regression equation, with interpolation/extrapolation identified.
- Correct Spearman ranking, differences, squares and substitution; interpretation of $r_s$ in context.
- Clear comparison of Spearman and PMCC when asked.

## 4. Mark scheme in plain words

- **Plotting marks:** accurate points, correct axes and labels. For the line of best fit, marks reward a straight line with the right direction passing through/near the double mean point and balanced residuals; not a line joining the first and last points.
- **Description marks:** direction + strength + context. "Positive correlation" alone usually earns one mark; "strong positive correlation: as age increases, price tends to increase" earns more.
- **Prediction marks:** read from the line/graph accurately or substitute into the equation; state whether it is interpolation or extrapolation and comment on reliability.
- **Spearman marks:** correct ranks, correct $d$ and $d^2$, substitution into the formula, answer in range, and interpretation.
- **Comparison marks:** at least one clear difference between Spearman and PMCC (ranks vs actual values; monotonic vs linear; sensitivity to outliers).

## 5. Worked example

**Practice question:** Six students were ranked by their teacher (1 = best) and by a test score (higher score = better).

| Student | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| Teacher rank | 1 | 2 | 3 | 4 | 5 | 6 |
| Test score | 72 | 85 | 78 | 66 | 59 | 54 |

(a) Convert the test scores to ranks (1 = lowest) and calculate Spearman's rank correlation coefficient. (4 marks, Higher tier)

(b) Interpret the value in context. (1 mark)

(c) The regression line for predicting test score from study hours is $y=40+6x$. Interpret the gradient and predict the score for a student who studies 5 hours. (3 marks, Higher tier)

**Model answer:**

(a) Order the test scores from lowest to highest: 54 (F, rank 1), 59 (E, rank 2), 66 (D, rank 3), 72 (A, rank 4), 78 (C, rank 5), 85 (B, rank 6).

## 5. Worked example (continued)

| Student | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| Teacher rank | 1 | 2 | 3 | 4 | 5 | 6 |
| Test rank | 4 | 6 | 5 | 3 | 2 | 1 |
| $d$ | −3 | −4 | −2 | 1 | 3 | 5 |
| $d^2$ | 9 | 16 | 4 | 1 | 9 | 25 |

$$
\sum d^2=9+16+4+1+9+25=64.
$$
$$
r_s=1-\frac{6(64)}{6(6^2-1)}=1-\frac{384}{6\times35}=1-\frac{384}{210}=1-1.8286\approx -0.83.
$$

(b) There is a fairly strong **negative rank correlation** between teacher rank and test rank: a lower numerical teacher rank (better) tends to go with a higher test score, so students ranked better by the teacher tend to score higher in the test. The value $-0.83$ is fairly close to $-1$.

(c) The gradient 6 means that for each additional hour of study, the predicted test score increases by 6 marks. For $x=5$: $y=40+6(5)=70$, so the predicted score is **70 marks**. This is an interpolation if the observed study hours include values around 5 hours; if not, it is an extrapolation and less reliable.
