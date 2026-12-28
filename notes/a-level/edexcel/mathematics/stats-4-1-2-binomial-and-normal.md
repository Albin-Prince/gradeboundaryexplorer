**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Statistics Topic 4 Statistical distributions (4.1–4.2)

## 1. Discrete probability distributions and the binomial model

A discrete random variable takes separate values, each with a probability. A **discrete uniform** distribution has equally likely outcomes. Calculations of mean and variance of discrete random variables are excluded from this specification.

The **binomial distribution** $X\sim B(n,p)$ models the number of successes in $n$ independent trials, each with the same probability $p$ of success. Conditions: a fixed number of trials, two possible outcomes per trial, constant probability and independence. Then

$$P(X=r)=\binom nr p^r(1-p)^{n-r},\qquad r=0,1,\dots,n.$$

Use your calculator for individual and cumulative binomial probabilities. Interpret $n$ and $p$ in context and comment on whether the conditions are satisfied (for example whether trials are truly independent or the probability is constant).

## 2. The Normal distribution

The Normal distribution $X\sim N(\mu,\sigma^2)$ is a continuous, symmetric, bell-shaped model with mean $\mu$ and standard deviation $\sigma$. Its total area under the curve is 1, it is symmetric about $x=\mu$, and points of inflection occur at $x=\mu\pm\sigma$. You do not need the probability density function formula.

Use your calculator's Normal distribution functions to find $P(X<x)$, $P(X>x)$ and $P(a<X<b)$. Standardise using

$$Z=\frac{X-\mu}{\sigma},$$

so $P(X<x)=P\left(Z<\frac{x-\mu}{\sigma}\right)$. Given a probability, work backwards with the inverse Normal function to find a value of $X$ or an unknown mean or standard deviation. Simultaneous equations may be needed when two probabilities are given.

## 3. Normal approximation to the binomial

When $n$ is large and $p$ is close to $0.5$, $B(n,p)$ can be approximated by

$$N\bigl(np,\ np(1-p)\bigr).$$

Apply a **continuity correction**: for example $P(X\le a)$ becomes $P(Y<a+0.5)$, and $P(X\ge a)$ becomes $P(Y>a-0.5)$ for a continuous variable $Y$. Mention that the approximation is appropriate because $n$ is large and $p$ is near 0.5, and compare with the exact binomial answer where possible.

## 4. Exam tips and common mistakes

- Check all four binomial conditions before modelling with $B(n,p)$.
- For the Normal distribution, draw a sketch and shade the required region; this avoids complement errors.
- For "greater than" or "at least" questions, decide whether to use the complement or cumulative probability.
- Always apply a continuity correction when approximating a discrete distribution by a continuous one.
- State parameters with units and interpret probabilities in context.
