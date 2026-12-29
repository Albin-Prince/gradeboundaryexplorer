**Specification:** AQA A-Level Further Mathematics 7367 — 3.4.2 SB: Poisson distribution (SB1–SB5).

## 1. Conditions and probabilities

A Poisson distribution models the number of events occurring in a fixed interval of time, length, area or volume when events occur singly, independently and at a constant average rate, and the probability of an event in a very small interval is proportional to its size. Write $X\sim\mathrm{Po}(\lambda)$. Then
$$P(X=r)=e^{-\lambda}\frac{\lambda^r}{r!},\qquad r=0,1,2,\ldots$$
Use the formula or calculator function, and check that $\lambda>0$.

## 2. Mean, variance and sums

If $X\sim\mathrm{Po}(\lambda)$, then $E(X)=\operatorname{Var}(X)=\lambda$ and the standard deviation is $\sqrt\lambda$. If $X$ and $Y$ are independent with $X\sim\mathrm{Po}(\lambda_1)$ and $Y\sim\mathrm{Po}(\lambda_2)$, then $X+Y\sim\mathrm{Po}(\lambda_1+\lambda_2)$. For a rate per unit interval, scale $\lambda$ to the length of the interval being considered, for example $\lambda=3\times0.25$ for a quarter-length interval if the rate is 3 per unit.

## 3. Hypothesis testing

Formulate $H_0$ (a stated value of $\lambda$) and $H_1$ (one- or two-tailed). The test statistic is the observed count $x$; calculate the probability of $x$ and values at least as extreme using the Poisson distribution under $H_0$. Compare the tail probability with the significance level and state the conclusion in context. For a single observation, use exact Poisson probabilities.

## 4. Worked example

Calls arrive at a rate of 2 per hour. Find the probability of at most 1 call in half an hour. Here $\lambda=2\times0.5=1$, so $P(X\le1)=P(0)+P(1)=e^{-1}+e^{-1}(1)=2e^{-1}\approx0.736$. For a test of $\lambda=2$ against $\lambda>2$ with observed $x=5$, the $p$-value is $P(X\ge5)$ under $\mathrm{Po}(2)$.

## 5. Exam tips and common mistakes

- State the conditions for a Poisson model and check independence and constant rate.
- Scale $\lambda$ for the interval; do not mix rates per minute and per hour.
- Remember $P(X\ge x)=1-P(X\le x-1)$; avoid double counting.
- Common mistakes: using a binomial model when a fixed number of trials is given, and assuming $P(X=0)=0$ when it is $e^{-\lambda}$.
