**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Measures of Central Tendency and Dispersion

Part 3 of the Measures of Central Tendency and Dispersion revision notes for Edexcel GCSE Statistics (1ST0).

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
