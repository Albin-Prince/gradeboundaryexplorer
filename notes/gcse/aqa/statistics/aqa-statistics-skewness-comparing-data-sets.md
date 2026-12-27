**Specification:** AQA GCSE Statistics 8382 · **Topic:** Skewness and Comparing Data Sets

## 1. At a glance

| Concept | How to recognise it | What it tells you |
| --- | --- | --- |
| Symmetric distribution | Mean ≈ median; tails balanced; histogram roughly mirror-shaped | Mean and median both represent the centre well |
| Positive skew | Long tail to the right; usually mean > median; skewness value > 0 | A few unusually large values pull the mean up; median may be more representative |
| Negative skew | Long tail to the left; usually mean < median; skewness value < 0 | A few unusually small values pull the mean down; median may be more representative |
| Zero skew | Mean ≈ median; skewness value near 0 | Distribution is approximately symmetric |
| Outlier | Value unusually far from the main data or beyond a stated fence | Check whether it is an error; if genuine, discuss its effect on mean/range/SD |
| Comparing two data sets | Use an appropriate average **and** a measure of spread, plus shape/outliers | Say which is typical, which is more consistent and what this means in context |

## 2. What you need to know

### Skewness by inspection (D2, E5a)

**Skewness** describes the asymmetry of a distribution. At Foundation tier and in the basic content, you determine skewness **by inspection** of a diagram or summary:

- A **positive skew** has a longer tail on the right (towards higher values). Most values cluster towards the lower end, with a few unusually large values stretching the distribution to the right. The mean is usually greater than the median because the large values pull the mean up. Think of a right-skewed distribution as "tail to the right, mean to the right of median".
- A **negative skew** has a longer tail on the left (towards lower values). A few unusually small values stretch the distribution to the left, so the mean is usually less than the median. Think "tail to the left, mean to the left of median".
- A **symmetric** distribution has balanced tails, with mean approximately equal to median (and mode, for a single-peaked symmetric distribution). A Normal distribution is symmetric.

On a histogram, look at the relative lengths of the tails; on a box plot, compare the median's position within the box and the lengths of the whiskers. A median closer to $Q_1$ and a longer right whisker suggests positive skew; a median closer to $Q_3$ and a longer left whisker suggests negative skew. On a stem-and-leaf diagram, compare the spread of leaves above and below the centre. Outliers can strongly affect skewness, so identify them first and comment on them.

### Skewness by calculation (Higher tier; D2, E5a)

At Higher tier, skewness can be calculated using the formula (which will be given in the question):

$$\text{skewness}=\frac{3(\text{mean}-\text{median})}{\text{standard deviation}}.$$

- If skewness $\gt 0$, the distribution has **positive skew**; mean > median.
- If skewness $\lt 0$, the distribution has **negative skew**; mean < median.
- If skewness is approximately $0$, the distribution is approximately **symmetric**.

AQA does not require a judgement about the **strength** of skew (for example, whether a value of 0.4 is "slightly" or "moderately" skewed). You need to identify the direction of skew and interpret what it means in context. For example, a positive skewness of 1.62 for waiting times means that most patients had relatively short waits, but a few unusually long waits pulled the mean above the median. The standard deviation and mean must be in the same units, and the formula is only meaningful for numerical data.

### Interpreting skewness and outliers (E5a, E5b)

When you interpret skewness, say:

1. whether the distribution is positively skewed, negatively skewed or symmetric;
2. what this means for the location of the mean relative to the median (where relevant);
3. which average better represents a typical value;
4. what this implies in the context (for example, "most customers spent less than £20, but a small number spent much more, pulling the mean up").

**Commenting on outliers (additional Foundation):** refer to the original data and context. Name the outlier value, explain why it is unusual (inspection or a stated rule), and discuss its effect. Check whether it could be a recording error. If genuine, explain its impact: it may raise the mean and range/standard deviation, widen the IQR if it enters the quartile calculation, or indicate a distinct subgroup or special case. Do not simply say "ignore the outlier"; the appropriate action depends on the evidence.

### Comparing data sets (E3a, E3b, E3c, E3d)

Comparing two or more data sets is a core exam skill, often worth 4–6 marks. A strong comparison includes:

1. **An average (measure of central tendency):** mode/modal group, median or mean. State which is larger and by how much, with units.
2. **A measure of spread:** range, interquartile range, percentiles/interpercentile range, interdecile range or standard deviation. State which is more variable or consistent, with values.
3. **Shape and outliers:** skewness, clusters, gaps or outliers if relevant.
4. **Context and conclusion:** what the comparison means in the real situation, and how reliable the conclusion is given sample size and data quality.

**Choosing the right statistics:**

- Use **median and interquartile range** when distributions are skewed or contain outliers, or for ordinal data. This is the standard pair at additional Foundation tier for comparing samples and comparing a sample with a population.
- Use **mean and standard deviation** (Higher tier) for roughly symmetric numerical data without extreme outliers. Standard deviation uses all values but is sensitive to outliers.
- Use **mode or modal class** for categorical data or when the most common category is the point of interest.
- Use **interpercentile range** (for example, the 10th to 90th percentile) or **interdecile range** to describe spread while ignoring the most extreme tails.
- **Percentiles** help compare positions: "the 90th percentile for Factory A is 14 minutes, compared with 9 minutes for Factory B, so the slowest 10% of jobs take longer at Factory A."

**Interpreting data in tabular form (E3d):** read row and column headings carefully, note units and totals, check whether values are counts, percentages or rates, and identify the base for any percentage. Published secondary data may be rounded or aggregated; comment on what the table does not show. When comparing a sample with population data, remember that the sample may not be representative; a difference could reflect sampling variation or bias.

### The danger of comparing only averages

Two data sets can have the same mean but very different spreads. For example, two factories might both have a mean delivery time of 5 days, but Factory A's times range from 4 to 6 days while Factory B's range from 1 to 14 days. A comparison that mentions only the mean misses the difference in reliability. Similarly, one data set may have a lower median but a longer upper tail, meaning most values are low but the worst cases are much worse. Always compare centre, spread and shape, then explain the practical implication.

## 3. What the examiner wants

The examiner wants:

- a correct statement of skewness (positive, negative or symmetric) with a reason;
- accurate use of the skewness formula when asked, with substitution and interpretation;
- comparisons that quote values from **both** data sets;
- context-based conclusions, not just "A is bigger than B";
- appropriate choice of statistics for the data (median/IQR for skewed data, mean/SD for symmetric data);
- comment on outliers with reference to the original data;
- awareness of sample size, bias and reliability where relevant.

The mark scheme rewards "because" statements: "The median for A is lower, which suggests typical waiting times are shorter, but the larger IQR shows that waiting times at A are less consistent." It does not reward unsupported generalisations.

## 4. Mark scheme in plain words

- **Skewness identification marks:** positive/negative/symmetric, with a correct reason (tail direction, mean vs median) or correct calculated value.
- **Calculation marks:** correct substitution into the skewness formula, accurate value, and correct interpretation of sign.
- **Comparison marks:** correct values quoted for central tendency; correct values quoted for spread; an explicit comparison ("higher", "lower", "more consistent", "more variable"); a context conclusion.
- **Outlier marks:** identify the outlier, justify it (inspection or rule), comment in context and discuss its effect.
- **Interpretation marks:** explain what the numbers mean in the scenario and which average is more representative; mention limitations such as sample size or missing data.

## 5. Worked example

**Practice question:** A hospital compares waiting times at two clinics.

| Statistic | Clinic A | Clinic B |
| --- | --- | --- |
| Number of patients | 80 | 60 |
| Mean waiting time (minutes) | 24.8 | 22.1 |
| Median waiting time (minutes) | 18.0 | 21.5 |
| Standard deviation (minutes) | 12.6 | 4.8 |
| Interquartile range (minutes) | 9.5 | 6.2 |
| Range (minutes) | 62 | 21 |

(a) Calculate the skewness for each clinic using $\text{skewness}=\frac{3(\text{mean}-\text{median})}{\text{standard deviation}}$, and interpret your results. (b) Compare the waiting times at the two clinics in context. (6 marks)

**Model answer:** (a) Clinic A: $\text{skewness}=\frac{3(24.8-18.0)}{12.6}=\frac{20.4}{12.6}\approx1.62$. Clinic B: $\text{skewness}=\frac{3(22.1-21.5)}{4.8}=\frac{1.8}{4.8}=0.375$. Both values are positive, so both distributions are positively skewed, but Clinic A is much more strongly skewed: its mean is well above its median and a few patients had very long waits. Clinic B is closer to symmetric, with its mean and median close together. (b) Clinic A has a lower median waiting time (18.0 minutes compared with 21.5 minutes), so a typical patient waits less at Clinic A. However, Clinic A's mean is higher (24.8 minutes compared with 22.1 minutes) because the strongly positive skew and long tail pull the mean up. Clinic A is also much less consistent: its interquartile range is 9.5 minutes compared with 6.2 minutes, its range is 62 minutes compared with 21 minutes, and its standard deviation is 12.6 minutes compared with 4.8 minutes. So Clinic A treats most patients more quickly but has some very long waits, whereas Clinic B's waiting times are more predictable and closer to the mean. Because Clinic A is skewed, the median and IQR give a better summary of typical wait and consistency than the mean and standard deviation.

**Mark notes:** (a) 2 marks for both calculations and 1 mark for interpreting the positive sign and the difference in skewness; (b) up to 3 marks for comparing medians, spreads and the effect of skewness in context. Do not compare only the means: the apparent advantage of Clinic B on the mean reverses on the median because of the skew.

## 6. Exam tips

1. Link skewness direction to the tail: positive = tail to the right; negative = tail to the left.
2. Check whether mean > median (positive skew) or mean < median (negative skew).
3. When calculating skewness, use the standard deviation and mean in the same units; keep the sign.
4. Compare both an average and a measure of spread; use medians and IQRs for skewed data.
5. Quote values from both data sets and state which is higher/lower and more/less consistent.
6. Comment on outliers in context; do not automatically discard them.
7. Finish with a conclusion about what the comparison means for the people or process in the question.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Saying "positive skew means the data are positive" | Positive/negative refers to the direction of the tail, not the sign of the data |
| Reversing the tails | Positive skew = longer tail to the right, mean > median; negative skew = longer tail to the left, mean < median |
| Comparing only means | Compare median/IQR too, especially when distributions are skewed or have outliers |
| Ignoring the units | Give waiting times in minutes, masses in kg, etc. |
| Saying "Clinic B is better" without context | Explain what lower median or smaller IQR means for typical patients and consistency |
| Treating skewness strength as required | AQA requires direction, not a verbal judgement of strength |
| Ignoring sample size and data quality | Mention that conclusions are based on samples and may be affected by bias or sampling variation |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Skewness | A measure of the asymmetry of a distribution |
| Positive skew | Distribution with a longer right-hand tail; usually mean > median |
| Negative skew | Distribution with a longer left-hand tail; usually mean < median |
| Symmetric distribution | Distribution with balanced tails; mean approximately equals median |
| Skewness formula | $\frac{3(\text{mean}-\text{median})}{\text{standard deviation}}$, given in the exam when required |
| Outlier | A value unusually far from the main data |
| Median | Middle value; resistant to outliers |
| Interquartile range | Spread of the middle 50% of data; resistant to outliers |
| Standard deviation | Spread measure using all values; sensitive to outliers |
| Interpercentile range | Difference between two percentiles, ignoring the extreme tails |
| Interdecile range | Difference between two deciles |
| Context-based comparison | A comparison that interprets values in terms of the real situation |
| Reliability | Consistency of results if the study or measurement is repeated |

## 9. Specification links

This note covers **3.4 Section D: D2** (skewness from data by inspection; Higher: skewness by calculation using the formula given in the question), **3.5 Section E: E3a** (comparing data sets using mode, modal group, median and mean), **E3b** (comparing using range; additional Foundation: interquartile range and percentiles; Higher: standard deviation), **E3c** (comparing samples and population data using median and IQR; additional/higher: interpercentile range, interdecile range or mean and standard deviation), **E3d** (interpreting data in tabular forms including published secondary data), **E5a** (interpreting skewness by inspection; Higher: by calculation), and **E5b** (commenting on outliers with reference to the original data).
