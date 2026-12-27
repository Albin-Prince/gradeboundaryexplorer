**Specification:** CCEA GCSE Statistics 2260 · **Topic:** Scatter Diagrams, Correlation and Regression

## 1. At a glance

| Tool | What it tells you | How to use it | Key caution |
| --- | --- | --- | --- |
| Scatter diagram | Whether two quantitative variables are associated | Plot explanatory variable ($x$) against response variable ($y$) | A pattern is not proof of cause and effect |
| Correlation by eye | Direction and strength of association | Positive, negative or zero; strong, moderate or weak | Judgement can be subjective; outliers can distort it |
| Line of best fit | Summarises the linear relationship | Draw by eye through the mean point $(\bar{x},\bar{y})$ or use the given regression line | Do not use it far outside the data range without caution |
| Regression line $y=a+bx$ | Predicts $y$ from $x$ and describes the relationship | Interpret $a$ (intercept) and $b$ (gradient) in context; substitute $x$ | Equation is given; you are not required to calculate $a$ or $b$ |
| Product moment correlation coefficient ($r$) | Strength and direction of linear correlation | Calculate using calculator/spreadsheet functions | Formula is not provided; $r$ measures **linear** association only |
| Spearman's rank correlation coefficient ($r_s$) | Strength and direction of monotonic association using ranks | Rank data, find $\sum d^2$, apply the formula | Formula is on the Higher formula sheet; handle tied ranks by averaging |

## 2. What you need to know

### Scatter diagrams and variables

A **scatter diagram** plots paired bivariate quantitative data. Put the **explanatory (independent) variable** on the horizontal axis and the **response (dependent) variable** on the vertical axis. Label axes with units, choose sensible scales and plot each pair as a point. Each point represents one individual or item.

Look for:

- **Direction:** as $x$ increases, does $y$ tend to increase (positive), decrease (negative) or show no pattern (zero)?
- **Strength:** how closely the points lie to a line — strong, moderate or weak.
- **Shape:** straight-line (linear) or curved relationship.
- **Clusters and gaps:** groups of points or empty regions may suggest subpopulations or missing data.
- **Outliers:** points far from the overall pattern; identify them and consider their effect on the line and correlation coefficient. Do not remove them without justification.

### Correlation

**Correlation** describes the association between two variables:

- **Positive correlation:** as one variable increases, the other tends to increase (for example height and arm span). Points slope upwards from left to right.
- **Negative correlation:** as one variable increases, the other tends to decrease (for example outside temperature and heating cost). Points slope downwards.
- **Zero correlation:** no linear tendency; points show no clear upward or downward pattern.
- **Strength:** strong correlation means points lie close to a straight line; weak correlation means more scatter. Always describe correlation in context: "There is a strong positive correlation between hours of revision and test score: students who revised more tended to score higher."

**Correlation does not imply causation.** A strong correlation between $x$ and $y$ may arise because:

- $x$ causes $y$, or $y$ causes $x$ (reverse causation),
- a third variable $z$ causes both (a confounding or lurking variable, for example age affecting both shoe size and reading ability),
- the association is coincidental (especially in small samples),
- the sample is biased or unrepresentative.

Always consider alternative explanations before claiming a cause-and-effect relationship.

### Line of best fit and the double mean point

A **line of best fit** is a straight line drawn through the scatter to summarise the linear pattern and allow predictions. It should have roughly as many points above as below it, pass through the middle of the cluster and follow the direction of the correlation.

A reliable way to position the line is to calculate the **double mean point** (also called the mean point):

$$(\bar{x},\bar{y})=\left(\frac{\sum x}{n},\frac{\sum y}{n}\right).$$

Calculate the mean of the $x$-values and the mean of the $y$-values, plot the point $(\bar{x},\bar{y})$, and draw the line of best fit through it with the appropriate gradient. For example, if $\bar{x}=6$ and $\bar{y}=9.2$, the line must pass through $(6,9.2)$. Teacher guidance states that the double mean point may be required and that the line of best fit passes through it.

A line of best fit by eye is a judgement; different students may draw slightly different lines. That is why calculations use the regression line or correlation coefficient where available.

### Regression line $y=a+bx$

CCEA questions give the regression equation in the form

$$y=a+bx.$$

You are **not required to calculate $a$ and $b$**, but you must use and interpret them:

- **$a$ is the intercept:** the predicted value of $y$ when $x=0$. It may be meaningful (for example fixed cost) or may be outside the realistic range of the data, in which case it should be interpreted cautiously.
- **$b$ is the gradient:** the change in the predicted $y$ for each one-unit increase in $x$. If $b=1.2$ for revision hours and test score, the model predicts an increase of 1.2 marks for each additional hour of revision.
- **Sign of $b$:** positive $b$ corresponds to positive correlation; negative $b$ to negative correlation.
- **Using the equation:** substitute the $x$-value and calculate $y$. Interpret the answer in context and check it is sensible (for example a predicted score cannot exceed the maximum mark).

**Interpolation and extrapolation:**

- **Interpolation** means predicting within the range of the observed $x$-values. It is more trustworthy because the model is supported by nearby data.
- **Extrapolation** means predicting outside the observed range. The relationship may change, so extrapolation may not be warranted, especially far beyond the data. Always comment on this when predicting.

### Product moment correlation coefficient

The **product moment correlation coefficient** (Pearson's correlation coefficient), denoted $r$, measures the strength and direction of **linear** correlation. CCEA expects you to calculate it using **calculator or spreadsheet functions** from a table of values. Teacher guidance states that **no formula will be provided** on the question paper and that candidates should know how to use their calculators for this.

Properties:

- $r$ is always between $-1$ and $+1$.
- $r=+1$: perfect positive linear correlation; all points lie exactly on a straight line with positive gradient.
- $r=-1$: perfect negative linear correlation; all points lie exactly on a straight line with negative gradient.
- $r=0$: no linear correlation (there could still be a curved relationship).
- Values near $\pm1$ indicate strong linear correlation; values near 0 indicate weak or no linear correlation.
- $r$ is unaffected by changing units or by adding a constant, but is affected by outliers and by restricting the range of the data.

Interpret in context: "The product moment correlation coefficient is $r=0.86$, indicating a strong positive linear correlation between daily temperature and ice-cream sales; higher temperatures tend to accompany higher sales."

Teacher guidance also expects the idea that correlation coefficients are used when the data are **random on random** — both variables are observed randomly rather than one being fixed in advance by the investigator. This matters for interpreting correlation coefficients as measures of association between naturally varying quantities.

### Spearman's rank correlation coefficient

**Spearman's rank correlation coefficient** ($r_s$) measures the strength and direction of a **monotonic** relationship using ranks rather than raw values. It is suited to ordinal data or quantitative data where a relationship is consistently increasing or decreasing but not necessarily linear, and it is less sensitive to outliers than $r$.

**Method:**

1. Rank the $x$-values from smallest to largest (give rank 1 to the smallest, or largest to smallest consistently).
2. Rank the $y$-values in the same way.
3. For **tied values**, give the average of the ranks they would otherwise occupy. For example, if two values tie for ranks 3 and 4, give both rank 3.5.
4. Calculate the difference $d$ between each pair of ranks.
5. Square each difference and find $\sum d^2$.
6. Use the formula:

$$r_s=1-\frac{6\sum d^2}{n(n^2-1)},$$

where $n$ is the number of pairs.

CCEA's Higher tier formula sheet gives this formula; learn it for Foundation if you are examined on Spearman (Foundation has no formula sheet, so the question or teaching will supply what is needed, but check your tier's specification). Interpret $r_s$ like $r$: between $-1$ and $+1$, with $+1$ perfect positive rank agreement, $-1$ perfect negative rank agreement and 0 no monotonic association. State the strength, direction and context.

**Comparing $r$ and $r_s$:**

| Feature | Product moment $r$ | Spearman's rank $r_s$ |
| --- | --- | --- |
| Uses | Actual data values | Ranks of values |
| Measures | Linear correlation | Monotonic (rank) correlation |
| Calculator/formula | Calculator/spreadsheet; formula not given | Formula given on Higher formula sheet |
| Outliers | Sensitive | Less sensitive (extreme values become extreme ranks) |
| Tied values | Handled directly by the calculation | Tied ranks must be averaged |
| Best for | Quantitative data with a linear relationship | Ordinal data or monotonic non-linear relationships |

## 3. What the examiner wants

- Correct axes: explanatory variable on $x$, response on $y$; labelled with units; sensible scales.
- Accurate plotting and a line of best fit through the double mean point where asked.
- Correlation described in three parts: **direction, strength and context**.
- Correct interpretation of $a$ and $b$ in $y=a+bx$, and of $r$ and $r_s$.
- Clear recognition that correlation does not prove causation; caution about extrapolation.
- Accurate ranking, including averaged tied ranks, and correct substitution in the Spearman formula.

## 4. Mark scheme in plain words

- **Plotting and line of best fit (AO1):** marks for correct points, labelled axes and a reasonable line. For the double mean point, a method mark for $\sum x/n$ and $\sum y/n$ and an accuracy mark for the correct point.
- **Describing correlation (AO2):** one mark for direction (positive/negative), one for strength (strong/weak), one for context. "Positive correlation" alone is incomplete.
- **Regression interpretation (AO2):** a mark for interpreting the gradient with correct units ("each extra hour of revision predicts 1.2 more marks") and a mark for interpreting the intercept cautiously ("at 0 hours, the predicted score is 2 marks, although 0 hours may be outside the data"). A prediction mark needs the substituted value and context.
- **Correlation coefficient (AO1/AO2):** marks for the coefficient (with calculator accuracy) and for interpreting sign, strength and context. A coefficient such as 0.86 without words earns limited credit.
- **Spearman (AO1/AO2):** method marks for correct ranks and $d^2$, accuracy marks for the coefficient, and an interpretation mark. If tied ranks are averaged correctly, the calculation is accepted; small rounding differences are tolerated.
- **Evaluation (AO3):** extra marks for noting outliers, restricted range, small sample, non-linearity, reverse causation or a confounding variable.

## 5. Worked example

**Practice question:** A study records hours of revision ($x$) and test score ($y$) for five students: $(2,4)$, $(4,7)$, $(6,8)$, $(8,11)$, $(10,16)$. The mean point is $(6,9.2)$ and the regression line is $y=2+1.2x$. (a) Describe the correlation shown by the data. (b) Interpret the gradient and intercept. (c) Predict the score for 9 hours of revision and comment on a prediction for 20 hours. (d) The ranks of $x$ are 1, 2, 3, 4, 5 and the ranks of $y$ are 1, 2, 3, 5, 4. Calculate Spearman's rank correlation coefficient and interpret it. (8 marks)

**Model answer:**

(a) As hours of revision increase, test scores tend to increase, so there is a positive correlation. The points lie fairly close to an upward straight line, so the correlation is strong. In context, students who revised more tended to achieve higher test scores.

(b) The gradient $b=1.2$: the model predicts that each additional hour of revision is associated with a score increase of 1.2 marks. The intercept $a=2$: the predicted score for a student who does no revision is 2 marks, although 0 hours may be outside the observed range (the data start at 2 hours), so this interpretation is cautious.

(c) For $x=9$: $y=2+1.2\times9=2+10.8=12.8$ marks. This is interpolation, since 9 hours lies within the observed range 2–10 hours. For $x=20$: $y=2+1.2\times20=26$ marks. This is extrapolation far beyond the data and is not warranted: revision time beyond 10 hours may not produce the same rate of increase, and 26 marks may exceed the test's maximum. The prediction should not be trusted without more data.

(d) Differences in ranks: $d=0,0,0,-1,1$; $\sum d^2=0+0+0+1+1=2$. With $n=5$:

$$r_s=1-\frac{6\times2}{5(25-1)}=1-\frac{12}{120}=1-0.1=0.9.$$

A value of $r_s=0.9$ indicates a strong positive rank correlation: the students who revised most tended also to have the highest test scores, with one slight reversal in the last two ranks. It supports a strong positive association, but with only five students it is not proof of a causal effect and a larger sample would be more reliable.

**Why it earns marks:** Correlation described with direction, strength and context (2); interpretation of $b$ and $a$ (2); correct interpolation and extrapolation with a valid caution (2); accurate pair differences, $\sum d^2$, formula substitution and interpretation (2).

## 6. Exam tips

1. Label axes with the variable names and units, and put the explanatory variable on the horizontal axis.
2. Describe correlation as **direction + strength + context**; never write only "positive correlation".
3. Show the calculation of the double mean point if asked to draw a line of best fit through it.
4. In regression questions, interpret the **gradient** first because it usually has the clearest meaning; check whether $x=0$ is meaningful before interpreting the intercept.
5. Always distinguish interpolation (inside the data range) from extrapolation (outside it) and comment on reliability.
6. For Spearman, write out the ranks and differences in a table, average tied ranks, and check $\sum d^2$ before substituting.
7. Remember that both correlation coefficients only describe association; discuss causation and other variables in evaluation answers.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Plotting the response variable on the $x$-axis | Explanatory variable on horizontal axis, response on vertical axis |
| Saying "positive correlation" without strength or context | Include direction, strength and what it means in the scenario |
| Drawing a line of best fit that does not pass through the mean point | Calculate $(\bar{x},\bar{y})$ and draw the line through it |
| Interpreting the intercept as always meaningful | Check whether $x=0$ is within the data context; comment if not |
| Treating an extrapolated prediction as reliable | State that extrapolation beyond the data may not be warranted |
| Confusing $r$ and $r_s$ | $r$ uses actual values and measures linear correlation; $r_s$ uses ranks and measures monotonic correlation |
| Ignoring tied ranks in Spearman | Average the ranks tied for the same position |
| Saying a strong correlation proves causation | Explain alternative explanations such as third variables or reverse causation |
| Saying $r=0$ means no relationship at all | $r=0$ means no **linear** correlation; a curved relationship may exist |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Bivariate data | Paired data on two variables measured on the same individuals |
| Explanatory (independent) variable | Variable on the horizontal axis that may explain or predict the response |
| Response (dependent) variable | Variable on the vertical axis that is the outcome |
| Scatter diagram | A graph of paired bivariate data |
| Positive correlation | As one variable increases, the other tends to increase |
| Negative correlation | As one variable increases, the other tends to decrease |
| Zero correlation | No linear association between the variables |
| Line of best fit | A straight line through the middle of a scatter diagram showing the trend |
| Double mean point | The point $(\bar{x},\bar{y})$, through which the line of best fit passes |
| Regression line | The equation $y=a+bx$ used to predict $y$ from $x$ |
| Intercept ($a$) | Predicted value of $y$ when $x=0$ |
| Gradient ($b$) | Change in predicted $y$ for a one-unit increase in $x$ |
| Interpolation | Prediction within the range of observed data |
| Extrapolation | Prediction outside the range of observed data; may not be reliable |
| Product moment correlation coefficient ($r$) | A number from $-1$ to $+1$ measuring linear correlation |
| Spearman's rank correlation coefficient ($r_s$) | A number from $-1$ to $+1$ measuring rank/monotonic correlation |
| Tied ranks | Equal values given the average of the ranks they occupy |
| Causation | A change in one variable directly causing a change in another; not proved by correlation |

## 9. Specification links

This note covers CCEA GCSE Statistics 2260 Section 3 strand **Processing, representing and analysing data** outcomes on explanatory and response variables, scatter diagrams and identifying outliers, identifying and describing correlation by eye, the line of best fit by eye and through the calculated double mean point, using the regression line equation to estimate results, calculating the product moment correlation coefficient using calculator or spreadsheet functions and knowing correlation coefficients are used when data are random on random, and calculating Spearman's rank correlation coefficient. It also covers the Reasoning strand outcomes on using and interpreting a given line of best fit (including software outputs), interpreting $a$ and $b$ in $y=a+bx$, interpolation/extrapolation, interpreting correlation coefficients in context, and correlation versus causation and multiple interacting factors. Teacher guidance notes that residuals are not required, the regression equation is given, the product moment formula is not provided, and the Spearman formula is on the formula sheet with tied ranks averaged. It supports AO1 calculation, AO2 interpretation and AO3 evaluation in Unit 1 and Unit 2.
