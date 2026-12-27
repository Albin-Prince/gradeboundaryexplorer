**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Measures of Central Tendency and Dispersion

## 1. At a glance

| Measure | Method | When it is useful | Tier |
| --- | --- | --- | --- |
| Mode / modal class | Most frequent value or class | Categorical or discrete data, clothing sizes, when a typical category is wanted | Both |
| Median | Middle value when ordered; for grouped data, linear interpolation | Skewed data or data with outliers | Both |
| Mean (arithmetic) | $\bar{x}=\frac{\sum fx}{\sum f}$; grouped data uses class midpoints | Uses every value; needed for standard deviation and many comparisons | Both |
| Weighted mean | $\frac{\sum(\text{value}\times\text{weight})}{\sum\text{weights}}$ | When values have different importance or frequencies | Higher |
| Geometric mean | $\sqrt[n]{\text{product of values}}$ | Average factor or growth rate over time | Higher |
| Mean seasonal variation | Average of seasonal effects/adjustments | Adjusting a time series for seasonal patterns | Higher |
| Range | Highest − lowest | Quick measure of total spread; sensitive to outliers | Both |
| Quartiles / IQR | $Q_1$, $Q_3$; IQR $=Q_3-Q_1$ | Spread of the middle 50%; works with median | Both |
| Percentiles | Position in ordered data; interpolate if needed | Spread beyond quartiles; interpercentile range | Both (interpercentile range Higher) |
| Standard deviation | Square root of mean squared deviation | Uses every value; compares with the mean | Higher only |
| Outliers | Inspection (Foundation); $\lt$ LQ − 1.5 IQR, $\gt$ UQ + 1.5 IQR, or outside $\bar{x}\pm 3\sigma$ (Higher) | Identifying unusual values; checking for errors | Both (calculation Higher) |
| Standardised score | $z=\frac{x-\bar{x}}{\sigma}$ | Comparing values from different distributions | Higher only |

This note covers **2b Measures of central tendency (2b.01–2b.03)** and **2c Measures of dispersion (2c.01–2c.06)**, including skewness and standardised scores. Foundation tier covers averages, range, quartiles, IQR, percentiles, comparison using median and IQR, and outliers by inspection. Higher tier adds weighted and geometric means, mean seasonal variation, standard deviation, interpercentile and interdecile ranges, outlier calculations, standardised scores and comparison using mean and standard deviation (or median and interpercentile/interdecile range).

## 2. What you need to know

### Averages

The **mode** is the most frequent value; for grouped data the **modal class** is the class with the highest frequency. The mode is useful for categorical data and for choosing the most common size, but it may not be unique and ignores most of the data.

The **median** is the middle value when the data are ordered. For $n$ values, its position is $\frac{n+1}{2}$. If $n$ is even, average the two middle values. For grouped data, the median is estimated by **linear interpolation**: find the median class using cumulative frequency, then

$$
\text{median}=L+\frac{\frac{n}{2}-C}{f}\times w,
$$

where $L$ is the lower class boundary, $C$ is the cumulative frequency before the median class, $f$ is the frequency of the median class and $w$ is the class width. The median is resistant to outliers and is often preferred for skewed data.

The **arithmetic mean** is

$$
\bar{x}=\frac{\sum fx}{\sum f},
$$

where $f$ is the frequency and $x$ is the value. For grouped data, $x$ is the **class midpoint** (mid-interval value), so the mean is an estimate. The mean uses every value and is needed for standard deviation, but it is strongly affected by extreme values.

**Weighted mean (Higher):** when values have different weights (for example, module marks with different credit values),

$$
\text{weighted mean}=\frac{\sum(\text{value}\times\text{weight})}{\sum\text{weights}}.
$$

**Geometric mean (Higher):** for $n$ positive values,

$$
\text{geometric mean}=\sqrt[n]{\text{value}_1\times\text{value}_2\times\cdots\times\text{value}_n}.
$$

It is used for multiplicative change, such as average growth factors.

**Mean seasonal variation (Higher):** for a time series, the seasonal effect for a period is the actual value minus the trend value. The **mean seasonal variation** for a season is the average of these differences over several periods; it is used to adjust a trend value when making a forecast. Worked calculations are in the Time Series note.

### Transformations and changes to the data

Adding a constant $c$ to every value adds $c$ to the mean, median and mode. Subtracting $c$ subtracts $c$. Multiplying or dividing every value by $k$ multiplies or divides the mean, median and mode by $k$. The mode may change simply because a new value becomes most frequent. For spread, adding or subtracting a constant does not change the range, IQR or standard deviation; multiplying by $k$ multiplies the range, IQR and standard deviation by $|k|$. Adding a value equal to the mean leaves the mean unchanged; adding an extreme value pulls the mean towards it while the median may hardly change. Removing an outlier has the reverse effect. Standard deviation is covered below.

### Comparing data sets

Choose a matching pair of measures: **median with IQR (or interpercentile/interdecile range)** or **mean with standard deviation**. Do not compare mean with IQR. A full comparison states which average is higher (with values), which spread is greater (with values) and what that means in context. Use the median/IQR when the data are skewed or contain outliers; use mean/SD when the data are roughly symmetric and you want to use all values.

### Quartiles, percentiles and spread

The **range** is highest value − lowest value; it is easy to calculate but depends only on two values and is affected by outliers. To find quartiles, order the data. Common methods use the median of the lower half for $Q_1$ and the median of the upper half for $Q_3$; other consistent methods are acceptable if your working is clear. For grouped data, use cumulative frequency and linear interpolation at positions $n/4$, $n/2$ and $3n/4$. **Percentiles** divide the ordered data into 100 parts; the $k$th percentile is at position $\frac{k}{100}(n+1)$ (or $kn/100$ depending on the convention used; state your method). Interpolate when the position lies between values.

$$
\text{IQR}=Q_3-Q_1,\qquad
\text{interpercentile range}=P_{90}-P_{10}\ \text{(for example)},\qquad
\text{interdecile range}=D_9-D_1.
$$

The IQR measures the spread of the middle 50% and is resistant to outliers. Interpercentile and interdecile ranges (Higher tier) describe spread excluding extreme tails; the formula for a percentage/position is required knowledge and is in Appendix 2.

### Standard deviation (Higher tier)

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

### Outliers

At Foundation tier, identify outliers **by inspection** and comment on them in context. At Higher tier, use the rules:

- Small outlier: value $\lt$ $LQ-1.5\times IQR$.
- Large outlier: value $\gt$ $UQ+1.5\times IQR$.
- Value outside $\bar{x}\pm 3\sigma$ is also treated as an outlier.

These rules are must-learn formulas (not on the formula sheet). Outliers may be genuine unusual values or errors in recording; check the original data before deciding. An outlier can strongly affect the mean and range but not the median or IQR.

### Skewness

Skewness is introduced with representation (2a.09–2a.10) and depends on the averages and spread:

- **Positive skew:** mean > median > mode; $UQ-\text{median} \gt \text{median}-LQ$; longer right tail.
- **Negative skew:** mean < median < mode; $\text{median}-LQ \gt UQ-\text{median}$; longer left tail.
- **Symmetric:** mean ≈ median ≈ mode.

At Higher tier, use

$$
\text{skewness}=\frac{3(\text{mean}-\text{median})}{\text{standard deviation}},
$$

which is given on the Higher formula sheet. Positive values indicate positive skew and negative values indicate negative skew.

### Standardised scores (Higher tier)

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

## 5. Worked example

**Practice question:** The table shows the marks, out of 50, of 40 students in a test.

| Mark | 0–9 | 10–19 | 20–29 | 30–39 | 40–49 |
| --- | --- | --- | --- | --- | --- |
| Frequency | 3 | 8 | 14 | 11 | 4 |

(a) Estimate the mean mark. (2 marks)

(b) Find the median class and estimate the median by linear interpolation. (3 marks)

(c) Estimate the standard deviation. (3 marks, Higher tier)

(d) A student scored 34 in this test. In a second test the mean was 52 with standard deviation 8. Standardise both scores (34 and 60 in the second test) and comment. (3 marks, Higher tier)

**Model answer:**

(a) Use class midpoints 4.5, 14.5, 24.5, 34.5, 44.5:
$$
\sum fx=3(4.5)+8(14.5)+14(24.5)+11(34.5)+4(44.5)=13.5+116+343+379.5+178=1030.
$$
$$
\bar{x}=\frac{1030}{40}=25.75\text{ marks}.
$$

(b) Cumulative frequencies are 3, 11, 25, 36, 40. The 20th value lies in the **20–29** class. Using class boundaries 19.5 to 29.5, $L=19.5$, $C=11$, $f=14$, $w=10$:
$$
\text{median}=19.5+\frac{20-11}{14}\times 10=19.5+6.43\approx 25.9\text{ marks}.
$$

(c) Using midpoints $x$ and $\sum fx^2$:
$$
\sum fx^2=3(4.5^2)+8(14.5^2)+14(24.5^2)+11(34.5^2)+4(44.5^2)
=60.75+1682+8403.5+13092.75+7921=31160.
$$
$$
\sigma=\sqrt{\frac{31160}{40}-(25.75)^2}=\sqrt{779-663.06}=\sqrt{115.94}\approx 10.8\text{ marks}.
$$

(d) First test: $z=\frac{34-25.75}{10.8}\approx 0.76$, so the score is about 0.76 standard deviations above the mean. Second test: $z=\frac{60-52}{8}=1.00$, so 60 is 1 standard deviation above the mean. The raw scores are not directly comparable because the tests have different means and spreads; in standard deviation units the score of 60 is **relatively stronger** in its test than the score of 34 is in its test.

**Why it earns marks:** It shows the midpoint method, interpolation with correct class boundaries, the grouped standard deviation formula, and standardised scores interpreted comparatively in context.

## 6. Exam tips

1. Write the data in order before finding the median or quartiles; for grouped data use cumulative frequency.
2. Use true class boundaries for interpolation and class widths.
3. Check whether the question wants an **estimate** from grouped data; say "estimate" and use midpoints.
4. For standard deviation, compute $\sum fx$ and $\sum fx^2$ in a table to avoid errors; keep full values until the end.
5. Compare **median with IQR** or **mean with standard deviation** — never mix the pairs.
6. Learn the outlier boundary rules; they are not on the formula sheet.
7. For standardised scores, learn the formula (not given) and always interpret the result in words.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Finding the mean of grouped data with raw values or stated limits | Use class midpoints and state the result is an estimate |
| Using $n/2$ as the median position for ungrouped data | Use $(n+1)/2$, or the average of the two middle values for even $n$ |
| Using the wrong class boundary in interpolation | Use the lower boundary (for example, 19.5 for 20–29) |
| Dividing by the number of rows instead of $\sum f$ | The denominator is the total frequency, $\sum f$ |
| Mixing mean with IQR in a comparison | Pair mean with standard deviation, or median with IQR/percentile range |
| Thinking an outlier is always an error | Comment that it may be genuine; check before excluding it |
| Treating standard deviation as Foundation content | Standard deviation, outlier calculations and standardised scores are Higher tier |
| Calculating a z-score and giving no interpretation | Say how many standard deviations above or below the mean it lies and compare in context |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Mode | The most frequent value or category |
| Modal class | The class interval with the highest frequency |
| Median | The middle value of ordered data; resistant to outliers |
| Arithmetic mean | Sum of values divided by the number of values; $\sum fx/\sum f$ |
| Weighted mean | Mean in which values are multiplied by weights reflecting their importance |
| Geometric mean | The $n$th root of the product of $n$ positive values, used for multiplicative change |
| Range | Highest value minus lowest value |
| Lower/upper quartile | Values one quarter and three quarters of the way through ordered data |
| Interquartile range (IQR) | Upper quartile minus lower quartile; spread of the middle 50% |
| Percentile | A value dividing ordered data so that a given percentage lies below it |
| Interpercentile range | Difference between two percentiles, such as $P_{90}-P_{10}$ |
| Interdecile range | Difference between two deciles, such as $D_9-D_1$ |
| Standard deviation | Square root of the mean squared deviation from the mean |
| Outlier | An unusually extreme value, identified by inspection or a stated rule |
| Standardised score (z-score) | $(x-\bar{x})/\sigma$; the number of standard deviations a value is from the mean |
| Skewness | Measure of asymmetry of a distribution |

## 9. Specification links

This note covers Edexcel GCSE Statistics 1ST0 **2b Measures of central tendency (2b.01–2b.03)** and **2c Measures of dispersion (2c.01–2c.06)**: mode, modal class, median, arithmetic mean (including grouped data and linear interpolation), weighted and geometric means and mean seasonal variation (Higher); rationale for choosing averages and comparing data sets; range, quartiles, percentiles, IQR, interpercentile/interdecile ranges and standard deviation; outliers by inspection (Foundation) and calculation (Higher); comparison using median/IQR or mean/SD; and standardised scores (Higher). It also supports the skewness content at **2a.09–2a.10**, including the Higher formula $\text{skewness}=3(\text{mean}-\text{median})/\text{standard deviation}$ given on the Higher formula sheet. Formulae and tier rules are summarised in the Formulae and Calculator Guide.
