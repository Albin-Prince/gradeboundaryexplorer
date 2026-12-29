**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 2 – statistics, SF4.

## Specification point

Specification content: Intervals between Poisson events. The specification links this point to: Continuous random variables: density and distribution functions; The Poisson distribution.

## Key facts and method

If events occur as a Poisson process with rate $\lambda$ per unit time, the time between consecutive events is exponential with parameter $\lambda$. For a Poisson count $N$ in an interval of length $t$, $P(\text{no event})=e^{-\lambda t}$, which is $P(T>t)$ for the waiting time $T$. The exponential distribution is memoryless: $P(X>s+t\mid X>s)=P(X>t)$ for $s,t\ge0$.

## Worked example

A call centre receives calls at rate $\lambda=0.2$ per minute. The waiting time $T$ (minutes) until the next call satisfies $P(T\le5)=1-e^{-0.2\times5}=1-e^{-1}\approx0.632$. The mean wait is $1/0.2=5$ minutes and the standard deviation is also 5 minutes.

## Exam tip and common mistake

**Exam tip:** Remember the mean and standard deviation are both $1/\lambda$, but the variance is $1/\lambda^2$.

**Common mistake:** Write probabilities using $F$ or integrate $f$; for $P(X>x)$ use $e^{-\lambda x}$ directly.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
