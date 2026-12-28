**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Statistics Topic 4 Statistical distributions (4.3)

## 1. Choosing between binomial and Normal models

Use a **binomial model** when you count the number of successes in a fixed number of independent trials with two outcomes and constant probability $p$. Typical contexts: number of defective items in a sample, number of students passing, number of goals or successes in repeated attempts. Check that trials are independent and $p$ is constant; if sampling is without replacement from a small population, the trials are not independent, so the binomial model may not be appropriate.

Use a **Normal model** for continuous data that are symmetric and bell-shaped, or for a sample mean or a large-sample approximation. Typical contexts: heights, weights, measurement errors, times, test scores and other continuous quantities. Check for skewness or outliers; a Normal model is not suitable for strongly skewed data or bounded data concentrated near one end.

## 2. When models are not appropriate

The binomial model fails if the number of trials is not fixed, more than two outcomes are possible, trials are not independent, or $p$ changes from trial to trial. The Normal model fails if the distribution is strongly skewed or has outliers, if the data are discrete with only a few possible values, or if the variable has a natural upper or lower bound that the Normal model would cross.

The Normal approximation to $B(n,p)$ is reasonable when $n$ is large and $p$ is close to 0.5. If $p$ is close to 0 or 1 or $n$ is small, the approximation is poor; use the exact binomial distribution instead.

## 3. Critiquing and refining models

When asked to assess a model, identify the assumptions, say whether they are reasonable in context, and describe the likely effect of a violation. For example, if the probability of success changes over time, the binomial variance differs from $np(1-p)$; if data are skewed, Normal probabilities in the tail may be inaccurate. Suggest a refinement such as using a different distribution, splitting the data into groups or collecting more data.

## 4. Exam tips and common mistakes

- Do not choose binomial just because the question mentions a sample; check the conditions.
- Do not choose Normal for clearly skewed or discrete-only data.
- For the Normal approximation, check both $n$ large and $p$ close to 0.5.
- Explain why a model is appropriate in the context, not only name it.
- Use the correct parameterisation: $B(n,p)$ has mean $np$ and variance $np(1-p)$.
