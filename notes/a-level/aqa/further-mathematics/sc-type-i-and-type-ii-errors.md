**Specification:** AQA A-Level Further Mathematics 7367 — 3.4.3 SC: Type I and Type II errors (SC1–SC2).

## 1. Types of error

A **Type I error** occurs when $H_0$ is true but is rejected; its probability is the significance level $\alpha$ for a correctly designed test (the critical region is chosen so that $P(\text{reject }H_0\mid H_0\text{ true})=\alpha$). A **Type II error** occurs when $H_0$ is false but is not rejected. The **power** of a test is $1-P(\text{Type II error})$, the probability of rejecting $H_0$ when a specific alternative value is true.

## 2. Calculating probabilities

For a test based on a normal, binomial or Poisson distribution, first identify the decision rule (critical region or $p$-value rule). Then:
- $P(\text{Type I})=P(\text{test statistic in critical region}\mid H_0)$;
- for a specified alternative parameter value, $P(\text{Type II})=P(\text{test statistic outside critical region}\mid H_1\text{ parameter value})$;
- power $=1-P(\text{Type II})$.

Use exact distribution probabilities for discrete tests and normal tables for normal tests. For a two-tailed test, include both tails in the critical region.

## 3. Worked example

A test rejects $H_0$ at the 5% level when $X\ge4$ for $X\sim\mathrm{Po}(\lambda)$. Under $H_0:\lambda=2$, $P(\text{Type I})=P(X\ge4\mid\lambda=2)=1-P(X\le3)\approx1-0.8571=0.1429$; the actual significance level is $14.3\%$, not 5%, because the test is conservative. Under $H_1:\lambda=4$, $P(\text{Type II})=P(X\le3\mid\lambda=4)\approx0.4335$, so power $=1-0.4335=0.5665$.

## 4. Exam tips

- Define errors in context: "rejecting a true null hypothesis" and "failing to reject a false null hypothesis".
- Distinguish the nominal significance level from the actual probability of a Type I error in a discrete test.
- For power questions, use the specified alternative value, not the null value.

## 5. Common mistakes

- Swapping Type I and Type II errors.
- Calculating Type II error using the distribution under $H_0$ instead of the alternative.
- Forgetting that power $=1-\beta$, where $\beta=P(\text{Type II error})$; power is not $\alpha$.
