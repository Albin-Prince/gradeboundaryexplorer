**Specification:** AQA A-Level Mathematics 7357 — 3.15 N: Statistical distributions, N1–N2 (simple discrete distributions, the binomial distribution, and the Normal distribution as a model).

## 1. Discrete probability distributions

A discrete random variable takes distinct values, each with a probability. A probability distribution lists all possible values and their probabilities; the probabilities must be between 0 and 1 and sum to 1.

For a simple discrete distribution, use the table or formula to calculate probabilities of events by adding the probabilities of the outcomes that make up the event. Calculation of mean and variance of discrete random variables is **not required** by AQA 7357, but you should understand that the mean is the long-run average value and the standard deviation measures spread.

## 2. The binomial distribution

The binomial distribution models the number of successes $X$ in $n$ independent trials, each with the same probability of success $p$. Write $X\sim B(n,p)$. The conditions are:

- a fixed number $n$ of trials;
- each trial has two outcomes, success or failure;
- trials are independent;
- the probability of success $p$ is constant.

The probability of exactly $r$ successes is

$$
P(X=r)=\binom{n}{r}p^r(1-p)^{n-r},\qquad r=0,1,\dots,n,
$$

where $\binom{n}{r}=\frac{n!}{r!(n-r)!}$. On a calculator, use the binomial probability function; many calculators also give cumulative probabilities $P(X\le r)$ directly. Use cumulative probabilities for questions such as "at least 3" or "fewer than 2": $P(X\ge3)=1-P(X\le2)$.

**Worked example.** A coin is biased so that $P(\text{head})=0.3$. In 5 tosses, $X\sim B(5,0.3)$.

$$
P(X=2)=\binom52(0.3)^2(0.7)^3=10(0.09)(0.343)=0.3087.
$$

$$
P(X\ge1)=1-P(X=0)=1-0.7^5=1-0.16807=0.83193.
$$

## 3. The Normal distribution

A continuous variable modelled by a Normal distribution $X\sim N(\mu,\sigma^2)$ has a symmetric bell-shaped curve with mean $\mu$ and standard deviation $\sigma$. The curve is symmetric about $x=\mu$, has points of inflection at $\mu\pm\sigma$, and the total area under the curve is 1. About 68% of values lie within one standard deviation of the mean and about 95% within two.

Probabilities are areas under the curve, found with a calculator's Normal cumulative distribution function. To find $P(a<X<b)$, calculate $P(X<b)-P(X<a)$. To find a value from a given probability, use the inverse Normal function. AQA questions often give $\mu$ and $\sigma$ directly; standardising with $z=\frac{x-\mu}{\sigma}$ can also be used and links to the standard Normal distribution.

**Worked example.** IQ scores are modelled by $N(100,15^2)$. Then $P(90<X<110)=P(X<110)-P(X<90)$ from a calculator, approximately $0.495$.

## 4. Links to data and the binomial

Histograms with equal class widths can approximate the shape of a probability distribution. For a Normal model, the mean and standard deviation describe the centre and spread of the histogram, and the points of inflection are at one standard deviation from the mean. When $n$ is large and $p$ is not too close to 0 or 1, a Normal distribution can sometimes approximate a binomial distribution, but check the conditions carefully.

## 5. Exam tips and common mistakes

- Check the binomial conditions before using $B(n,p)$; "at random without replacement" usually means trials are not independent.
- Translate "at least", "at most", "more than" and "fewer than" carefully into inequalities.
- For Normal probabilities, draw a sketch and shade the required area.
- Remember the Normal distribution is continuous, so $P(X=x)=0$; use intervals.
- Do not use a Normal model for clearly skewed or discrete data without justification.
- Give probabilities to 3 or 4 significant figures unless told otherwise.
