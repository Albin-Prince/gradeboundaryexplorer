**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Normal and Binomial Distributions

## 1. At a glance

| Distribution | Key characteristics | Conditions for a suitable model | What you must do |
| --- | --- | --- | --- |
| Binomial $B(n,p)$ | Fixed number $n$ of independent trials; two outcomes (success/failure); constant probability $p$ of success | Fixed $n$; independent trials; constant $p$; two mutually exclusive outcomes | Identify $n$ and $p$; calculate probabilities using a calculator, Pascal's triangle, tables or listing; use mean $=np$; comment on fit |
| Normal $N(\mu,\sigma^2)$ | Continuous, symmetrical, bell-shaped; mean = median = mode; total area under curve = 1 | Continuous data; roughly symmetrical and bell-shaped; mean, median and mode approximately equal | Interpret the distribution; use approximately 68% within 1 SD, 95% within 2 SD, and >3 SD as very unusual; solve context problems |

This note covers **3p.11–3p.13**, which are **Higher tier only**. Foundation tier candidates are not assessed on the binomial or normal distributions. No normal distribution tables are required, and questions involving binomial probabilities will not have $n\gt 10$.

## 2. What you need to know

### The binomial distribution

A **binomial distribution** models the number of successes in a fixed number of independent trials, where each trial has two possible outcomes (success or failure) and the probability of success is constant. The notation is

$$
B(n,p),
$$

where $n$ is the number of trials and $p$ is the probability of success in one trial. Edexcel guidance says you should be familiar with the conditions that make a binomial model suitable:

1. A fixed number $n$ of trials.
2. Each trial has exactly two outcomes (often called success and failure).
3. The trials are independent.
4. The probability $p$ of success is the same in every trial.

The **mean** of a binomial distribution is

$$
\text{mean}=np.
$$

You may use the formula for binomial probabilities:

$$
P(X=r)=\binom{n}{r}p^r(1-p)^{n-r},
$$

where $\binom{n}{r}$ is the number of ways of choosing $r$ successes from $n$ trials. You can find binomial probabilities using any standard method — a scientific calculator's distribution functions, Pascal's triangle coefficients, tables or listing outcomes (for example, a tree diagram or sample space). The specification says questions will **not** have $n$ larger than 10, and formal binomial formulae are not on the formula sheet. Show enough working to make your method clear.

Example: if $X\sim B(5,0.2)$, the mean is $5\times0.2=1$. The probability of exactly 2 successes is

$$
P(X=2)=\binom{5}{2}(0.2)^2(0.8)^3=10\times0.04\times0.512=0.2048.
$$

A binomial model is **not** suitable if trials are not independent (for example, sampling without replacement from a small group), if the number of trials is not fixed, if there are more than two outcomes that cannot be grouped as success/failure, or if the probability changes from trial to trial.

When comparing observed data with a binomial model, calculate expected frequencies using $P(X=r)\times\text{number of groups}$ and compare them with observed frequencies. Differences may be due to chance or to the model not fitting; formal significance tests are not required.

### The normal distribution

A **normal distribution** is a continuous probability distribution with a symmetrical, bell-shaped curve, written

$$
N(\mu,\sigma^2),
$$

where $\mu$ is the mean and $\sigma$ is the standard deviation. Its key properties are:

- The curve is **symmetrical** about the mean and **bell-shaped**.
- The **mean, median and mode are equal**.
- The total area under the curve is 1 (or 100%).
- There is no lower or upper limit, although values far from the mean are very unlikely.
- Increasing the mean shifts the curve horizontally; increasing the standard deviation makes the curve wider and flatter.
- Because the curve is symmetrical, about half the values lie below the mean and half above.

Edexcel expects you to know the approximate proportions within one, two and three standard deviations of the mean:

$$
\begin{aligned}
&\text{About }68\%\ (\text{just over two-thirds})\text{ of values lie within } \mu\pm\sigma,\\
&\text{about }95\%\text{ lie within } \mu\pm2\sigma,\\
&\text{almost all (about }99.7\%)\text{ lie within } \mu\pm3\sigma.
\end{aligned}
$$

A value more than **three standard deviations** from the mean is therefore **very unusual**. These approximate percentages are sometimes called the 68–95–99.7 rule. They are facts you must know; normal distribution tables are not required and are not expected in the exam.

Conditions for a suitable **normal model**: the data should be continuous, the distribution should be roughly symmetrical and bell-shaped, and the mean, median and mode should be approximately equal. A normal model is not suitable for strongly skewed data, discrete counts with few values, or data with a hard limit that creates a pile-up at one end.

You can solve problems by standardising using $z=(x-\mu)/\sigma$ and interpreting the result with the 68–95–99.7 rule, or by using probabilities supplied or calculated by an appropriate standard method. The standardised-score formula is not given; it is covered in the central tendency and dispersion note.

## 3. What the examiner wants

- Correct identification of $n$ and $p$ for a binomial distribution, and clear statement of the conditions in context.
- Correct calculation of binomial probabilities for $n\le 10$, with method shown, and correct use of the mean $np$.
- Characteristics of the normal distribution stated accurately: continuous, symmetrical, bell-shaped, mean = median = mode.
- Correct use of the 68%, 95% and "more than 3 SD very unusual" facts to estimate proportions or frequencies and identify unusual values.
- A clear interpretation in context: what the distribution means for the real situation and whether a model is appropriate.
- Correct comparison of experimental/observed data with theoretical/model frequencies, in terms of possible bias or model fit, without claiming formal significance.

## 4. Mark scheme in plain words

- **Binomial calculation marks:** show $n$, $p$, the binomial coefficient (or Pascal value) and the powers; give the probability as a decimal/fraction, and round sensibly (often 3 significant figures).
- **Normal interpretation marks:** state the property being used (68% within 1 SD, 95% within 2 SD, >3 SD unusual), show the interval calculation, and interpret in context (for example, "about 680 of the 1000 adults have heights between 162 cm and 178 cm").
- **Model suitability marks:** match the data description to the conditions — fixed $n$, independent trials, constant $p$, two outcomes for binomial; continuous, symmetric, bell-shaped for normal.
- **Comparison marks:** compare observed and expected frequencies numerically and comment on possible bias or model inadequacy rather than just saying "the model is wrong".

## 5. Worked example

**Practice question:**

(a) A fair spinner has a 0.25 probability of landing on red. It is spun 8 times. State the distribution of the number of reds, calculate its mean, and find the probability of exactly 3 reds. (4 marks, Higher tier)

(b) The heights of adult women in a town are approximately normally distributed with mean 165 cm and standard deviation 8 cm. Between what values would you expect about 95% of heights to lie? Would a height of 195 cm be unusual? Explain. (3 marks, Higher tier)

**Model answer:**

(a) Let $X$ be the number of reds. There is a fixed number of trials $n=8$, each spin has two outcomes (red/not red), the spins are independent and $p=0.25$ is constant, so $X\sim B(8,0.25)$. The mean is $np=8\times0.25=2$ reds. For exactly 3 reds:

$$
P(X=3)=\binom{8}{3}(0.25)^3(0.75)^5=56\times0.015625\times0.2373047\approx0.208.
$$

So the probability of exactly 3 reds is approximately **0.208** (20.8%).

(b) About 95% of values lie within two standard deviations of the mean: $165\pm2(8)=165\pm16$, giving **149 cm to 181 cm**. A height of 195 cm is $195-165=30$ cm above the mean, which is $30/8=3.75$ standard deviations above the mean. Since values more than three standard deviations from the mean are very unusual, 195 cm would be **very unusual** (and would make us question whether the normal model applies, or whether the measurement is correct). The distribution is assumed continuous, symmetrical and bell-shaped.

**Why it earns marks:** It identifies $n$ and $p$ with the binomial conditions, calculates the mean and binomial probability with method shown, applies the 68–95–99.7 rule to construct an interval, and interprets the z-score relative to three standard deviations in context.

## 6. Exam tips

1. Learn the notation $B(n,p)$ and $N(\mu,\sigma^2)$, and know what each parameter represents.
2. For binomial problems, always check the conditions and state $n$ and $p$ clearly before calculating.
3. For $n\le 10$, use Pascal's triangle or your calculator's binomial function; write the coefficient and powers so method marks are visible.
4. The mean of a binomial is $np$ — do not confuse it with $p$ or $np(1-p)$ (the variance, which is not required here).
5. For normal problems, draw a quick sketch and mark the mean and standard deviation intervals; remember the symmetry.
6. Use 68% within $\pm1$ SD, 95% within $\pm2$ SD and "more than 3 SD is very unusual"; no normal tables are expected.
7. Both distributions are **Higher tier only**.

## 7. Common mistakes

| Mistake | Fix |
| --- | --- |
| Saying binomial trials are always with replacement | Binomial requires independent trials with constant $p$; state this condition |
| Using $B(n,p)$ when $p$ changes or trials are not independent | Check the conditions and say why the model is unsuitable |
| Confusing the mean $np$ with the probability $p$ | Mean number of successes = $n\times p$ |
| Forgetting the binomial coefficient when calculating exactly $r$ successes | Include $\binom{n}{r}$ (for example, 56 for choosing 3 from 8) |
| Thinking the normal distribution is discrete | It is continuous; probabilities correspond to areas under the curve |
| Using 95% within one SD | 68% within 1 SD; 95% within 2 SD |
| Treating a value 2 SD from the mean as impossible | It is within the 95% interval; only values more than 3 SD are very unusual |
| Giving a normal answer without context | State the interval or proportion and interpret it in terms of the real data |

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Binomial distribution | Distribution of the number of successes in $n$ independent trials with constant success probability $p$, written $B(n,p)$ |
| Trial | One repetition of a random experiment |
| Independent trials | Trials where the outcome of one does not affect another |
| Normal distribution | A continuous, symmetrical, bell-shaped distribution written $N(\mu,\sigma^2)$ |
| Mean, $\mu$ | Expected value; the centre of the normal curve |
| Standard deviation, $\sigma$ | Measure of spread of a normal distribution; larger $\sigma$ gives a wider curve |
| Bell-shaped | Symmetrical curve peaking at the mean and tapering equally on both sides |
| 68–95–99.7 rule | Approximately 68% of normal values lie within 1 SD, 95% within 2 SD and 99.7% within 3 SD of the mean |
| Model | A probability distribution used to describe or predict real data |

## 9. Specification links

This note covers Edexcel GCSE Statistics 1ST0 **3p.11–3p.13** (Higher tier only): knowing and interpreting the characteristics of a binomial distribution, the notation $B(n,p)$, the mean $np$, conditions for a binomial model and calculating probabilities for $n\le 10$ by any standard method; knowing and interpreting the characteristics of a normal distribution, the notation $N(\mu,\sigma^2)$, the conditions for a suitable normal model, mean = median = mode, the approximate 68%/95% intervals and that values more than three standard deviations from the mean are very unusual. It also supports **3p.10**, commenting on differences between experimental and theoretical values in terms of possible bias (for example, comparing observed outcomes with expected frequencies from a binomial model); formal tests of significance are not required. Normal distribution tables are not expected. The published 2017 specification codes this distribution content as **3p.11–3p.13**.
