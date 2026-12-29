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

## Components of a time series

A **time series** is a set of values recorded in time order, such as quarterly sales, monthly rainfall or annual unemployment. Plot the time on the horizontal axis and the variable on the vertical axis.

A time series can show:

- **Trend:** the underlying long-term direction (upward, downward or level). A moving average or trend line helps reveal it.
- **Seasonal variation:** a pattern that repeats over a fixed period, such as higher sales every December or every summer quarter. Seasonal effects are measured relative to the trend.
- **Cyclic variation:** longer-term rises and falls that are not tied to a fixed calendar period, such as economic booms and recessions.
- **Random variation:** irregular fluctuations that cannot be explained by trend, season or cycle.

Identify trend first (by inspection and moving averages), then describe seasonal or cyclic patterns in context. For example: "Sales peak in quarter 4 each year and dip in quarter 1, while the overall 4-quarter moving average is rising from 25 to 28, showing an upward trend."

## Moving averages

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
