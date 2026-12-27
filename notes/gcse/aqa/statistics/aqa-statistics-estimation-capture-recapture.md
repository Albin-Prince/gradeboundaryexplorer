**Specification:** AQA GCSE Statistics 8382 · **Topic:** Estimation, Sample Size and Capture–Recapture

## 1. At a glance

| Idea | What it means | Formula or method | Tier |
| --- | --- | --- | --- |
| Estimate population mean | Use a sample mean as the best estimate of the population mean | Population mean estimated by $\bar{x}=\frac{\sum x}{n}$ | Additional Foundation |
| Estimate population total | Multiply the sample mean by the population size | Estimated total $=\bar{x}\times N$ | Additional Foundation |
| Estimate population proportion | Use the sample proportion for the population | $\hat{p}=\frac{\text{number with characteristic}}{n}$ | Additional Foundation |
| Predict numbers in a population | Apply the sample proportion to the population size | Expected number $=\hat{p}\times N$ | Additional Foundation |
| Petersen capture–recapture | Estimate population size from two samples | $N=\frac{n_1\times n_2}{m_2}$ | Higher |
| Sample size and reliability | Larger representative samples give more reliable estimates | Increase sample size and replicate where possible | Additional Foundation |
| Sample means distribution | Sample means vary less than individual values | Means cluster closer to the population mean; extremes are rarer | Higher |

## 2. What you need to know

### Estimation from sample summary data (E12a, E12b, E12c, additional Foundation)

A sample statistic is used to **estimate** an unknown population characteristic (parameter). The key idea is that a well-drawn, representative sample gives useful information about the whole population even though it is not exact.

**Estimating the population mean (E12b):** the sample mean $\bar{x}=\frac{\sum x}{n}$ is the best point estimate of the population mean. For example, if a random sample of 80 students has a mean daily journey time of 24 minutes, the estimated population mean journey time is 24 minutes.

**Estimating a population total:** multiply the sample mean by the number of people or items in the population:

$$\text{estimated population total}=\text{sample mean}\times\text{population size}.$$

For the example above, if the school has 620 students, the estimated total daily journey time is $24\times620=14\,880$ minutes. State the units and round sensibly (for example, to the nearest whole minute or appropriate unit); remember that the result is an estimate, not an exact count.

**Estimating a population proportion (E12c):** the sample proportion

$$\hat{p}=\frac{\text{number in the sample with the characteristic}}{n}$$

estimates the population proportion. Multiply by the population size to predict how many people in the population have the characteristic. For example, if 28 of 80 sampled students walk to school, $\hat{p}=28/80=0.35$ (35%), so in a school of 620 students the predicted number who walk is $0.35\times620=217$ students. Round to a whole number of people and say "about" or "expected".

**Using calculated or given summary data (E12a):** questions may give summary statistics from a sample (mean, proportion, totals) rather than raw data. Identify which statistic is relevant to the question, check the units and sample size, and apply it to the population. If the population is different from the sample (for example, a city population vs a school sample), explain the assumption that the sample is representative and comment on its limitations.

**Reliability of estimates:** an estimate from a sample is subject to **sampling error** — it will vary from sample to sample. A larger random sample generally gives a more reliable estimate, and random sampling reduces selection bias. However:

- a larger sample does not correct bias from a poor sampling frame, leading questions or non-response;
- a sample may be unrepresentative even if it is large;
- a sample mean can be distorted by extreme values or outliers; the median may be a better estimate of a typical value in skewed data;
- check whether the sample size is adequate for the claims being made, and whether the population counts used are current and accurate.

### Petersen capture–recapture (E12d, Higher tier)

The **Petersen capture–recapture** method estimates the size of a population of animals (or other movable items) by marking a first sample and then recapturing a second sample. The formula is in Appendix 1 and must be memorised:

$$\text{population estimate}=\frac{\text{number in sample 1}\times\text{number in sample 2}}{\text{number of marked individuals in sample 2}}.$$

The reasoning is that the proportion of marked individuals in the second sample should be approximately the same as the proportion of the population that was marked in the first sample. If $n_1$ animals are caught, marked and released, and later a second sample of $n_2$ animals contains $m_2$ marked animals, then $\frac{m_2}{n_2}\approx\frac{n_1}{N}$, so $N\approx\frac{n_1 n_2}{m_2}$.

**Worked example:** 40 fish are caught, marked and released. Later, 45 fish are caught and 6 are marked. Estimated population size $N=\frac{40\times45}{6}=300$.

**Assumptions and limitations:** the estimate is valid only if:

1. the population is **closed** (no births, deaths, immigration or emigration between samples);
2. marked individuals **mix randomly** with the rest of the population after release;
3. marking does **not affect** an animal's behaviour, survival or chance of being recaptured (for example, marks do not make it more visible to predators or to the catcher);
4. marks are **not lost** or overlooked;
5. the second sample is **representative** (for example, random or not selective);
6. the first sample is representative and the population is not changing during the study.

If these assumptions fail, the estimate is biased. For example, if marked animals become trap-shy, fewer marked animals are recaptured ($m_2$ is too small), so the denominator is smaller and the population estimate is **too high**. If marks fall off or are missed, $m_2$ is too small and the estimate is again too high. If animals learn to enter traps after being marked (trap-happy), $m_2$ is too large and the estimate is **too low**. If the population is growing or animals are moving in, the assumptions are violated and the estimate may not represent a single closed population.

Capture–recapture is useful when counting every individual is impossible, but it requires care to reduce stress to animals and to follow ethical guidelines. Samples should be handled humanely and released safely.

### Sample size, reliability and replication (E13a, additional Foundation)

**Sample size** has a major effect on the reliability of conclusions.

- Larger samples generally give **more reliable** estimates because they are less affected by random variation and more likely to be representative (if selected randomly).
- Smaller samples are quicker and cheaper but more variable; a single unusual value has a bigger effect on the mean and spread.
- **Replication** means repeating the study or measurement to check whether results are consistent. Repeating with a new sample helps assess sampling variation; repeating the same measurement helps assess measurement reliability. If repeated studies give similar results, confidence in the finding increases; if they differ greatly, the result may be unreliable or the method may lack control.
- Reliability is not the same as validity: a large, consistent study can still measure the wrong thing. Check the definitions, question wording and measurement method.
- Practical constraints (cost, time, ethics, access) often limit sample size; a well-designed smaller study may be more useful than a large biased one. Report the sample size and response rate so readers can judge reliability.

### Sample means and individual values (E13b, Higher tier)

AQA requires you to know that **a set of sample means is more closely distributed than individual values from the same population**. This is a key idea behind quality assurance, control charts and estimation.

Imagine a population with values spread widely around a mean $\mu$. If you take a random sample of size $n$ and calculate its mean, the sample mean is unlikely to be extremely low or extremely high because extreme values tend to be balanced by other values in the sample. Averaging reduces the influence of individual extremes. If you repeat this for many samples and plot the sample means, their distribution:

- is **narrower** (less spread out) than the distribution of individual values;
- is **centred around the population mean**;
- becomes **narrower still as the sample size increases**;
- has fewer extreme values than the population distribution.

AQA notes that **no formal use of the distribution of $\bar{X}$ is expected** — you do not need to derive the standard error formula $\sigma/\sqrt{n}$ or use the central limit theorem formally. But you should be able to explain in context why sample means are less variable than individual values, why a sample mean can still be extreme occasionally, and why larger samples give more precise estimates. This idea underpins the warning and action lines in quality assurance: the standard deviation of sample means is smaller than the standard deviation of individual items, so control limits based on sample means are narrower. It also explains why the mean of a larger sample is generally a more reliable estimate of the population mean.

## 3. What the examiner wants

The examiner wants:

- correct use of summary statistics to estimate population means, totals and proportions, with units;
- recognition that estimates are not exact and that reliability depends on sample size, sampling method and bias;
- correct substitution into the Petersen formula with units and a sensible whole-number population estimate;
- evaluation of capture–recapture assumptions and the direction of bias when assumptions fail;
- clear explanation of why larger samples and replication improve reliability;
- Higher tier: a correct conceptual explanation of why sample means vary less than individual values, without unnecessary formulas.

For estimation questions, show the calculation and state the assumption that the sample is representative. For capture–recapture questions, state the assumptions and suggest practical ways to improve the study (for example, allowing time for marked animals to mix, using humane traps, checking marks carefully, repeating the study).

## 4. Mark scheme in plain words

- **Estimation marks:** correct sample mean/proportion; multiply by population size where needed; correct units; sensible rounding; label as an estimate.
- **Petersen marks:** correct formula, substitution and answer; correct denominator (marked individuals in sample 2); units (individuals/animals); comment on assumptions or reliability where asked.
- **Sample size/replication marks:** explain that larger samples reduce sampling variation and increase reliability; replication checks consistency; bias is not fixed by sample size alone.
- **Sample means marks (Higher):** explain that averaging balances extremes; sample means are less spread out and more concentrated around the population mean; larger $n$ reduces spread further; no formal distribution formula required.
- **Evaluation marks:** discuss representativeness, potential bias, missing data, costs, ethics and the precision of the estimate.

## 5. Worked example

**Practice question:** (a) A random sample of 80 students at a school of 620 students found that 28 walk to school and their mean journey time was 24 minutes. Estimate the proportion of all students who walk to school and the number of walkers in the school. Estimate the total daily journey time of all students. (b) In a capture–recapture study, 30 beetles are caught, marked and released. A second sample of 45 beetles contains 6 marked beetles. Estimate the population size and state two assumptions that must hold for the estimate to be valid. (c) Explain why a sample mean is likely to be closer to the population mean than a single individual value. (6 marks)

**Model answer:** (a) Sample proportion who walk $=\frac{28}{80}=0.35$ (35%). Estimated number of walkers in the school $=0.35\times620=217$ students. Estimated total daily journey time $=24\times620=14\,880$ minutes. These are estimates, assuming the random sample is representative of the school. (b) Using the Petersen formula, $N=\frac{30\times45}{6}=225$ beetles. Assumptions include: the population is closed (no births, deaths or migration between samples); marked beetles mix randomly with unmarked beetles; marking does not affect behaviour or survival; marks are not lost or missed; the second sample is representative. (c) A sample mean averages several values, so an unusually high value tends to be balanced by lower values. Individual values can be extreme, but sample means are less spread out and cluster closer to the population mean; the larger the sample, the closer the sample mean tends to be.

**Mark notes:** (a) 2 marks for proportion and expected number (plus 1 for total journey time if part of the mark allocation); (b) 1 mark for formula/answer and 1 mark for assumptions; (c) 1 mark for averaging/balancing extremes and reduced spread. For Petersen, always divide by the number **marked in the second sample**, not the total second sample.

## 6. Exam tips

1. For estimates, check whether the question asks for a mean, a total or a proportion, and use the correct population size.
2. Round counts of people/animals to whole numbers and say "estimated" or "expected".
3. Learn the Petersen formula and write down what each letter represents before substituting.
4. In Petersen questions, check the direction of bias: fewer marked recaptures → estimate too high; more marked recaptures → estimate too low.
5. Link reliability to sample size, random selection, response rate and bias — a large biased sample is still biased.
6. For sample means (Higher), explain the balancing of extremes and reduced spread; do not try to derive the standard error unless asked.
7. Comment on the assumptions and ethics of capture–recapture where the question invites evaluation.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Dividing by total sample 2 instead of marked recaptures in Petersen | Denominator is the number of marked individuals in sample 2 |
| Forgetting to multiply a sample mean/proportion by population size | Use total = mean × population size, or count = proportion × population size |
| Giving a decimal number of people | Round counts of people/animals to whole numbers and label as an estimate |
| Thinking a larger sample always removes bias | Large samples reduce sampling variation but do not fix biased sampling or leading questions |
| Confusing reliability with validity | Reliability = consistency; validity = measuring the right thing |
| Claiming sample means are always close to the population mean | They vary less but can still be extreme by chance; larger samples reduce variation further |
| Ignoring capture–recapture assumptions | State assumptions and explain how violations bias the estimate |
| Treating capture–recapture as exact | It is an estimate with uncertainty and ethical/practical limitations |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Estimate | A value calculated from sample data used to approximate a population value |
| Population mean | The mean of all values in the population |
| Sample mean | The mean of values in a sample; used to estimate the population mean |
| Sample proportion | The proportion of a sample with a characteristic |
| Expected number | Sample proportion × population size (or probability × number of trials) |
| Petersen capture–recapture | Method estimating population size from two samples using $N=\frac{n_1n_2}{m_2}$ |
| Marked sample | The first sample captured, marked and released |
| Recapture sample | The second sample, checked for marks |
| Closed population | A population with no births, deaths or migration during the study |
| Replication | Repeating a study or measurement to check consistency |
| Sampling error | Natural variation between samples due to chance |
| Reliability | Consistency of results if repeated |
| Validity | The extent to which a method measures what it is intended to measure |
| Sample mean distribution | The pattern of variation of sample means from repeated samples of the same size |

## 9. Specification links

This note covers **3.5 Section E: E12a** (additional Foundation: using calculated or given summary statistical data to make estimates of population characteristics), **E12b** (additional Foundation: using samples to estimate the population mean), **E12c** (additional Foundation: using sample data to predict population proportions), **E12d** (Higher: applying the Petersen capture–recapture formula and understanding the assumptions affecting validity/reliability), **E13a** (additional Foundation: sample size, reliability and replication), and **E13b** (Higher: sample means are more closely distributed than individual values from the same population; no formal distribution of $\bar{X}$ required). It links to **Appendix 1** (Petersen formula) and to **E11c** (quality assurance control charts).
