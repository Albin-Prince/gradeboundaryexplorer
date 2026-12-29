**Specification:** OCR A Level Mathematics A H240 — 2.04a–h Statistical distributions.

## 1. Key facts

A discrete probability distribution gives probabilities for each value; probabilities sum to 1.

**Binomial distribution** $X\sim B(n,p)$: $n$ independent trials, two outcomes, constant $p$. Then

$$P(X=x)=\binom nx p^x(1-p)^{n-x},\quad \mu=np,\quad \sigma^2=np(1-p).$$

**Normal distribution** $X\sim N(\mu,\sigma^2)$: continuous, bell-shaped, symmetric about $\mu$. Standardise using $Z=\frac{X-\mu}{\sigma}$. About 68% of values lie within $\mu\pm\sigma$, 95% within $\mu\pm2\sigma$ and almost all within $\mu\pm3\sigma$. Points of inflection are at $\mu\pm\sigma$.

Choose binomial for counts of successes in fixed trials; choose normal for continuous measurements with symmetric spread. For large $n$, a binomial can be approximated by a normal, but explicit calculations with the approximation are excluded.

## 2. Worked example

If $X\sim B(10,0.3)$, $P(X=2)=\binom{10}{2}(0.3)^2(0.7)^8\approx0.2335$.

If $X\sim N(50,16)$, $\sigma=4$, then $P(X<56)=P\left(Z<\frac{56-50}{4}\right)=P(Z<1.5)\approx0.9332$.

## 3. Exam tips

- State the distribution and parameters explicitly.
- Write the conditions for a binomial model in context.
- Standardise normal variables and sketch the bell curve.

## 4. Common mistakes

- Using a normal model for a small discrete count.
- Forgetting the square root when $\sigma^2$ is given.
- Using $P(X\le x)$ instead of $P(X<x)$ for a continuous variable.
- Assuming a binomial model without independence.

## 5. Specification link

OCR H240, 2.04a–h; statistical distributions.
