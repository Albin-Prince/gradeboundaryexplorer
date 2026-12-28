**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Statistics: Large data set (current for 2027)

## 1. What the large data set is

Pearson's large data set is a spreadsheet of **Met Office daily weather data** for eight weather stations over two periods: **May to October in 1987 and May to October in 2015**. Each station-year sheet covers 184 days. You are expected to know the contexts, variable names, units and data-quality issues; you are not expected to memorise individual readings. Questions may assume this familiarity without explaining it.

The five UK stations are **Camborne, Heathrow, Hurn, Leeming and Leuchars**. The three overseas stations are **Beijing, Jacksonville and Perth** (Western Australia). Remember that Perth is in the Southern Hemisphere, so its seasons are opposite to the UK; Beijing and Jacksonville are in the Northern Hemisphere but have different climates from the UK.

## 2. Variables and units

The UK station sheets include:

| Variable | Units and notes |
| --- | --- |
| Daily mean temperature | °C, one decimal place; mean of hourly readings 0900–0900 GMT |
| Daily total rainfall | mm; 24 hours from 0900 GMT; a trace (`tr`) means less than 0.05 mm |
| Daily total sunshine | hours |
| Daily mean windspeed | knots; also a Beaufort-scale description |
| Daily maximum gust | knots, with direction in degrees and as a cardinal direction |
| Daily maximum relative humidity | %; values above 95% are associated with mist or fog |
| Daily mean total cloud | oktas (eighths of sky covered; 0 clear, 8 overcast) |
| Daily mean visibility | decametres (dam); 1 dam = 10 m |
| Daily mean pressure | hPa |
| Daily mean wind direction | degrees and cardinal direction |

The overseas station sheets record fewer variables (check your copy of the workbook for the exact columns). Always check units before calculating: knots are not mph, decametres are not metres, and `tr` is not zero.

## 3. Data cleaning and interpretation

Data cleaning issues include missing values, `tr` rainfall, and rounding. Treat `tr` as a small positive amount (less than 0.05 mm) rather than 0, and explain how you handle it. Compare stations and years carefully: temperatures in °C, rainfall in mm and sunshine in hours are not on the same scale. Use measures of central tendency and spread, or compare distributions, and interpret differences in weather context (for example coastal versus inland, altitude, latitude, urban heat, seasonal timing).

When plotting or summarising, group by station, month or year as appropriate. Averages across 1987 and 2015 can hide seasonal and station differences; examine them separately. Comment on limitations such as short time periods, unequal numbers of variables between stations and measurement error.

## 4. Exam tips and common mistakes

- Learn the station names and locations, the two years and the months covered.
- Know the units of each variable and convert where needed.
- Do not treat `tr` as 0 or as a numeric value without care.
- Remember Perth is in Australia, not Scotland, and its seasons are reversed.
- Interpret any numerical answer in the context of the weather data.
