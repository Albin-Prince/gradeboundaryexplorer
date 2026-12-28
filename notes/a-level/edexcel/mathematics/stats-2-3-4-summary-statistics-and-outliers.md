**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Statistics Topic 2 Data presentation and interpretation (2.3–2.4)

## 1. Measures of central tendency and variation

For raw data of size $n$:

- **Mean:** $\bar x=\frac{\sum x}{n}$; uses all values but is affected by outliers.
- **Median:** the middle value when ordered; resistant to outliers.
- **Mode:** the most frequent value; useful for qualitative or discrete data.
- **Range:** maximum − minimum.
- **Interquartile range:** $Q_3-Q_1$; measures spread of the middle 50% and is resistant to outliers.
- **Percentiles:** divide ordered data into 100 parts; use linear interpolation for grouped data.

**Variance and standard deviation.** The sum of squared deviations is

$$S_{xx}=\sum(x-\bar x)^2=\sum x^2-\frac{(\sum x)^2}{n}.$$

The variance is $\frac{S_{xx}}{n}$ and the standard deviation is $\sigma=\sqrt{\frac{S_{xx}}{n}}$ (the divisor $n-1$ version is also accepted where used by spreadsheets, but be consistent). Standard deviation is in the same units as the data. When summary statistics are given, use $S_{xx}=\sum x^2-\frac{(\sum x)^2}{n}$ or the alternative equivalent formula.

## 2. Coding

Coding transforms data to make calculations simpler. If $y=\frac{x-a}{b}$, then $\bar y=\frac{\bar x-a}{b}$, $\sigma_y=\frac{\sigma_x}{b}$ (for $b>0$), and the variance scales by $1/b^2$. Decode back to the original units: $\bar x=a+b\bar y$ and $\sigma_x=|b|\sigma_y$. Coding does not change the shape of the distribution or the correlation.

## 3. Outliers and cleaning data

An outlier is an unusually large or small value relative to the rest of the data. Any rule needed will be given; common rules are values outside $Q_1-1.5\times\text{IQR}$ or $Q_3+1.5\times\text{IQR}$, or outside $\text{mean}\pm3\times\text{standard deviation}$. Identify possible outliers on box plots or scatter diagrams, and decide whether they are errors (for example impossible values, units mistakes) or genuine extreme values. Data cleaning involves checking missing data, errors and outliers; explain the effect on the mean, range and standard deviation.

## 4. Exam tips and common mistakes

- Use the correct divisor for variance/standard deviation as specified in the question.
- Standard deviation is never negative.
- Remember coding affects mean and standard deviation but not correlation.
- Outliers increase the range and standard deviation and pull the mean towards them; the median and IQR are resistant.
- State the effect of an outlier in context when comparing distributions.
