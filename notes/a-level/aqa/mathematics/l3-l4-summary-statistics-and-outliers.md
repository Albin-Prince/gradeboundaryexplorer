**Specification:** AQA A-Level Mathematics 7357 — 3.13 L: Data presentation and interpretation, L3–L4 (central tendency, variation, standard deviation, outliers and data cleaning).

## 1. Measures of central tendency

The **mean** of data $x_1,\dots,x_n$ is $\bar x=\frac{\sum x_i}{n}$; it uses all values but is affected by extreme values. The **median** is the middle value when data are ordered; it is resistant to outliers. The **mode** is the most frequent value; it can be used for qualitative data.

For grouped frequency data, use midpoints $x$ with frequencies $f$:

$$
\bar x=\frac{\sum fx}{\sum f}.
$$

Know when each average is appropriate: the mean for symmetric numerical data with no extreme outliers; the median for skewed data or data with outliers; the mode for categorical data or when the most common value matters.

## 2. Measures of variation

The **range** is maximum minus minimum; it uses only two values and is sensitive to outliers. The **interquartile range** $\text{IQR}=Q_3-Q_1$ measures the spread of the middle 50% and is resistant to outliers. The **standard deviation** measures spread around the mean:

$$
\sigma=\sqrt{\frac{\sum(x_i-\bar x)^2}{n}}
=\sqrt{\frac{\sum x_i^2}{n}-\bar x^2}.
$$

For a sample, you may use $n$ or $n-1$ depending on the context; AQA questions usually state the formula to use. A larger standard deviation means values are more spread out about the mean.

**Worked example.** For $2,4,4,4,6$, $\bar x=\frac{20}{5}=4$ and

$$
\sigma=\sqrt{\frac{(2-4)^2+0+0+0+(6-4)^2}{5}}=\sqrt{\frac{8}{5}}\approx1.26.
$$

Using the shortcut: $\frac{\sum x^2}{n}-\bar x^2=\frac{4+16+16+16+36}{5}-16=\frac{88}{5}-16=1.6$, giving $\sigma\approx1.26$.

## 3. Outliers

An **outlier** is a value that is unusually far from the rest of the data. A common rule using quartiles is that a value is an outlier if it is

$$
\text{less than } Q_1-1.5\,\text{IQR}\quad\text{or}\quad\text{greater than } Q_3+1.5\,\text{IQR}.
$$

An outlier may be a genuine extreme value, a recording error or a member of a different population. Investigate rather than deleting automatically. In a box plot, outliers are often plotted as individual points beyond the whiskers.

## 4. Cleaning data and critiquing presentation

**Cleaning data** involves checking for missing values, impossible or inconsistent readings (such as ages above 150 or negative times), duplicated records and outliers. Decide whether to correct, exclude or keep each suspect value, and state the effect on the analysis. Missing values may be omitted or estimated, but either choice can bias conclusions if the missing data are not random.

Critically assess data presentation: misleading scales, truncated vertical axes, 3D pie charts, unequal histogram class widths without frequency density, and selective use of percentages can exaggerate or hide patterns. Always check sample size, units, time period and how the data were collected.

## 5. Exam tips and common mistakes

- Quote units for means and standard deviations; standard deviation has the same units as the data.
- For grouped data, state that values are estimates from midpoints.
- Do not use the mean for categorical data.
- Remember standard deviation cannot be negative.
- Check whether you are using population ($n$) or sample ($n-1$) divisor.
- When commenting on outliers, give the value, the rule used and the context.
