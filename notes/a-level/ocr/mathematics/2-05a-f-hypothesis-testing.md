**Specification:** OCR A Level Mathematics A H240 — 2.05a–f Statistical hypothesis testing.

## 1. Key facts

The **null hypothesis** $H_0$ states the current parameter value; the **alternative hypothesis** $H_1$ is what you test for. The **significance level** $\alpha$ is the probability of rejecting $H_0$ when it is true. A **one-tail** test uses one tail; a **two-tail** test splits $\alpha$ between both tails.

The **critical region** is the set of values of the test statistic for which $H_0$ is rejected; the **acceptance region** is the rest. The **p-value** is the probability of obtaining a result at least as extreme as the observed one, assuming $H_0$ is true. Reject $H_0$ if the test statistic lies in the critical region or the p-value is below $\alpha$.

For a binomial test, state $X\sim B(n,p)$ under $H_0$. For a normal mean with known variance, if $X\sim N(\mu,\sigma^2)$ then $\bar X\sim N\left(\mu,\frac{\sigma^2}{n}\right)$.

## 2. Worked example

Test $H_0:p=0.5$ against $H_1:p>0.5$ at 5% using $n=20$ and observed 15 successes. Under $H_0$, $X\sim B(20,0.5)$. $P(X\ge15)\approx0.0207<0.05$, so reject $H_0$: there is evidence at the 5% level that $p>0.5$.

## 3. Exam tips

- Define the population parameter in words.
- State whether the test is one- or two-tailed.
- Write conclusions in context, using "there is evidence" rather than proving $H_1$.

## 4. Common mistakes

- Writing hypotheses about the sample statistic instead of the population parameter.
- Using a two-tail critical region for a one-tail test.
- Saying "accept $H_0$" as proof that it is true.
- Forgetting to halve $\alpha$ for a two-tail test.

## 5. Specification link

OCR H240, 2.05a–f; statistical hypothesis testing.
