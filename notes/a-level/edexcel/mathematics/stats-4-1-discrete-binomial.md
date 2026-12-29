**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Section A Statistics, Topic 4 Statistical distributions (4.1)

## 1. Key facts

- A discrete random variable takes distinct values with probabilities. Conditions for a binomial distribution $B(n,p)$: a fixed number $n$ of independent trials, two outcomes, and constant probability $p$ of success.
- $P(X=x)=\binom nx p^x(1-p)^{n-x}$ for $x=0,1,\ldots,n$; the mean is $E(X)=np$ and variance is $\operatorname{Var}(X)=np(1-p)$.
- Cumulative binomial probabilities can be found from tables or a calculator. Use $P(X\ge k)=1-P(X\le k-1)$.

## 2. Worked example

For $X\sim B(10,0.3)$, $P(X=2)=\binom{10}{2}(0.3)^2(0.7)^8\approx0.2335$. The mean is $10(0.3)=3$ and variance is $10(0.3)(0.7)=2.1$. $P(X\ge1)=1-P(X=0)=1-0.7^{10}\approx0.9718$.

## 3. Exam tip

State the distribution and parameters, then write a probability statement before calculating. Watch the inequality direction.

## 4. Common mistake

Do not use the binomial distribution when trials are not independent or $p$ changes. “At least” means $1-P(X\le k-1)$.

## 5. Specification link

[Pearson Edexcel 9MA0 specification, Issue 4](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf) — read the official content statement and guidance for this sub-point.
