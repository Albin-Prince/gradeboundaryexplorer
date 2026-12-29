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

## Estimating population characteristics from samples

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

## Reliability, replication and sample size

**Sample size** has an important effect on reliability. In general, larger samples give **more reliable estimates** because random variation has less influence and the sample is more likely to reflect the population. A small sample may happen to contain unusual values, so its mean or proportion may be far from the population value. However, a large sample does not fix bias: a large opportunity sample can still be systematically unrepresentative.

**Replication** means repeating the measurement, sample or investigation. If repeated samples give similar estimates, the result is more reliable; if they vary widely, the estimate is uncertain. Replication can also reduce the effect of a single unusual measurement or error. In practice, a larger sample is not the same as replication — taking one very large sample reduces random sampling variation, whereas repeating the study checks whether the findings are consistent — but both support reliability.

At Higher tier, apply these ideas when comparing samples or judging the precision of an estimate. For example, a mean from a sample of 20 is less reliable than a mean from a sample of 200, and a sample mean from a voluntary online poll may be unreliable regardless of size because of self-selection bias.

## Petersen capture–recapture (Higher tier)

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
