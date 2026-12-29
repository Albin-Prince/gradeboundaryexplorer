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

## 1. At a glance (continued)

This note covers **2b Measures of central tendency (2b.01–2b.03)** and **2c Measures of dispersion (2c.01–2c.06)**, including skewness and standardised scores. Foundation tier covers averages, range, quartiles, IQR, percentiles, comparison using median and IQR, and outliers by inspection. Higher tier adds weighted and geometric means, mean seasonal variation, standard deviation, interpercentile and interdecile ranges, outlier calculations, standardised scores and comparison using mean and standard deviation (or median and interpercentile/interdecile range).

## Averages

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

## Transformations and changes to the data

Adding a constant $c$ to every value adds $c$ to the mean, median and mode. Subtracting $c$ subtracts $c$. Multiplying or dividing every value by $k$ multiplies or divides the mean, median and mode by $k$. The mode may change simply because a new value becomes most frequent. For spread, adding or subtracting a constant does not change the range, IQR or standard deviation; multiplying by $k$ multiplies the range, IQR and standard deviation by $|k|$. Adding a value equal to the mean leaves the mean unchanged; adding an extreme value pulls the mean towards it while the median may hardly change. Removing an outlier has the reverse effect. Standard deviation is covered below.
