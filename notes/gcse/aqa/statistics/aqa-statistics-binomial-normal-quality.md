**Specification:** AQA GCSE Statistics 8382 · **Topic:** Binomial and Normal Distributions, Quality Assurance and Standardised Scores

## 1. At a glance

| Topic | Tier | Key facts | Typical exam task |
| --- | --- | --- | --- |
| Experimental vs theoretical differences (E10a) | Higher | Differences may be random variation or bias; larger samples reduce random variation; look for systematic patterns | Comment on whether a difference indicates bias, with reasons |
| Binomial distribution (E10b) | Higher | Fixed number $n$ of trials; two outcomes (success/failure); constant probability $p$; independent trials; symmetry when $p=0.5$; $n\le5$ and notation $X\sim B(n,p)$ not used | Identify a binomial situation and interpret probabilities |
| Normal distribution (E11a, E11b) | Higher | Continuous, symmetric, bell-shaped; mean = median = mode at centre; ~68% within 1 SD; ~95% within 2 SD; values beyond 3 SD very unusual | Interpret a Normal model and percentages |
| Quality assurance (E11c) | Higher | Plot sample means over time against target, warning lines (target ±2 SD of sample means) and action lines (target ±3 SD) | Calculate/interpret control limits and decide what to do |
| Standardised scores (E11d) | Higher | $z=\frac{x-\text{mean}}{\text{SD}}$; mean 0, SD 1; compare scores from different samples | Calculate and compare standardised scores in context |

## 2. What you need to know

### Comparing experimental and theoretical values (E10a, Higher tier)

When an experiment is repeated, the observed (experimental) frequencies rarely match the theoretical expected frequencies exactly. Differences can arise from:

- **Random variation:** chance fluctuations from sample to sample. These tend to be small relative to the total when the number of trials is large.
- **Bias:** a systematic distortion in the design — a biased die, an unfair spinner, non-random sampling, changing conditions, inaccurate measurement or recording errors.

For example, if a fair six-sided die is rolled 60 times, each face is expected 10 times. Getting counts such as 12, 8, 11, 9, 10, 10 is consistent with random variation. Getting 25 sixes in 60 rolls is a large discrepancy that suggests the die or the rolling/recording process may be biased. Formal tests of significance are **not required**; comment on the size of the discrepancy, the number of trials, whether the pattern is consistent across repeated experiments, and possible sources of bias.

A larger sample makes random variation relatively smaller, so a real bias is easier to detect. However, a large sample does not remove bias: a biased method gives a precise but wrong result. Conversely, a difference in a small sample may simply be chance, so do not over-interpret it.

### The binomial distribution (E10b, Higher tier)

A **binomial distribution** models the number of "successes" in a fixed number of independent trials, where each trial has two possible outcomes (success or failure) and the probability of success is constant.

The conditions are:

1. a **fixed number of trials**, $n$;
2. **two outcomes** for each trial (usually called success and failure);
3. a **constant probability of success**, $p$, on every trial;
4. **independent trials** (the outcome of one does not affect another).

Examples that can be modelled as binomial:

- the number of heads in 5 tosses of a fair coin ($n=5$, $p=0.5$);
- the number of defective items in a sample of 4 from a production line with a constant defect rate;
- the number of sixes when a fair die is rolled 3 times ($n=3$, $p=1/6$);
- the number of customers who buy a product out of 5 independent customers, each with the same probability of buying.

AQA states that the word "binomial" will be used in assessments, that the notation $X\sim B(n,p)$ will **not** be used, and that $n$ will be no greater than 5. You need to **know and interpret the characteristics** of a binomial distribution, not derive the general formula. In particular:

- The **symmetry** of binomial probabilities when $p=0.5$: the probability of 0 successes equals the probability of $n$ successes, 1 success equals $n-1$ successes, and so on. For example, with 5 trials and $p=0.5$, $P(0)=P(5)$ and $P(1)=P(4)$. Use this symmetry to find probabilities without unnecessary calculation.
- If the probability of success is not 0.5, the distribution is not symmetric; outcomes with more successes become more or less likely depending on whether $p\gt 0.5$ or $p\lt 0.5$.
- Probabilities of all possible outcomes add to 1, so $P(\text{not }k\text{ successes})=1-P(k\text{ successes})$.
- The distribution describes a **model**. Check whether the conditions are realistic: if the probability changes between trials (for example, sampling without replacement from a small group) or trials are not independent, a binomial model may not be appropriate.

Where a question gives a binomial probability distribution, a tree diagram or an expansion for up to 5 trials, use it to read probabilities and use symmetry. AQA does not require the general binomial coefficient formula in this specification, but understanding Pascal's triangle or the expansion $(p+q)^n$ can help you make sense of probabilities when $n\le5$.

### The Normal distribution (E11a, E11b, Higher tier)

The **Normal distribution** is a continuous probability distribution with these characteristics:

- it is **symmetric** and **bell-shaped**;
- the **mean, median and mode** are equal and located at the centre;
- the curve approaches the horizontal axis at both ends but never touches it (asymptotically);
- the spread is controlled by the standard deviation: a larger standard deviation gives a wider, flatter bell;
- the total area under the curve is 1 (or 100%).

Many real measurements are approximately Normally distributed, such as heights of adults, measurement errors, masses of manufactured items and many test scores. The Normal model is a theoretical ideal; real data may only approximately follow it.

AQA requires you to know the key percentage results (E11b):

- approximately **68%** of values lie within **one standard deviation** of the mean: $\mu\pm\sigma$;
- approximately **95%** lie within **two standard deviations**: $\mu\pm2\sigma$;
- values more than **three standard deviations** from the mean ($\mu\pm3\sigma$) are **very unusual** (approximately 99.7% lie within three standard deviations, so about 0.3% lie outside).

For example, if adult male heights have mean 175 cm and standard deviation 7 cm (approximately Normal), then about 68% of men have heights between 168 cm and 182 cm, about 95% between 161 cm and 189 cm, and heights below 154 cm or above 196 cm (3 SD from the mean) are very unusual. AQA notes that, other than these results, **no calculations for values or normal probabilities are expected** — you will not need to use Normal tables or calculate $z$-probabilities. Use the 68–95–99.7 guide to interpret contexts and to compare a value's position relative to the mean.

### Quality assurance and control charts (E11c, Higher tier)

**Quality assurance** checks that a production process continues to meet a target (for example, the mass of a chocolate bar, the volume of a bottle or the length of a component). Testing every item is often impossible, too slow, too expensive or destructive, so regular **samples** are taken and a sample statistic (usually the **sample mean**) is plotted over time on a **control chart**.

A control chart has:

- a **target line** at the target or expected value (the mean when the process is working properly);
- **warning lines** at the target $\pm2$ standard deviations of the **sample means**;
- **action lines** at the target $\pm3$ standard deviations of the **sample means**.

The relevant standard deviation is the standard deviation of the **sample means** (the variability of the sample mean from sample to sample), not the standard deviation of individual items. In control-chart questions, this value will be given or can be obtained from the data/context; AQA's E13b concept that sample means are less spread out than individual values is the reason the lines are narrower than individual-value limits. Do not simply use the standard deviation of individual items unless the question instructs you to.

**Decision rules:**

- **Between the warning lines:** the process is consistent with normal variation; continue routine sampling.
- **Beyond a warning line but inside the corresponding action line:** there may be a problem, but it could be random variation. Take another sample **immediately** to check.
- **Beyond an action line:** the sample mean is very unusual if the process is working properly; **stop the process**, investigate and reset/adjust the machinery.
- Also look for a **run** or trend of several sample means drifting in the same direction even if all are inside the warning lines: this can indicate a developing problem.

The warning and action lines are **not equally spaced**: the gap from the target to a warning line is 2 SD, while the gap from a warning line to an action line is 1 SD. Draw them to the correct scale and label them.

**Worked limits:** if the target mean is 500 g and the standard deviation of sample means is 1.5 g:

- warning limits: $500\pm2(1.5)=497$ g and 503 g;
- action limits: $500\pm3(1.5)=495.5$ g and 504.5 g.

A sample mean of 503.6 g lies between the upper warning line and upper action line, so take another sample immediately. A sample mean of 505 g lies above the upper action line, so stop the process and investigate.

**Evaluating quality assurance:** sampling is cheaper and quicker than checking every item and is essential for destructive testing, but it carries sampling risk: a sample may not reveal a problem, or a sample mean outside the warning lines may be a false alarm due to natural variation (about 1 in 20 sample means falls outside 2 SD by chance when the process is working properly). Increasing sample size or frequency improves reliability but costs more. The chart does not remove the need to investigate the cause of out-of-control points.

### Standardised scores (E11d, Higher tier)

A **standardised score** (or $z$-score) states how many standard deviations a value lies above or below the mean. The formula will be given in the question:

$$\text{standardised score}=\frac{x-\text{mean}}{\text{standard deviation}}.$$

For example, if a test has mean 60 and standard deviation 10, a score of 75 gives $z=(75-60)/10=1.5$: the score is 1.5 standard deviations above the mean. A score of 50 gives $z=(50-60)/10=-1.0$: one standard deviation below the mean.

Properties:

- Standardised scores have **no units** (the units of $x$, mean and SD cancel).
- The mean of standardised scores is 0; a score of 0 means the value equals the mean.
- Positive scores are above the mean; negative scores are below the mean.
- The magnitude tells you how many standard deviations from the mean: larger magnitude = further from the mean.
- Standardising lets you compare values from two samples with different means and spreads. For example, Student A scores 68 in a test with mean 60 and SD 8: $z_A=1.0$. Student B scores 54 in a test with mean 48 and SD 5: $z_B=1.2$. Although A's raw score is higher, B's score is further above the mean of their group relative to the group's variability, so B performed better relative to their group.
- If the distribution is approximately Normal, you can use the 68/95/99.7 guide to interpret standardised scores (about 68% of values have $z$ between $-1$ and 1; about 95% between $-2$ and 2; values beyond $\pm3$ are very unusual). Do not assume a distribution is Normal without justification.

Standardised scores do not turn a test into a percentage or a grade; they describe relative position in the group.

## 3. What the examiner wants

The examiner wants:

- correct identification of binomial conditions and use of symmetry;
- accurate interpretation of the Normal distribution's shape and the 68/95/99.7 facts in context, without unnecessary calculations;
- correct calculation of quality-assurance warning and action limits using the SD of sample means;
- clear decisions and justified actions when a sample mean lies in each region of a control chart;
- accurate standardised-score calculation and comparison, with interpretation in context;
- recognition that differences between observed and expected values may be random variation or bias.

For Higher-tier questions, label working clearly and state units (grams, cm, marks) except for standardised scores, which are dimensionless. For "explain" questions, link the statistical idea to the production or measurement context.

## 4. Mark scheme in plain words

- **Binomial marks:** identify fixed $n$, two outcomes, constant $p$, independent trials; use symmetry correctly; interpret the distribution's shape; explain why a model does or does not fit.
- **Experimental vs theoretical marks:** calculate/compare observed and expected; explain random variation versus bias; comment on sample size and consistency.
- **Normal marks:** state symmetric/bell-shaped; mean = median = mode; use 68%/95%/3 SD facts with correct interval endpoints; interpret "unusual" in context.
- **Quality assurance marks:** calculate warning limits as target ±2 SD of sample means and action limits as target ±3 SD; state the correct action for a value inside warning, between warning and action, or beyond action; explain why sampling rather than testing every item is used.
- **Standardised score marks:** correct substitution; accurate value with sign; compare two standardised scores; interpret relative performance.
- **Evaluation marks:** comment on limitations, false alarms, sample size, assumptions (e.g., approximate Normality, independence in binomial models).

## 5. Worked example

**Practice question:** (a) A machine fills bags with a target mean mass of 500 g. The standard deviation of the sample means is 1.5 g. Calculate the warning and action limits, and state what should be done if a sample mean is 503.6 g, and if it is 505 g. (b) A bagging process produces bags whose masses are approximately Normally distributed with mean 500 g and standard deviation 4 g. State the approximate percentage of bags with masses between 492 g and 508 g. Would a bag of 514 g be unusual? Explain. (c) Two students take different tests. Student A scores 68 where the mean is 60 and SD is 8. Student B scores 54 where the mean is 48 and SD is 5. Calculate both standardised scores and compare their relative performance. (7 marks)

**Model answer:** (a) Warning limits $=500\pm2(1.5)$: **497 g** and **503 g**. Action limits $=500\pm3(1.5)$: **495.5 g** and **504.5 g**. A sample mean of 503.6 g is above the upper warning line (503 g) but below the upper action line (504.5 g), so the process should not yet be stopped; **take another sample immediately** to check whether there is a real problem. A sample mean of 505 g is above the upper action line (504.5 g), so **stop the process, investigate and reset** the machine. (b) 492 g and 508 g are each 2 standard deviations from the mean ($500\pm2\times4$), so approximately **95%** of bags have masses between them. A bag of 514 g is $514-500=14$ g, which is $14/4=3.5$ standard deviations above the mean; values more than 3 SD from the mean are very unusual, so 514 g would be **very unusual** and should be checked. (c) $z_A=\frac{68-60}{8}=1.0$; $z_B=\frac{54-48}{5}=1.2$. Both students performed above their group means, but Student B's score is 1.2 standard deviations above the mean compared with Student A's 1.0, so B performed slightly better relative to their group. Raw scores cannot be compared fairly because the tests have different means and spreads.

**Mark notes:** (a) 2 marks for limits, 2 marks for correct actions with reasoning; (b) 1 mark for 95% and 1 mark for 3.5 SD/very unusual; (c) 1 mark for both $z$-scores and comparison in context. For standardised scores, keep the sign and do not add units.

## 6. Exam tips

1. For binomial models, check all four conditions: fixed trials, two outcomes, constant probability, independence.
2. Use symmetry for $p=0.5$: $P(k)=P(n-k)$.
3. Learn the Normal facts: 68% within 1 SD, 95% within 2 SD, beyond 3 SD very unusual.
4. For quality assurance, use the SD of sample means and remember warning = 2 SD, action = 3 SD; they are not equally spaced.
5. State the action for each region: continue / take another sample immediately / stop and reset.
6. For standardised scores, interpret the sign and magnitude, and compare relative performance rather than raw scores.
7. Remember AQA's note that no Normal probability calculations are expected beyond E11b; do not overcomplicate with $z$-tables.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Treating every 3-trial experiment as binomial without checking constant $p$ and independence | Check all four conditions; without replacement from a small group may not be binomial |
| Using $P(k)=P(n-k)$ when $p\ne0.5$ | Symmetry holds for $p=0.5$ (and the distribution is symmetric about $np$ in general, but AQA's basic symmetry use is $p=0.5$) |
| Drawing warning and action lines equally spaced | Warning is 2 SD from target; action is 3 SD (gap of 1 SD between them) |
| Using the standard deviation of individual items as the SD of sample means | Use the SD of sample means given/appropriate to the chart |
| Confusing a warning as an instruction to stop | Between warning and action: take another sample immediately; beyond action: stop/reset |
| Treating a standardised score as a percentage or grade | It is the number of standard deviations from the mean |
| Assuming all data are Normally distributed | The Normal model is an approximation; check context/justification |
| Saying a difference proves bias | Consider random variation and sample size; look for consistency and systematic patterns |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Binomial distribution | Distribution of the number of successes in $n$ independent trials with two outcomes and constant probability $p$ |
| Trial | One repeat of an experiment or observation |
| Success | The outcome being counted in a binomial model |
| Normal distribution | A continuous, symmetric, bell-shaped distribution described by its mean and standard deviation |
| Standard deviation (of sample means) | A measure of how much the mean of a sample varies from sample to sample |
| Quality assurance | Sampling and checking a process to ensure products meet a target |
| Control chart | A graph of a sample statistic over time with target, warning and action lines |
| Warning line | Line at target ±2 SD of sample means; a point beyond it prompts another sample immediately |
| Action line | Line at target ±3 SD of sample means; a point beyond it prompts stopping and investigating the process |
| Standardised score ($z$-score) | $\frac{x-\text{mean}}{\text{SD}}$; the number of standard deviations a value lies from the mean |
| Random variation | Natural chance fluctuation between samples or trials |
| Bias | A systematic distortion that pushes results away from the truth |

## 9. Specification links

This note covers **3.5 Section E, Higher tier only: E10a** (commenting on differences between experimental and theoretical values in terms of possible bias; formal tests of significance not required), **E10b** (knowing and interpreting the characteristics of a binomial distribution, including fixed number of trials, constant probability of success, symmetry where appropriate; $n\le5$; notation $X\sim B(n,p)$ not used), **E11a** (characteristics of a Normal distribution), **E11b** (68% within 1 SD, 95% within 2 SD, values beyond 3 SD very unusual; no other Normal calculations expected), **E11c** (using action and warning lines in quality assurance sampling applications), and **E11d** (using calculated or given means and standard deviations to standardise and interpret data from two comparable samples; formulae given in the question). It links to **E13b** (sample means are more closely distributed than individual values) and **Appendix 1** (standard deviation).
