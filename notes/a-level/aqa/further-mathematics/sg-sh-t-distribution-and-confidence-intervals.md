**Specification:** AQA A-Level Further Mathematics 7367 — 3.4.7 SG: Inference – one sample t-distribution (SG1) and 3.4.8 SH: Confidence intervals (SH1–SH4).

## 1. One-sample t-test

If a random sample of size $n$ comes from a normal distribution with unknown variance, test a mean $\mu$ using
$$t=\frac{\bar x-\mu}{s/\sqrt n},$$
where $\bar x$ is the sample mean and $s$ is the sample standard deviation (using divisor $n-1$). Under $H_0$, $t$ has a $t$-distribution with $n-1$ degrees of freedom. Compare $|t|$ with the critical value for a two-tailed test, or use the appropriate one-tailed tail probability.

## 2. Confidence intervals for a normal mean

A symmetric $100(1-\alpha)\%$ confidence interval for $\mu$ is
$$\bar x\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}\quad\text{(known }\sigma\text{)},$$
$$\bar x\pm z_{\alpha/2}\frac{s}{\sqrt n}\quad\text{(large sample, unknown }\sigma\text{; use }s\approx\sigma\text{)},$$
$$\bar x\pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt n}\quad\text{(small sample from a normal distribution, unknown }\sigma\text{)}.$$
For example, a 95% interval uses $z=1.96$ (or the table value) for known/large-sample cases.

## 3. Interpreting intervals and tests

A 95% confidence interval means that if the sampling procedure were repeated many times, about 95% of the calculated intervals would contain the true mean. It does not mean there is a 95% probability that $\mu$ lies in this particular interval. If a hypothesised value lies outside the interval, reject $H_0$ at the corresponding two-tailed significance level; if inside, do not reject. Link the interval width to sample size and confidence level.

## 4. Worked example

A sample of $n=16$ from a normal population gives $\bar x=52.0$ and $s=4.0$. A 95% CI for $\mu$ uses $t_{0.025,15}\approx2.131$: $52.0\pm2.131\frac{4}{\sqrt{16}}=52.0\pm2.13$, giving $(49.87,54.13)$. A test of $H_0:\mu=50$ gives $t=\frac{52-50}{4/4}=2.0$; compare with the critical value $2.131$ and conclude carefully.

## 5. Exam tips and common mistakes

- Use the $t$-distribution when the population variance is unknown and the sample is small (assuming a normal population); use $n-1$ degrees of freedom.
- Use $s/\sqrt n$ as the standard error, not $s$.
- State conclusions in context, including the significance level and whether the test is one- or two-tailed.
- Common mistakes: using $z$ instead of $t$ for small samples with unknown variance, and misinterpreting a confidence interval as a probability statement about $\mu$.
