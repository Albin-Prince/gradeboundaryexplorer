**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 2 – statistics, SC1.

## Specification point

Specification content: Type I and Type II errors, and the probability of a Type I error. The specification links this point to: Type I and Type II errors; test size and power; Hypothesis tests for Poisson and geometric models; Hypothesis testing with the binomial; Hypothesis testing: correlation and the normal.

## Key facts and method

A **Type I error** occurs when $H_0$ is true but is rejected; its probability is the significance level $\alpha$ for a correctly designed test (the critical region is chosen so that $P(\text{reject }H_0\mid H_0\text{ true})=\alpha$).

A **Type II error** occurs when $H_0$ is false but is not rejected.

## Worked example

A test rejects $H_0$ at the 5% level when $X\ge4$ for $X\sim\mathrm{Po}(\lambda)$. Under $H_0:\lambda=2$, $P(\text{Type I})=P(X\ge4\mid\lambda=2)=1-P(X\le3)\approx1-0.8571=0.1429$; the actual significance level is $14.3\%$, not 5%, because the test is conservative. Under $H_1:\lambda=4$, $P(\text{Type II})=P(X\le3\mid\lambda=4)\approx0.4335$, so power $=1-0.4335=0.5665$.

## Exam tip and common mistake

**Exam tip:** Distinguish the nominal significance level from the actual probability of a Type I error in a discrete test.

**Common mistake:** Forgetting that power $=1-\beta$, where $\beta=P(\text{Type II error})$; power is not $\alpha$.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
