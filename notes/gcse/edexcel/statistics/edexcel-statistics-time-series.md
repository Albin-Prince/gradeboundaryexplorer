**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Time Series

## 1. At a glance

| Idea | What you need to know | Tier |
| --- | --- | --- |
| Time series | Data recorded at successive points in time | Both |
| Trend | The long-term direction of the data (increasing, decreasing or stable) | Both |
| Seasonal variation | A regular pattern that repeats within a fixed period (for example, each quarter or month) | Both |
| Cyclic variation | Longer-term fluctuations that are not fixed to a calendar period (for example, economic cycles) | Both |
| Moving average | A smoothed average centred on a period, used to reveal the trend | Both: 4-point moving average; Higher: 4 or other appropriate n-point moving average |
| Trend line | A line drawn through the data or moving averages to show the trend | Both |
| Average seasonal effect | The mean difference between actual values and the trend for each season | Higher guidance |
| Prediction | Using trend and seasonal effect to forecast future values | Both (average seasonal effect at Higher) |
| Extrapolation risk | Predictions outside the data range may be unreliable | Both |

This note covers **2f.01–2f.02**: identifying trends by inspection and moving averages; interpreting seasonal and cyclic trends; using trends to make predictions (Higher: average seasonal effect); and understanding the dangers of extrapolation.

## 2. What you need to know

### Components of a time series

A **time series** is a set of values recorded in time order, such as quarterly sales, monthly rainfall or annual unemployment. Plot the time on the horizontal axis and the variable on the vertical axis.

A time series can show:

- **Trend:** the underlying long-term direction (upward, downward or level). A moving average or trend line helps reveal it.
- **Seasonal variation:** a pattern that repeats over a fixed period, such as higher sales every December or every summer quarter. Seasonal effects are measured relative to the trend.
- **Cyclic variation:** longer-term rises and falls that are not tied to a fixed calendar period, such as economic booms and recessions.
- **Random variation:** irregular fluctuations that cannot be explained by trend, season or cycle.

Identify trend first (by inspection and moving averages), then describe seasonal or cyclic patterns in context. For example: "Sales peak in quarter 4 each year and dip in quarter 1, while the overall 4-quarter moving average is rising from 25 to 28, showing an upward trend."

### Moving averages

A **moving average** smooths out short-term fluctuations so the trend is easier to see. For an $n$-point moving average:

$$
\text{moving average}=\frac{x_1+x_2+\cdots+x_n}{n}.
$$

At **Foundation tier** you need the **4-point moving average**:

$$
\text{4-point moving average}=\frac{x_1+x_2+x_3+x_4}{4}.
$$

At **Higher tier** you must calculate **4-point or other determined appropriate point moving averages**, including $n$-point moving averages. The formula for an $n$-point moving average is not given; learn it. Choose $n$ to match the seasonal period: for example, 4 for quarterly data, 12 for monthly data, or 5/7 for daily data with a weekly pattern if appropriate.

For an **even** number of points (such as 4), the moving average is centred **halfway between the two middle periods**: the average of quarters 1–4 is plotted between quarter 2 and quarter 3. For an **odd** number of points (such as 5), the average is centred on the middle period. Moving averages are not available for the first and last few periods because not enough data surround them. Always show your values to a sensible accuracy and state the units.

Moving averages reveal the trend because they remove the effect of seasonal and irregular fluctuations. They do not give exact seasonal effects on their own; compare the original values with the smoothed trend.

### Trend lines and gradients

A **trend line** is a line of best fit for time-series data, drawn either by eye through the points or by using the moving averages. It should have roughly equal numbers of points (or moving averages) above and below it. Interpret the **gradient**: a positive gradient indicates an increasing trend; the gradient value states the average change in the variable per time period. For example, a trend line with gradient 2.5 for quarterly sales means sales increase by about 2.5 units per quarter on average.

### Seasonal effects and prediction (Higher tier)

The **seasonal effect** for a period is the difference between the actual value and the corresponding trend value:

$$
\text{seasonal effect}=\text{actual value}-\text{trend value}.
$$

At Higher tier, calculate the **average seasonal effect** for each season (for example, average the quarter 1 effects across several years) and use it to adjust the trend for a future prediction:

$$
\text{predicted value}=\text{trend value}+\text{average seasonal effect for that season}.
$$

This is expected in Higher tier questions: demonstrate the calculation of predictions using the average seasonal effect. State the units and round appropriately. Predictions assume that the trend continues and that the seasonal pattern remains stable.

### Extrapolation and reliability

A prediction **inside** the observed time range is an interpolation; a prediction **beyond** it is an extrapolation. Extrapolation is less reliable because:

- the trend may change (for example, growth may slow or reverse);
- seasonal patterns may change over time or be disrupted by unusual events;
- the future may be affected by factors not present in the historical data.

When asked to evaluate a prediction, comment on how far into the future it is, the length and consistency of the data series, and whether a straight-line trend is appropriate. A prediction one period ahead from a steady trend is usually more reliable than a prediction many years ahead.

## 3. What the examiner wants

- Accurate calculation of moving averages with correct centring and sensible rounding.
- Correct placement of moving averages on a graph (between periods for even $n$) and a trend line that balances the data.
- A description of the trend using moving-average values, and a description of seasonal or cyclic patterns using actual values.
- At Higher tier, a clear calculation of seasonal effects and a prediction using the average seasonal effect.
- A comment on the reliability of a prediction and the risks of extrapolation.

## 4. Mark scheme in plain words

- **Moving-average marks:** reward the correct sum divided by $n$, with the average placed appropriately. A single arithmetic slip should not lose all method marks if the method is clear.
- **Interpretation marks:** quote the moving-average trend and describe what it means in context; identify the seasonal pattern and its timing.
- **Prediction marks:** use trend plus seasonal effect (Higher), show working and give units; an unsupported prediction gains little.
- **Evaluation marks:** mention extrapolation distance, stability of the trend, unusual past events or changes in the factors affecting the data.

## 5. Worked example

**Practice question:** A shop records its quarterly sales (in thousands of pounds) for two years.

| Quarter | Year 1 Q1 | Year 1 Q2 | Year 1 Q3 | Year 1 Q4 | Year 2 Q1 | Year 2 Q2 | Year 2 Q3 | Year 2 Q4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sales (£000) | 20 | 24 | 30 | 26 | 23 | 27 | 33 | 29 |

(a) Calculate the 4-point moving averages and use them to describe the trend. (4 marks)

(b) Explain why the moving averages are plotted between the quarters. (1 mark)

(c) Higher tier: average seasonal effects are Q1 −4, Q2 −1, Q3 +5 and Q4 0 (in £000). The trend value for Year 3 Q3 is 31. Predict sales for Year 3 Q3 and comment on the reliability of this prediction. (2 marks)

**Model answer:**

(a) Calculate 4-quarter totals and divide by 4:
- Y1 Q1–Q4: $(20+24+30+26)/4=100/4=25.0$
- Y1 Q2–Y2 Q1: $(24+30+26+23)/4=103/4=25.75$
- Y1 Q3–Y2 Q2: $(30+26+23+27)/4=106/4=26.5$
- Y1 Q4–Y2 Q3: $(26+23+27+33)/4=109/4=27.25$
- Y2 Q1–Q4: $(23+27+33+29)/4=112/4=28.0$

The moving averages rise from 25.0 to 28.0 (£000). These two centred averages are four quarters apart, so the underlying trend is upward by $3/4=0.75$ thousand per quarter, i.e. about **£750 per quarter**. Seasonal peaks are visible in the Q3 actuals (30 and 33), but the moving average smooths them out.

(b) Each 4-point average describes a block of four quarters, so its natural centre is halfway between the second and third quarters. Plotting it on a specific quarter would misalign the smoothed trend with the actual data.

(c) Predicted sales = trend + average Q3 seasonal effect $=31+5=36$, so **£36,000**. This is an extrapolation one year beyond the data. It is reasonably reliable if the upward trend and the seasonal pattern continue, but could be wrong if the trend changes, if the seasonal effect changes, or if an unusual event affects sales.

**Why it earns marks:** It shows the 4-point averages correctly, interprets the trend with values, explains centring, and applies the seasonal adjustment with a justified comment on extrapolation. (The gradient of the moving-average trend is about £750 per quarter; accept a similar interpretation consistent with the student's values.)

## 6. Exam tips

1. Learn the moving-average formula: sum $n$ consecutive values and divide by $n$. For Foundation, $n=4$.
2. For 4-point moving averages, plot between the second and third quarters (or months). For other even $n$, plot between the two middle periods; for odd $n$, plot on the middle period.
3. Use moving averages to describe the trend, and actual values to identify seasonal peaks and troughs.
4. Higher tier: show the seasonal effect calculation as actual − trend, average effects for each season, and add the average effect to the trend for a prediction.
5. Always state the units of the data and of any gradient.
6. Evaluate predictions: mention extrapolation, number of periods ahead, length of data series and possible changes in trend or seasonality.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Plotting a 4-point moving average on Q2 or Q3 | Plot it halfway between the two middle periods |
| Calculating a moving average from non-consecutive values | Use consecutive periods in time order |
| Describing the moving average as showing seasonal effects | Moving averages smooth out seasonality; compare actual values with the trend for seasonal effects |
| Forgetting to divide the total by the number of points | Divide by 4 for a 4-point moving average, or by $n$ for an n-point average |
| Predicting future sales from the trend alone when a seasonal effect is required | At Higher tier add the average seasonal effect for that season |
| Making a long-term prediction without comment | State that extrapolation is less reliable and give a reason |
| Confusing cyclic with seasonal variation | Seasonal repeats in a fixed period; cyclic varies over longer, irregular cycles |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Time series | Data recorded at successive times |
| Trend | The long-term direction of a time series |
| Seasonal variation | A regular pattern repeating within a fixed period |
| Cyclic variation | Longer-term fluctuations not tied to a fixed calendar period |
| Moving average | The average of $n$ consecutive values, used to smooth data and reveal the trend |
| Centred moving average | A moving average positioned at the centre of its time period (between periods for even $n$) |
| Trend line | A line summarising the long-term direction of a time series |
| Seasonal effect | Actual value minus the corresponding trend value |
| Average seasonal effect | The mean seasonal effect for a given season across several periods |
| Extrapolation | A prediction outside the observed time range, which is less reliable |

## 9. Specification links

This note covers Edexcel GCSE Statistics 1ST0 **2f Time series (2f.01–2f.02)**: identifying trends by inspection and calculation of 4-point moving averages; interpreting seasonal and cyclic trends in context; drawing and interpreting trend lines; and using trends to make predictions. Higher tier includes 4 or other determined appropriate point moving averages, calculations of predictions using average seasonal effects, and awareness of the dangers of extrapolation. The moving-average formula is not given and must be learned at both tiers; Foundation focuses on the 4-point moving average.
