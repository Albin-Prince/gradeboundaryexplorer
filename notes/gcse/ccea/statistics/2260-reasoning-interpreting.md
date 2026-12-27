**Specification:** CCEA GCSE Statistics 2260 · **Topic:** Reasoning, Interpreting and Discussing Results

## 1. At a glance

| Reasoning task | What to look for | What a strong answer does |
| --- | --- | --- |
| Population pyramid | Age and sex structure, shape of base and top | Describes the pattern and explains what it suggests about births, ageing or dependency |
| Choropleth map | Shading key, class intervals, rates versus counts | Links the shading to the measure shown and warns about map area or unequal populations |
| Comparative pie chart | Area (not radius) proportional to frequency | Compares sectors and uses the radius–frequency relationship when needed |
| Graphical misrepresentation | Scales, truncated axes, selected data, distorted sizing, 3D effects | Identifies the distortion, explains its effect and suggests a fairer display |
| Control chart | Centre line, warning lines, action lines, sample means or medians | Says whether the process is in control or needs investigation, using the lines and context |
| Line of best fit | Direction, strength, interpolation and extrapolation | Predicts within the data range and questions predictions made outside it |
| Correlation coefficients | Sign, size and context | Interprets $r$ or $r_s$ in words and remembers that correlation is not causation |
| Sample proportion and capture–recapture | Estimate and assumptions | Calculates the estimate, interprets it in context and evaluates its reliability |

This note is about **using and discussing** results, not just calculating them. The command words **interpret**, **compare**, **explain**, **evaluate**, **justify** and **suggest** tell you that you must write about the data or the method in its real context.

## 2. What you need to know

### Interpreting population pyramids, choropleth maps and comparative pie charts

**Population pyramids** show the age and sex structure of a population as two back-to-back bar charts: usually males on one side and females on the other, with age bands on the vertical axis and counts or percentages on the horizontal axis. Read the title, age bands, horizontal scale and whether the bars show raw numbers or percentages. A wide base with many young people suggests a young, growing population. A narrow base with a broader top suggests an ageing population or falling birth rate. A bulge in the middle age bands shows a large working-age group. Compare the two sides for differences between males and females, and compare pyramids for different places or years. Always describe the main feature with evidence (for example, "the 0–14 bands form the widest bars") and explain what the pattern could mean.

**Choropleth maps** shade regions according to a value using a key of colour bands. A darker shade usually means a higher value, but the key, units and date must be checked. Choropleth maps show **rates** (such as recycling percentage, cases per 100,000 or average waste per household) more fairly than raw counts, because larger regions naturally have larger totals. When interpreting, describe where the high and low values occur, compare regions, and check that the shading matches the class intervals. On a map with unequal class intervals or large regions, a dark-looking map can exaggerate a small difference. Do not claim that one region "has more" people affected when the map shows only a rate. Also remember that a map pattern does not explain its cause: consult the context and consider other variables.

**Comparative pie charts** compare two or more groups. In a fair comparative pie chart, the **area** of each circle is proportional to the total frequency it represents. A larger circle means a larger total. Because area depends on radius squared, doubling the radius makes the circle four times as large. CCEA's teacher guidance states that the relationship between the radii and frequencies for comparative pie charts is examined at **Higher tier only**:

$$r_1^2:r_2^2=f_1:f_2 \quad\text{or}\quad \frac{r_1}{r_2}=\sqrt{\frac{f_1}{f_2}}.$$

Thus, if a circle for group A has twice the frequency of group B, its radius is $\sqrt{2}\approx1.41$ times the radius of B, not twice. Within each pie, a sector's angle is $360^\circ\times\dfrac{\text{frequency}}{\text{total frequency}}$ (or 100% of the circle). When interpreting a comparative pie chart, comment on differences in totals and in the sector shares, remembering that a larger sector in a larger pie can still represent more people than a whole smaller pie.

You may also be asked to interpret other diagrams with enough guidance, such as a multiple bar chart, a cumulative frequency graph, a box plot or a dot plot. In every case: read the title, axis labels and units; quote a few specific values; describe the key pattern; and relate it to the context.

### Recognising graphical misrepresentation

Graphs can be honest but still mislead if they are badly designed. CCEA asks you to recognise:

- **Incorrect scales:** the axis labels or intervals skip unevenly, the scale is not linear, or the bars or points do not match the stated values.
- **Effects of change of scale:** stretching or squashing the vertical axis makes small changes look huge or important changes look tiny. Starting an axis at zero makes differences look smaller; starting just below the highest values magnifies them.
- **Truncated axis:** a bar chart whose vertical axis does not start at zero exaggerates the relative difference between bar heights. For bars, the bar's visual height should match its value, so a false zero misrepresents the ratio.
- **Selection of data:** only a favourable time period, only certain categories, or only the highest-performing regions are shown. This can be hard to spot unless you know what has been left out.
- **Distorted sizing:** in pictograms or proportional-shape charts, scaling both width and height makes a symbol twice as tall represent four times the amount, or eight times if three-dimensional. Pictograms should use a clear key and consistent, sensible scaling.
- **Inappropriate 3D diagrams:** perspective makes front bars look larger, hides parts of the data and makes values harder to read accurately.

In a critique question, do not just name the flaw. Say **what the graph makes you compare**, **how the distortion affects the reader's impression**, and **what should be changed**: start the axis at zero, use equal intervals, show all the relevant data, use areas correctly in proportion, avoid 3D effects, or show percentages when group totals differ.

### Trends, lines of best fit and control charts

A **trend** is the general long-term direction in a series, ignoring short-term fluctuations. You can identify it by inspection (does the series generally rise, fall or stay level?) and by calculation (using moving averages or a line of best fit). Describe the trend in context and quote evidence such as the increase over a stated period.

For a scatter diagram, a given **line of best fit** (or regression line $y=a+bx$) summarises a linear relationship. **Interpolation** means using the line to predict a value inside the range of the observed $x$-values. It is more trustworthy because the model is supported by nearby data. **Extrapolation** means predicting outside that range; it may not be justified because the relationship could change, especially far away from the data. When interpreting software output or a regression equation, say what the gradient $b$ means per unit of $x$, comment on the intercept $a$ only if $x=0$ is meaningful, and give predictions in context. Correlation coefficients $r$ and $r_s$ range from $-1$ to $1$: the sign gives the direction and the size gives the strength. Interpret them in context, for example "there is a strong positive linear correlation between study time and test score" — then add that this does not prove that extra study causes higher scores.

**Control charts** are used in quality assurance to monitor a process over time. CCEA says students need **applications only** and that warning and/or action lines will be given in the question. Typically the horizontal axis shows the sample number or time, and each plotted point is a **sample mean** (or sample median) from a small sample taken at that time. A centre or target line shows the expected level. **Warning lines** are placed above and below the centre, and **action lines** are placed further out; the question will specify their values. Read the chart as follows:

- Points close to the centre line and varying randomly inside the warning lines suggest **common-cause variation**: the process is behaving normally.
- A point between a warning line and an action line is a **warning signal**. Investigate whether a special cause is appearing, but do not automatically reject the whole process.
- A point beyond an **action line** is a strong signal that the process may be **out of control**. In an exam answer, say that the process needs investigation or adjustment, and identify the sample where this happens.
- Even within the lines, a run of points above the mean, a steady upward or downward drift, or two or three points close to a warning line can suggest a special cause. Mention this if the chart shows it.

Write answers in the context of the product or process: "Sample 7 is above the upper action line, so the mean weight of cereal packets is unusually high and the machine should be checked." Do not confuse a chart of sample means with a chart of individual values, and do not invent warning-line values.

### Comparing data sets, drawing conclusions and evaluating reliability

When you compare two data sets, compare **like with like**. It is a common mistake to compare raw counts from samples of different sizes; compare percentages, rates or averages instead, or state the different sample sizes clearly. Compare:

- a suitable average (mean, median or mode) and say why it is appropriate;
- a suitable measure of spread (range, IQR or standard deviation);
- shape or skewness and any outliers;
- the number of observations in each group.

For example: "Group A has a higher median score (18 marks compared with 14 marks) and a smaller interquartile range (6 marks compared with 11 marks), so Group A typically scored higher and was more consistent." Do not merely say "Group A is better" without the numbers.

A conclusion must answer the original research question or say whether the hypothesis is supported. Use the evidence, then add a judgement about **how strong** the conclusion is. "The sample supports the hypothesis, but only 25 students were surveyed, so I cannot be confident that this is true for the whole school." Distinguish **bias** from **random variation**: different random samples give different results even when the method is fair. A **larger unbiased sample** gives more reliable results than a smaller unbiased sample, because chance variation is reduced; a larger biased sample does not remove bias. A **sample proportion** $\hat p = x/n$ estimates the population proportion, and the expected number in a population is $\hat p\times$ population size. State that it is an estimate and comment on the sample size and how representative the sample was.

### Petersen capture–recapture

The **Petersen capture–recapture** method estimates the size of a population of moving animals. First catch, mark and release $M$ animals. After they mix, catch a second sample of $C$ animals and count how many are marked, $R$. The proportion marked in the second sample estimates the proportion marked in the whole population, so:

$$N\approx\frac{M\times C}{R}.$$

For example, if 40 fish are marked, a second sample of 60 contains 8 marked fish, then $N\approx\frac{40\times60}{8}=300$. State that this is an estimate. The method assumes the population is **closed** (no births, deaths, immigration or emigration between samples), marked animals mix randomly with unmarked ones, marks are not lost or overlooked, the second sample is random with respect to marking, and marking does not affect survival or catchability. The teacher guidance says candidates may assume that tagging is harmless to living subjects. If the assumptions fail, the estimate is biased.

### Suggesting improvements

An evaluation should always connect a weakness to a **specific, realistic improvement**. Useful improvements include: use a larger random or stratified sample; use a complete, up-to-date sampling frame; pilot and reword ambiguous or leading questions; make sensitive questions anonymous or self-completed; follow up non-responders; recalibrate measuring equipment; repeat an experiment or extend the time period; improve data cleaning checks; use a more appropriate chart; or gather secondary data from a reliable source to cross-check a claim.

## 3. What the examiner wants

- **AO1 (55% overall):** accurate terms, diagrams and calculations. In this topic that means reading charts and tables accurately and calculating sample proportions or Petersen estimates correctly.
- **AO2 (25% overall):** interpretation **in context**. Quote values, refer to the variable and explain what the result means for the people, places or process in the question.
- **AO3 (20% overall):** evaluation and reasoning. Identify limitations, explain how they affect reliability or conclusions, and suggest specific improvements. Remember that AO3 is worth 25% of Unit 2.

## 4. Mark scheme in plain words

- **Read-off marks:** give the exact value from the table or graph, with units. Show roughly where on the graph you read it, especially for maps, cumulative frequency graphs or lines of best fit.
- **Interpretation marks:** the mark is for a statement that uses the evidence **and** the context. "The mean is 12" earns little; "On average, households in Area A recycle 12% more of their waste than households in Area B" earns the context mark.
- **Comparison marks:** compare both directions or both measures, quote values, and comment on centre and spread. If sample sizes differ, mention the percentages or totals.
- **Evaluation marks:** a 2-mark point often needs a weakness **and** its consequence; a 3-mark point needs a weakness, consequence and improvement. Generic statements such as "small sample" must be linked to reliability in this investigation.
- **Follow-through:** if an earlier numerical answer is wrong, later reasoning can still earn marks when the method and interpretation are consistent. Always write an estimate and carry it forward rather than leaving a part blank.

## 5. Worked example

**Practice question:** A fisheries scientist marks 40 trout from a lake and releases them. A week later, a random sample of 60 trout contains 8 marked trout. (a) Estimate the number of trout in the lake. (b) State two assumptions made by this estimate. (c) In a separate survey of 50 households, 12 said they compost food waste. Estimate the percentage of households in a town of 4,500 that compost food waste, and give the expected number of households. (d) Explain why the estimate in (c) might be unreliable. (8 marks)

**Model answer:**

(a) Using the Petersen capture–recapture estimate:

$$N\approx\frac{M\times C}{R}=\frac{40\times60}{8}=300.$$

The estimated trout population is about 300. **(2 marks: substitution/method; answer)**

(b) Any two assumptions, each clearly stated: the lake population stays closed during the week (no births, deaths or migration); marked trout mix randomly with unmarked trout; marks do not fall off or get overlooked; marking does not change a trout's chance of being caught; the second catch is a random sample. **(2 marks)**

(c) The sample proportion is $\hat p=\frac{12}{50}=0.24=24\%$. An estimate of the population proportion is therefore about 24%. For 4,500 households:

$$0.24\times4500=1080.$$

The expected number is about 1,080 households. **(2 marks: proportion/percentage; expected frequency in context)**

(d) Only 50 households were surveyed, so the estimate is based on a small sample and another sample would give a different result. It is only reliable for the whole town if those 50 were chosen at random and were representative. The answer also depends on everyone answering honestly, and households that compost may be more likely to respond or to be at home when the survey is done. **(2 marks: limitation linked to reliability/representativeness)**

**Why it earns marks:** The calculation uses the correct formula, the assumptions are stated in the context of the lake, and the final answer uses the percentage in the actual town population. The evaluation moves beyond "the sample is small" to explain how the sample size and selection affect reliability.

## 6. Exam tips

1. Underline the command word. **Describe** asks what you see; **explain** asks why; **compare** needs both similarity and difference or a direct comparison with values; **evaluate** asks for a supported judgement.
2. Always quote numbers from the diagram or table. "Higher" is weaker than "higher by 12 percentage points".
3. For population pyramids, refer to age bands and sex; for choropleth maps, refer to regions, shading and rates; for comparative pie charts, refer to totals (areas) as well as sector shares.
4. In a misrepresentation question, name the flaw, explain how it biases the reader's impression and suggest a fair fix.
5. Never say that correlation proves cause. Name a possible third factor or say that the relationship could be coincidental or caused in the other direction.
6. On control charts, say which sample is beyond a warning or action line and whether the process needs investigation. Use the values given in the question; do not invent lines.
7. In reliability answers, separate **bias** (systematic error) from **variation** (random differences between samples). A bigger unbiased sample reduces variation; it does not fix bias.
8. For capture–recapture, show the formula and explain what each symbol represents. Check that the answer is sensible: the population estimate must be at least the number originally marked.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Saying a choropleth map shows "more people" when it shows a rate | Check the key and units; a rate is not a count |
| Comparing raw counts from samples of different sizes | Compare percentages, proportions or averages, or state the sample sizes |
| Treating a comparative pie chart as if radius were proportional to frequency | Area is proportional to frequency; radius is proportional to $\sqrt{\text{frequency}}$ |
| Writing only "the graph is misleading" | Identify the specific flaw, its effect on the reader and how to correct it |
| Claiming a control chart shows the process is "out of control" when a point is only beyond a warning line | Reserve that conclusion for an action-line point; a warning line calls for investigation |
| Predicting far outside the data range without comment | Call it extrapolation and explain why it may not be warranted |
| Saying "the sample is small, so the results are biased" | Small samples are unreliable because of random variation; bias comes from how the sample was chosen or measured |
| Treating a sample proportion as exact for the whole population | Say it is an estimate, and comment on sample size and representativeness |
| Forgetting assumptions in Petersen capture–recapture | State closed population, random mixing, no lost marks and no effect of marking |
| Confusing $r=0.8$ with "80% caused by" | Interpret correlation as direction and strength of linear association, not proof of causation |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Population pyramid | Back-to-back bar chart showing the age and sex structure of a population |
| Choropleth map | Map divided into regions shaded according to a measured value or rate |
| Comparative pie chart | Set of pie charts whose areas are proportional to the total frequencies |
| Interpolation | Predicting within the observed range of data |
| Extrapolation | Predicting outside the observed range of data, with more uncertainty |
| Misrepresentation | A graph, table or claim that gives a distorted impression of the data |
| Truncated axis | An axis that does not start at zero, exaggerating differences in bar charts |
| Control chart | Chart of sample means or medians over time with warning and action lines |
| Common-cause variation | Normal random variation built into a stable process |
| Special-cause variation | Unusual variation that suggests a specific problem or change in the process |
| Correlation coefficient | Number between $-1$ and $1$ measuring the direction and strength of linear or rank association |
| Causation | A change in one variable directly causes a change in another |
| Confounding variable | A third variable linked to both variables, which can create a misleading association |
| Sample proportion | $\hat p=x/n$, an estimate of the proportion of a population with a characteristic |
| Expected frequency | Predicted count in a group, calculated from a proportion or probability |
| Petersen capture–recapture | Method estimating population size from marked and recaptured animals, $N\approx MC/R$ |
| Reliability | How consistent and trustworthy a result or estimate is |
| Bias | A systematic error that pushes results in a particular direction |
| Evaluation | A supported judgement about the strengths and limitations of an investigation |
| Extrapolation risk | The danger that a pattern outside the data range may not continue |

## 9. Specification links

This note covers CCEA GCSE Statistics 2260 Section 3 strand **Reasoning, interpreting and discussing results**, including interpreting population pyramids, choropleth maps and comparative pie charts; interpreting a range of diagrams with guidance; correlation and causation; graphical misrepresentation (incorrect scales, change of scale, truncated axes, selection of data, distorted sizing and 3D diagrams); identifying trends; using action and warning lines on control charts; using and interpreting a given line of best fit, interpolation and extrapolation; interpreting product moment and Spearman's rank correlation coefficients in context; comparing data sets; drawing, justifying and evaluating conclusions; recognising variation between samples; larger unbiased samples; sample proportion; Petersen capture–recapture and its assumptions; and suggesting improvements. It also draws on teacher guidance Part 2 (Reasoning, interpreting and discussing results) and the enquiry-cycle skills in Section 6 that are assessed in Unit 2.
