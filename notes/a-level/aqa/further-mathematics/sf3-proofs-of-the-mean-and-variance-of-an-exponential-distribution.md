**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 2 – statistics, SF3.

## Specification point

Specification content: Proofs of the mean and variance of an exponential distribution. The specification links this point to: Mean; variance and skewness of continuous variables; Continuous random variables: density and distribution functions; Reduction formulae.

## Key facts and method

The exponential distribution models the waiting time between independent events occurring at a constant average rate in continuous time. With rate parameter $\lambda>0$,
$$f(x)=\begin{cases}\lambda e^{-\lambda x},&x\ge0,\\0,&x<0,\end{cases}\qquad F(x)=\begin{cases}1-e^{-\lambda x},&x\ge0,\\0,&x<0.\end{cases}$$
It is a right-skewed distribution on $[0,\infty)$ with no upper limit. A larger $\lambda$ means shorter average waiting times.

## Worked example

A call centre receives calls at rate $\lambda=0.2$ per minute. The waiting time $T$ (minutes) until the next call satisfies $P(T\le5)=1-e^{-0.2\times5}=1-e^{-1}\approx0.632$. The mean wait is $1/0.2=5$ minutes and the standard deviation is also 5 minutes.

## Exam tip and common mistake

**Exam tip:** Remember the mean and standard deviation are both $1/\lambda$, but the variance is $1/\lambda^2$.

**Common mistake:** Common mistakes: evaluating $F(x)$ for negative $x$ as $1-e^{-\lambda x}$ instead of 0, and assuming symmetry about the mean.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
