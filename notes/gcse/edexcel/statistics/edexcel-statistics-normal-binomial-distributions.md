**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Normal and Binomial Distributions

## 1. At a glance

| Distribution | Key characteristics | Conditions for a suitable model | What you must do |
| --- | --- | --- | --- |
| Binomial $B(n,p)$ | Fixed number $n$ of independent trials; two outcomes (success/failure); constant probability $p$ of success | Fixed $n$; independent trials; constant $p$; two mutually exclusive outcomes | Identify $n$ and $p$; calculate probabilities using a calculator, Pascal's triangle, tables or listing; use mean $=np$; comment on fit |
| Normal $N(\mu,\sigma^2)$ | Continuous, symmetrical, bell-shaped; mean = median = mode; total area under curve = 1 | Continuous data; roughly symmetrical and bell-shaped; mean, median and mode approximately equal | Interpret the distribution; use approximately 68% within 1 SD, 95% within 2 SD, and >3 SD as very unusual; solve context problems |

This note covers **3p.11–3p.13**, which are **Higher tier only**. Foundation tier candidates are not assessed on the binomial or normal distributions. No normal distribution tables are required, and questions involving binomial probabilities will not have $n\gt 10$.

## The binomial distribution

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

## The normal distribution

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
