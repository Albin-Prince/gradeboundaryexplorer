**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Estimation and Capture–Recapture

## 1. At a glance

| Idea | What you need to know | Tier |
| --- | --- | --- |
| Estimate population mean | Use the sample mean, $\bar{x}$, as the estimate of the population mean | Both |
| Estimate population proportion | Use the sample proportion, $\hat{p}=\frac{\text{number in category}}{\text{sample size}}$ | Both |
| Estimate population median split | About half the population is estimated to be above the sample median and half below | Both guidance |
| Total from a sample | Estimated total = sample mean × population size (or sample proportion × population size) | Both |
| Assumptions | The sample must be representative and randomly selected; sample size must be large enough; no bias | Both |
| Sample size and reliability | Larger samples generally give more reliable estimates and reduce the effect of random variation; replication checks consistency | Both |
| Petersen capture–recapture | Estimate population size from two samples: $N=\frac{\text{sample 1 size}\times\text{sample 2 size}}{\text{number marked in sample 2}}$ | Higher — formula must be learned |

This note covers **2h Estimation (2h.01–2h.03)**: estimating population characteristics from sample statistics, sample size and reliability/replication, and (Higher tier) the Petersen capture–recapture formula.

## 2. What you need to know

### Estimating population characteristics from samples

A sample is often used to estimate a characteristic of the whole population. The basic estimates are:

- **Population mean:** estimated by the **sample mean** $\bar{x}$.
- **Population proportion:** estimated by the **sample proportion**, $\frac{\text{number with the characteristic}}{\text{sample size}}$.
- **Population total:** estimated by $\text{sample mean}\times\text{population size}$, or $\text{sample proportion}\times\text{population size}$.
- **Median split:** the sample median estimates the value such that approximately half the population lies above it and half below it.

For example, if a random sample of 50 students has a mean daily travel time of 28 minutes, the estimated mean for the whole school is 28 minutes. If 18 of a random sample of 120 shoppers say they shop online weekly, the estimated proportion of all shoppers is $18/120=0.15$, or 15%; for 8,000 shoppers the estimated number is $0.15\times8000=1,200$.

These estimates are only as good as the sample. The key assumptions are:

1. The sample is **representative** of the population (ideally a random or stratified random sample from a complete sample frame).
2. The sample is **large enough** to reduce the effect of random variation.
3. There is **no serious bias** (no non-response bias, leading questions or missing groups).
4. The population has not changed in a relevant way between sampling and using the estimate.

If these assumptions are questionable, say so: the estimate may be biased or unreliable, even if the arithmetic is correct.

### Reliability, replication and sample size

**Sample size** has an important effect on reliability. In general, larger samples give **more reliable estimates** because random variation has less influence and the sample is more likely to reflect the population. A small sample may happen to contain unusual values, so its mean or proportion may be far from the population value. However, a large sample does not fix bias: a large opportunity sample can still be systematically unrepresentative.

**Replication** means repeating the measurement, sample or investigation. If repeated samples give similar estimates, the result is more reliable; if they vary widely, the estimate is uncertain. Replication can also reduce the effect of a single unusual measurement or error. In practice, a larger sample is not the same as replication — taking one very large sample reduces random sampling variation, whereas repeating the study checks whether the findings are consistent — but both support reliability.

At Higher tier, apply these ideas when comparing samples or judging the precision of an estimate. For example, a mean from a sample of 20 is less reliable than a mean from a sample of 200, and a sample mean from a voluntary online poll may be unreliable regardless of size because of self-selection bias.

### Petersen capture–recapture (Higher tier)

The **Petersen capture–recapture** method estimates the size of a closed population (usually animals) from two samples:

1. Capture a first sample of size $n_1$, mark them, and release them back into the population.
2. After mixing, capture a second sample of size $n_2$ and count how many are marked, $m$.
3. Estimate the population size $N$ by assuming the proportion marked in the second sample equals the proportion marked in the whole population:

$$
\frac{m}{n_2}=\frac{n_1}{N}
\quad\Rightarrow\quad
N=\frac{n_1\times n_2}{m}.
$$

This formula is **not given** at Higher tier; learn it. $N$ is an **estimate**, so round sensibly (usually to the nearest whole number or appropriate unit). For example, if 40 fish are caught, marked and released, and a second sample of 60 fish contains 8 marked fish, the estimate is

$$
N=\frac{40\times60}{8}=300\text{ fish}.
$$

### Assumptions and limitations of capture–recapture

The estimate is only valid if the model assumptions are reasonable:

- The population is **closed** (no births, deaths, migration or movement into/out of the study area between samples).
- Every individual has the **same chance of being caught** in each sample (not trap-shy or trap-happy; not avoiding traps because of age, sex or behaviour).
- **Marking does not affect** survival or the chance of recapture, and marks are not lost or overlooked.
- The marked individuals **mix randomly** with the unmarked population before the second sample.
- The second sample is taken after enough time for mixing, but not so long that the population changes.
- The samples are large enough for the proportion to be reasonably stable; small samples give very uncertain estimates (if $m=0$, the formula fails).

When asked to evaluate the estimate, name the assumption most likely to be violated in context — for example, if animals learn to avoid traps after being caught, $m$ will be too small and $N$ will be **overestimated**. If marks fall off or are missed, $m$ is too small and $N$ is overestimated. If the population is not closed (animals leave or die), the estimate may be biased in either direction. State that the result is an estimate, not an exact count, and suggest improvements such as using a more representative sampling method or repeating the procedure.

## 3. What the examiner wants

- Correct use of the sample mean or sample proportion to estimate the population value, with units and sensible rounding.
- Scaling an estimate to a population total where appropriate.
- Recognition that estimates are based on assumptions about representativeness and sample size.
- Correct substitution into the Petersen formula (Higher), with clear working and a rounded whole-number answer where appropriate.
- Evaluation of capture–recapture assumptions in the context of the animal or population in the question.

## 4. Mark scheme in plain words

- **Estimation marks:** use the sample statistic and, if asked for a total or group frequency, multiply by the population size. Do not just repeat the sample count.
- **Explanation marks:** say why a larger or random sample gives a more reliable estimate, and connect bias to the specific method.
- **Capture–recapture marks:** identify $n_1$, $n_2$ and $m$; substitute correctly; calculate; round; state the units. Evaluation marks require a named assumption and its effect on the estimate.

## 5. Worked example

**Practice question:** A council wants to estimate how many households in a town recycle food waste. A random sample of 300 households finds that 216 recycle food waste.

(a) Estimate the proportion of all households in the town that recycle food waste, and estimate the number among the town's 5,000 households. (2 marks)

(b) Give one reason why the estimate might not be reliable even though the sample is random. (1 mark)

(c) Higher tier: an ecologist captures 40 snails, marks them and releases them. Later, a second sample of 60 snails contains 8 marked snails. Estimate the snail population size and give one assumption that could be violated, stating the effect on the estimate. (3 marks)

**Model answer:**

(a) Sample proportion $=216/300=0.72$, so the estimated proportion is **72%**. Estimated number $=0.72\times5000=3600$ households.

(b) The sample of 300 may not be representative because some households in the sample may not respond or may answer inaccurately about their recycling; non-response or socially desirable answers could bias the estimate. Also, the sample proportion is an estimate, so another random sample might give a different value; a larger sample would be more reliable.

(c) Using $N=\frac{n_1 n_2}{m}=\frac{40\times60}{8}=300$, the estimated population is **300 snails**. One assumption is that marks do not affect the chance of recapture and are not lost. If marked snails are more easily spotted or avoided by the collector, or if marks fall off, the number $m$ of marked snails in the second sample will not equal $8$ as expected; for example, if marks fall off and are missed, $m$ is too small, so the estimate $n_1 n_2/m$ is **too large** (overestimated). The population must also be closed with no births, deaths or migration between samples.

**Why it earns marks:** Part (a) converts the sample proportion to a population total with working. Part (b) gives a specific reliability issue. Part (c) substitutes into the Petersen formula, rounds appropriately, names an assumption and links its violation to the direction of bias.

## 6. Exam tips

1. Remember that a sample proportion estimates the population proportion; multiply by the population size only when asked for a number or total.
2. Express proportions as decimals or percentages clearly; if asked for a percentage, multiply by 100.
3. Link reliability to sample size **and** representativeness; a large biased sample is still biased.
4. Learn the Petersen formula: $N=\frac{n_1\times n_2}{m}$. Label which value is which before substituting.
5. Round a capture–recapture estimate sensibly — usually to the nearest whole animal — and state it is an estimate.
6. For evaluation, name a specific assumption and say whether the estimate is too high or too low if it fails.
7. Remember capture–recapture (2h.02) is Higher tier only; Foundation covers 2h.01 and 2h.03.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Giving the sample count as the population estimate | Use the sample mean or proportion, then scale if needed |
| Forgetting to multiply by the population size when asked for a total | Total estimate = sample mean (or proportion) × population size |
| Using the marked count $m$ instead of $n_1$, $n_2$ returns confused | Label first sample $n_1$, second sample $n_2$, marked in second $m$ |
| Rounding a capture–recapture answer to a decimal | Population size is a whole number; round sensibly and say "approximately" |
| Saying "larger samples are always better" without addressing bias | A larger sample improves reliability only if it is representative; bias is not fixed by size |
| Listing capture–recapture assumptions without consequences | Explain how a violated assumption changes $m$ and therefore the estimate |
| Treating an estimate as exact | Use "estimated", "approximately" and comment on uncertainty |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Estimate | A value calculated from sample data to approximate a population value |
| Sample mean | The mean of a sample, used to estimate the population mean |
| Sample proportion | The fraction of a sample with a characteristic, used to estimate the population proportion |
| Reliability | Consistency and dependability of an estimate or measurement; improved by larger representative samples and replication |
| Replication | Repeating a sample, measurement or investigation to check consistency |
| Capture–recapture | A method of estimating population size by marking a first sample and counting marked individuals in a second sample |
| Petersen estimate | $N=(n_1\times n_2)/m$, the capture–recapture estimate of population size |
| Closed population | A population with no births, deaths or migration during the study |
| Marked proportion | The proportion of the second sample that carries a mark |

## 9. Specification links

This note covers Edexcel GCSE Statistics 1ST0 **2h Estimation (2h.01–2h.03)**: using calculated or given summary statistical data to estimate population characteristics, using samples to estimate population means and predict population proportions (with the guidance that about half the population lies above the sample median), understanding the assumptions needed, knowing that sample size affects reliability and replication, and (Higher tier) applying the Petersen capture–recapture formula to estimate population size. The Petersen formula is not given and must be learned; it is Higher tier only.
