**Specification:** AQA GCSE Statistics 8382 · **Topic:** Tables, Charts and Pictorial Representation

## 1. At a glance

| Format | Best for | Key features | Watch out for |
| --- | --- | --- | --- |
| Frequency table / tally chart | Organising raw categorical or discrete data | Categories or classes, tally marks, frequencies, totals, title and units | Class intervals must not overlap; check total equals sample size |
| Pictogram | Simple categorical comparison | A symbol represents a fixed frequency; key shown | Partial symbols, changing symbol size, missing key |
| Pie chart | Showing parts of a whole | Sector angle $=\frac{\text{frequency}}{\text{total}}\times 360^\circ$ | Angles must total 360°; too many slices reduce readability |
| Comparative pie chart | Comparing totals of two or more groups | Area proportional to total frequency; radius $\propto\sqrt{\text{total}}$ | Scaling radius linearly distorts area; Higher formula uses square root |
| Stem-and-leaf diagram | Showing the shape of numerical data and comparing two groups | Ordered leaves; common stem; key; back-to-back leaves for two data sets | Unordered leaves; missing key; uneven stem intervals |
| Venn diagram | Showing sets, intersections and complements | Overlapping circles/sets; universal set outside; counts or probabilities | Confusing union and intersection; forgetting the outside region |
| Population pyramid | Comparing age and sex structure of a population | Back-to-back horizontal bars by age band, males and females | Unequal age bands; confusing counts with percentages |
| Choropleth map | Comparing values across geographic areas | Areas shaded by class intervals; legend and source | Using raw counts rather than rates; shading choices hide patterns |
| Comparative 2D/3D representation | Comparing quantities visually | Size (area or volume) proportional to value | Linear scaling distorts area/volume; 3D perspective misleads |

## 2. What you need to know

### Tables and tally charts (C1a)

**Tabulation** arranges data in rows and columns so that patterns can be seen and calculations checked. A good table has:

- a clear **title** stating what the data show and, where relevant, the time and place;
- **column headings** with **units**;
- consistent categories or non-overlapping class intervals;
- **totals** for rows and columns where useful;
- the **source** of secondary data;
- no unnecessary blank cells or unexplained abbreviations.

A **tally chart** records frequencies using tally marks (usually groups of five) before converting them to numbers. It is a simple way to count raw categorical or discrete data and reduces counting errors. Check that the frequencies sum to the total number of observations.

A **two-way table** classifies items by two categorical variables (for example, year group by whether the student walks to school). It is used for comparing conditional probabilities and for checking association.

### Pictograms (C1a)

A **pictogram** represents frequencies using repeated symbols or pictures. Each symbol must have a clear **key** (for example, one symbol represents 10 people). A half symbol represents half the key value. Best practice is to use identical symbols aligned in rows or a grid so frequencies can be compared accurately.

Pictograms can mislead if the key is missing, if part-symbols are used inconsistently, if a symbol is scaled in two dimensions so its area grows faster than the frequency, or if the baseline is unclear. When interpreting a pictogram, check the key and the exact number of full and partial symbols.

### Pie charts and comparative pie charts (C1a, C1b)

A **pie chart** divides a circle into sectors whose angles are proportional to the frequencies. The angle formula is in Appendix 1 and must be memorised:

$$\text{sector angle}=\frac{x}{\text{total}}\times 360^\circ.$$

The frequencies must sum to the total, and the angles must sum to $360^\circ$. To find a frequency from an angle, use $\text{frequency}=\frac{\text{angle}}{360^\circ}\times\text{total}$. Label sectors clearly with a key, names or percentages, and state the total. Pie charts are best when there are only a few categories and you want to show proportions of a whole; with many categories, sectors become too small to read and a bar chart is usually clearer.

A **comparative pie chart** compares two or more data sets using separate pie charts whose **areas** are proportional to the totals. Because the area of a circle is $\pi r^2$, the radius must be proportional to the **square root** of the total. At Higher tier, the Appendix 1 formula for the radius of a proportional pie chart is:

$$r_{\text{new}}=r_{\text{old}}\times\sqrt{\frac{\text{new total}}{\text{old total}}}.$$

For example, if a total doubles, the area should double, so the radius is multiplied by $\sqrt{2}\approx1.414$, not by 2. If a chart scales the radius in direct proportion to the total, the area — and hence the visual impression — is exaggerated. When interpreting comparative pie charts, compare both the sector angles within each chart and the overall sizes of the circles, and check that the radii have been scaled by the square root of the totals.

### Stem-and-leaf diagrams (C1a, additional Foundation)

A **stem-and-leaf diagram** splits each value into a **stem** (usually the leading digit or digits) and a **leaf** (usually the final digit). The leaves are written in order and a **key** explains how to read the display (for example, $2\mid 4$ means 24). Advantages are that the display shows the shape of the distribution while retaining every individual value, so the median, quartiles, range and outliers can be found.

For a small data set, choose a sensible stem interval. If most values have the same stem, split stems (for example, 1–2, 3–4, 5–6) to show the shape more clearly. Sort the leaves within each stem. A **back-to-back stem-and-leaf diagram** places two data sets on either side of a common stem, with the leaves read outwards from the stem on each side. It is ideal for comparing two distributions (for example, boys' and girls' times): compare the medians, spread and shape, not just individual values.

### Venn diagrams (C1a, additional Foundation)

A **Venn diagram** shows sets and the relationships between them. For two sets $A$ and $B$ inside a universal set $\xi$:

- $A\cap B$ (intersection) is the overlap: elements in both $A$ and $B$.
- $A\cup B$ (union) is everything in either $A$ or $B$ or both.
- $A'$ (complement) is everything outside $A$ but inside the universal set.
- The region outside both circles represents elements in neither set.

Always show the universal set and label the regions with counts (or probabilities). When completing a Venn diagram from frequencies, subtract the intersection from each individual total and use the total to find the outside region. Check that all regions add to the total. Venn diagrams help with probability questions, including conditional probability and independence.

### Population pyramids (C1b, additional Foundation)

A **population pyramid** shows the age and sex structure of a population. Age groups run up the vertical axis (usually five-year bands); horizontal bars extend to the left for males and to the right for females, often as counts or percentages of the population. The shape tells you about births, survival and migration:

- A **broad base** indicates a high proportion of young people (often associated with higher birth rates and a growing population).
- A **narrow base** indicates fewer young people (often associated with lower birth rates and an ageing population).
- A bulge in middle age bands may reflect a past baby boom or migration.
- Longer bars for females at older ages often reflect longer female life expectancy.

Be careful with scales: unequal age bands or different total sizes can make comparisons misleading. Use percentages or rates when comparing populations of different sizes, and compare the shape, not only the single longest bar.

### Choropleth maps (C1b, additional Foundation)

A **choropleth map** shades geographic areas according to a numerical value, such as unemployment rate, population density or average rainfall. Each shade corresponds to a class interval shown in a legend. It is useful for showing geographic patterns and regional inequalities.

To interpret a choropleth map:

- check the **legend** and class intervals; uneven intervals can exaggerate or hide differences;
- check whether the mapped value is a **rate or proportion** rather than a raw count, because large regions with large populations naturally have larger raw counts;
- note that large areas dominate visually even if they have small populations;
- look for spatial patterns and compare with context, but remember that map shading does not prove causes.

### Comparative 2D and 3D representations (C1b, Higher)

Comparative 2D and 3D representations use the **area** or **volume** of shapes to represent quantities. They can create strong visual comparisons, but they are easy to misuse:

- For similar 2D shapes, if the linear scale factor is $k$, the area scale factor is $k^2$.
- For similar 3D shapes, if the linear scale factor is $k$, the volume scale factor is $k^3$.
- A doubling of a dimension makes area four times as large and volume eight times as large.

If a chart doubles the side length of a square when the data double, the area suggests a fourfold increase, which misrepresents the data. If a three-dimensional picture is used, perspective can further exaggerate sizes. AQA says students are **not expected to draw 3D representations**, but you must interpret and compare them critically and explain how scaling errors lead to misrepresentation.

## 3. What the examiner wants

The examiner wants accurate **drawing and reading** of tables, charts and diagrams, with clear labels, keys, scales and units. In interpretation questions, refer to the data and the context. In comparison questions, compare the relevant features: totals, proportions, medians, spread, peaks, clusters or geographic patterns. In critique questions, identify the specific feature that misleads, explain the effect and say how to correct it.

For pie charts, show the angle calculation. For stem-and-leaf, include a key and order the leaves. For Venn diagrams, label the sets and check the total. For comparative pie charts, check whether the areas/radii are correctly scaled.

## 4. Mark scheme in plain words

- **Drawing marks:** correct type of chart for the data; title; labelled axes or sectors; correct scale; accurate plotting; key; units.
- **Calculation marks:** correct formula, substitution and angle/frequency/radius; accuracy within tolerance; angles summing to 360°.
- **Interpretation marks:** read values from the chart accurately and say what they mean in context.
- **Comparison marks:** compare specific values/percentages/shapes, not just "one is bigger"; mention size and spread or proportions.
- **Critique marks:** identify the misleading feature (missing key, truncated or non-linear scale, wrong radius scaling, raw counts on a map), explain its effect on the reader, and suggest a correction.

## 5. Worked example

**Practice question:** In a survey of 180 students, 60 walk to school, 72 take the bus, 12 cycle and 36 travel by car. (a) Calculate the sector angle for each category. (b) In a comparative pie chart, the total number of students in a previous survey was 180 and the circle radius was 4 cm. The new survey has 320 students. Calculate the radius of the new circle to 3 significant figures. (4 marks)

**Model answer:** (a) Total $=180$.

- Walk: $\frac{60}{180}\times360^\circ=120^\circ$
- Bus: $\frac{72}{180}\times360^\circ=144^\circ$
- Cycle: $\frac{12}{180}\times360^\circ=24^\circ$
- Car: $\frac{36}{180}\times360^\circ=72^\circ$

Check: $120+144+24+72=360^\circ$. (b) Areas are proportional to totals, so radii are proportional to the square roots of the totals:

$$r_{\text{new}}=4\times\sqrt{\frac{320}{180}}=4\times1.3333\ldots=5.33\text{ cm (3 s.f.)}.$$

**Mark notes:** (a) 2 marks for correct angles (or 1 for method with a minor slip); total must be 360°. (b) 2 marks: 1 for using the square-root scale factor, 1 for the correct radius with units. A common error is to calculate $4\times320/180=7.11$ cm, which makes the area scale by the square of the total ratio and exaggerates the comparison.

## 6. Exam tips

1. Learn the pie-chart angle formula and check that your angles add to 360°.
2. For comparative pie charts, scale the **radius by the square root of the total ratio**; areas are proportional to totals.
3. Always include a key in a stem-and-leaf diagram, and order the leaves.
4. In Venn diagrams, show the universal set and check that all regions add to the total.
5. Read choropleth legends carefully and check whether the map shows rates or raw counts.
6. For 2D/3D comparisons, remember area scales with the square and volume with the cube of the linear scale factor.
7. Choose a chart that fits the data: pie charts for parts of a whole, bar charts for comparing categories, stem-and-leaf for showing shape and individual values, population pyramids for age–sex structure.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Pie-chart angles not adding to 360° | Check total frequencies and arithmetic |
| Scaling comparative pie-chart radius in direct proportion to the total | Scale radius by the square root of the total ratio |
| Using a pie chart for many categories | Use a bar chart when there are too many slices to read |
| Stem-and-leaf leaves unordered or no key | Order leaves and state how to read the stem and leaf |
| Forgetting the region outside the circles in a Venn diagram | Include the universal set and check the total |
| Using raw counts on a choropleth map for regions of different sizes | Use rates or proportions, and state the measure |
| Drawing 3D comparative charts with linear scaling | Compare volumes correctly; AQA does not require drawing 3D charts |
| Missing units or unclear legends | Label every chart with units, title and source where relevant |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Tabulation | Organising data into rows and columns |
| Tally chart | A chart using tally marks to count frequencies |
| Frequency | The number of times a value or category occurs |
| Pictogram | A chart using repeated symbols to represent frequencies, with a key |
| Pie chart | A circle divided into sectors proportional to frequencies |
| Comparative pie chart | Two or more pie charts with areas proportional to the totals they represent |
| Stem-and-leaf diagram | A display splitting each value into a stem and leaf while retaining the values |
| Back-to-back stem-and-leaf diagram | A stem-and-leaf display comparing two data sets on either side of a common stem |
| Venn diagram | A diagram showing sets, intersections, unions and complements |
| Universal set | The set of all outcomes or items under consideration |
| Intersection | Elements belonging to both sets, written $A\cap B$ |
| Union | Elements belonging to at least one set, written $A\cup B$ |
| Population pyramid | A back-to-back bar chart of age groups by sex |
| Choropleth map | A map with areas shaded according to a measured value |
| Comparative 2D/3D representation | A visual comparison using areas or volumes to represent quantities |

## 9. Specification links

This note covers **3.3 Section C: C1a** (tabulation, tally charts, pictograms; additional Foundation: pie charts, stem-and-leaf diagrams including back-to-back, Venn diagrams) and **C1b** (interpretation and comparison using pictorial formats; additional Foundation: population pyramids and choropleth maps; Higher: comparative pie charts and comparative 2D and 3D representations, with students not expected to draw 3D representations). It includes the pie-chart angle formula and the Higher proportional pie-chart radius formula from **Appendix 1**.
