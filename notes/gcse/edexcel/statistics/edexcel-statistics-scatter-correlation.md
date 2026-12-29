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

## Plotting and describing correlation

A **scatter diagram** plots each pair of values as a point. Put the **explanatory (independent) variable on the horizontal $x$-axis** and the **response (dependent) variable on the vertical $y$-axis**. Label axes and include units.

Describe a scatter diagram using two ideas:

- **Direction:** positive correlation (as $x$ increases, $y$ tends to increase), negative correlation (as $x$ increases, $y$ tends to decrease) or zero/no correlation (no clear linear pattern).
- **Strength:** strong (points close to a straight line), moderate or weak (points widely scattered around a line). The specification expects strong/weak description by inspection; no formal numerical cut-offs are required.

**Correlation** describes an association between variables. **Causation** means one variable actually causes a change in the other. Correlation does **not** necessarily imply causation: a third factor may affect both variables, the relationship may be coincidental, or causation may run in the opposite direction. **Spurious correlation** is a correlation that arises through a lurking or confounding variable — for example, car ownership and birth rate across cities may both rise with population size, creating a correlation without a direct causal link. At Higher tier, remember that **multiple factors may interact**, so a single explanatory variable may not tell the whole story.

**Interpolation** is estimating a value **within** the range of observed data. **Extrapolation** is estimating a value **outside** that range. Interpolation is generally more reliable; extrapolation is risky because the relationship may change beyond the observed data (for example, a trend may level off or reverse).

## Lines of best fit, double mean point and regression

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

## Spearman's rank correlation coefficient (Higher tier)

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
