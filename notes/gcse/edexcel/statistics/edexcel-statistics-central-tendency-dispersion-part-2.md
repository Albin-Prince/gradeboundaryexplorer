**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Measures of Central Tendency and Dispersion

Part 2 of the Measures of Central Tendency and Dispersion revision notes for Edexcel GCSE Statistics (1ST0).

## Comparing data sets

Choose a matching pair of measures: **median with IQR (or interpercentile/interdecile range)** or **mean with standard deviation**. Do not compare mean with IQR. A full comparison states which average is higher (with values), which spread is greater (with values) and what that means in context. Use the median/IQR when the data are skewed or contain outliers; use mean/SD when the data are roughly symmetric and you want to use all values.

## Quartiles, percentiles and spread

The **range** is highest value − lowest value; it is easy to calculate but depends only on two values and is affected by outliers. To find quartiles, order the data. Common methods use the median of the lower half for $Q_1$ and the median of the upper half for $Q_3$; other consistent methods are acceptable if your working is clear. For grouped data, use cumulative frequency and linear interpolation at positions $n/4$, $n/2$ and $3n/4$. **Percentiles** divide the ordered data into 100 parts; the $k$th percentile is at position $\frac{k}{100}(n+1)$ (or $kn/100$ depending on the convention used; state your method). Interpolate when the position lies between values.

$$
\text{IQR}=Q_3-Q_1,\qquad
\text{interpercentile range}=P_{90}-P_{10}\ \text{(for example)},\qquad
\text{interdecile range}=D_9-D_1.
$$

The IQR measures the spread of the middle 50% and is resistant to outliers. Interpercentile and interdecile ranges (Higher tier) describe spread excluding extreme tails; the formula for a percentage/position is required knowledge and is in Appendix 2.

## Standard deviation (Higher tier)

For a set of $n$ values, the formula sheet gives

$$
\sigma=\sqrt{\frac{\sum(x-\bar{x})^2}{n}}
\qquad\text{or}\qquad
\sigma=\sqrt{\frac{\sum x^2}{n}-\left(\frac{\sum x}{n}\right)^2}.
$$

These are for a set of values. You must be able to apply the same ideas to a **frequency distribution**:

$$
\sigma=\sqrt{\frac{\sum f(x-\bar{x})^2}{\sum f}}
\qquad\text{or}\qquad
\sigma=\sqrt{\frac{\sum fx^2}{\sum f}-\left(\frac{\sum fx}{\sum f}\right)^2}.
$$

The grouped-data forms are not printed on the formula sheet; you must know how to use them with frequencies and class midpoints. Standard deviation uses every value and is measured in the same units as the data. A larger standard deviation means greater spread around the mean. Foundation tier does not calculate standard deviation.

## Outliers

At Foundation tier, identify outliers **by inspection** and comment on them in context. At Higher tier, use the rules:

- Small outlier: value $\lt$ $LQ-1.5\times IQR$.
- Large outlier: value $\gt$ $UQ+1.5\times IQR$.
- Value outside $\bar{x}\pm 3\sigma$ is also treated as an outlier.

These rules are must-learn formulas (not on the formula sheet). Outliers may be genuine unusual values or errors in recording; check the original data before deciding. An outlier can strongly affect the mean and range but not the median or IQR.

## Skewness

Skewness is introduced with representation (2a.09–2a.10) and depends on the averages and spread:

- **Positive skew:** mean > median > mode; $UQ-\text{median} \gt \text{median}-LQ$; longer right tail.
- **Negative skew:** mean < median < mode; $\text{median}-LQ \gt UQ-\text{median}$; longer left tail.
- **Symmetric:** mean ≈ median ≈ mode.

At Higher tier, use

$$
\text{skewness}=\frac{3(\text{mean}-\text{median})}{\text{standard deviation}},
$$

which is given on the Higher formula sheet. Positive values indicate positive skew and negative values indicate negative skew.

## Standardised scores (Higher tier)

To compare values from two different distributions, standardise:

$$
z=\frac{x-\bar{x}}{\sigma}.
$$

The **standardised score (z-score)** says how many standard deviations a value is above or below the mean. A positive $z$ is above the mean; a negative $z$ is below. The standardised score formula is **not given** and must be learned. It is only assessed at Higher tier.

## 3. What the examiner wants

- Correct calculation with clear working, especially for grouped means, interpolated medians and standard deviation.
- A reason for choosing the median/IQR or mean/SD in context.
- A comparison that gives values for both centre and spread and interprets them.
- Correct identification of outliers using the specified rule at Higher tier, followed by a comment on whether the value is genuine or an error.
- Correct sign and interpretation of skewness.
- Correct use of standardised scores to compare across samples, with a concluding sentence in context.

## 4. Mark scheme in plain words

- **Calculation marks:** award for correct formula/substitution and for the accurate answer with sensible rounding and units. For grouped data, use class midpoints for the mean and state that it is an estimate.
- **Comparison marks:** one mark for comparing the average, one for comparing spread, and further marks for interpreting both in context and making a conclusion.
- **Outlier marks:** show the boundary calculation and state whether the value is an outlier; then comment on whether it should be included and why.
- **Standardised score marks:** calculate $z$ correctly and interpret it as "standard deviations above/below the mean", not just a number.
