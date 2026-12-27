**Specification:** CCEA GCSE Statistics 2260 · **Topic:** Averages, Spread and Outliers

## 1. At a glance

| Measure | Formula or method | When it is suitable | Limitations |
| --- | --- | --- | --- |
| Mode | Most frequent value or category | Qualitative or discrete data; identifying the most common category | May not exist or may not be unique; ignores most of the data |
| Median | Middle value when data are ordered (for $n$ values, position $\frac{n+1}{2}$); average of the two middle values when $n$ is even | Skewed data or data with outliers; ordinal data | Ignores the size of extreme values |
| Mean | $\bar{x}=\frac{\sum x}{n}$ | Symmetric quantitative data with no extreme outliers; uses all values | Pulled strongly by outliers and skew |
| Weighted mean | $\bar{x}_w=\frac{\sum wx}{\sum w}$ | Values have different importance or frequency | Need appropriate, justified weights |
| Range | $\text{maximum}-\text{minimum}$ | Quick measure of overall spread | Uses only two extreme values; very sensitive to outliers |
| Interquartile range (IQR) | $Q_3-Q_1$ | Spread of the middle 50%; works with skewed data | Ignores the outer quarters of the data |
| Standard deviation | $s=\sqrt{\frac{\sum fx^2}{\sum f}-\left(\frac{\sum fx}{\sum f}\right)^2}$ (frequency table) or calculator | Measuring spread around the mean for quantitative data | Affected by outliers; uses squared deviations |

Averages tell you about the **centre** of a distribution; measures of spread tell you how **consistent or variable** the data are. Always report both when comparing data sets, and state whether your values are exact or **estimates** from grouped data.

## 2. What you need to know

### Averages for ungrouped data

**Mode:** the value or category that occurs most often. A data set can have one mode, several modes or no mode. The mode is the only average suitable for **qualitative/nominal** data and is useful for finding the most popular category. It is not affected by outliers, but it may not represent the data well if the frequencies are spread evenly.

**Median:** order the data from smallest to largest. If there are $n$ values, the median is the value at position $\frac{n+1}{2}$; if $n$ is even, average the two middle values. The median splits the data into two equal halves: 50% of values are at or below it. It is resistant to outliers and skew, so it is preferred for skewed quantitative data and for ordinal data.

**Mean:** add all values and divide by the number of values:

$$\bar{x}=\frac{\sum x}{n}.$$

The mean uses every value, so it is affected by outliers and skew. The **sample mean** is an estimate of the **population mean**: different samples give different means, and a larger unbiased sample generally gives a more reliable estimate. (Teacher guidance notes that the term "arithmetic mean" is not used in examinations; "mean" is enough.)

**Geometric mean:** for $n$ positive values, the geometric mean is the $n$th root of their product:

$$\text{GM}=\sqrt[n]{x_1x_2\cdots x_n}.$$

It is useful for multiplicative quantities such as growth rates and index numbers. CCEA restricts its calculation to applications involving **index numbers**. For example, the geometric mean of three index relatives 110, 125 and 140 is $\sqrt[3]{110\times125\times140}=\sqrt[3]{1\,925\,000}\approx124.4$.

### Averages for grouped data

When data are grouped, individual values are lost, so you estimate the mean using **class midpoints**:

$$\text{estimated mean}=\frac{\sum fx}{\sum f},$$

where $x$ is the midpoint of each class, $f$ is its frequency and $\sum f$ is the total frequency. The result is an estimate because every value in a class is assumed to equal the midpoint.

- **Modal class:** the class interval with the highest frequency.
- **Median class:** the class interval containing the middle value (at position $\frac{\sum f}{2}$).
- **Estimated median from grouped data:** use **linear interpolation** within the median class. If the median class has lower boundary $L$, width $w$, frequency $f_m$ and cumulative frequency before the class is $c$, and total frequency is $n$:

$$\text{median}\approx L+\frac{\frac{n}{2}-c}{f_m}\times w.$$

Teacher guidance states that **no formula is provided** for the grouped median; you may use any appropriate method, including linear interpolation. A cumulative frequency curve gives the median graphically.

### Choosing the most appropriate average

| Situation | Best average | Reason |
| --- | --- | --- |
| Nominal categories (favourite colour, transport) | Mode | No numerical order or meaningful arithmetic |
| Ordinal categories (satisfaction rating) | Median (or mode) | Categories are ordered but intervals are not equal |
| Skewed quantitative data or outliers | Median | Not pulled by extreme values |
| Symmetric quantitative data, no outliers | Mean | Uses all data and is suited to further calculations |
| Rates, ratios, growth factors or index numbers | Geometric mean | Measures multiplicative change; arithmetic mean would overstate growth |
| Values with different weights (e.g. exam components, prices of goods) | Weighted mean | Accounts for relative importance |

### Weighted mean

A **weighted mean** gives each value a weight reflecting its importance, frequency or share:

$$\bar{x}_w=\frac{\sum wx}{\sum w}.$$

For example, a student scores 70 in coursework worth 30% and 84 in an exam worth 70%: weighted mean $=0.30\times70+0.70\times84=21+58.8=79.8$. The weights must be non-negative and the calculation must divide by the total weight. Frequency tables are a special case where the weights are the frequencies.

### Measures of spread

- **Range:** $\text{maximum}-\text{minimum}$. Quick, but depends only on the two extremes and is easily distorted by one outlier.
- **Interquartile range (IQR):** $Q_3-Q_1$. It measures the spread of the middle 50% of data, ignoring the lowest and highest quarters. It is resistant to outliers and works well with the median.
- **Standard deviation ($s$):** a measure of average spread **around the mean**. A larger standard deviation means values are more spread out from the mean; a smaller one means they cluster closer to the mean. It is measured in the same units as the data. The term "variance" is not used in CCEA examinations.

For a frequency table, the Higher-tier formula sheet gives:

$$s=\sqrt{\frac{\sum fx^2}{\sum f}-\left(\frac{\sum fx}{\sum f}\right)^2}.$$

Here $x$ is either each value (with frequency $f$) or each class midpoint (for grouped data), and $\sum f$ is the total frequency. The quantity inside the square root must be non-negative; a negative value usually means an arithmetic or rounding error. For a small set of ungrouped data, use $f=1$ for each value or your calculator's statistics mode; Foundation candidates should follow the formula or calculator method taught for their tier. Standard deviation is interpreted alongside the mean: "The mean is 19.3 minutes with standard deviation 5.1 minutes, so most waiting times are close to 19 minutes, with moderate variation."

**Estimating quartiles from grouped data:** use linear interpolation within the quartile class, read from a cumulative frequency curve, or use the position method on the grouped data as taught. Show your method so method marks are available.

### Outliers and skew: effects on averages and spread

The outlier rules are covered in the Problems with Data note: a value is an outlier if it is below $LQ-1.5IQR$, above $UQ+1.5IQR$, or outside $\text{mean}\pm3\times\text{standard deviation}$. Outlier formulae are not given on the question paper.

- **Outliers** increase the **mean** (if high) or decrease it (if low), and they increase the **range** and **standard deviation**. The **median**, **mode** and **IQR** are much less affected.
- **Positive skew** (long tail to the right): the mean is typically greater than the median; the values above the median are more spread out than those below it. The median is usually the better average to report.
- **Negative skew** (long tail to the left): the mean is typically less than the median; values below the median are more spread out. Again, report the median and IQR.
- **Symmetric data:** mean ≈ median, and mean/SD are appropriate if there are no outliers.

### Adding, removing data and linear transformations

| Change to every value $x$ | Effect on mean, median and mode | Effect on range and standard deviation |
| --- | --- | --- |
| Add a constant $c$: $y=x+c$ | All increase by $c$ | Unchanged |
| Multiply by a positive constant $k$: $y=kx$ | All multiply by $k$ | Both multiply by $k$ |
| Linear transformation $y=a+bx$ | Mean, median and mode become $a+b\times$ original | Range and SD become $\lvert b\rvert\times$ original |
| Add one new value | New mean = $\frac{\text{old total}+\text{new value}}{n+1}$; median/mode may change | Range may increase if the new value is beyond an extreme; SD changes according to the new value's distance from the new mean |
| Remove one value | New mean = $\frac{\text{old total}-\text{removed value}}{n-1}$; median/mode may change | Range may decrease if an extreme is removed; SD usually decreases if an outlier is removed |

**Worked check:** data 4, 6, 8, 10 have mean 7, range 6 and standard deviation $\sqrt{((4-7)^2+(6-7)^2+(8-7)^2+(10-7)^2)/4}=\sqrt{(9+1+1+9)/4}=\sqrt{5}\approx2.24$. If each value is multiplied by 3 and 2 is added, the new data are 14, 20, 26, 32: mean $=3\times7+2=23$, range $=3\times6=18$, SD $=3\times2.24=6.71$ (adding 2 does not change spread).

## 3. What the examiner wants

- Correct calculation with **working**, using the right formula and including units.
- Recognition that grouped calculations are **estimates**.
- A justified choice of average and spread for the data type, skew and outliers.
- Interpretation **in context**, not just a number.
- Accurate use of transformation rules; calculating the new mean or SD without recalculating every value where possible.

## 4. Mark scheme in plain words

- **Calculation marks:** method marks for writing the sum or formula and substituting; accuracy marks for the correct value. Follow-through is often allowed if an earlier value is wrong but the method is correct.
- **Rounding:** do not round intermediate values; round the final answer to a sensible degree of accuracy (often 1 decimal place or 3 significant figures unless told otherwise). Accept values within a tolerance.
- **Choice of average:** one mark for naming a suitable average, one for a reason linked to the data ("median because the data are skewed by an outlier"). "Mean is best" without justification earns little.
- **Interpretation:** a mark for comparing in context, for example "the median of 18 marks is higher than the median of 14 marks, so Group A typically performed better."
- **Transformation questions:** marks for stating the effect on each statistic; SD and range are affected by scale (multiply by $|b|$) but not by addition.

## 5. Worked example

**Practice question:** The times taken by 20 students to complete a task are grouped as: 10–14 minutes (4 students), 15–19 (7), 20–24 (5), 25–29 (4). (a) Estimate the mean time. (b) Calculate the standard deviation using the frequency formula. (c) The task is made easier and every student's time decreases by 2 minutes. State the new mean and standard deviation. (d) Explain why the median might be preferred if one student took 70 minutes. (7 marks)

**Model answer:**

(a) Use class midpoints 12, 17, 22, 27.

| Time (min) | Midpoint $x$ | Frequency $f$ | $fx$ | $fx^2$ |
| --- | --- | --- | --- | --- |
| 10–14 | 12 | 4 | 48 | 576 |
| 15–19 | 17 | 7 | 119 | 2023 |
| 20–24 | 22 | 5 | 110 | 2420 |
| 25–29 | 27 | 4 | 108 | 2916 |
| **Total** | | **20** | **385** | **7935** |

$$\text{Mean}\approx\frac{\sum fx}{\sum f}=\frac{385}{20}=19.25\text{ minutes}.$$

(b)

$$s=\sqrt{\frac{\sum fx^2}{\sum f}-\left(\frac{\sum fx}{\sum f}\right)^2}
=\sqrt{\frac{7935}{20}-19.25^2}
=\sqrt{396.75-370.5625}
=\sqrt{26.1875}\approx5.12\text{ minutes}.$$

The mean time is about 19.3 minutes, with a typical spread of about 5.1 minutes around the mean. These are estimates because the raw times were grouped.

(c) Subtracting 2 from every value reduces every average by 2 and leaves the spread unchanged. New mean $=19.25-2=17.25$ minutes; standard deviation remains about $5.12$ minutes (more precisely, unchanged).

(d) A time of 70 minutes is an extreme value and would increase the mean and standard deviation substantially. The median is resistant to outliers, so it would still represent the typical student's time better; the IQR also gives a spread unaffected by the 70-minute value.

**Why it earns marks:** Correct midpoints, $fx$ and $fx^2$ with grouped mean (2); correct substitution and standard deviation (2); correct transformation answers (1); outlier reasoning with median justification (2).

## 6. Exam tips

1. Order data before finding the median; for an even number of values, average the two middle values.
2. Check whether a question asks for the **mean**, **median** or **mode**; do not calculate all three unless asked.
3. Use midpoints and the grouped mean formula for grouped data, and state that it is an estimate.
4. Write the standard deviation formula, substitute and keep full calculator accuracy until the end.
5. Remember the transformation rules: adding shifts centre only; multiplying scales centre and spread.
6. Always report units and compare in context.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Finding the median without ordering the data | Sort the values first |
| Using the class limits instead of the midpoint for grouped mean | Midpoint = (lower boundary + upper boundary) ÷ 2 |
| Forgetting that grouped mean is an estimate | Say "estimated mean" and explain that individual values are unknown |
| Dividing by the wrong total in weighted mean | Divide by $\sum w$, not by the number of items |
| Rounding too early in the standard deviation calculation | Keep full accuracy in the calculator and round the final answer |
| Thinking adding a constant changes the standard deviation | Adding shifts the mean but leaves spread unchanged |
| Saying multiplying by a negative number makes SD negative | Standard deviation is always non-negative; spread scales by $\lvert b\rvert$ |
| Using the mean for skewed data or data with outliers | Use the median and IQR, and explain why |
| Using the geometric mean for ordinary additive data | Restrict geometric mean to multiplicative contexts such as index numbers |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Mode | The most frequently occurring value or category |
| Median | The middle value when data are ordered; splits data into two halves |
| Mean | Sum of values divided by the number of values; $\sum x/n$ |
| Weighted mean | Average where each value is multiplied by a weight and divided by total weight |
| Geometric mean | The $n$th root of the product of $n$ positive values |
| Modal class | The class interval with the greatest frequency |
| Median class | The class interval containing the median value |
| Estimated mean | Mean calculated from class midpoints for grouped data |
| Range | Maximum value minus minimum value |
| Lower quartile ($Q_1$) | Value below which 25% of data lie |
| Upper quartile ($Q_3$) | Value below which 75% of data lie |
| Interquartile range (IQR) | $Q_3-Q_1$; spread of the middle 50% |
| Standard deviation | A measure of spread around the mean, in the same units as the data |
| Sample mean | Mean of a sample, used as an estimate of the population mean |
| Positive skew | Long tail to the right; mean typically above median |
| Negative skew | Long tail to the left; mean typically below median |
| Linear transformation | A change of the form $y=a+bx$ |
| Outlier | An extreme value that can distort the mean, range and SD |

## 9. Specification links

This note covers CCEA GCSE Statistics 2260 Section 3 strand **Processing, representing and analysing data** outcomes on mode, median, mean (and geometric mean for ungrouped data); modal class, median class and estimated mean for grouped data; sample mean as an estimate of the population mean; choosing appropriate averages; weighted mean; range and interquartile range; estimated grouped median; standard deviation using the given formula or calculator for ungrouped and grouped data; and the effects of addition or removal of data and linear transformations on mean, mode, median, range and standard deviation. It also covers the effects of skew and outliers (Reasoning strand). Teacher guidance notes the standard deviation formula is on the Higher formula sheet, no formula is given for the grouped median, and geometric mean is restricted to index-number applications. It supports AO1 calculation and AO2 interpretation in Unit 1 and Unit 2.
