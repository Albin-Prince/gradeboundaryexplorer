**Specification:** CCEA GCSE Statistics 2260 · **Topic:** Histograms, Cumulative Frequency and Box Plots

## 1. At a glance

| Display | What it shows | Vertical axis | Key idea |
| --- | --- | --- | --- |
| Histogram | Distribution of grouped continuous (or grouped discrete) quantitative data | Frequency density when class widths are unequal | Area of each bar is proportional to frequency |
| Frequency polygon | Distribution shape using midpoints of class intervals | Frequency (or frequency density for unequal widths) | Join points at (class midpoint, frequency); no closing the polygon to the x-axis |
| Cumulative frequency table/diagram | Running total of frequencies up to each value or class boundary | Cumulative frequency | Estimate median, quartiles, deciles and percentiles |
| Stepped cumulative frequency diagram | Cumulative frequencies for ungrouped discrete data | Cumulative frequency | Horizontal then vertical steps; do not join with a smooth curve |
| Box plot | Five-figure summary and outliers | One axis for the variable | Shows median, spread, skewness and outliers at a glance |

These representations are used for **quantitative data** and are central to comparing distributions. You need to construct them accurately, read values from them and interpret their shape in context.

## 2. What you need to know

### Histograms and frequency density

For grouped quantitative data, class intervals may have **equal** or **unequal** widths.

- When class widths are **equal**, a histogram looks like a bar chart with no gaps, and the vertical axis may be labelled **frequency**.
- When class widths are **unequal**, the vertical axis must be **frequency density**:

$$\text{frequency density}=\frac{\text{frequency}}{\text{class width}}.$$

Then the **area** of each bar is proportional to the frequency:

$$\text{area}=\text{frequency density}\times\text{class width}=\text{frequency}.$$

Class width is calculated from **class boundaries**, not from the written class limits. For example, for continuous data grouped as 0–, 10–, 20–30 with boundaries 0, 10, 20, 30, the widths are 10 each. For integer data grouped as 1–10, 11–20, the boundaries are 0.5 and 10.5, giving width 10.

**Worked check:** a class of width 10 with frequency 25 has frequency density $25/10=2.5$ per unit. A class of width 20 with frequency 30 has frequency density $30/20=1.5$ per unit. The second bar is wider but shorter; its area is $1.5\times20=30$, which matches its frequency and is larger than the first bar's area of 25. On a histogram with unequal widths, the tallest bar is not necessarily the most frequent class — compare areas.

When drawing a histogram: use a ruler, equal-sized gaps none, sensible scales, label axes with units, and plot bars between class boundaries. When interpreting, describe shape (symmetric, positively skewed, negatively skewed), peaks (modal class) and spread, and quote frequencies from areas.

### Frequency polygons

A **frequency polygon** joins the points at the **midpoint** of each class interval, with the frequency (or frequency density for unequal widths) on the vertical axis. It is useful for comparing two or more distributions on the same axes. CCEA's teacher guidance states that **closed frequency polygons are not included** — leave the polygon open at both ends, rather than joining back to the x-axis.

To plot one: find each class midpoint, plot (midpoint, frequency), and join with straight lines. For unequal class widths, plot frequency density rather than frequency so heights are comparable.

### Cumulative frequency tables and diagrams

**Cumulative frequency** is the running total of frequencies up to the end of each class. For continuous data, plot cumulative frequency against the **upper class boundary**; for grouped discrete data, plot against the upper class boundary (or appropriate end value). Join the points with a smooth curve or straight line segments to form the cumulative frequency diagram (teacher guidance allows curved or polygon form for grouped data).

**Stepped cumulative frequency diagram:** for **ungrouped discrete** data, plot the cumulative frequency for each possible discrete value and draw **horizontal and vertical steps** (a staircase). Do not draw a smooth curve through ungrouped discrete points, because the cumulative frequency only increases at the discrete values. For a value $k$, the plotted step rises at $k$; read off the cumulative frequency at or below $k$ by following the horizontal part of the step.

**Estimating median, quartiles, deciles and percentiles from a cumulative frequency diagram:**

| Measure | Position in the data | Reading |
| --- | --- | --- |
| Median ($Q_2$) | $\frac{n}{2}$th value, or 50% of total cumulative frequency | Read across from $n/2$ to the curve, then down to the variable axis |
| Lower quartile ($Q_1$) | $\frac{n}{4}$th value (25%) | Read across from $n/4$, then down |
| Upper quartile ($Q_3$) | $\frac{3n}{4}$th value (75%) | Read across from $3n/4$, then down |
| Decile | $\frac{kn}{10}$th value (10k%) | For example, 2nd decile = $2n/10$ (20%) |
| Percentile | $\frac{kn}{100}$th value (k%) | For example, 65th percentile = $0.65n$ |

Here $n$ is the total frequency. Always draw and show your reading lines on the graph so the examiner can see where values came from, and state that readings are estimates because individual values are grouped.

**Interpreting the measures:** the median is the value below which 50% of observations lie; the IQR $=Q_3-Q_1$ is the range of the middle 50%; the 90th percentile is the value below which 90% of observations lie. For example, if the 90th percentile of waiting times is 24 minutes, 90% of waits are 24 minutes or less.

### Box plots

A **box plot** (box-and-whisker diagram) shows the **five-figure summary**:

- minimum (lower whisker end),
- lower quartile $Q_1$ (left edge of the box),
- median $Q_2$ (line inside the box),
- upper quartile $Q_3$ (right edge of the box),
- maximum (upper whisker end).

The **interquartile range** is the length of the box, $Q_3-Q_1$. The **range** is maximum − minimum. Whiskers should be drawn to the lowest/highest values that are **not** outliers; any outlier is marked separately with a cross or star beyond the whisker. Teacher guidance says outliers should be identified on a box plot using a symbol. Always include a scale and label the axis with the variable and units.

**Skewness from a box plot and other graphs:**

- **Positive (right) skew:** the longer tail is on the right; the median is closer to the lower quartile, the upper whisker is longer, and values above the median are more spread out. In a histogram or frequency polygon, the tail stretches to the right.
- **Negative (left) skew:** the longer tail is on the left; the median is closer to the upper quartile, the lower whisker is longer, and values below the median are more spread out.
- **Symmetric:** the median is roughly in the middle of the box and the whiskers are roughly equal, with the two halves of the distribution balanced.
- **Outliers** can make a whisker or tail look extreme; identify them with the outlier rules in the Problems with Data note. Higher-tier content is printed in bold in the specification, so check which skewness outcomes apply to your tier.

You do **not** need to calculate a coefficient of skewness. You do need to recognise positive and negative skewness in histograms, frequency polygons and box plots, and to describe the effect of skew on averages and spread (the mean is pulled towards the skew, the median is more resistant).

### Comparing distributions

To compare two distributions:

1. **Location:** compare medians (or means if symmetric and no outliers).
2. **Spread:** compare interquartile ranges and/or ranges; mention standard deviations if given.
3. **Shape:** compare skewness and peaks.
4. **Outliers:** identify and comment on extreme values.
5. **Context:** state what the comparison means for the real situation and how large the sample is.

## 3. What the examiner wants

- Correct use of **frequency density** when class widths are unequal.
- Accurate plotting: bars between class boundaries, cumulative frequency against upper boundaries, steps for ungrouped discrete data, box plots with a correct scale.
- Clear **reading lines** on cumulative frequency diagrams and answers presented as estimates with units.
- Correct interpretation of median, quartiles, percentiles, IQR, skewness and outliers.
- Comparisons that use both data sets and link to context.

## 4. Mark scheme in plain words

- **Method/construction (AO1):** marks for correct frequency densities, correct class boundaries and midpoints, correct cumulative frequencies, labels and scale. A correct scale earns a mark even if one bar is slightly inaccurate.
- **Reading values (AO2):** answers are accepted within a tolerance (often ± half a small square or a sensible range) when read from a graph. Show your reading lines so the tolerance can be applied.
- **Interpretation (AO2):** one mark for reading the value, one mark for interpreting it in context. For example: "The median wait is 12 minutes, so half of patients wait 12 minutes or less."
- **Comparison (AO2/AO3):** marks require explicit comparison using values from both distributions: "School A has a higher median (58% vs 51%) but a similar IQR, so typical attainment is higher but consistency is similar."
- **Evaluation:** comment on grouped estimates, sample size and whether conclusions based on small differences are justified.

## 5. Worked example

**Practice question:** The waiting times (minutes) of 60 patients at a clinic are grouped as follows: 0–4 (6 patients), 5–9 (14), 10–14 (20), 15–19 (12), 20–29 (8). (a) Explain why frequency density is needed to draw a histogram and calculate it for each class. (b) In a cumulative frequency diagram, the median waiting time is read as 11.5 minutes and the lower quartile as 8 minutes. Interpret these values. (c) The 80th percentile is 17 minutes. A manager claims "80% of patients wait more than 17 minutes." Explain whether this is correct. (7 marks)

**Model answer:**

(a) The class widths are unequal: the first four classes have width 5 and the last has width 10. Frequency density = frequency ÷ class width, so that the **area** of each bar is proportional to frequency. Taking the classes as 0 ≤ t < 5, 5 ≤ t < 10, 10 ≤ t < 15, 15 ≤ t < 20 and 20 ≤ t < 30 (boundaries 0, 5, 10, 15, 20, 30 for waiting times), the frequency densities are:

| Class | Frequency | Width | Frequency density |
| --- | --- | --- | --- |
| 0–4 | 6 | 5 | 1.2 |
| 5–9 | 14 | 5 | 2.8 |
| 10–14 | 20 | 5 | 4.0 |
| 15–19 | 12 | 5 | 2.4 |
| 20–29 | 8 | 10 | 0.8 |

The last class must be twice as wide, with half the density, so its bar shows 8 patients by area rather than appearing taller or shorter incorrectly.

(b) The median of 11.5 minutes means that half of the 60 patients waited 11.5 minutes or less and half waited 11.5 minutes or more. The lower quartile of 8 minutes means that 25% of patients (15 patients) waited 8 minutes or less. The IQR is the difference between the upper and lower quartiles; we cannot calculate it fully here without the upper quartile, but the median and lower quartile show that waiting times are concentrated around the lower-middle of the range.

(c) The claim is incorrect. The 80th percentile of 17 minutes means that **80% of patients waited 17 minutes or less**, so only about **20% waited more than 17 minutes**. The manager has reversed the percentage.

**Why it earns marks:** Correct identification of unequal widths and frequency density with accurate values (3); correct interpretation of median and lower quartile in context (2); correct percentile interpretation and correction of the manager's claim (2).

## 6. Exam tips

1. Check class widths before drawing a histogram: equal widths allow frequency, unequal widths require frequency density.
2. Remember area = frequency in a histogram. If asked for a frequency from a histogram, multiply height by width.
3. On cumulative frequency diagrams, always show reading lines from the cumulative frequency axis to the curve and down to the variable axis.
4. For ungrouped discrete data, draw steps; for grouped continuous data, draw a smooth curve or line segments.
5. For box plots, check the scale carefully and mark outliers with a cross or star beyond the whisker.
6. When describing skewness, name the direction of the longer tail and say what that means for the spread on each side of the median.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Plotting frequency instead of frequency density when widths are unequal | Divide frequency by class width on the vertical axis |
| Using written class limits instead of boundaries for width | Find boundaries halfway between adjacent limits; width = upper − lower boundary |
| Closing a frequency polygon back to the x-axis | Leave it open (closed polygons are not included in CCEA) |
| Joining ungrouped discrete cumulative frequencies with a smooth curve | Draw a stepped cumulative frequency diagram |
| Using $n/2$ on the y-axis as the answer rather than reading down to x | Read across from $n/2$ to the curve, then down to the variable axis |
| Saying "80% waited more than the 80th percentile" | The 80th percentile is the value below which 80% of data lie |
| Forgetting to mark outliers on a box plot | Use a cross or star symbol and exclude them from the whisker |
| Confusing the box length with the range | Box length = IQR; whiskers extend to non-outlier extremes |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Histogram | A chart for grouped quantitative data where bar area is proportional to frequency |
| Frequency density | Frequency ÷ class width; the height of a histogram bar when widths are unequal |
| Class boundary | A value halfway between adjacent class limits |
| Frequency polygon | A line graph joining class midpoints at their frequencies (or frequency densities) |
| Cumulative frequency | The running total of frequencies up to a given value |
| Cumulative frequency diagram | A graph of cumulative frequency against the upper boundary, used to estimate percentiles |
| Stepped cumulative frequency diagram | A staircase graph for ungrouped discrete cumulative frequencies |
| Median | The middle value; 50% of data lie below it |
| Lower quartile ($Q_1$) | The value below which 25% of data lie |
| Upper quartile ($Q_3$) | The value below which 75% of data lie |
| Interquartile range (IQR) | $Q_3-Q_1$; the spread of the middle 50% |
| Decile | A value dividing the data into tenths (e.g. 2nd decile = 20% below) |
| Percentile | A value below which a given percentage of data lie |
| Box plot | A five-figure summary diagram showing median, quartiles and extremes |
| Positive skew | Longer tail on the right; values above the median are more spread out |
| Negative skew | Longer tail on the left; values below the median are more spread out |
| Outlier | An extreme value shown with a symbol beyond a box plot whisker |

## 9. Specification links

This note covers CCEA GCSE Statistics 2260 Section 3 strand **Processing, representing and analysing data** outcomes on histograms for grouped data with equal and unequal width class intervals; frequency polygons; cumulative frequency tables; cumulative frequency diagrams for grouped quantitative data and stepped diagrams for ungrouped discrete data; estimating and interpreting median, quartiles, deciles and percentiles from a cumulative frequency diagram; box plots for quantitative data; and recognising positive and negative skewness in histograms, frequency polygons and box plots. Teacher guidance adds frequency on the vertical axis only for equal class widths, open frequency polygons, outlier symbols on box plots, and that skewness coefficients are not required. It supports AO1 representation and AO2 interpretation in Unit 1 and Unit 2.
