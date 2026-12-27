**Specification:** AQA GCSE Statistics 8382 · **Topic:** Averages, Spread and Outliers

## 1. At a glance

| Measure | How to find it | Best used for | Affected by outliers? |
| --- | --- | --- | --- |
| Mode | Most frequent value or category | Categorical data; finding the most common item | Sometimes (a cluster of identical outliers) |
| Median | Middle value when data are ordered (average of two middle values if $n$ is even) | Skewed data, ordinal data or data with outliers | Resistant |
| Arithmetic mean | $\bar{x}=\frac{\sum x}{n}$ or $\frac{\sum fx}{\sum f}$ | Symmetric numerical data without extreme outliers | Strongly affected |
| Weighted mean | $\frac{\sum w x}{\sum w}$ | Combining values with different importance, sizes or weights | Strongly affected |
| Geometric mean | $\sqrt[n]{x_1x_2\cdots x_n}$ | Average of multiplicative ratios or growth factors (positive data) | Less affected by extreme high values, but needs positive data |
| Range | Highest − lowest | Quick overall spread | Strongly affected |
| Interquartile range | $Q_3-Q_1$ | Spread of the middle 50%; skewed data or outliers | Resistant |
| Standard deviation | $\sqrt{\frac{\sum(x-\bar{x})^2}{N}}$ (or alternative formula) | Spread using all values; symmetric data | Strongly affected |

## 2. What you need to know

### Calculating averages (D1a)

**Mode:** the value or category that occurs most often. A data set can have one mode, several modes or no mode. For grouped data the **modal class** is the class with the highest frequency (for histograms with unequal class widths, the class with the highest frequency density). The mode is the only average suitable for categorical data. It is not affected by extreme values, but it may not represent the centre well and can be unstable in small samples.

**Median:** order the data from smallest to largest. If $n$ is odd, the median is the value in position $(n+1)/2$. If $n$ is even, the median is the mean of the two middle values. The median splits the data into two equal halves and is resistant to outliers, making it useful for skewed data and for ordinal data. For grouped data, find the median class containing the $n/2$th value, then estimate the median by linear interpolation inside the class (assuming values are spread evenly through the class).

**Arithmetic mean:** the sum of all values divided by the number of values:

$$\bar{x}=\frac{\sum x}{n}.$$

For frequency tables, use $\bar{x}=\frac{\sum fx}{\sum f}$, where $x$ is the value or class midpoint and $f$ is its frequency. For grouped data, replacing each class by its midpoint gives an **estimate** of the mean because the individual values are unknown. The mean uses every value and is the basis for many statistical methods, but it is strongly affected by extreme values and skewness. AQA uses "mean" to mean the arithmetic mean unless "geometric" is stated.

**Weighted mean (Higher tier):** when values have different weights (for example, different numbers of students in classes, or different proportions of an assessment), use

$$\text{weighted mean}=\frac{\sum (\text{weight}\times\text{value})}{\sum \text{weight}}.$$

For example, if a coursework mark of 72 has weight 30% and an exam mark of 64 has weight 70%, the weighted mean is $(30\times72+70\times64)/(30+70)=66.4$. The weights can be percentages, frequencies or any consistent measures of importance; the denominator is the sum of the weights.

**Geometric mean (Higher tier):** for positive values, the geometric mean is

$$\text{geometric mean}=\sqrt[n]{x_1x_2\cdots x_n},$$

the $n$th root of the product of the $n$ values. It is useful when values combine **multiplicatively**, such as growth factors, percentage changes, ratios or rates over successive periods. For example, if a quantity grows by factors 1.1, 1.2 and 1.05, the geometric mean factor is $\sqrt[3]{1.1\times1.2\times1.05}\approx1.116$, giving an average growth of about 11.6% per period. The arithmetic mean of the factors (1.1167) is close here, but with more variable growth rates the geometric mean is the correct average for multiplicative change. The geometric mean cannot be used if any value is zero or negative, and it is sensitive to values close to zero.

**Mean seasonal variation (Higher tier):** in a time series, seasonal variation is the regular pattern repeated over a fixed period (for example, quarters or months). The **mean seasonal variation** for a season is the average of the seasonal deviations — usually the difference between the actual value and the corresponding moving-average trend value (additive model) — over the available years. For example, if the January deviations from the trend are $+4$, $+6$ and $+2$, the mean seasonal variation for January is $+4$. It describes the typical amount by which that season is above or below the trend. In a multiplicative model you would average ratios rather than differences; always follow the model stated in the question.

### Justifying the choice of average (D1b)

Choose the average that suits the data and the purpose:

- **Mode:** categorical data, or when the most common category is the most useful summary.
- **Median:** skewed numerical data, data with outliers, ordinal data, or when the middle value matters (for example, typical house price or waiting time).
- **Mean:** roughly symmetric numerical data without extreme outliers, especially when all values should contribute equally; the mean is needed for standard deviation and for estimating totals.
- **Weighted mean:** when groups or items contribute in different proportions or have different importance.
- **Geometric mean:** multiplicative change, growth factors or ratios.
- **Modal class:** grouped data when only the most common interval is needed.

If data are strongly skewed or contain outliers, the median is often more representative than the mean. Comparing both can reveal skewness: a mean much larger than the median suggests positive skew and/or high outliers.

### Measures of spread (D3a)

**Range:** $\text{range}=\text{highest value}-\text{lowest value}$. It is simple and gives an overall picture, but it depends on only two values and is strongly affected by outliers.

**Quartiles:** $Q_1$ (lower quartile) and $Q_3$ (upper quartile) divide the ordered data into four parts. AQA states that when calculating quartiles, data sets will have $n$ values where $n$ is one less than a multiple of 4 (for example, 3, 7, 11, 15 values). Then use positions

$$Q_1\text{ at }\frac{n+1}{4}\text{th value},\qquad Q_3\text{ at }\frac{3(n+1)}{4}\text{th value}.$$

The median is at $(n+1)/2$. For example, with $n=11$, $Q_1$ is the 3rd value, the median is the 6th value and $Q_3$ is the 9th value. Find quartiles from ordered raw data, a stem-and-leaf diagram, a cumulative frequency curve or a box plot.

**Interquartile range:**

$$\text{IQR}=Q_3-Q_1.$$

It measures the spread of the middle 50% of the data and is resistant to outliers. A larger IQR indicates greater variability among the middle half of the data.

**Percentiles (additional Foundation):** the $k$th percentile is the value below which $k$% of the data lie. For example, the 90th percentile has 90% of values below it; $Q_1$ is the 25th percentile and $Q_3$ is the 75th percentile. The **interpercentile range** is the difference between two percentiles (Higher tier), and the **interdecile range** is the difference between two deciles (for example, the 90th minus the 10th percentile, or $D_9-D_1$).

**Standard deviation (Higher tier):** the standard deviation measures the typical distance of values from the mean. AQA's formula uses the population divisor $N$:

$$s=\sqrt{\frac{\sum(x-\bar{x})^2}{N}}\qquad\text{or}\qquad s=\sqrt{\frac{\sum x^2}{N}-\left(\frac{\sum x}{N}\right)^2}.$$

For frequency data, replace each $x$ by its value or class midpoint and weight by $f$, so $N=\sum f$. The standard deviation has the same units as the data. A small standard deviation indicates that values cluster close to the mean; a large one indicates greater spread. It uses all values, but squaring deviations makes it sensitive to outliers. These formulae may be given in the exam, but you should be able to use them and understand what they measure. AQA encourages calculator statistical functions where appropriate; still show the method.

### Outliers (D3b)

By inspection, an outlier is a value that is unusually far from the main cluster or pattern. At Higher tier, identify outliers by calculation using either:

- **Interquartile-range rule:** a small outlier is below $Q_1-1.5\,\text{IQR}$; a large outlier is above $Q_3+1.5\,\text{IQR}$.
- **Standard-deviation rule:** an outlier is outside $\bar{x}\pm3s$ (more than 3 standard deviations from the mean).

Use the rule appropriate to the data or stated in the question. An outlier identified by a rule is **not automatically an error**: it may be a genuine unusual value, a recording error or a member of a different population. Comment on it in context: "The value 52 seconds is an outlier, possibly because that student was interrupted; it should be checked against the raw data before deciding whether to keep or exclude it." If an outlier is genuine, keep it and discuss its effect; removing it without justification is data manipulation.

Outliers affect the mean, range and standard deviation strongly but affect the median and IQR much less. This is why the median and IQR are described as **resistant** (robust) summary measures.

## 3. What the examiner wants

The examiner wants accurate calculation with working, correct choice of average and spread for the context, and **interpretation in context**. Do not just state numbers: say what the mean or median represents, what the spread indicates about consistency, and whether outliers or skewness affect your choice. When comparing groups, use both an average and a spread; a group can have a similar mean but much greater variability.

For grouped data, state that the mean and standard deviation are estimates because class midpoints are used. For outliers, show the calculation and comment in the context of the original data.

## 4. Mark scheme in plain words

- **Calculation marks:** correct formula or method; accurate arithmetic; units; sensible rounding. For quartiles, correct ordering and position.
- **Justification marks:** a reason linked to the data type or distribution, for example "median and IQR because the data are skewed and contain an outlier".
- **Outlier marks:** correct fence calculation, correct identification and a contextual comment. "52 is an outlier" alone is incomplete without the comparison with the fence or context.
- **Comparison marks:** quote values for both groups, compare an average and a spread, and state what the comparison means in context.
- **Evaluation marks:** discuss the effect of outliers, the suitability of the chosen statistic, and the reliability of the data.

## 5. Worked example

**Practice question:** The times, in seconds, taken by 11 students to solve a puzzle are:

$$12,\ 15,\ 16,\ 18,\ 19,\ 21,\ 23,\ 25,\ 27,\ 30,\ 52.$$

(a) Calculate the median, lower quartile, upper quartile and interquartile range. (b) Test whether 52 is an outlier using the $1.5\,\text{IQR}$ rule. (c) The mean is 23.5 seconds and the standard deviation is 10.4 seconds. Explain why the median may be a better measure of the typical time than the mean. (5 marks)

**Model answer:** (a) There are $n=11$ values in order. The median is the 6th value: 21 seconds. $Q_1$ is at position $(11+1)/4=3$, so $Q_1=16$ seconds. $Q_3$ is at position $3(11+1)/4=9$, so $Q_3=27$ seconds. $\text{IQR}=27-16=11$ seconds. (b) Upper fence $=Q_3+1.5\,\text{IQR}=27+1.5\times11=43.5$ seconds. Since $52\gt 43.5$, 52 is an outlier under the IQR rule. It should be checked against the original data; if genuine, it shows one unusually slow student. (c) The mean of 23.5 seconds is pulled upwards by the outlier 52 and is higher than 9 of the 11 times; the median of 21 seconds is not affected by the extreme value and represents the middle student's time better. The median is therefore more representative of the typical time; the IQR of 11 seconds also gives a robust measure of spread. The mean and standard deviation still use all the data and are useful if the outlier is genuine and the distribution is being summarised in full.

**Mark notes:** (a) 2 marks for all three summary values and IQR; (b) 1 mark for the fence calculation and 1 for the comparison/conclusion; (c) 1 mark for explaining that the mean is pulled up by the outlier while the median is resistant. Always include units.

## 6. Exam tips

1. Order the data before finding median or quartiles; check $n$ and the required positions.
2. For grouped data, use class midpoints and state that the mean is an estimate.
3. Learn when to use mode, median, mean, weighted mean and geometric mean.
4. Write the outlier rule explicitly, calculate the fence, then comment in context.
5. Compare both an average and a measure of spread; mention units and whether a difference is meaningful.
6. Use the calculator for standard deviation but write the formula and substitution to earn method marks.
7. Remember that removing an outlier is only justified if there is evidence it is an error.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Finding the median without ordering the data | Sort the values first |
| Using $n/2$ as the median position for raw data | Use $(n+1)/2$ (or the mean of the two middle values for even $n$) |
| Calculating quartiles with the wrong position | For data sets with $n$ one less than a multiple of 4, use positions $(n+1)/4$ and $3(n+1)/4$ |
| Treating a grouped mean as exact | Say it is an estimate based on class midpoints |
| Deleting an outlier without checking | Check the raw data; keep genuine outliers and comment on them |
| Using standard deviation for strongly skewed data without comment | Compare with median and IQR; discuss the effect of skewness/outliers |
| Saying "the mean is better" without a reason | Link the choice to data type, skewness, outliers and purpose |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Mode / modal class | Most frequent value or category / class with the highest frequency |
| Median | Middle value of ordered data; resistant to outliers |
| Arithmetic mean | Sum of values divided by the number of values |
| Weighted mean | Average in which values are multiplied by weights before dividing by the sum of weights |
| Geometric mean | The $n$th root of the product of $n$ positive values, used for multiplicative data |
| Mean seasonal variation | Average seasonal deviation from the trend for a given season |
| Range | Highest value minus lowest value |
| Quartile | Values dividing ordered data into four equal parts |
| Interquartile range | $Q_3-Q_1$; spread of the middle 50% of data |
| Percentile | The value below which a given percentage of data lie |
| Interpercentile range | Difference between two percentiles |
| Interdecile range | Difference between two deciles |
| Standard deviation | A measure of spread equal to the square root of the mean squared deviation from the mean |
| Outlier | A value unusually far from the rest of the data, identified by inspection or a stated rule |
| Robust / resistant | Not strongly affected by extreme values (for example, median and IQR) |

## 9. Specification links

This note covers **3.4 Section D: D1a** (averages for discrete and grouped data: mode, median and arithmetic mean; Higher: weighted mean, geometric mean and mean seasonal variation), **D1b** (justifying the appropriate average in context), **D3a** (range and quartiles; additional Foundation: interquartile range and percentiles; Higher: interpercentile range, interdecile range and standard deviation), and **D3b** (outliers by inspection; Higher: outlier calculation using $Q_1-1.5\,\text{IQR}$, $Q_3+1.5\,\text{IQR}$ or $\bar{x}\pm3s$). It links to **Appendix 1** formulae and to **E3** and **E5** on comparing and interpreting distributions.
