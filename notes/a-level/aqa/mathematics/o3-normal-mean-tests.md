**Specification:** AQA A-Level Mathematics 7357 — 3.16 O: Statistical hypothesis testing, O3 (hypothesis tests for the mean of a Normal distribution with known, given or assumed variance).

## 1. The test for a Normal mean

When a variable $X$ is modelled by $N(\mu,\sigma^2)$ with $\sigma$ known (or given, or an assumed value is stated in the question), a sample of size $n$ has sample mean $\bar X$ distributed as

$$
\bar X\sim N\left(\mu,\frac{\sigma^2}{n}\right).
$$

Under the null hypothesis $H_0:\mu=\mu_0$, the standardised test statistic is

$$
z=\frac{\bar x-\mu_0}{\sigma/\sqrt n},
$$

which follows a standard Normal distribution $N(0,1)$. The quantity $\frac{\sigma}{\sqrt n}$ is the **standard error** of the sample mean.

## 2. Carrying out the test

1. State $H_0:\mu=\mu_0$ and $H_1:\mu\ne\mu_0$, $\mu>\mu_0$ or $\mu<\mu_0$ in context.
2. State the significance level and whether the test is one- or two-tailed.
3. Calculate the test statistic $z$, or use the calculator's Normal test directly with $\sigma$ and $n$.
4. Find the critical value(s) or $p$-value:
   - two-tailed 5%: reject if $|z|>1.96$;
   - one-tailed 5%: reject if $z<-1.645$ (lower tail) or $z>1.645$ (upper tail).
5. Conclude in context.

For a two-tailed test, the $p$-value is $2P(Z>|z|)$. A small $p$-value (below $\alpha$) means the observed mean is unlikely if $H_0$ is true, so reject $H_0$.

## 3. Worked example

A machine fills bags with a nominal mean mass of 500 g. The mass is modelled by $N(\mu,8^2)$ with $\sigma=8$ g. A sample of 25 bags has mean 496 g. Test at the 5% level whether the mean has changed.

$H_0:\mu=500$, $H_1:\mu\ne500$. Standard error $=\frac{8}{\sqrt{25}}=1.6$. Then

$$
z=\frac{496-500}{1.6}=-2.5.
$$

Since $|{-2.5}|>1.96$, reject $H_0$. The two-tailed p-value is $2P(Z>2.5)\approx0.0124<0.05$. There is significant evidence at the 5% level that the mean fill has changed.

## 4. Interpreting results and assumptions

A significant result does not tell you the size of the effect; give the sample mean and an estimate of the change. A non-significant result does not prove $H_0$ is true; the sample may be too small or $\sigma$ too large to detect a real difference.

The test assumes the population is Normal (or that the sample mean is approximately Normal by the central limit theorem for large $n$) and that $\sigma$ is known or a stated assumed value. If $\sigma$ must be estimated from the sample and $n$ is small, a $t$-distribution is needed (not required here). Check whether the question says "known", "given" or "assumed" variance; do not invent a value.

## 5. Exam tips and common mistakes

- Use $\sigma/\sqrt n$, not $\sigma$, in the denominator of the test statistic.
- Match the tail of the alternative hypothesis to the critical region.
- State units and context in the final conclusion.
- Do not use the sample standard deviation as $\sigma$ unless the question tells you to assume it equals the population value.
- Remember that a 1% test has a smaller critical region than a 5% test and is less likely to reject $H_0$.
