**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Scatter Diagrams and Correlation

## 1. At a glance

| Idea | What you need to know | Tier |
| --- | --- | --- |
| Scatter diagram | Plot bivariate data with explanatory variable on $x$-axis and response variable on $y$-axis | Both |
| Correlation vocabulary | Positive, negative, zero, strong, weak, causation, association, interpolation, extrapolation | Both |
| Correlation and causation | Correlation does not necessarily imply causation; other factors may explain it | Both (multiple factors at Higher) |
| Spurious correlation | A correlation caused by a third variable or coincidence, not a direct link | Both |
| Line of best fit | Draw by eye through the data and the **double mean point** $(\bar{x},\bar{y})$ | Both |
| Regression line | $y=a+bx$; interpret gradient $b$ and intercept $a$ | Higher |
| Spearman's rank correlation | Calculate and interpret $r_s$ from ranks; formula given on Higher formula sheet | Higher |
| PMCC | Interpret a given Pearson product moment correlation coefficient; calculation not required | Higher |
| Spearman vs PMCC | Spearman uses ranks; PMCC measures linear correlation and uses actual values | Higher |

This note covers **2e.01–2e.08**: correlation vocabulary, describing correlation by inspection, causation and spurious correlation, lines of best fit and the double mean point, regression, Spearman's rank correlation coefficient and PMCC, and interpolation and extrapolation.

## 2. What you need to know

### Plotting and describing correlation

A **scatter diagram** plots each pair of values as a point. Put the **explanatory (independent) variable on the horizontal $x$-axis** and the **response (dependent) variable on the vertical $y$-axis**. Label axes and include units.

Describe a scatter diagram using two ideas:

- **Direction:** positive correlation (as $x$ increases, $y$ tends to increase), negative correlation (as $x$ increases, $y$ tends to decrease) or zero/no correlation (no clear linear pattern).
- **Strength:** strong (points close to a straight line), moderate or weak (points widely scattered around a line). The specification expects strong/weak description by inspection; no formal numerical cut-offs are required.

**Correlation** describes an association between variables. **Causation** means one variable actually causes a change in the other. Correlation does **not** necessarily imply causation: a third factor may affect both variables, the relationship may be coincidental, or causation may run in the opposite direction. **Spurious correlation** is a correlation that arises through a lurking or confounding variable — for example, car ownership and birth rate across cities may both rise with population size, creating a correlation without a direct causal link. At Higher tier, remember that **multiple factors may interact**, so a single explanatory variable may not tell the whole story.

**Interpolation** is estimating a value **within** the range of observed data. **Extrapolation** is estimating a value **outside** that range. Interpolation is generally more reliable; extrapolation is risky because the relationship may change beyond the observed data (for example, a trend may level off or reverse).

### Lines of best fit, double mean point and regression

A **line of best fit** summarises the linear trend on a scatter diagram. Draw it by eye so that roughly equal numbers of points lie above and below the line, or draw it through the **double mean point**:

$$
(\bar{x},\bar{y})=\left(\frac{\sum fx}{\sum f},\frac{\sum fy}{\sum f}\right).
$$

The double mean point is the mean of the $x$-values paired with the mean of the $y$-values. Plot it and draw a straight line through it with the same trend as the data (roughly equal points on each side). The formula for the double mean point is **not given**; learn it.

At **Higher tier**, a regression line may be given in the form

$$
y=a+bx.
$$

Use the equation to predict $y$ for a given $x$ (or solve for $x$ if $y$ is known). Interpret the **gradient $b$**: it is the change in $y$ for a one-unit increase in $x$. Interpret the **intercept $a$**: the value of $y$ when $x=0$, but only if $x=0$ is meaningful in the context. You are not required to calculate $a$ and $b$ from raw data; use the given equation. When using a regression line to predict, check whether the value is inside or outside the data range and comment on reliability.

### Spearman's rank correlation coefficient (Higher tier)

Spearman's rank correlation coefficient $r_s$ measures the strength and direction of the **rank** association between two variables. For $n$ pairs, rank each variable separately from 1 (lowest) to $n$ (highest). Find the difference $d$ between the two ranks for each pair, square each difference, and sum the squares:

$$
r_s=1-\frac{6\sum d^2}{n(n^2-1)}.
$$

This formula is given on the **Higher formula sheet**. Tied ranks are **not tested**. A scientific calculator's statistical functions may be used.

Interpret $r_s$ in context:

- $r_s$ is between $-1$ and $+1$.
- $r_s=+1$: perfect positive rank correlation (the ranks agree completely).
- $r_s=-1$: perfect negative rank correlation (the ranks are in exactly the opposite order).
- $r_s=0$: no rank correlation.
- Values closer to $+1$ or $-1$ indicate stronger rank correlation. The specification does not require formal cut-offs for "strong"; describe the direction and how close the value is to $\pm1$, then apply it to the question.

### Pearson's product moment correlation coefficient (Higher tier)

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

**Why it earns marks:** It ranks the test scores correctly, calculates $d^2$ and substitutes into the given Spearman formula, interprets the negative association in context, and explains both gradient and prediction using the regression equation.

## 6. Exam tips

1. Put the explanatory variable on the $x$-axis and the response variable on the $y$-axis; label both with units.
2. Learn the double mean point formula and plot it before drawing a line of best fit.
3. Describe correlation in two parts: direction and strength, then context. Do not say "the points are correlated" without direction.
4. Always mention that correlation does not prove causation; give a plausible alternative factor.
5. For Spearman, rank both variables in the same direction (both low-to-high or both high-to-low) and check the table of differences.
6. Remember the Spearman formula is given on the Higher formula sheet, but tied ranks are not tested.
7. You will only interpret a given PMCC; do not try to calculate it. Remember PMCC measures linear correlation.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Plotting variables on the wrong axes | Explanatory on $x$, response on $y$ |
| Joining points in order | Draw a single straight line of best fit with balanced points either side |
| Saying "positive correlation" and stopping | State strength and interpret in context |
| Claiming correlation proves causation | Explain an alternative factor or that association is not causation |
| Drawing a line that misses the double mean point | Calculate $(\bar{x},\bar{y})$ and ensure the line passes through it |
| Forgetting to square $d$ before summing for Spearman | Make a column for $d^2$ and sum those values |
| Treating PMCC as a rank method | PMCC uses actual values and measures linear correlation |
| Making predictions far outside the data range without comment | Label the prediction as extrapolation and say it is less reliable |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Scatter diagram | A graph plotting paired bivariate values as points |
| Positive correlation | As one variable increases, the other tends to increase |
| Negative correlation | As one variable increases, the other tends to decrease |
| Zero correlation | No clear linear association |
| Association | A statistical relationship between two variables |
| Causation | One variable directly causes a change in another |
| Spurious correlation | A correlation caused by a third factor or coincidence, not a causal link |
| Interpolation | Estimating within the observed range of data |
| Extrapolation | Estimating outside the observed range of data |
| Line of best fit | A straight line summarising the trend through the data |
| Double mean point | The point $(\bar{x},\bar{y})$ through which the line of best fit is drawn |
| Regression line | A line of the form $y=a+bx$ used to predict the response variable |
| Gradient | The change in $y$ for a one-unit increase in $x$; the $b$ in $y=a+bx$ |
| Spearman's rank correlation coefficient | A correlation coefficient based on the ranks of two variables |
| PMCC | Pearson product moment correlation coefficient; a measure of linear correlation using actual values |

## 9. Specification links

This note covers Edexcel GCSE Statistics 1ST0 **2e Scatter diagrams and correlation (2e.01–2e.08)**: vocabulary of correlation (positive, negative, zero, causation, association, interpolation, extrapolation); describing and comparing correlation by inspection; correlation and causation, including spurious correlation and (Higher) multiple interacting factors; determining a line of best fit by eye and through the double mean point; using the regression line $y=a+bx$ (Higher); Spearman's rank correlation coefficient (Higher, formula given on the Higher formula sheet; tied ranks not tested); interpreting given Spearman coefficients; interpreting a given PMCC and distinguishing PMCC from Spearman (Higher). See also the Formulae and Calculator Guide for must-learn formulae.
