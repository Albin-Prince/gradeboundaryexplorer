**Specification:** AQA GCSE Mathematics 8300 (Higher tier) · **Topic:** Statistics · **Spec references:** S1–S6

Statistics is about collecting, representing, summarising and interpreting data. This topic covers sampling, averages and spread, statistical charts, grouped data, cumulative frequency graphs, box plots, histograms, scatter graphs and comparing distributions. Higher tier includes histograms with unequal class intervals, cumulative frequency graphs, box plots, quartiles and interquartile range.

## 1. Key terms and formulas

- **Primary data:** data collected first-hand for a specific purpose.
- **Secondary data:** data collected by someone else.
- **Discrete data:** data that can take only particular values, usually counts.
- **Continuous data:** data that can take any value in a range, such as height.
- **Mean:** sum of values divided by the number of values.
- **Median:** the middle value when the data are in order.
- **Mode:** the most common value (or modal class for grouped data).
- **Range:** $\text{largest value}-\text{smallest value}$.
- **Quartiles:** the values at 25%, 50% and 75% of the ordered data; $Q_1$, $Q_2$ (median) and $Q_3$.
- **Interquartile range (IQR):** $Q_3-Q_1$.
- **Outlier:** a value that lies far from the rest of the data; a common rule is a value more than $1.5\times\text{IQR}$ above $Q_3$ or below $Q_1$.
- **Frequency density:** $\frac{\text{frequency}}{\text{class width}}$.
- **Correlation:** the relationship between two variables; it can be positive, negative or none.

$$\text{Mean}=\frac{\sum x}{n} \qquad \text{IQR}=Q_3-Q_1 \qquad \text{Frequency density}=\frac{\text{frequency}}{\text{class width}}$$

## 2. Sampling and data types

A **sample** is used to make inferences about a population. A good sample is representative and chosen at random to avoid bias.

- **Simple random sampling:** every member has an equal chance; use random numbers.
- **Systematic sampling:** choose every $k$th member from an ordered list.
- **Stratified sampling:** divide the population into groups and sample in proportion to each group's size.
- **Opportunity sampling:** choose whoever is available; this may be biased.

For stratified sampling, the number from a group is

$$\frac{\text{group size}}{\text{total population}}\times\text{sample size}$$

A larger sample gives more reliable results, but even a large sample can be biased if the method is poor.

## 3. Averages and spread

To find the median and quartiles, order the data. For $n$ values:

- median position: $\frac{n+1}{2}$;
- lower quartile position: $\frac{n+1}{4}$;
- upper quartile position: $\frac{3(n+1)}{4}$.

With an even number of values, the median is halfway between the two middle values.

For grouped data, use midpoints of class intervals to estimate the mean:

$$\text{Estimated mean}=\frac{\sum(\text{midpoint}\times\text{frequency})}{\sum\text{frequency}}$$

The mean is affected by extreme values; the median and IQR are more resistant to outliers. When comparing two distributions, compare an average (mean or median) and a measure of spread (range or IQR), and give the values in context.

## 4. Statistical charts and diagrams

- **Bar charts and pictograms:** for categorical or discrete data.
- **Pie charts:** the angle for a category is $\frac{\text{frequency}}{\text{total}}\times 360^\circ$.
- **Vertical line charts:** for ungrouped discrete numerical data.
- **Time series:** line graphs of values over time, with trends and seasonal variation.

![Box plot showing the lower quartile, median, upper quartile, whiskers and IQR on a scale](images/aqa/maths-higher/aqa-h-box-plot.png)

## 5. Cumulative frequency graphs and box plots (Higher only)

A **cumulative frequency** graph plots the running total of frequencies against the upper class boundary. Join the points with a smooth curve.

To estimate the median and quartiles from a cumulative frequency graph:

1. Find the total frequency $N$.
2. Locate the median at $N/2$, the lower quartile at $N/4$ and the upper quartile at $3N/4$ on the cumulative frequency axis.
3. Read across to the curve, then down to the horizontal axis.

A **box plot** shows the minimum, lower quartile, median, upper quartile and maximum. Whiskers extend to the minimum and maximum values, or to the smallest and largest values within $1.5\times\text{IQR}$ of the quartiles if outliers are drawn separately.

![Cumulative frequency curve with median, lower quartile and upper quartile marked by dashed lines](images/aqa/maths-higher/aqa-h-cumulative-frequency.png)

## 6. Histograms (Higher only)

Histograms are used for continuous data grouped into class intervals. The **area** of each bar is proportional to the frequency, so

$$\text{Frequency}=\text{frequency density}\times\text{class width}$$

When class intervals are unequal, calculate frequency density for each class before drawing. The vertical axis is frequency density; the horizontal axis has a continuous scale with no gaps between bars.

Example: a class interval of width 5 has frequency 20, so frequency density $=20\div5=4$. A class interval of width 10 with frequency 30 has frequency density $=30\div10=3$. The bar for the first class is taller even though its frequency is lower.

![Histogram with unequal class widths and frequency density on the vertical axis, fully labelled](images/aqa/maths-higher/aqa-h-histogram.png)

## 7. Scatter graphs (S4, S6)

A scatter graph shows pairs of bivariate data. Look for:

- **positive correlation:** as one variable increases, the other tends to increase;
- **negative correlation:** as one variable increases, the other tends to decrease;
- **no correlation:** no clear pattern.

Correlation does not prove causation. A **line of best fit** passes through the middle of the points. Use it to make predictions:

- **Interpolation:** predicting within the range of the data, which is usually reliable.
- **Extrapolation:** predicting outside the range, which is less reliable because the trend may change.

An **outlier** is a point that does not fit the pattern; it may be an error or a genuine unusual value.

![Scatter graph with a line of best fit, positive correlation and one outlier labelled](images/aqa/maths-higher/aqa-h-scatter.png)

## Worked examples

### Worked example 1 (easy)

Find the mean, median, mode and range of the data: $4, 7, 7, 9, 13$.

Mean: $\frac{4+7+7+9+13}{5}=\frac{40}{5}=8$.

Median: the middle value is 7.

Mode: 7 appears most often.

Range: $13-4=9$.

### Worked example 2 (exam-style)

The table shows the times, in minutes, taken by 40 students to complete a task.

| Time $t$ (minutes) | $0\lt t\le10$ | $10\lt t\le20$ | $20\lt t\le30$ | $30\lt t\le40$ |
| --- | --- | --- | --- | --- |
| Frequency | 6 | 14 | 12 | 8 |

Draw the histogram and estimate the number of students who took between 15 and 25 minutes.

Class widths are 10, 10, 10, 10, so the frequency densities are 0.6, 1.4, 1.2 and 0.8. Draw bars of width 10 and these heights, with frequency density on the vertical axis.

Between 15 and 25 minutes covers half of the $10\lt t\le20$ class and half of the $20\lt t\le30$ class, assuming the times are evenly spread:

$$\frac{1}{2}(14)+\frac{1}{2}(12)=7+6=13\ \text{students}$$

### Worked example 3 (exam-style)

The cumulative frequency graph shows the masses of 80 parcels. The median is 14.5 kg, the lower quartile is 9 kg and the upper quartile is 21 kg. Find the IQR and the maximum mass if the box plot shows a maximum of 32 kg.

$$\text{IQR}=Q_3-Q_1=21-9=12\ \text{kg}$$

If an outlier is defined as more than $1.5\times\text{IQR}$ above the upper quartile:

$$Q_3+1.5\times\text{IQR}=21+18=39\ \text{kg}$$

The maximum of 32 kg is below 39 kg, so it is not an outlier by this rule.

## Exam tips

- When comparing distributions, always give an average and a measure of spread, with values in context.
- On a histogram, remember the area of a bar represents frequency, not its height.
- On a cumulative frequency graph, use the total frequency to find $N$, $N/2$, $N/4$ and $3N/4$ before reading values.
- When estimating the mean from a grouped table, use class midpoints and show the sum column.
- For scatter graphs, describe the correlation in words, including strength (strong or weak), and quote interpolation versus extrapolation.
- Check that probabilities, frequencies and percentages are sensible.

## Common mistakes

- Reading frequencies directly from the height of histogram bars when the class widths are unequal.
- Finding the median by looking at the highest point of a cumulative frequency curve instead of $N/2$ on the cumulative frequency axis.
- Using the range as a measure of spread for data with outliers when IQR is more suitable.
- Calculating the mean from grouped data using the original values, which are unknown; use midpoints.
- Saying "positive correlation means one variable causes the other". Correlation does not imply causation.
- Drawing a line of best fit that does not follow the general trend, or joining every point.
- Mixing up stratified sampling with opportunity sampling.

## Higher tier notes

Higher tier includes **histograms with equal and unequal class intervals** (S3), **cumulative frequency graphs** (S3), and **box plots, quartiles and interquartile range** (S4); these are Higher-only. Inferring population properties from a sample while knowing the limitations of sampling (S1) is additional foundation content assessed at both tiers. Higher tier questions often ask you to compare two distributions or estimate frequencies from a histogram or cumulative frequency graph. Both tiers also cover scatter graphs, averages, spread, pie charts and basic statistical diagrams.

## Spec references

- **S1:** infer properties of populations or distributions from a sample, knowing the limitations of sampling.
- **S2:** tables, charts and diagrams, including frequency tables, bar charts, pie charts, pictograms, vertical line charts and time series.
- **S3:** histograms with equal and unequal class intervals and cumulative frequency graphs (Higher only).
- **S4:** distributions of data using graphical representations, averages (mean, median, mode, modal class) and spread (range, outliers, quartiles, interquartile range; Higher only for box plots and quartiles/IQR).
- **S5:** use statistics to describe a population.
- **S6:** scatter graphs, correlation, causation, lines of best fit, interpolation and extrapolation.
