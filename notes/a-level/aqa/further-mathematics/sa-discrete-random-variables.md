**Specification:** AQA A-Level Further Mathematics 7367 — 3.4.1 SA: Discrete random variables (DRVs) and expectation (SA1–SA7).

## 1. Probability distributions

A discrete random variable $X$ takes values $x_i$ with probabilities $p_i=P(X=x_i)$, where $p_i\ge0$ and $\sum p_i=1$. The distribution may be given by a table or by a function such as $P(X=r)=k\binom n r$; use the sum of probabilities to find unknown constants. The mode is the value with greatest probability; the median is the smallest value $m$ with $P(X\le m)\ge\frac12$.

## 2. Expectation and variance

$$E(X)=\sum x_i p_i,\qquad E(X^2)=\sum x_i^2p_i,\qquad \operatorname{Var}(X)=E(X^2)-[E(X)]^2.$$
The standard deviation is $\sqrt{\operatorname{Var}(X)}$. For any function $g$, $E(g(X))=\sum g(x_i)p_i$. For constants $a,b$:
$$E(aX+b)=aE(X)+b,\qquad \operatorname{Var}(aX+b)=a^2\operatorname{Var}(X).$$
Variance is not linear: adding a constant does not change variance, while multiplying by $a$ multiplies variance by $a^2$.

## 3. Discrete uniform distribution

If $X$ is equally likely to take the values $1,2,\ldots,n$, then $P(X=r)=\frac1n$ and
$$E(X)=\frac{n+1}{2},\qquad \operatorname{Var}(X)=\frac{n^2-1}{12}.$$
Proof: $E(X)=\frac1n\sum_{r=1}^n r=\frac{n+1}{2}$ and $E(X^2)=\frac1n\sum r^2=\frac{(n+1)(2n+1)}6$, so variance is $\frac{(n+1)(2n+1)}6-\frac{(n+1)^2}4=\frac{n^2-1}{12}$. Use it as a model when outcomes are equally likely, such as a fair die.

## 4. Worked example

A random variable has $P(X=0)=0.2$, $P(X=1)=0.5$, $P(X=2)=0.3$. Then $E(X)=0.5+0.6=1.1$, $E(X^2)=0.5+1.2=1.7$, $\operatorname{Var}(X)=1.7-1.21=0.49$, so $\sigma=0.7$. Also $E(3X+2)=3(1.1)+2=5.3$ and $\operatorname{Var}(3X+2)=9(0.49)=4.41$.

## 5. Exam tips and common mistakes

- Check probabilities sum to 1 before calculating.
- Use $E(X^2)$ for variance; do not square $E(X)$ incorrectly.
- For $E(g(X))$, evaluate $g(x_i)$ for every value and weight by its probability.
- Common mistakes: using $\operatorname{Var}(aX+b)=a\operatorname{Var}(X)+b$, and forgetting that variance cannot be negative.
