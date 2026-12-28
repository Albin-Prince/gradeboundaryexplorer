**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Statistics Topic 5 Statistical hypothesis testing (5.3)

## 1. Distribution of the sample mean

If $X\sim N(\mu,\sigma^2)$, then the sample mean of $n$ independent observations satisfies

$$\bar X\sim N\left(\mu,\frac{\sigma^2}{n}\right),$$

so its standard deviation is $\frac{\sigma}{\sqrt n}$. Standardising gives

$$Z=\frac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1).$$

This result allows a hypothesis test for the population mean $\mu$ when the variance (or standard deviation) is known, given or assumed. Knowledge of the Central Limit Theorem or other large-sample approximations is not required.

## 2. Carrying out the test

1. State $H_0:\mu=\mu_0$ and $H_1:\mu\ne\mu_0$, $\mu>\mu_0$, or $\mu<\mu_0$ in context.
2. Calculate the test statistic $z=\frac{\bar x-\mu_0}{\sigma/\sqrt n}$.
3. Compare with the critical values for the chosen significance level (for a two-tailed 5% test the critical values are $\pm1.96$; for a one-tailed 5% test, $1.645$ or $-1.645$; for 1% two-tailed, $\pm2.576$).
4. Equivalently, find the p-value using the standard Normal distribution.
5. State the conclusion in context.

**Worked example.** A machine fills bags with mean 500 g; the standard deviation is known to be 4 g. A sample of 25 bags has mean 498.5 g. Test $H_0:\mu=500$ against $H_1:\mu\ne500$ at the 5% level.

$$z=\frac{498.5-500}{4/\sqrt{25}}=\frac{-1.5}{0.8}=-1.875.$$

Since $|-1.875|<1.96$, do not reject $H_0$ at the 5% level. There is insufficient evidence that the mean has changed. At the 10% level the critical values are $\pm1.645$, so the same statistic would reject $H_0$; the conclusion depends on the chosen significance level.

## 3. Interpretation and assumptions

State clearly what $\mu$ represents and what rejecting or not rejecting $H_0$ means in context. A non-significant result does not prove $H_0$ is true; the sample may simply not provide enough evidence. Mention assumptions: the underlying distribution is Normal (or given as such), observations are independent, and the standard deviation is known or assumed. If the sample size is small and the distribution is not Normal, the test may not be valid.

## 4. Exam tips and common mistakes

- Use $\sigma/\sqrt n$ in the denominator, not $\sigma$.
- Match the critical value to one-tailed or two-tailed and to the significance level.
- State hypotheses in terms of $\mu$, not $\bar x$.
- Give a conclusion in words about the population mean, not just "reject" or "accept".
- Remember that changing the significance level can change the decision.
