**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 2 – statistics, SH2.

## Specification point

Specification content: Confidence interval from a large sample with unknown variance. The specification links this point to: Estimators; standard error and confidence intervals; Confidence intervals and tests with the t-distribution.

## Key facts and method

A symmetric $100(1-\alpha)\%$ confidence interval for $\mu$ is
$$\bar x\pm z_{\alpha/2}\frac{\sigma}{\sqrt n}\quad\text{(known }\sigma\text{)},$$
$$\bar x\pm z_{\alpha/2}\frac{s}{\sqrt n}\quad\text{(large sample, unknown }\sigma\text{; use }s\approx\sigma\text{)},$$
$$\bar x\pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt n}\quad\text{(small sample from a normal distribution, unknown }\sigma\text{)}.$$
For example, a 95% interval uses $z=1.96$ (or the table value) for known/large-sample cases.

## Worked example

A sample of $n=16$ from a normal population gives $\bar x=52.0$ and $s=4.0$. A 95% CI for $\mu$ uses $t_{0.025,15}\approx2.131$: $52.0\pm2.131\frac{4}{\sqrt{16}}=52.0\pm2.13$, giving $(49.87,54.13)$. A test of $H_0:\mu=50$ gives $t=\frac{52-50}{4/4}=2.0$; compare with the critical value $2.131$ and conclude carefully.

## Exam tip and common mistake

**Exam tip:** Common mistakes: using $z$ instead of $t$ for small samples with unknown variance, and misinterpreting a confidence interval as a probability statement about $\mu$.

**Common mistake:** Use the $t$-distribution when the population variance is unknown and the sample is small (assuming a normal population); use $n-1$ degrees of freedom.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
