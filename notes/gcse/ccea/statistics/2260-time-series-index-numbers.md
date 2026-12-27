**Specification:** CCEA GCSE Statistics 2260 · **Topic:** Time Series, Moving Averages and Index Numbers

## 1. At a glance

| Technique | What it does | Key formula or method | Watch out for |
| --- | --- | --- | --- |
| Time series graph | Shows how a variable changes over time | Time on horizontal axis, variable on vertical axis; join points | Unequal time gaps or misleading scales |
| Moving average | Smooths short-term fluctuations to reveal the underlying trend | Average of consecutive values over an appropriate period | Choosing an unsuitable period; plotting an even-period average in the wrong place |
| Trend line | Shows the general direction of the data | Line drawn through the moving averages | Predicting far beyond the data (extrapolation) |
| Simple index number | Compares one value with a base value | $\text{index}=\frac{\text{value}}{\text{base value}}\times100$ | Forgetting to state the base period and that base = 100 |
| Chain base index | Compares each period with the previous period | $\text{index}=\frac{\text{current value}}{\text{previous value}}\times100$ | Confusing with fixed-base index |
| Weighted index | Combines items according to their importance | $\frac{\sum W\times I}{\sum W}$ | Weights must sum to the denominator; justify weights |
| Geometric mean | Average multiplicative factor for index numbers | $\sqrt[n]{\text{product of relatives}}$ | Only for index-number applications (CCEA guidance) |

Time series and index numbers turn raw data into evidence about **change over time**. You need to draw and interpret time series graphs, calculate moving averages and index numbers, make sensible predictions, and evaluate their limitations.

## 2. What you need to know

### Time series graphs

A **time series** is a set of observations recorded at regular time intervals — for example monthly sales, quarterly unemployment or annual rainfall. Plot time on the horizontal axis and the variable on the vertical axis, join consecutive points, label axes and give units and a title.

Look for:

- **Trend:** the long-term direction (upward, downward or flat).
- **Short-term fluctuations:** seasonal or irregular rises and falls around the trend.
- **Outliers or unusual periods:** values far from the pattern, which may need investigation (for example a strike, weather event or pandemic).
- **Changes in the pattern:** a sudden jump or a change in slope may indicate a real change or a change in how the data were recorded.

A graph is useful for spotting patterns by inspection. Calculations such as moving averages give a more objective measure of trend.

### Moving averages

A **moving average** replaces each value (or group of values) with the average of it and neighbouring values to smooth out fluctuations. For an odd period $k$ (for example a 3-point or 5-point moving average), the average of $k$ consecutive values is placed at the **middle time period**. For example, with quarterly data and a 3-quarter moving average:

$$\text{3-quarter MA at quarter 2}=\frac{Q_1+Q_2+Q_3}{3}.$$

For an even period such as a 4-point moving average, the average of four consecutive quarters lies halfway between the two middle quarters. CCEA guidance states that **centring for moving averages is not required**; plot the moving average at the appropriate midpoint or as specified in the question, and label what period it covers. Choose a period that matches the cycle you want to smooth out (for example 4 points for quarterly seasonal data, 5 for weekly school data, 3 for a short cycle).

**Using the moving average to find the trend:** plot the moving averages on the same axes as the original data and draw a **trend line** through them. The smoothed line removes much of the irregular and seasonal variation, making the underlying direction clearer.

**Making predictions:** extend the trend line a short distance into the future and read off the predicted value. State your assumptions: that the past trend continues, that seasonal patterns and other conditions remain similar, and that no major change occurs. Long-range predictions are less reliable. Moving-average extrapolation assumes the recent trend continues, a limitation of the method.

**Teacher guidance notes:** estimation of mean seasonal variation is **not** included, and moving-average extrapolation includes its assumptions. Do not claim to calculate seasonal indices.

### Index numbers

An **index number** expresses a value as a percentage of a **base value**. The base period (or base item) is usually given index **100**.

**Simple (fixed-base) index:**

$$\text{Index}=\frac{\text{current value}}{\text{base value}}\times100.$$

For example, if average house prices were £180,000 in 2020 (base) and £225,000 in 2026, the 2026 index is $225000/180000\times100=125$. This means prices are **25% higher** than in 2020. An index of 92 would mean an 8% decrease.

**Chain base index:** compares each period with the **previous period**:

$$\text{Chain index for period }t=\frac{\text{value in period }t}{\text{value in period }t-1}\times100.$$

Chain indices show period-to-period percentage changes. They can be converted to a fixed-base index by multiplying successive chain indices and dividing by $100$ for each link (for example, if chain indices are 110 and 105, the fixed-base index for the second period is $110\times105/100=115.5$). A chain index of 100 means no change on the previous period.

**Weighted index:** combines the index numbers of several items, giving each item a weight reflecting its importance or share of expenditure:

$$\text{Weighted index}=\frac{\sum W\times I}{\sum W},$$

where $I$ is the index number (relative) for each item and $W$ is its weight. For example:

| Item | Index $I$ | Weight $W$ | $W\times I$ |
| --- | --- | --- | --- |
| Food | 120 | 50 | 6000 |
| Housing | 110 | 30 | 3300 |
| Transport | 105 | 20 | 2100 |
| **Total** | | **100** | **11 400** |

Weighted index $=11\,400/100=114.0$. The weighted index rises by 14% relative to the base, giving greater influence to food because it has the largest weight. Weights must be justified (for example by share of spending or number of items) and should be kept up to date if consumption patterns change. Knowledge of specific indices such as RPI or CPI is not assumed by CCEA, but you should interpret an index in context.

**Geometric mean and index numbers:** CCEA restricts geometric mean calculations to index-number applications. If a price relative multiplies by $r_1$, $r_2$, …, $r_n$, the average multiplicative factor is the geometric mean $\sqrt[n]{r_1r_2\cdots r_n}$; the geometric mean index is $100$ times this. For example, relatives 1.1, 1.25 and 1.4 have geometric mean factor $\sqrt[3]{1.1\times1.25\times1.4}\approx1.244$, giving an index of about 124.4. The arithmetic mean of the relatives would be $(1.1+1.25+1.4)/3\approx1.25$, or 125, which overstates compound growth slightly.

**Interpreting index numbers:**

- Index 100 = same as the base period.
- Index 125 = 25% above the base; index 80 = 20% below the base.
- An index is a **relative** measure: it does not give the absolute value unless the base value is known.
- Compare indices only if they refer to the same base and similar definitions; a change of base changes the numbers.
- Index numbers can hide changes in quality, composition or individual items (for example a weighted index may rise even if one item falls).

## 3. What the examiner wants

- Correct plotting of time series with time on the horizontal axis and a sensible scale.
- Accurate moving averages and trend lines, with predictions qualified by assumptions.
- Correct index calculations and interpretation relative to 100 and the base period.
- Recognition of index-number limitations and the effect of weights.
- Contextual answers: what does the trend or index mean for the real situation?

## 4. Mark scheme in plain words

- **Moving averages:** method marks for summing the correct consecutive values and dividing by the number of points; accuracy marks for the averages; a mark for plotting them in the correct time positions. Follow-through is often allowed from an earlier error.
- **Trend and predictions:** a mark for a sensible trend line and a reading within tolerance; a mark for a prediction in context with a caveat about extrapolation.
- **Index numbers:** method marks for the ratio multiplied by 100; accuracy marks for the index. Interpretation marks need the comparison with the base or previous period ("prices in 2026 were 25% higher than in 2020").
- **Weighted index:** correct products $W\times I$, correct total divided by $\sum W$, and interpretation. A common error is dividing by the number of items rather than the sum of weights.
- **Evaluation:** mention assumptions and limitations, for example weights becoming outdated or predictions assuming the trend continues.

## 5. Worked example

**Practice question:** A small shop's quarterly sales (£000s) in 2025 were Q1 20, Q2 26, Q3 30, Q4 28. (a) Calculate the 3-quarter moving averages and state where each is plotted. (b) The shop's prices index for a basket of goods had a base of 100 in 2020. In 2025 food was 120 with weight 50, housing 110 with weight 30 and transport 105 with weight 20. Calculate the weighted index and interpret it. (c) The chain-base index for 2026 is 108.5. Explain what this means and how it relates to the 2025 weighted index. (7 marks)

**Model answer:**

(a) Use consecutive groups of three quarters:

- Centred on Q2: $(20+26+30)/3=76/3\approx25.33$
- Centred on Q3: $(26+30+28)/3=84/3=28.0$

The first 3-quarter moving average covers Q1–Q3 and is plotted at Q2; the second covers Q2–Q4 and is plotted at Q3. These smoothed values (25.3 and 28.0) show an upward trend after smoothing the quarter-to-quarter fluctuations.

(b)

| Item | Index $I$ | Weight $W$ | $W\times I$ |
| --- | --- | --- | --- |
| Food | 120 | 50 | 6000 |
| Housing | 110 | 30 | 3300 |
| Transport | 105 | 20 | 2100 |
| **Total** | | **100** | **11 400** |

$$\text{Weighted index}=\frac{11\,400}{100}=114.0.$$

This means the weighted cost of the basket in 2025 is 14% higher than in the base year 2020, with food having the largest influence because its weight is 50.

(c) A chain-base index of 108.5 for 2026 means the basket cost 8.5% more in 2026 than in 2025 (the previous year). It is not directly on the same base as the 2020 index. To compare with 2020, convert it: $114.0\times108.5/100=123.69$, an increase of about 23.7% from 2020.

**Why it earns marks:** Correct moving averages and positions (2); correct weighted index calculation and base interpretation (2); correct chain-base meaning and conversion (2); clear contextual explanation (1).

## 6. Exam tips

1. Draw time series graphs with time on the horizontal axis and label the units on both axes.
2. For moving averages, underline or annotate the group of values used so you do not misalign the periods; plot each average at the centre of its group.
3. For even-period moving averages, follow the position convention taught and state what period the average covers; formal centring is not required.
4. When interpreting an index, always compare it with 100: "125 means 25% more than the base".
5. In weighted index questions, check the weights and indices are correctly matched before multiplying.
6. Always qualify predictions with assumptions about the trend continuing.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Plotting a moving average at the wrong time period | Place an odd-period average at the middle period of the group used |
| Confusing a simple index with a chain-base index | Simple compares with a fixed base; chain compares with the previous period |
| Saying an index of 125 means a 125% increase | It means 25% above the base (base = 100) |
| Dividing a weighted index by the number of items | Divide by $\sum W$, the total weight |
| Using the arithmetic mean for an index-number geometric mean question | Use the $n$th root of the product of relatives when geometric mean is requested |
| Extrapolating a trend far into the future without comment | Predict a short distance and state assumptions/limitations |
| Treating a moving average as a forecast itself | Moving averages show the trend; predictions come from extending the trend line |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Time series | Data recorded at regular time intervals |
| Trend | The long-term direction of a time series after short-term fluctuations are smoothed |
| Moving average | An average of consecutive observations, placed at the centre of the period, used to smooth data |
| Trend line | A line drawn through the moving averages showing the underlying direction |
| Extrapolation | Predicting beyond the range of the observed data, with caution |
| Index number | A value expressed as a percentage of a base value (base = 100) |
| Base period | The reference period against which later values are compared |
| Simple (fixed-base) index | $\text{current}/\text{base}\times100$ |
| Chain base index | $\text{current}/\text{previous}\times100$ |
| Weighted index | $\sum WI/\sum W$; combines indices using importance weights |
| Weight | A number reflecting the relative importance of an item in an index |
| Geometric mean | The $n$th root of the product of $n$ positive values; used for index-number relatives |

## 9. Specification links

This note covers CCEA GCSE Statistics 2260 Section 3 strand **Processing, representing and analysing data** outcomes on drawing and interpreting graphs for time series, calculating appropriate moving averages to draw trend lines and make predictions, and calculating and interpreting simple, chain-base and weighted index numbers (including geometric mean for index-number applications). It also covers identifying trends by inspection and calculation, and the Reasoning strand outcome on interpreting changes and predictions. Teacher guidance notes that centring moving averages and mean seasonal variation are not required, that extrapolation assumptions should be understood, and that specific indices such as RPI/CPI are not assumed. It supports AO1 calculation and AO2 interpretation in Unit 1 and Unit 2.
