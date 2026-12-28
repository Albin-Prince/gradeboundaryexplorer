**Specification:** AQA A-Level Mathematics 7357 — 3.16 O: Statistical hypothesis testing, O1–O2 (hypothesis testing language, binomial tests and correlation coefficients).

## 1. Language of hypothesis testing

A **null hypothesis** $H_0$ is the default claim about a population parameter, usually "no change" or "the proportion equals $p$". The **alternative hypothesis** $H_1$ is what you are testing for; it may be one-tailed ($p>p_0$ or $p<p_0$) or two-tailed ($p\ne p_0$).

The **significance level** $\alpha$ (commonly 5% or 1%) is the threshold probability for rejecting $H_0$. It is the probability of rejecting $H_0$ when it is actually true (a Type I error). The **test statistic** is a summary of the sample (for a binomial test, the observed number of successes $X$). The **critical region** is the set of values of the test statistic that lead to rejecting $H_0$; the **acceptance region** is its complement. The **p-value** is the probability, under $H_0$, of obtaining a result at least as extreme as the observed result.

A hypothesis test never proves $H_0$; it either rejects $H_0$ (evidence for $H_1$) or fails to reject $H_0$ (insufficient evidence).

## 2. Binomial hypothesis tests

If $X$ is the number of successes in $n$ independent trials with success probability $p$, under $H_0: p=p_0$ we have $X\sim B(n,p_0)$. For an observed value $x$:

- **One-tailed upper test** ($H_1:p>p_0$): p-value $=P(X\ge x)$. Reject $H_0$ if this is less than $\alpha$.
- **One-tailed lower test** ($H_1:p<p_0$): p-value $=P(X\le x)$.
- **Two-tailed test** ($H_1:p\ne p_0$): compare $P(X\le x)$ and $P(X\ge x)$; for the usual symmetric choice, reject if the smaller tail is less than $\alpha/2$ (or if $2\times$ the smaller tail is less than $\alpha$).

Alternatively find critical values from the binomial tables or calculator so that the tail area is at most $\alpha$ (split $\alpha/2$ in each tail for a two-tailed test).

**Worked example.** A coin is tossed 20 times and lands heads 14 times. Test at the 5% level whether the coin is biased. Let $p=P(\text{head})$. $H_0:p=0.5$, $H_1:p\ne0.5$. Under $H_0$, $X\sim B(20,0.5)$. $P(X\ge14)=0.0577$. Two-tailed p-value $=2(0.0577)=0.115>0.05$, so do not reject $H_0$. There is insufficient evidence that the coin is biased.

## 3. Correlation coefficients

A **correlation coefficient** $r$ measures how close bivariate data lie to a straight line; $-1\le r\le1$, with $r=1$ perfect positive and $r=-1$ perfect negative linear correlation. You are not required to calculate $r$, but you must interpret a given value using a given $p$-value or critical value:

- If the given $p$-value is less than the significance level (or $|r|$ exceeds the critical value), reject $H_0:\rho=0$: there is significant evidence of a linear correlation.
- A significant correlation does not prove causation; consider lurking variables.
- A value of $r$ near 0 means little or no linear association, but there could still be a non-linear relationship.

## 4. Exam tips and common mistakes

- Define the parameter $p$ in words and state $H_0$ and $H_1$ in terms of $p$ before calculating.
- State the distribution under $H_0$ and the observed test statistic.
- Compare the p-value with the significance level, or the test statistic with the critical region; do not mix the two methods.
- Conclude in context: "There is sufficient evidence at the 5% level that…" or "There is insufficient evidence…".
- Do not "accept $H_0$"; say "fail to reject $H_0$".
- Remember a two-tailed test splits the significance level between both tails.
