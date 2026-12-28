**Specification:** AQA A-Level Mathematics 7357 — 3.15 N: Statistical distributions, N3 (selecting an appropriate probability distribution and recognising when models are not appropriate).

## 1. Choosing between binomial and Normal

Ask about the nature of the variable:

| Feature | Binomial $B(n,p)$ | Normal $N(\mu,\sigma^2)$ |
| --- | --- | --- |
| Type of variable | Discrete count of successes | Continuous measurement |
| Key conditions | Fixed $n$ independent trials, constant $p$, two outcomes | Symmetric, bell-shaped, described by mean and SD |
| Typical examples | Number of defective items in a sample, number of heads in 20 tosses | Heights, weights, times, measurement errors |
| Parameters | $n$ and $p$ | $\mu$ and $\sigma$ |

Check whether the context gives a count out of a fixed number of trials, or a continuous quantity with a symmetric distribution. For example, the number of students out of 30 who pass a test is binomial if students are independent and each has the same pass probability; the mean height of 30 students is a continuous measurement and might be modelled as Normal.

## 2. When the binomial model may fail

The binomial model is not appropriate when:

- the number of trials is not fixed;
- trials are not independent (for example sampling without replacement from a small population);
- the probability of success changes from trial to trial (for example different students with different abilities);
- there are more than two outcomes that matter;
- trials are not random (for example a biased selection process).

If sampling without replacement from a small population, a hypergeometric model is more appropriate, but you are not required to calculate with it; you should recognise that independence fails.

## 3. When the Normal model may fail

The Normal model may not be appropriate when:

- the data are clearly skewed or have a heavy tail (for example incomes or waiting times, which often have a positive skew);
- the variable is discrete and the spread is small relative to the mean (a Normal model gives non-zero probability to impossible negative values);
- the distribution is bimodal or has distinct subgroups;
- there are extreme outliers that do not fit a symmetric bell shape;
- the data are bounded (for example percentages near 0% or 100%), so a Normal model may predict impossible values.

For skewed data, a transformation (such as a logarithm) or a different distribution may be needed; for discrete counts, binomial or Poisson models may be more suitable.

## 4. Justifying your choice

In an exam answer, state the distribution, give the parameters, and justify why:

- "Let $X$ be the number of broken biscuits among 20 randomly selected packets, so $X\sim B(20,p)$ if packets are independent and each has the same probability of containing a broken biscuit."
- "Heights are continuous, roughly symmetric and bell-shaped, so a Normal distribution with mean 170 cm and standard deviation 8 cm is a reasonable model."

Then comment on any limitations: "However, the sample is taken without replacement from a small box, so trials are not strictly independent; the binomial model is only approximate."

## 5. Exam tips and common mistakes

- Do not choose Normal just because you know its formula; match the model to the variable type.
- State parameter values and units for Normal; $n$ and $p$ for binomial.
- For a sample proportion, remember the count is binomial while the proportion is a scaled count.
- Watch for "without replacement" and "different probabilities" clues.
- Always answer "give a reason" with a condition checked in context.
