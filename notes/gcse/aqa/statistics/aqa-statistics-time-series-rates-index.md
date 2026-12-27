**Specification:** AQA GCSE Statistics 8382 · **Topic:** Time Series, Rates of Change and Index Numbers

## 1. At a glance

| Tool | What it does | Formula or method | Tier |
| --- | --- | --- | --- |
| Time series graph | Shows a variable plotted against time | Plot values in time order; look for trend, seasonal variation, cycles and random fluctuation | Both |
| 4-point moving average | Smooths four consecutive values to reveal the trend | $\frac{x_1+x_2+x_3+x_4}{4}$ | Additional Foundation |
| $n$-point moving average | Smooths $n$ consecutive values to suit the data's season length | $\frac{x_1+x_2+\cdots+x_n}{n}$ | Higher |
| Centred moving average | Aligns an even-point moving average with a specific time period | Average consecutive moving averages (for a 4-point average, average two neighbouring averages) | Both (as a method) |
| Seasonal variation | Typical deviation of a season from the trend | Actual value − trend value (additive model), or actual ÷ trend for a multiplicative model if stated | Both; predictions Higher |
| Rate of change | How a quantity changes per head, per 1000 or over time | Formula given in the question, e.g. birth rate $=\frac{\text{births}}{\text{total population}}\times1000$ | Additional Foundation |
| Index number | Compares a value with a base value | $\frac{\text{current value}}{\text{base-year value}}\times100$ | Additional Foundation |
| Weighted index number | Combines component indices with weights reflecting importance | $\frac{\sum(\text{weight}\times\text{index})}{\sum\text{weight}}$ | Higher |

## 2. What you need to know

### Time series and moving averages (D4, E6)

A **time series** is a set of values recorded at regular time intervals. Its graph can show four components:

- **Trend:** the long-term direction (upward, downward or flat).
- **Seasonal variation:** a regular pattern that repeats within a fixed period (for example, higher sales every December, lower unemployment in summer).
- **Cyclic variation:** longer-term fluctuations, often lasting several years, not fixed to a calendar season.
- **Random (irregular) variation:** unpredictable fluctuations caused by chance events.

A **moving average** smooths out short-term fluctuations so the trend is easier to see. A **4-point moving average** is especially common for quarterly data: add four consecutive values and divide by 4. The formula is in Appendix 1 and must be memorised:

$$\text{4-point moving average}=\frac{x_1+x_2+x_3+x_4}{4}.$$

For data $x_1,x_2,\dots,x_n$, the moving averages are calculated for each block of four consecutive terms: $(x_1+x_2+x_3+x_4)/4$, then $(x_2+x_3+x_4+x_5)/4$, and so on. Each moving average is associated with the **middle** of the four periods — for quarterly data, midway between the 2nd and 3rd quarters. For a 4-point moving average, the first average lies between periods 2 and 3, the second between 3 and 4, and so on. To align moving averages with actual time periods (needed for seasonal effects), calculate **centred moving averages** by averaging each pair of consecutive 4-point averages. The centred average then falls on a specific quarter. At Higher tier, you should also calculate moving averages with other numbers of points when the data's seasonal period makes them appropriate (for example, a 12-point moving average for monthly data, or a 7-point moving average for daily data); $n$ is chosen to match the cycle length.

**Interpreting moving averages:**

- A rising moving-average series indicates an **upward trend**; a falling series indicates a **downward trend**.
- A moving average is smoother than the original data because short-term peaks and troughs are averaged out.
- Moving averages lag behind turning points because they use past data; a moving average cannot include future values.
- The first and last few periods do not have a moving average, because a full window of values is not available.
- Always interpret the trend in context and with units.

**Seasonal and cyclic variation (additional Foundation, E6):** compare each actual value with the corresponding trend value. The difference (actual − trend) is the **seasonal deviation** in an additive model; in a multiplicative model it is the ratio (actual ÷ trend). A positive deviation means the period is above the trend; a negative deviation means it is below. Average the deviations for each season over several cycles to estimate the **mean seasonal variation**. Cyclic patterns are longer-term rises and falls that are not fixed to a season; comment on possible causes in context.

**Making predictions (Higher, E6):** extrapolate the trend forward and, where appropriate, add the seasonal variation for that time of year:

$$\text{predicted value}=\text{trend estimate}+\text{seasonal variation}.$$

For example, if the trend is £26,000 per quarter and the average seasonal effect for Quarter 3 is $+£6,000$, the forecast for Quarter 3 is £32,000. Predictions become less reliable further into the future because the trend may change, new factors may appear, and the seasonal pattern may itself change. State the prediction with units and comment on its reliability. Do not simply extend the last two points with a ruler and treat the result as certain; justify the method.

### Rates of change (E7a, E7b)

**Rates of change** compare a change or count with a base quantity, often a population or a time period. Examples include birth rate, death rate, unemployment rate, house-price change and percentage change. AQA says the formula for context-specific rates will be given in the question, such as:

$$\text{birth rate}=\frac{\text{number of births}}{\text{total population}}\times1000.$$

You do **not** have to memorise every rate formula, but you must be able to substitute correctly, interpret the units, and convert between percentages and decimals where needed. Learn the birth-rate pattern and the idea of "per 1000" or "per 100,000" as examples.

When interpreting a rate:

- state the units (for example, births per 1000 people per year);
- compare rates, not raw counts, when populations differ: a city may have more births in total but a lower birth rate than a smaller town;
- check whether the rate is a percentage, a ratio or a rate per 1000/100,000;
- distinguish a **rate** from an **absolute change**: an increase of 5% is not the same as an increase of 5 people;
- interpret the direction and size of the change in context.

For rates from graphs (E7a, basic), read values at two points in time, find the change and divide by the relevant base or time interval as instructed. For rates from tables (E7b, additional Foundation), identify the numerator and denominator, check they refer to the same population and time period, and calculate carefully.

### Index numbers (E7c)

An **index number** expresses a value as a percentage of a base value. The base year (or base period) is given the index value **100**. The formula must be memorised:

$$\text{index number}=\frac{\text{current value}}{\text{value in base year}}\times100.$$

For example, if the average price of a loaf is £1.20 in the base year and £1.50 now, the index is $(1.50/1.20)\times100=125$. This means the price is 25% higher than in the base year. An index of 80 means a 20% decrease from the base. Index numbers are useful for comparing changes over time when the actual values are in different units or scales, and for comparing several items on a common base.

Well-known index numbers include:

- **Retail Price Index (RPI):** measures changes in the prices of a basket of retail goods and services.
- **Consumer Price Index (CPI):** a widely used measure of inflation based on a basket of consumer goods and services.
- **Gross Domestic Product (GDP):** a measure of the total economic output of a country; index numbers can show its change over time.

Interpretation cautions:

- An index of 120 means 20% above the base, not "20% of the base".
- A higher index does not necessarily mean a higher absolute value if the bases differ.
- Index numbers show **relative** change; they do not show the actual price or quantity unless the base value is known.
- The base year and the basket of goods/weights may become outdated; changes in quality, consumption patterns or population can affect interpretation.
- Compare changes in real terms where relevant: a price index may rise while the quality or size of the product changes.

**Weighted index numbers (Higher tier):** when a composite index combines several components, some components matter more than others. Each component index is multiplied by its weight, and the result is divided by the sum of the weights:

$$\text{weighted index}=\frac{\sum(\text{weight}\times\text{index})}{\sum\text{weight}}.$$

For example, if food (weight 3) has index 130 and housing (weight 2) has index 110, the weighted index is $(3\times130+2\times110)/(3+2)=610/5=122$. The weights reflect relative importance (for example, share of household spending). The weights must be the same type (all frequencies or percentages) and the result is on the same base-100 scale. A weighted index gives a more realistic overall picture than a simple average when components differ in importance.

## 3. What the examiner wants

The examiner wants:

- correct calculation of moving averages, with the correct number of terms and accurate arithmetic;
- recognition that moving averages show the trend and are plotted at the middle of the period/correct time position;
- interpretation of the trend and seasonal/cyclic patterns in context;
- forecasts that use the trend and seasonal effect appropriately, with a comment on reliability;
- correct substitution into rate formulae given in the question, with units and interpretation;
- correct index-number calculations and interpretation as a percentage change from the base;
- correct weighted index calculation and interpretation.

For graph-based rate questions, show the values you read and the calculation. For interpretation, use the context and units, and say what the trend or rate implies. For evaluation, mention the lag of moving averages, the lack of moving averages at the ends of the series, and the uncertainty of forecasts.

## 4. Mark scheme in plain words

- **Moving-average marks:** correct sum of the required number of terms divided by the number of terms; correct placement (middle of the period; centred for even numbers when seasonal deviations are needed); accurate values.
- **Trend/seasonal marks:** correct reading/calculation of deviation or ratio; correct description of trend or seasonal pattern in context.
- **Prediction marks:** correct use of trend and seasonal effect; correct substitution; units; comment on reliability/extrapolation.
- **Rate marks:** correct formula from the question; correct numerator and denominator; accurate value; units and interpretation in context.
- **Index marks:** correct formula, base value and current value; accurate index; interpret as a percentage change from 100; weighted index uses $\sum w i/\sum w$.
- **Evaluation marks:** comment on limitations such as lag, missing end values, outdated base/weights, or uncertain forecasts.

## 5. Worked example

**Practice question:** The quarterly sales (in £000) of a shop are:

| Quarter | 2024 Q1 | 2024 Q2 | 2024 Q3 | 2024 Q4 | 2025 Q1 | 2025 Q2 | 2025 Q3 | 2025 Q4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sales (£000) | 20 | 26 | 32 | 22 | 22 | 28 | 34 | 24 |

(a) Calculate the 4-point moving averages. (b) Calculate the centred moving average for 2024 Q3 and the seasonal deviation for that quarter. (c) The price index for a product was 100 in the base year and the price rises from £2.40 to £3.00. Calculate the new index number and interpret it. (5 marks)

**Model answer:** (a) Calculate four-quarter totals and divide by 4:

- 2024 Q1–Q4: $(20+26+32+22)/4=100/4=25$
- 2024 Q2–2025 Q1: $(26+32+22+22)/4=102/4=25.5$
- 2024 Q3–2025 Q2: $(32+22+22+28)/4=104/4=26$
- 2024 Q4–2025 Q3: $(22+22+28+34)/4=106/4=26.5$
- 2025 Q1–Q4: $(22+28+34+24)/4=108/4=27$

The moving averages rise from 25 to 27 (£000), indicating an upward trend in sales. (b) Each 4-point average is centred between two quarters; the average for 2024 Q1–Q4 (25) and 2024 Q2–2025 Q1 (25.5) centre on 2024 Q3. The centred moving average for 2024 Q3 is $(25+25.5)/2=25.25$ (£000). The actual value for 2024 Q3 is 32 (£000), so the seasonal deviation is $32-25.25=+6.75$ (£000): sales in 2024 Q3 were £6,750 above the trend. (c) Index $=\frac{3.00}{2.40}\times100=125$. The price is 25% higher than in the base year.

**Mark notes:** (a) 2 marks for all five correct moving averages; (b) 1 mark for the centred value and 1 mark for the seasonal deviation with units/interpretation; (c) 1 mark for correct index (method and answer) with interpretation. Remember that the first 4-point moving average is not centred on a single quarter; centring is needed before comparing with a specific quarter's actual value.

## 6. Exam tips

1. Choose the number of points in a moving average to match the seasonal period (4 for quarterly, 12 for monthly, 7 for daily).
2. Plot or align an even-point moving average at the middle of its period; centre by averaging consecutive averages when comparing with a specific season.
3. Show the four-quarter totals and division clearly; check your arithmetic.
4. For rates, copy the formula given in the question exactly and check units before interpreting.
5. For index numbers, the base is 100; an index of 125 is a 25% increase.
6. For weighted indices, multiply each index by its weight and divide by the total weight.
7. For forecasts, state that they are extrapolations and comment on reliability.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Plotting a 4-point moving average at the first quarter of its block | Plot/associate it with the middle of the four periods; centre if needed |
| Choosing an arbitrary number of points | Match the moving average to the seasonal cycle length |
| Confusing a rate with an absolute count | State units per 1000/100/100,000 and compare like populations |
| Treating index 80 as "80%" without context | Index 80 means 20% below the base value (base = 100) |
| Averaging component indices without weights when importance differs | Use the weighted index formula (Higher) |
| Using an outdated base/weights uncritically | Comment on limitations of index numbers |
| Treating a forecast as certain | Explain that it is an extrapolation and less reliable further ahead |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Time series | Data recorded at regular time intervals |
| Trend | Long-term direction of a time series |
| Seasonal variation | Regular pattern repeating within a fixed period |
| Cyclic variation | Longer-term fluctuations not fixed to an annual season |
| Random variation | Unpredictable fluctuation in data |
| Moving average | Average of a fixed number of consecutive values used to smooth data and show trend |
| Centred moving average | Moving average aligned with a specific time period by averaging neighbouring averages |
| Seasonal deviation | Actual value minus trend value (additive model) |
| Forecast / prediction | Estimate of a future value from the trend and seasonal pattern |
| Rate of change | A quantity expressed per unit of population, time or another base |
| Birth rate | Births per 1000 of population, usually per year |
| Index number | Current value as a percentage of the base value (base = 100) |
| Weighted index number | Composite index using weights to reflect component importance |
| Base year | The reference period given index value 100 |

## 9. Specification links

This note covers **3.4 Section D: D4** (identifying trends by inspection; additional Foundation: calculating 4-point moving averages; Higher: calculating moving averages with an appropriate number of points), **3.5 Section E: E6** (additional Foundation: interpreting seasonal and cyclic trends in context; Higher: using trends to make predictions), **E7a** (interpreting rates of change from graphs, basic), **E7b** (calculating and interpreting rates from tables using context-specific formulae, additional Foundation; formulae may be given), and **E7c** (using different types of index numbers such as RPI, CPI and GDP, additional Foundation; weighted index numbers, Higher). It links to **D1a** (mean seasonal variation, Higher) and **Appendix 1** (moving averages and index numbers).
