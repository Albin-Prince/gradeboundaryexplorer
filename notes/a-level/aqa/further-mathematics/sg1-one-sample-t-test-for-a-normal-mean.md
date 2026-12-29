**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 2 – statistics, SG1.

## Specification point

Specification content: One sample t-test for a normal mean. The specification links this point to: Confidence intervals and tests with the t-distribution.

## Key facts and method

If a random sample of size $n$ comes from a normal distribution with unknown variance, test a mean $\mu$ using
$$t=\frac{\bar x-\mu}{s/\sqrt n},$$
where $\bar x$ is the sample mean and $s$ is the sample standard deviation (using divisor $n-1$).

Under $H_0$, $t$ has a $t$-distribution with $n-1$ degrees of freedom.

## Worked example

A sample of $n=16$ from a normal population gives $\bar x=52.0$ and $s=4.0$. A 95% CI for $\mu$ uses $t_{0.025,15}\approx2.131$: $52.0\pm2.131\frac{4}{\sqrt{16}}=52.0\pm2.13$, giving $(49.87,54.13)$. A test of $H_0:\mu=50$ gives $t=\frac{52-50}{4/4}=2.0$; compare with the critical value $2.131$ and conclude carefully.

## Exam tip and common mistake

**Exam tip:** Use the $t$-distribution when the population variance is unknown and the sample is small (assuming a normal population); use $n-1$ degrees of freedom.

**Common mistake:** Common mistakes: using $z$ instead of $t$ for small samples with unknown variance, and misinterpreting a confidence interval as a probability statement about $\mu$.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
