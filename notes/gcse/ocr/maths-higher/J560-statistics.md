**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Statistics · **Spec references:** 12.01, 12.02, 12.03

Statistics is about collecting, representing and analysing data. In Higher tier you interpret grouped data, cumulative frequency graphs, box plots, histograms and scatter diagrams, and you compare distributions using averages and spread.

## Key terms and formulas

- **Population:** the whole group being studied. A **sample** is a smaller group chosen from the population.
- **Census:** data collected from every member of the population.
- **Simple random sample:** every member of the population has an equal chance of being chosen. A random number generator or numbered list can be used.
- **Bias:** a sample or method that is not representative of the population.
- **Mean:** $\bar{x} = \dfrac{\sum x}{n}$. For grouped data, use midpoints: $\bar{x} \approx \dfrac{\sum fx}{\sum f}$.
- **Median:** the middle value when data are ordered. **Mode:** the most common value.
- **Range:** $\text{maximum} - \text{minimum}$. It measures spread.
- **Quartiles:** the lower quartile $Q_1$ is the value one quarter of the way through ordered data; the upper quartile $Q_3$ is three quarters of the way through. The **interquartile range** is $IQR = Q_3 - Q_1$.
- **Cumulative frequency:** the running total of frequencies. The median is at half the total frequency; $Q_1$ is at one quarter and $Q_3$ is at three quarters.
- **Histogram:** for grouped continuous data. $\text{Frequency density} = \dfrac{\text{frequency}}{\text{class width}}$, so the area of a bar represents frequency.
- **Scatter diagram:** plots pairs of values to show the relationship between two variables. Describe **correlation** (positive, negative or none) and strength.

## Sampling

A sample is used when a census is too expensive, too slow or impossible. A good sample is large enough and selected at random so that it represents the population.

Examples of bias:

- Surveying people at a gym about exercise habits gives a biased sample.
- Asking only friends about a school issue may not represent the whole school.
- A sample that leaves out a group, such as students who are absent, may be biased.

The larger the sample, usually the more reliable the estimate. A random sample reduces bias but can still vary from sample to sample.

## Averages and spread

The **mean** uses every value. The **median** is not affected by extreme values. The **mode** is the most frequent value and may not be unique.

For the data $6, 8, 9, 10, 12$:

$$\text{Mean} = \frac{6+8+9+10+12}{5} = \frac{45}{5} = 9$$

$$\text{Median} = 9, \qquad \text{Range} = 12-6 = 6$$

For grouped data, the individual values are not known, so use class midpoints to estimate the mean. This answer is an estimate because the midpoint is used to represent every value in the class.

When comparing two distributions, compare both an average (usually the median) and a measure of spread (usually the IQR or range), and relate the comparison to the context.

## Cumulative frequency and box plots

A cumulative frequency graph plots the running total against the upper class boundary. To find the median, draw a horizontal line from half the total frequency to the curve, then read down to the x-axis. Do the same for $Q_1$ at one quarter and $Q_3$ at three quarters of the total frequency.

![Cumulative frequency graph and box plot for the same data](images/ocr/maths-higher/ocr-h-cumulative-frequency-boxplot.png)

For the graph shown, the total frequency is 50:

- Median: at cumulative frequency 25, the time is about 30 minutes.
- Lower quartile $Q_1$: at cumulative frequency 12.5, about 19 minutes.
- Upper quartile $Q_3$: at cumulative frequency 37.5, about 40 minutes.
- Interquartile range: $40 - 19 = 21$ minutes.
- Range: $60 - 0 = 60$ minutes.

A box plot shows the minimum, $Q_1$, median, $Q_3$ and maximum. The box contains the middle 50% of the data. A smaller IQR means the middle half of the data is more consistent.

## Histograms

For grouped continuous data with unequal class widths, use a histogram. The frequency is represented by the **area** of each bar, not its height:

$$\text{Frequency density} = \frac{\text{frequency}}{\text{class width}}$$

![Histogram with unequal class widths showing frequency density and frequencies](images/ocr/maths-higher/ocr-h-histogram.png)

In the histogram, the bar for the class $20 \le t \lt  40$ has class width 20 and frequency density 1.0, so its frequency is:

$$\text{Frequency} = \text{frequency density} \times \text{class width} = 1.0 \times 20 = 20$$

To find the frequency density, divide the frequency by the class width before drawing the bar. To read a frequency, multiply the height by the width.

## Scatter diagrams and bivariate data

A scatter diagram plots pairs of data values on a grid. Each point represents one item.

![Scatter diagram with positive correlation and a line of best fit](images/ocr/maths-higher/ocr-h-scatter.png)

- **Positive correlation:** as one variable increases, the other tends to increase.
- **Negative correlation:** as one variable increases, the other tends to decrease.
- **No correlation:** there is no clear pattern.
- **Line of best fit:** a straight line drawn by eye through the middle of the points. Use it to make predictions.
- **Interpolation:** using the line inside the range of the data, usually reliable.
- **Extrapolation:** using the line outside the range of the data, less reliable because the pattern may change.
- **Correlation does not prove causation.** A third variable may explain both changes, or the relationship may be coincidence.

## Worked examples

### Worked example 1 (easy)

Find the mean, median and range of the data $6, 8, 9, 10, 12$.

Add the values and divide by the number of values:

$$\text{Mean} = \frac{6+8+9+10+12}{5} = \frac{45}{5} = 9$$

The values are already in order, so the middle value is the median:

$$\text{Median} = 9$$

Subtract the smallest value from the largest:

$$\text{Range} = 12-6 = 6$$

The mean is 9, the median is 9 and the range is 6.

### Worked example 2 (exam-style)

The cumulative frequency graph shows the times taken by 50 students. Use the graph to find the median, the lower quartile, the upper quartile and the interquartile range. Estimate how many students took less than 25 minutes.

The total frequency is 50, so find the median at cumulative frequency 25, $Q_1$ at 12.5 and $Q_3$ at 37.5:

- Median: about 30 minutes.
- $Q_1$: about 19 minutes.
- $Q_3$: about 40 minutes.
- $\text{IQR} = Q_3 - Q_1 = 40 - 19 = 21$ minutes.

At 25 minutes, the cumulative frequency is about 20 (halfway between 14 at 20 minutes and 26 at 30 minutes). So about 20 students took less than 25 minutes.

The median is 30 minutes, $Q_1 \approx 19$ minutes, $Q_3 \approx 40$ minutes, the IQR is 21 minutes, and about 20 students took less than 25 minutes.

## Exam tips

- Read graph scales carefully. A small misreading can change a quartile by several minutes.
- For cumulative frequency, use the total frequency $n$, then find $n/2$, $n/4$ and $3n/4$.
- For a histogram, check whether a question wants frequency or frequency density. Area is frequency; height is frequency density.
- When comparing distributions, quote values and context, for example "Group A has a higher median score and a smaller IQR".
- In scatter questions, write your answer in context and comment on the reliability of interpolation or extrapolation.

## Common mistakes

- Drawing a histogram by making the bar height equal to frequency when the class widths are unequal. Use frequency density.
- Counting the total frequency from the highest point on a cumulative frequency graph instead of using the stated total, or forgetting to divide by 2 for the median.
- Finding the IQR as $Q_3 + Q_1$ instead of subtracting.
- Using the mean when the data contain extreme values, when the median is more suitable for comparing distributions.
- Treating the class midpoint as the actual value in grouped data. The mean from grouped data is an estimate.
- Claiming that a correlation proves that one variable causes the other.
- Using a line of best fit far outside the data and assuming the prediction is reliable.

## Higher tier notes

- **Higher only:** interpret and construct cumulative frequency graphs and histograms with equal or unequal class intervals (12.02b).
- **Higher only:** calculate estimates of mean, median, mode, range, quartiles and IQR from grouped data; draw and interpret box plots; compare distributions using median and IQR (12.03a).
- **Higher only:** identify outliers in simple cases (12.03d) and describe graphical misrepresentation through incorrect scales or labels (12.03b).
- **Higher only:** scatter diagrams, lines of best fit, interpolation, extrapolation and the difference between correlation and causation (12.03c).
- Both tiers use averages, spread, charts and simple samples.

## Spec references

- 12.01a Populations and samples: population, sample, simple random sampling and bias
- 12.02a Categorical and numerical data: charts, bar charts and pie charts
- 12.02b Grouped data: cumulative frequency graphs and histograms (Higher only)
- 12.03a Summary statistics, grouped-data estimates, quartiles, IQR and box plots (Higher only for quartiles, IQR and box plots)
- 12.03b Misrepresenting data
- 12.03c Bivariate data: scatter diagrams, correlation, line of best fit, interpolation and extrapolation
- 12.03d Outliers in simple cases
