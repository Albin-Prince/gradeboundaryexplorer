**Specification:** AQA GCSE Statistics 8382 · **Topic:** Scatter Diagrams, Correlation and Regression

## 1. At a glance

| Term | Meaning | Exam use |
| --- | --- | --- |
| Explanatory (independent) variable | Variable plotted on the $x$-axis, used to explain or predict | Always label the horizontal axis with it |
| Response (dependent) variable | Variable plotted on the $y$-axis, being predicted or explained | Always label the vertical axis with it |
| Positive correlation | As one variable increases, the other tends to increase | Scatter slopes upwards to the right |
| Negative correlation | As one variable increases, the other tends to decrease | Scatter slopes downwards to the right |
| Zero correlation | No linear association | No clear upward or downward trend |
| Strong / weak correlation | Strength of the linear association | AQA: $\lvert r\rvert\ge0.6$ strong; $0.2\le\lvert r\rvert\lt 0.6$ weak; $\lvert r\rvert\lt 0.2$ no correlation |
| Causation | One variable directly causes a change in the other | Correlation alone does **not** prove causation |
| Interpolation | Predicting within the range of the data | Usually more reliable |
| Extrapolation | Predicting beyond the range of the data | Usually less reliable |
| Line of best fit | A straight line summarising a linear trend | Pass through the double mean point where required |
| Regression line | Equation $y=a+bx$ used to predict $y$ from $x$ | Higher tier: use the given equation |

## 2. What you need to know

### Scatter diagrams and correlation (E8a, E8b, E8c)

A **scatter diagram** plots paired numerical data as points: the explanatory variable on the horizontal axis and the response variable on the vertical axis. For example, to investigate whether revision time affects test score, plot revision hours on $x$ and test score on $y$. Each point represents one item or person.

When describing a scatter diagram, comment on:

- **Direction:** positive (both variables tend to increase together), negative (one increases as the other decreases) or no linear association.
- **Form:** linear (points lie roughly along a straight line) or non-linear (a curve or other pattern).
- **Strength:** strong (points tightly clustered around a line) or weak (points widely scattered). AQA's guidance for numerical correlation coefficients uses: strong if the coefficient is $0.6$ or above, or $-0.6$ or below; weak if it is from $0.2$ up to but not including $0.6$, or from $-0.2$ down to but not including $-0.6$; no correlation if it lies between $-0.2$ and $0.2$ (not including those endpoints). "Moderate" is not required. Always check the sign as well as the strength: a correlation coefficient of $-0.8$ is strong negative, not weak because it is negative.
- **Outliers or unusual points:** points far from the main pattern; investigate whether they are data errors or genuine cases.
- **Context:** say what the pattern means in terms of the variables, with units.

**Correlation does not imply causation.** A strong positive correlation between ice-cream sales and drowning deaths does not mean ice cream causes drowning; both are associated with hot weather. There may be a **confounding** or **lurking** variable (temperature), reverse causation, coincidence or a non-causal association. At Higher tier, remember that **multiple factors may interact**, so a single correlation coefficient cannot isolate one cause. A well-designed experiment, with variables controlled or randomised, is needed to support causal claims.

### Lines of best fit (D5)

A **line of best fit** is a straight line drawn through the middle of the points on a scatter diagram to summarise a linear relationship and allow predictions. At basic Foundation level, draw it **by eye**:

- use a clear straight edge;
- draw the line so that roughly equal numbers of points lie on each side, balancing the distances of points from the line;
- do not force the line through the origin unless the context and data support it;
- draw the line across the range of the data, not far beyond it;
- do not join individual points.

At additional Foundation level, draw the line through the **calculated double mean point** $(\bar{x},\bar{y})$, where

$$\bar{x}=\frac{\sum fx}{\sum f},\qquad \bar{y}=\frac{\sum fy}{\sum f}.$$

Plot the double mean point and make the line pass through it; AQA notes that double mean points, when used, should be plotted. The double mean point is a good anchor because it lies at the centre of the data.

At Higher tier, you may be given the **equation of the regression line**, usually in the form $y=a+bx$. Use it to:

- draw the line by calculating two points within the data range and joining them;
- predict a value of $y$ for a given $x$ by substitution;
- interpret the gradient $b$: the change in the response variable for a one-unit increase in the explanatory variable;
- interpret the intercept $a$: the predicted value of $y$ when $x=0$ — only meaningful if $x=0$ is within or near the context of the data.

AQA does not require you to derive regression coefficients from raw data in the exam; use the equation given. See the separate Time Series, Rates of Change and Index Numbers note for prediction cautions.

**Interpolation and extrapolation:**

- **Interpolation** means predicting within the range of the observed $x$-values. It is usually more reliable because the line is supported by data nearby.
- **Extrapolation** means predicting outside the observed range. It is less reliable because the relationship may change, become non-linear or hit physical limits beyond the data. For example, extrapolating a child's height at age 30 from growth between ages 5 and 10 would be unreliable.

### Spearman's rank correlation coefficient (D6, E9a)

At Higher tier, you need to apply the formula for **Spearman's rank correlation coefficient**, $r_s$. The formula is given in the question (and may also be memorised for security):

$$r_s=1-\frac{6\sum d^2}{n(n^2-1)},$$

where $n$ is the number of pairs and $d$ is the difference between the ranks of each pair in the two variables. Calculator functions may be used where appropriate, but show working if the question asks for it.

**Method:**

1. Rank each variable separately from smallest to largest (rank 1 = smallest, or largest to smallest — as long as the direction is consistent for both variables, the value of $r_s$ is the same).
2. If values are tied, give them the **mean of the ranks** they would have occupied. For example, if two values tie for 2nd and 3rd place, both receive rank 2.5.
3. Calculate the difference $d=\text{rank}_A-\text{rank}_B$ for each pair.
4. Square each difference and find $\sum d^2$.
5. Substitute $n$ and $\sum d^2$ into the formula.

The value of $r_s$ always lies between $-1$ and $+1$:

- $r_s$ close to $+1$: strong positive correlation — high ranks in one variable tend to accompany high ranks in the other;
- $r_s$ close to $-1$: strong negative correlation — high ranks in one tend to accompany low ranks in the other;
- $r_s$ close to $0$: little or no monotonic association.

Spearman's coefficient measures the correlation of the **rank orders**, not the linear relationship of the raw values. Use it when data are ordinal, when the relationship is monotonic but not necessarily linear, or when outliers would distort Pearson's coefficient. Always interpret $r_s$ in context: what does the strength and direction mean for the variables, and how reliable is it given the sample size and data quality? Correlation still does not prove causation.

### Pearson's product moment correlation coefficient (E9b, E9c, Higher tier)

At Higher tier, you must interpret a **given** Pearson's product moment correlation coefficient, $r$, in context. You do not calculate it from raw data in the exam. Like Spearman's coefficient, $r$ ranges from $-1$ to $+1$, and the same strength guidance applies (strong at $\lvert r\rvert\ge0.6$, weak from $0.2$ to below $0.6$, no correlation below $0.2$ in magnitude, per AQA's guidance).

The distinction between the two coefficients is examinable:

- **Spearman's rank correlation coefficient** measures the strength and direction of the **rank-order association** (monotonic relationship). It uses ranks, so it is less affected by outliers and can capture a consistent increasing or decreasing non-linear relationship.
- **Pearson's product moment correlation coefficient** measures the strength and direction of the **linear relationship** between the raw values. It uses all values and is sensitive to outliers and non-linearity.

Both measure association, not causation. A high Pearson's $r$ can be produced by a few extreme points, so always inspect the scatter diagram where possible. A monotonic non-linear relationship (for example, an exponential curve) can have a high Spearman's $r_s$ but a lower Pearson's $r$.

## 3. What the examiner wants

The examiner wants:

- correct plotting and a correctly drawn line of best fit (by eye or through the double mean point);
- accurate calculation and use of the regression equation (Higher);
- a correct Spearman's ranking, tie handling, calculation and interpretation;
- accurate interpretation of correlation coefficients with sign and strength in context;
- recognition that correlation does not imply causation, with reference to plausible other factors;
- correct use of the terms interpolation and extrapolation and an evaluation of reliability.

For "describe the correlation" questions, always give the direction (positive/negative), strength (strong/weak) and context. For "interpret the relationship" questions, add what it means in the real situation and a caution about causation. For prediction questions, state whether the prediction is interpolation or extrapolation and comment on reliability.

## 4. Mark scheme in plain words

- **Plotting marks:** correct axes and scales, points plotted accurately, labels and units.
- **Line of best fit marks:** straight line through the trend, balanced points, passes through the plotted double mean point if required; not joining points.
- **Spearman marks:** correct ranks (mean ranks for ties), correct $d$ and $d^2$, correct $\sum d^2$, substitution, accurate $r_s$ and interpretation.
- **Regression marks:** correct substitution into $y=a+bx$, accurate prediction, interpretation of gradient/intercept, comment on interpolation/extrapolation.
- **Interpretation marks:** state sign and strength in words, explain in context, mention causation/other factors.
- **Evaluation marks:** comment on sample size, outliers, reliability, range of data and whether extrapolation is justified.

## 5. Worked example

**Practice question:** Eight students recorded their weekly revision hours and their test scores:

| Revision hours ($x$) | 1 | 2 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Test score ($y$) | 44 | 48 | 60 | 58 | 69 | 73 | 79 | 90 |

(a) Calculate Spearman's rank correlation coefficient. (b) Interpret your result in context. (4 marks)

**Model answer:** (a) Rank both variables. For revision hours, the two 2s tie for 2nd and 3rd, so both receive rank 2.5:

| $x$ | 1 | 2 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rank $x$ | 1 | 2.5 | 2.5 | 4 | 5 | 6 | 7 | 8 |
| $y$ | 44 | 48 | 60 | 58 | 69 | 73 | 79 | 90 |
| Rank $y$ | 1 | 2 | 4 | 3 | 5 | 6 | 7 | 8 |
| $d$ | 0 | 0.5 | $-1.5$ | 1 | 0 | 0 | 0 | 0 |
| $d^2$ | 0 | 0.25 | 2.25 | 1 | 0 | 0 | 0 | 0 |

$\sum d^2=0.25+2.25+1=3.5$. Then

$$r_s=1-\frac{6\sum d^2}{n(n^2-1)}=1-\frac{6\times3.5}{8(64-1)}=1-\frac{21}{504}=1-0.041667=0.9583\ldots\approx0.958.$$

(b) $r_s=0.958$ is close to $+1$, indicating a **very strong positive correlation** between revision hours and test scores: students who revised more tended to score higher. This is a strong association, but it does not prove that revision causes the higher scores; other factors such as ability, prior knowledge or motivation could affect both. The sample is also small ($n=8$), so the result may not generalise to all students.

**Mark notes:** (a) ranks with tied ranks averaged (1 mark), correct $\sum d^2$ and substitution (1 mark), accurate $r_s$ (1 mark); (b) 1 mark for interpreting strength, direction and causation caution in context. A common error is ranking tied values 2 and 3 instead of 2.5, which changes $\sum d^2$ and $r_s$.

## 6. Exam tips

1. Label the axes with the explanatory variable on $x$ and the response on $y$, and always include units.
2. Do not join scatter points; draw a single line of best fit through the trend.
3. For the double mean point, plot $(\bar{x},\bar{y})$ and make the line pass through it.
4. For Spearman's rank, average tied ranks and keep a table of ranks, $d$ and $d^2$.
5. Interpret correlation with direction, strength and context; always mention that correlation is not causation.
6. State whether a prediction is interpolation or extrapolation, and comment on reliability.
7. Remember Spearman = ranks/monotonic; Pearson = raw values/linear.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Joining the points on a scatter diagram | Draw a line of best fit or leave points unjoined |
| Calling a correlation of $-0.8$ "weak" because it is negative | Strength is the magnitude; $-0.8$ is strong negative |
| Saying "positive correlation proves X causes Y" | Explain other possible factors and that association is not causation |
| Failing to average tied ranks in Spearman | Give tied values the mean of the ranks they occupy |
| Forgetting to square differences or dropping the sign incorrectly | $d$ can be negative, but $d^2$ is always non-negative |
| Extrapolating far beyond the data and treating the prediction as certain | State it is extrapolation and comment on reduced reliability |
| Confusing Spearman and Pearson | Spearman uses ranks; Pearson measures linear association using raw values |
| Using the regression line for $x$ outside the data range without comment | Say it is extrapolation and evaluate reliability |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Explanatory (independent) variable | Variable plotted on the horizontal axis |
| Response (dependent) variable | Outcome variable plotted on the vertical axis |
| Positive correlation | Both variables tend to increase together |
| Negative correlation | One variable tends to decrease as the other increases |
| Zero correlation | No linear association |
| Causation | A change in one variable directly causes a change in the other |
| Association | A statistical relationship between variables |
| Confounding variable | Another variable associated with both that may explain the correlation |
| Interpolation | Prediction within the range of the data |
| Extrapolation | Prediction outside the range of the data |
| Line of best fit | Straight line summarising a linear trend on a scatter diagram |
| Double mean point | The point $(\bar{x},\bar{y})$ through which the line of best fit may be drawn |
| Regression line | Equation $y=a+bx$ used to predict $y$ from $x$ |
| Spearman's rank correlation coefficient | A correlation coefficient based on ranks, given by $r_s=1-\frac{6\sum d^2}{n(n^2-1)}$ |
| Pearson's product moment correlation coefficient | A correlation coefficient measuring linear association using raw values |

## 9. Specification links

This note covers **3.4 Section D: D5** (line of best fit by eye; additional Foundation: through the calculated double mean point; Higher: using the equation of the regression line), **D6** (Higher: applying the Spearman's rank formula, which is given in the question; calculator values permitted), **3.5 Section E: E8a** (vocabulary of correlation: positive, negative, zero, causation, association, interpolation, extrapolation), **E8b** (comparing correlation by inspection: strong/weak using AQA's thresholds), **E8c** (correlation does not necessarily imply causation; Higher: multiple interacting factors), **E9a** (interpreting a given or calculated Spearman's coefficient in context), **E9b** (Higher: interpreting a given Pearson's coefficient in context), and **E9c** (Higher: distinguishing Spearman's rank correlation from Pearson's product moment correlation).
