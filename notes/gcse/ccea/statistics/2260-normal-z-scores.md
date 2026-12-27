**Specification:** CCEA GCSE Statistics 2260 · **Topic:** Normal Distribution and Standardised Scores

## 1. At a glance

| Idea | What you need to know | What it lets you do |
| --- | --- | --- |
| Normal distribution model | Symmetric bell-shaped curve, single peak; mean = median = mode | Model many naturally occurring measurements such as heights, weights or measurement errors |
| Histogram link | A histogram of approximately normal data is bell-shaped and roughly symmetric around the mean | Recognise when a normal model is reasonable; the histogram need not be perfectly symmetric |
| 68–95–99.7 guide | About 68% of values lie within 1 standard deviation of the mean; about 95% within 2; values more than 3 standard deviations away are very unusual | Estimate percentages and probabilities without tables |
| Standardised score (z-score) | $z=\dfrac{x-\text{mean}}{\text{standard deviation}}$ | Say how many standard deviations a value lies above or below the mean |
| Comparing scores | Compare z-scores from different distributions | Decide which result is better or more unusual relative to its own group |
| Normal outliers | Values outside $\text{mean}\pm3\times\text{standard deviation}$ are very unusual and are treated as outliers | Apply the outlier rule when data are approximately normal |
| Tables | $N(0,1)$ tables are **not required** by CCEA | Use the 68–95 rule and the standardised score only |

The normal distribution is a **model**. Real data rarely follow it perfectly, so treat percentages and conclusions as approximations and say so.

## 2. What you need to know

### The normal distribution as a model

A normal distribution is a continuous probability model whose graph is a **bell-shaped curve**. It is symmetric about the centre, has one peak at the mean, and its tails get closer and closer to the horizontal axis without touching it. For a normal distribution:

$$\text{mean}=\text{median}=\text{mode}.$$

The curve is described by its mean and its standard deviation. The mean fixes the centre; the standard deviation fixes the spread. A small standard deviation gives a tall, narrow bell; a large standard deviation gives a wider, flatter bell.

Many naturally occurring measurements are approximately normally distributed, for example adult heights, weights of packaged goods, errors in repeated measurements and scores on some large tests. CCEA asks you to recognise the shape of a normal distribution and relate it to a histogram. A histogram of such data has a single peak near the middle and roughly matching left and right sides. The teacher guidance notes that a histogram does **not** need to be perfectly symmetrical for a normal model to apply, so do not reject the model just because a sample is slightly uneven. On the other hand, a histogram with two clear peaks, a long tail on one side only, or extreme outliers does not suggest a normal model.

### The 68–95–99.7 guide

For a normal distribution, CCEA expects you to know that:

- approximately **68%** of the data (just over two thirds) lie within **one standard deviation** of the mean;
- approximately **95%** of the data lie within **two standard deviations** of the mean;
- values more than **three standard deviations** from the mean are **very unusual**.

The remainder outside one standard deviation is about $100\%-68\%=32\%$. By symmetry, about $16\%$ lies more than one standard deviation above the mean and about $16\%$ lies more than one standard deviation below it. Similarly, about $5\%$ lies outside two standard deviations, so about $2.5\%$ lies more than two standard deviations above the mean. Almost all values (about $99.7\%$) lie within three standard deviations, so only about $0.3\%$ lie beyond three standard deviations in total.

Use these figures to estimate percentages and probabilities. For a normal distribution with mean $60$ and standard deviation $5$:

- About 68% of values lie between $60-5=55$ and $60+5=65$.
- About 95% of values lie between $60-2(5)=50$ and $60+2(5)=70$.
- About $16\%$ of values are above $65$, because the upper half above the mean contains 50% and the band from the mean to one standard deviation contains about 34% (half of 68%).
- About $2.5\%$ of values are above $70$.

When a question asks for a probability or percentage from a normal model, sketch a bell curve, mark the mean and the relevant boundaries, shade the required region and use the 68–95 guide. State that the answer is approximate. This is why the normal model is useful for probability: the percentage of values in a region is the probability that a randomly chosen value falls there.

### Standardised scores (z-scores)

A **standardised score**, or **z-score**, measures how far a value is from the mean in units of standard deviation:

$$z=\frac{x-\text{mean}}{\text{standard deviation}}.$$

For a sample, use the sample mean and standard deviation. For grouped data, use the estimated mean and standard deviation from the grouped frequency table, and remember that the result is an estimate. Standard deviation is never negative.

Interpret a z-score as follows:

- $z=0$: the value equals the mean.
- $z=+2$: the value is 2 standard deviations **above** the mean.
- $z=-1.5$: the value is 1.5 standard deviations **below** the mean.
- A larger positive z-score is further above the mean; a more negative z-score is further below the mean.
- A z-score greater than $+3$ or less than $-3$ is very unusual for a normal distribution. Such a value is classed as an **outlier** under the rule "outside $\text{mean}\pm3\times\text{standard deviation}$".

Worked mini-example: a test has mean 64 and standard deviation 8. A student scores 76:

$$z=\frac{76-64}{8}=\frac{12}{8}=1.5.$$

The student scored 1.5 standard deviations above the mean, which is a good result but not unusually extreme. A score of 88 would give $z=\frac{24}{8}=3$, exactly 3 standard deviations above the mean; a score above 88 would be very unusual.

### Using z-scores to compare

Standardised scores let you compare values from **different distributions** with different means, units or standard deviations. Raw scores cannot be compared fairly across different tests because the tests may have different difficulty and spread. The z-score puts each value on a common scale: "number of standard deviations from the mean".

For example, Amy scores 72 in English (mean 60, standard deviation 8) and 85 in Maths (mean 70, standard deviation 10):

$$z_{\text{English}}=\frac{72-60}{8}=1.5,\qquad z_{\text{Maths}}=\frac{85-70}{10}=1.5.$$

Her performance is equally strong relative to each group. If instead her Maths z-score were $2.1$, she performed better relative to the Maths group than relative to the English group, even if the raw marks look similar.

Standardised scores also identify which of two values is more unusual. A z-score of $2.5$ is further from the mean than a z-score of $1.8$, so the value with $z=2.5$ is more unusual relative to its own distribution. **Standardised scores do not prove a distribution is normal.** They describe relative position for any distribution, but the "very unusual beyond 3 standard deviations" and 68–95 percentage statements are based on a normal model and should be applied only when a normal model is reasonable. CCEA does not require tables of the standard normal distribution ($N(0,1)$).

### Outliers and the normal model

The teacher guidance says knowledge of the 68–95–99.7 facts forms the basis for identifying outliers in normally distributed data. The outlier rule is:

$$\text{outlier if }x<\text{mean}-3s \quad\text{or}\quad x>\text{mean}+3s,$$

where $s$ is the standard deviation. The alternative rule using quartiles is $x\lt \text{LQ}-1.5\,\text{IQR}$ or $x\gt \text{UQ}+1.5\,\text{IQR}$. Outlier rules are not given on the question paper, so learn them. When you find an outlier, state its value, say which rule was used and consider whether it is a data-entry error or a genuine unusual value before deciding whether to exclude it.

## 3. What the examiner wants

- **AO1 (55% overall):** know that the normal curve is symmetric and bell-shaped with mean = median = mode; recall the 68–95 guide and the z-score formula; calculate z-scores accurately.
- **AO2 (25% overall):** interpret z-scores and normal percentages in context: "Her z-score of 1.5 means she scored 1.5 standard deviations above the mean, so she performed well relative to her group."
- **AO3 (20% overall):** judge whether a normal model is appropriate from a histogram or description; comment on limitations, such as a small or skewed sample, and avoid claiming exact probabilities from the guide. In Unit 2, evaluate conclusions based on the pre-release data.

## 4. Mark scheme in plain words

- **Calculations:** method marks for writing $z=\frac{x-\text{mean}}{\text{SD}}$ and substituting correctly; accuracy marks for the z-score, usually to 2 decimal places or 3 significant figures. Give the sign: $-1.25$ is different from $1.25$.
- **Interpretation:** you need the direction and the size, in context. "Z = 1.5, so it is above the mean" earns less than "the value is 1.5 standard deviations above the mean, so it is relatively high but not unusual."
- **Percentages from the normal model:** look for the standard deviation bands. For example, between $\text{mean}-2s$ and $\text{mean}+2s$ is about 95%; above $\text{mean}+2s$ is about 2.5%; between $\text{mean}$ and $\text{mean}+s$ is about 34%. Word your answer as an approximation. If the question asks for a probability, give a value between 0 and 1, or a percentage between 0% and 100%.
- **Comparison:** compare z-scores, not raw scores, when the distributions differ. Say which is higher or more unusual relative to its own distribution and why.
- **Evaluation:** mention whether the data are approximately normal (check the histogram description or shape), sample size and the fact that the 68–95 figures are approximate.

## 5. Worked example

**Practice question:** The heights of a large group of adult women are approximately normally distributed with mean 165 cm and standard deviation 8 cm. (a) Calculate the z-score for a woman of height 181 cm. (b) Use the normal model to estimate the percentage of women with heights between 149 cm and 181 cm. (c) Estimate the percentage of women taller than 181 cm. (d) A machine fills bags with a mean weight of 400 g and standard deviation 20 g. A bag weighs 430 g. Calculate its z-score and decide whether the height of 181 cm or the bag weight of 430 g is more unusual relative to its own distribution. (e) Would you expect a woman of height 190 cm to be very unusual? Explain. (8 marks)

**Model answer:**

(a) $z=\dfrac{181-165}{8}=\dfrac{16}{8}=2.0$. The height is 2 standard deviations above the mean. **(2 marks)**

(b) 149 cm is $165-16$, i.e. 2 standard deviations below the mean; 181 cm is 2 standard deviations above. About **95%** of women have heights between these values. **(1 mark)**

(c) About 95% lie within 2 standard deviations, so about 5% lie outside. By symmetry, half of these (about **2.5%**) are taller than 181 cm. **(1 mark)**

(d) $z=\dfrac{430-400}{20}=\dfrac{30}{20}=1.5$. The bag weight is 1.5 standard deviations above its mean. Since $|2.0|\gt |1.5|$, the height of 181 cm is further from its mean in standard-deviation units, so the height is more unusual relative to its own distribution. **(2 marks: z-score; comparison in context)**

(e) $z=\dfrac{190-165}{8}=\dfrac{25}{8}=3.125$. This is more than 3 standard deviations above the mean. In a normal model, values beyond 3 standard deviations are very unusual (only about 0.15% in the upper tail), so a height of 190 cm would be very unusual and worth checking as a possible outlier. **(2 marks: z-score; conclusion linked to 3 SD rule)**

**Why it earns marks:** The working shows the formula, the z-scores are interpreted in words, and part (e) connects the calculation to the "more than three standard deviations is very unusual" rule. The comparison in (d) uses absolute z-scores rather than raw units.

## 6. Exam tips

1. Write the z-score formula and substitute carefully; the mean is subtracted before dividing.
2. Keep the sign of a z-score. A negative z-score means below the mean; it is not "bad" by itself.
3. Sketch the normal curve before answering a percentage question. Mark the mean and the $\pm1s$, $\pm2s$, $\pm3s$ positions so you can see which region is wanted.
4. Remember that the 68–95 guide is approximate; use words such as "about" or "approximately" unless the question treats it as a model calculation.
5. Compare z-scores, not raw scores, when means or standard deviations differ.
6. If a z-score is exactly 3, the value is 3 standard deviations from the mean; the "very unusual" rule is for values more than 3 standard deviations away. If $z=3.2$, it is very unusual under the normal model.
7. Link the normal outlier rule to the IQR rule: both are used to identify outliers, but choose the one appropriate to the data and the question.
8. Do not use $N(0,1)$ tables; they are not required. Use the percentages from the 68–95 guide and symmetry.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Dividing by the mean instead of the standard deviation | $z=(x-\text{mean})/\text{standard deviation}$ |
| Forgetting the sign of a z-score | A value below the mean has a negative z-score |
| Thinking a z-score of 0 is impossible | $z=0$ means the value equals the mean |
| Saying 95% lies within one standard deviation | About 68% lies within 1 SD; about 95% lies within 2 SD |
| Giving 5% above 2 SD instead of 2.5% | The 5% outside 2 SD is split equally between both tails |
| Treating normal percentages as exact for any data set | They are approximate, and only valid if a normal model is reasonable |
| Comparing raw scores from different distributions | Convert both to z-scores before comparing |
| Claiming a score is "very unusual" because z=2 | Values beyond 3 SD are very unusual; z=2 is unusual but not beyond the 3 SD guide |
| Using the normal outlier rule without checking that the data are approximately normal | The $3s$ rule is based on a normal model; the IQR rule works more generally |
| Forgetting to square or take the square root in SD calculations when using grouped data | Use the formula or calculator carefully and keep full accuracy until the end |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Normal distribution | Symmetric, bell-shaped continuous model with mean = median = mode |
| Bell-shaped curve | Graph of a normal distribution, peaking at the mean with symmetric tails |
| Standard deviation | Measure of spread around the mean, in the same units as the data |
| 68–95–99.7 guide | Approximate percentages of normal data within 1, 2 and 3 standard deviations of the mean |
| Standardised score (z-score) | $(x-\text{mean})/\text{standard deviation}$; number of standard deviations from the mean |
| Standardised comparison | Comparing z-scores from different distributions to judge relative performance |
| Normal outlier | Value below mean $- 3\times$ SD or above mean $+ 3\times$ SD |
| Model | A simplified mathematical description used to represent real data |
| Symmetry | The left and right halves of the distribution mirror each other about the mean |
| Probability | Proportion of a population in a region; under a normal model, the percentage in a region gives the probability |
| Sample mean | Mean of a sample, used as an estimate of the population mean |
| Sample standard deviation | Standard deviation of a sample, used as an estimate of the population spread |

## 9. Specification links

This note covers CCEA GCSE Statistics 2260 Section 3 strand **The normal distribution as a model**, including recognising the normal distribution as a model for naturally occurring phenomena; relating its shape to a histogram; knowing that values more than 3 standard deviations from the mean are very unusual, that approximately 95% lie within 2 standard deviations and approximately 68% within 1 standard deviation; calculating standardised scores (z-scores) and using them to interpret data and make comparisons; and applying the normal model to probability. It also links to the outlier rule outside mean $\pm3$ standard deviations in the **Problems with data** strand and to teacher guidance Part 2 (The normal distribution as a model), which states that $N(0,1)$ tables are not required and that histograms need not be perfectly symmetrical for a normal model to apply.
