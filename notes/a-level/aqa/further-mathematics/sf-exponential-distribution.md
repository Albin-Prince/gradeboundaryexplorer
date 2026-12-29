**Specification:** AQA A-Level Further Mathematics 7367 — 3.4.6 SF: Exponential distribution (SF1–SF4).

## 1. Density and cumulative functions

The exponential distribution models the waiting time between independent events occurring at a constant average rate in continuous time. With rate parameter $\lambda>0$,
$$f(x)=\begin{cases}\lambda e^{-\lambda x},&x\ge0,\\0,&x<0,\end{cases}\qquad F(x)=\begin{cases}1-e^{-\lambda x},&x\ge0,\\0,&x<0.\end{cases}$$
It is a right-skewed distribution on $[0,\infty)$ with no upper limit. A larger $\lambda$ means shorter average waiting times.

## 2. Probabilities, mean and variance

For $a,b\ge0$, $P(a<X<b)=F(b)-F(a)=e^{-\lambda a}-e^{-\lambda b}$ and $P(X>x)=e^{-\lambda x}$. Integrate to obtain
$$E(X)=\int_0^\infty x\lambda e^{-\lambda x}dx=\frac1\lambda,\qquad \operatorname{Var}(X)=\frac1{\lambda^2},\qquad \sigma=\frac1\lambda.$$
The median solves $1-e^{-\lambda m}=\frac12$, so $m=\frac{\ln2}{\lambda}$; the mean is greater than the median because of the skew.

## 3. Link to the Poisson process

If events occur as a Poisson process with rate $\lambda$ per unit time, the time between consecutive events is exponential with parameter $\lambda$. For a Poisson count $N$ in an interval of length $t$, $P(\text{no event})=e^{-\lambda t}$, which is $P(T>t)$ for the waiting time $T$. The exponential distribution is memoryless: $P(X>s+t\mid X>s)=P(X>t)$ for $s,t\ge0$.

## 4. Worked example

A call centre receives calls at rate $\lambda=0.2$ per minute. The waiting time $T$ (minutes) until the next call satisfies $P(T\le5)=1-e^{-0.2\times5}=1-e^{-1}\approx0.632$. The mean wait is $1/0.2=5$ minutes and the standard deviation is also 5 minutes.

## 5. Exam tips and common mistakes

- Write probabilities using $F$ or integrate $f$; for $P(X>x)$ use $e^{-\lambda x}$ directly.
- Check units of $\lambda$: per minute, per hour, per metre, and so on.
- Remember the mean and standard deviation are both $1/\lambda$, but the variance is $1/\lambda^2$.
- Common mistakes: evaluating $F(x)$ for negative $x$ as $1-e^{-\lambda x}$ instead of 0, and assuming symmetry about the mean.
