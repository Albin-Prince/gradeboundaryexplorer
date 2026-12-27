**Specification:** AQA GCSE Statistics 8382 · **Topic:** Populations, Samples and Sampling

## 1. At a glance

| Term or method | Meaning | Main strength | Main risk |
| --- | --- | --- | --- |
| Population | The whole group about which conclusions are drawn | Complete target of the investigation | Often too large or costly to survey in full |
| Sample frame | The list or source from which the sample is selected | Allows random selection | May be incomplete, out of date or contain duplicates |
| Sample | The subset actually studied | Faster and cheaper than a census | May be unrepresentative |
| Simple random sample | Every member has an equal chance of selection, using random numbers | Unbiased selection | Needs a complete frame; may miss small subgroups by chance |
| Systematic sample | Choose a random start and then every $k$th member | Quick and easy with an ordered list | Can be biased if the list has a repeating pattern matching $k$ |
| Stratified sample | Split the population into strata, then sample randomly within each stratum in proportion | Guarantees representation of strata | Needs information about strata; more complex |
| Quota sample | Fill fixed quotas from groups, chosen non-randomly | Quick; guarantees group numbers | Selection within quotas can be biased |
| Opportunity (convenience) sample | Use whoever is easily available | Very quick and cheap | High risk of bias; not representative |
| Judgement sample | Choose members believed to be representative or informative | Useful for specialist or small populations | Relies on subjective judgement; risk of bias |

## 2. What you need to know

### Population, sample frame and sample (B3a, B3b)

The **population** is the entire group you want to draw conclusions about. It must be defined precisely for the context. "The population" might mean all students at a school, all adults in a city, all light bulbs produced in a factory on a particular shift, or all patients treated at a clinic in a year. The same word can have different meanings in different contexts: "all voters" might mean registered voters, likely voters or people eligible to vote. State the population in a way that makes the scope and time period clear.

The **sample frame** is the practical list or source from which the sample is drawn — for example, a school's attendance register, a list of registered customers, or a postal address list. Ideally the sample frame matches the population exactly. In practice:

- it may omit people who are not registered, not contactable or not recorded;
- it may include people who are not in the target population, or duplicates;
- it may be out of date, especially for mobile populations or new addresses.

A mismatch between the sample frame and the population causes **coverage bias**. For example, a telephone survey using landline numbers misses people who have only a mobile phone, so the frame does not cover the whole population. AQA notes that the population might not all be available for sampling.

The **sample** is the subset actually selected and studied. Estimates from a sample are used to make inferences about the population. A **census** measures every member of the population; it avoids sampling error but is costly, slow and sometimes impossible (for example, if testing is destructive). A **sample survey** is cheaper and quicker and can collect more detailed data, but it carries sampling error and possible bias.

**Sampling error** is the natural variation between one sample and another. It is not the same as bias: a random sample can still give an unusual result by chance, whereas bias is a systematic tendency to over- or under-represent a group. Larger, well-designed samples tend to reduce sampling error and increase reliability.

### Simple random sampling (B3d, B3e)

In a **simple random sample**, every member of the population has an equal chance of being selected, and every sample of that size has an equal chance of being chosen. Key features:

- a complete sampling frame is needed;
- members are selected using a random mechanism, not personal choice;
- each selection is independent of the others (or sampling is without replacement in a way that preserves equal chance for the intended sample size);
- random selection makes the sample unbiased in principle, though any one sample can still be unrepresentative by chance.

Methods of selecting random members include **dice, cards, random number lists, calculator random number functions and computer random number generators**. AQA says students are not expected to derive samples using these techniques in the exam, but you should understand how they work. For example, number the sampling frame from 1 to $N$, generate random numbers in that range (ignoring duplicates and numbers outside the range), and select the corresponding members. On a calculator, a random-number function can generate values between 0 and 1; multiply by $N$ and round up to get an index from 1 to $N$.

### Systematic sampling (B3d)

**Systematic sampling** chooses a random starting point and then selects every $k$th member of an ordered list. If the population size is $N$ and the required sample size is $n$, the sampling interval is approximately

$$k=\frac{N}{n}.$$

Choose a random starting position between 1 and $k$, then take every $k$th item, wrapping round or adjusting if needed. For example, to sample 60 students from a list of 900, $k=900/60=15$; choose a random start from 1 to 15 and then select every 15th student.

Systematic sampling is quick and ensures coverage across the whole list. Its weakness is **periodicity**: if the list has a repeating pattern that matches the interval, the sample can be biased. For example, if every 15th house on a street is a corner house, selecting every 15th address would over-represent corner houses. Randomising the starting point reduces this risk but does not remove it entirely.

### Stratified sampling (B3f)

**Stratification** is a way of organising the population into **strata** — groups that differ in an important characteristic, such as year group, sex, region or income band. AQA stresses that stratification is **not a sampling method in itself**: it is done **before sampling**, and then a sampling method (usually simple random or systematic) is used within each stratum.

A **stratified sample** selects members from each stratum in proportion to the stratum's size in the population, so that all strata are represented. The proportional allocation is:

$$\text{sample size for stratum}=\frac{\text{stratum size}}{\text{population size}}\times \text{overall sample size}.$$

Equivalently, find the percentage of the population in the stratum and take that percentage of the sample size (the Appendix 1 percentage-of-an-amount formula). If the sample is not allocated in proportion, it is still stratified but not proportional; you must explain the allocation rule used.

Stratified sampling is appropriate when the population divides naturally into groups that are likely to differ in the variable being studied and the sample should reflect their proportions. It guarantees that small but important groups are represented and often gives more precise estimates than a simple random sample of the same size. It requires information about the strata and a sampling frame within each stratum; it becomes impractical if there are too many strata or if stratum membership is unknown.

*Worked allocation:* a school has 900 students: Year 7 has 270, Year 8 has 225, Year 9 has 180 and Year 10 has 225. A stratified sample of 60 is needed. Year 7: $(270/900)\times 60=18$; Year 8: $(225/900)\times 60=15$; Year 9: $(180/900)\times 60=12$; Year 10: $(225/900)\times 60=15$. Total $18+15+12+15=60$. Then select 18 Year 7 students at random from the Year 7 list, and similarly for the other strata.

### Quota sampling (B3d, additional Foundation)

**Quota sampling** sets fixed numbers (quotas) to be obtained from specified groups, such as 50 men and 50 women, or 20 people in each age band. The interviewer fills each quota by choosing respondents who are available until the quota is met. It is fast and guarantees the required numbers in each group, but unlike stratified sampling the choice within each quota is **not random**. Interviewers may favour approachable people or people who look likely to agree, so quota samples are prone to **selection bias** and interviewer bias. They can still be useful for quick market research or pilot studies where a random frame is unavailable.

### Opportunity/convenience and judgement sampling (B3c)

**Opportunity (convenience) sampling** selects whoever is easiest to reach: students in the canteen, shoppers outside one store, friends and family, or volunteers responding to an online post. It is cheap, quick and sometimes the only practical option, especially for exploratory work or when the population is hard to access. The risk of bias is high because the people available may differ from the population in age, income, motivation, location or habits. A convenience sample may be a useful pilot, but it should not be used to make strong claims about the whole population without acknowledging its limitations.

**Judgement sampling** relies on the researcher's knowledge to choose members believed to be representative or especially informative. It can be useful when studying a small specialist group (for example, selecting experienced nurses for interviews about hospital procedures) or when a random frame is impossible. Its weakness is that the researcher's judgement may be biased, and the sample may not be representative of the wider population. It cannot support precise estimates of population values.

### Choosing a sampling method

Use the context to justify the choice:

- If a reliable sampling frame exists and the groups differ in an important way, **stratified random sampling** is often the strongest choice because it guarantees proportional representation.
- If a list exists but a stratified sample is impractical, **simple random or systematic sampling** is random and unbiased in principle.
- If speed and low cost are the priority and the results are exploratory, **opportunity or quota sampling** may be acceptable if the bias is acknowledged.
- If the population is very small or specialist, a **census** or **judgement sample** may be appropriate, with caveats.
- Always state how bias will be reduced: a complete frame, a random mechanism, proportional allocation, reminders and follow-up.

## 3. What the examiner wants

The examiner wants you to **distinguish population, sample frame and sample accurately** and to **match the sampling method to the context**. A strong answer names the population and frame, explains how the sample is selected, and gives a benefit and a limitation. When asked to identify bias, explain which group is over- or under-represented and how that affects the conclusion. When asked to calculate a stratified sample, show the proportional allocation and check that the numbers add to the required sample size.

Do not say "random sampling means it is representative" without qualification: random sampling reduces selection bias in principle, but a particular sample can still be unrepresentative by chance, and non-response can introduce bias after selection.

## 4. Mark scheme in plain words

- **Definition marks:** accurate meanings of population, sample frame and sample, with the distinction that the frame is the list from which the sample is drawn.
- **Method marks:** correct calculation of a stratified allocation, sampling interval or random number selection; show the proportion and working.
- **Explanation marks:** a benefit or limitation linked to the context. For example, "stratified sampling ensures each year group is represented in proportion to its size, so comparisons between year groups are possible".
- **Bias marks:** name the type of bias, explain its effect and, where asked, suggest a reduction.
- **Evaluation marks:** a judgement about the sampling method's appropriateness for the specific investigation, balancing representativeness, cost, time and practicality.

## 5. Worked example

**Practice question:** A school has 900 students: 270 in Year 7, 225 in Year 8, 180 in Year 9 and 225 in Year 10. The school wants a stratified sample of 60 students to investigate average daily screen time. (a) Calculate the number of students to sample from each year group. (b) Explain how the students would then be selected and give one reason why this method is better than asking for volunteers. (4 marks)

**Model answer:** (a) Use the proportion of each year group in the population:

- Year 7: $\frac{270}{900}\times 60=18$
- Year 8: $\frac{225}{900}\times 60=15$
- Year 9: $\frac{180}{900}\times 60=12$
- Year 10: $\frac{225}{900}\times 60=15$

The total is $18+15+12+15=60$. (b) Within each year group, number the students on the year register and select the required number using random numbers (simple random sampling within each stratum), ignoring duplicates. This is better than asking for volunteers because volunteers may be more interested in screen time or have more free time, so they may differ systematically from the year group; stratified random sampling gives every student an equal chance within each year group and guarantees that each year group is represented in proportion to its size.

**Mark notes:** (a) 2 marks for correct proportional method and allocation (all four values); (b) 1 mark for random selection within strata and 1 mark for explaining volunteer/self-selection bias. Note that stratified sampling alone is not enough: the selection **within** each stratum must still be random.

## 6. Exam tips

1. Write definitions precisely: population = whole group; sample frame = list/source; sample = those selected.
2. Classify the sampling method by **how** members are chosen, not by whether it "looks fair".
3. Always show the proportional calculation for stratified samples and check the total equals the sample size.
4. For systematic samples, calculate the interval and state the random start.
5. For bias, name the excluded or over-represented group and explain the effect on the result.
6. Remember that stratification is a pre-sampling step, not a sampling method on its own.
7. Mention non-response bias even for a well-drawn random sample.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Calling the sample frame the sample | The frame is the list; the sample is the selected members |
| Confusing population and sample | The population is the whole group; the sample is the subset studied |
| Thinking a random sample is always representative | Random selection reduces bias in principle, but a sample can still be unusual by chance, and non-response can bias it |
| Saying stratified sampling is non-random | Stratified sampling normally uses random selection within each stratum |
| Using equal numbers from each stratum regardless of size | Allocate proportionally unless the question specifies another rule |
| Saying quota sampling is the same as stratified sampling | Quota selection within groups is not random, so it carries selection bias |
| Ignoring systematic periodicity | Check whether the list has a repeating pattern matching the interval |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Population | The entire group being investigated |
| Sample frame | The list or source from which a sample is selected |
| Sample | The subset of the population that is studied |
| Census | A survey of every member of a population |
| Sampling error | Natural variation between samples due to chance |
| Bias | A systematic distortion that makes a sample or estimate unrepresentative |
| Coverage bias | Bias caused by the sampling frame not matching the population |
| Simple random sample | A sample where every member has an equal chance of selection |
| Systematic sample | A sample taken at regular intervals from a randomly chosen start |
| Stratified sample | A sample formed by dividing the population into strata and randomly sampling within each stratum |
| Stratum (plural strata) | A subgroup of the population based on a shared characteristic |
| Proportional allocation | Sampling each stratum in proportion to its size in the population |
| Quota sample | A non-random sample that fills fixed numbers from specified groups |
| Opportunity (convenience) sample | A sample using whoever is easiest to reach |
| Judgement sample | A sample chosen using the researcher's judgement |
| Self-selection bias | Bias when people volunteer to take part and volunteers differ from the population |

## 9. Specification links

This note covers **3.2 Section B: B3a** (population, sample frame and sample, including the idea that not all the population may be available), **B3b** (different meanings of population in context), **B3c** (reasons for and risks of judgement and opportunity/convenience sampling), **B3d** (random and systematic sampling; additional Foundation: quota sampling), **B3e** (features of a simple random sample and physical/electronic random selection using dice, cards, random number lists and calculator functions), and **B3f** (stratified sampling and when it is appropriate, including the percentage/proportion-of-an-amount formula in Appendix 1). It also links to **E13a** on sample size and reliability.
