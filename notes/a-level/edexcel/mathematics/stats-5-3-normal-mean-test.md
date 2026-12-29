**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Section A Statistics, Topic 5 Statistical hypothesis testing (5.3)

## 1. Key facts

- When $X\sim N(\mu,\sigma^2)$ with known $\sigma$, test $H_0:\mu=\mu_0$ by standardising $Z=\frac{\bar X-\mu_0}{\sigma/\sqrt n}\sim N(0,1)$ under $H_0$.
- The critical region comes from the Normal distribution: for a 5% one-tailed test, reject for $z>1.645$ (upper tail) or $z<-1.645$ (lower tail); for a two-tailed 5% test use $|z|>1.96$.
- Alternatively calculate the $p$-value and compare it with the significance level. State the conclusion in the context of the population mean.

## 2. Worked example

A sample of 16 items from $N(\mu,8^2)$ has mean 53. Test $H_0:\mu=50$ against $H_1:\mu>50$ at 5%. Standard error $=8/\sqrt{16}=2$, so $z=\frac{53-50}{2}=1.5$. Since $1.5<1.645$, do not reject $H_0$; the evidence is not sufficient at the 5% level.

## 3. Exam tip

Use the standard error $\sigma/\sqrt n$, not $\sigma$, and match the critical value to the tail(s) of the test.

## 4. Common mistake

Do not use $\sigma/\sqrt n$ when $n$ is the number of samples rather than the sample size. A one-tailed test uses a different critical value from a two-tailed test.

## 5. Specification link

[Pearson Edexcel 9MA0 specification, Issue 4](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf) — read the official content statement and guidance for this sub-point.
