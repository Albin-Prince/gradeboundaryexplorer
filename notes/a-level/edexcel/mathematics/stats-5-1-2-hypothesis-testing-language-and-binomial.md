**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Statistics Topic 5 Statistical hypothesis testing (5.1–5.2)

## 1. The language of hypothesis testing

A **null hypothesis** $H_0$ states the default assumption about a population parameter; the **alternative hypothesis** $H_1$ states what we are testing for. State hypotheses in terms of the population parameter, such as $p$ or $\rho$, never in terms of a sample statistic.

The **significance level** $\alpha$ is the threshold probability for rejecting $H_0$, commonly 5% or 1%. It is the probability of incorrectly rejecting a true null hypothesis. A **test statistic** is calculated from the sample data. The **critical region** is the set of values of the test statistic for which $H_0$ is rejected; its boundary values are **critical values**. The **acceptance region** is the remaining set of values. A **p-value** is the probability, assuming $H_0$ is true, of obtaining a result at least as extreme as the observed one.

A **one-tailed** test uses one tail of the distribution to detect a change in a specified direction; a **two-tailed** test splits the significance level between both tails to detect any change. The conclusion must be stated in context: reject $H_0$ in favour of $H_1$, or do not reject $H_0$, and say what this means about the claim.

## 2. Correlation coefficients

The product moment correlation coefficient $r$ measures how close bivariate data lie to a straight line, with $-1\le r\le1$. A value $r=1$ or $r=-1$ means all points lie exactly on a straight line with positive or negative gradient; $r=0$ indicates no linear correlation. You should be able to interpret a given correlation coefficient using a given p-value or critical value; calculation of $r$ by formula is excluded, though you may use a calculator to find $r$. Hypotheses are stated in terms of the population correlation coefficient $\rho$, with $H_0:\rho=0$.

## 3. Testing a binomial proportion

For a binomial test, let $X\sim B(n,p)$ be the number of successes in a sample of size $n$. Under $H_0:p=p_0$, $X\sim B(n,p_0)$. The expected value $np$ is useful for deciding the direction of a two-tailed test.

**Worked example.** In 20 trials, 15 are successes; test $H_0:p=0.5$ against $H_1:p>0.5$ at the 5% level. Under $H_0$, $X\sim B(20,0.5)$. $P(X\ge15)=1-P(X\le14)\approx0.0207<0.05$, so reject $H_0$; there is evidence that $p>0.5$. For a two-tailed test, compare $P(X\ge15)$ with $0.025$ (or find the critical region split across both tails).

## 4. Exam tips and common mistakes

- Define the parameter in words before stating hypotheses.
- Use the correct tail: "greater than" or "less than" suggests one tail; "different from" suggests two tails.
- Compare a p-value with the significance level; reject $H_0$ if $p<\alpha$.
- Never "prove" $H_0$; say "do not reject" or "insufficient evidence".
- Write the final conclusion in the context of the problem.
