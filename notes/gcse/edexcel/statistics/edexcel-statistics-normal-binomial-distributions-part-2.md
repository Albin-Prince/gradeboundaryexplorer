**Specification:** Edexcel GCSE Statistics 1ST0 · **Topic:** Normal and Binomial Distributions

Part 2 of the Normal and Binomial Distributions revision notes for Edexcel GCSE Statistics (1ST0).

## 3. What the examiner wants

- Correct identification of $n$ and $p$ for a binomial distribution, and clear statement of the conditions in context.
- Correct calculation of binomial probabilities for $n\le 10$, with method shown, and correct use of the mean $np$.
- Characteristics of the normal distribution stated accurately: continuous, symmetrical, bell-shaped, mean = median = mode.
- Correct use of the 68%, 95% and "more than 3 SD very unusual" facts to estimate proportions or frequencies and identify unusual values.
- A clear interpretation in context: what the distribution means for the real situation and whether a model is appropriate.
- Correct comparison of experimental/observed data with theoretical/model frequencies, in terms of possible bias or model fit, without claiming formal significance.

## 4. Mark scheme in plain words

- **Binomial calculation marks:** show $n$, $p$, the binomial coefficient (or Pascal value) and the powers; give the probability as a decimal/fraction, and round sensibly (often 3 significant figures).
- **Normal interpretation marks:** state the property being used (68% within 1 SD, 95% within 2 SD, >3 SD unusual), show the interval calculation, and interpret in context (for example, "about 680 of the 1000 adults have heights between 162 cm and 178 cm").
- **Model suitability marks:** match the data description to the conditions — fixed $n$, independent trials, constant $p$, two outcomes for binomial; continuous, symmetric, bell-shaped for normal.
- **Comparison marks:** compare observed and expected frequencies numerically and comment on possible bias or model inadequacy rather than just saying "the model is wrong".

## 5. Worked example

**Practice question:**

(a) A fair spinner has a 0.25 probability of landing on red. It is spun 8 times. State the distribution of the number of reds, calculate its mean, and find the probability of exactly 3 reds. (4 marks, Higher tier)

(b) The heights of adult women in a town are approximately normally distributed with mean 165 cm and standard deviation 8 cm. Between what values would you expect about 95% of heights to lie? Would a height of 195 cm be unusual? Explain. (3 marks, Higher tier)

**Model answer:**

(a) Let $X$ be the number of reds. There is a fixed number of trials $n=8$, each spin has two outcomes (red/not red), the spins are independent and $p=0.25$ is constant, so $X\sim B(8,0.25)$. The mean is $np=8\times0.25=2$ reds. For exactly 3 reds:

$$
P(X=3)=\binom{8}{3}(0.25)^3(0.75)^5=56\times0.015625\times0.2373047\approx0.208.
$$

So the probability of exactly 3 reds is approximately **0.208** (20.8%).

(b) About 95% of values lie within two standard deviations of the mean: $165\pm2(8)=165\pm16$, giving **149 cm to 181 cm**. A height of 195 cm is $195-165=30$ cm above the mean, which is $30/8=3.75$ standard deviations above the mean. Since values more than three standard deviations from the mean are very unusual, 195 cm would be **very unusual** (and would make us question whether the normal model applies, or whether the measurement is correct). The distribution is assumed continuous, symmetrical and bell-shaped.

**Why it earns marks:** It identifies $n$ and $p$ with the binomial conditions, calculates the mean and binomial probability with method shown, applies the 68–95–99.7 rule to construct an interval, and interprets the z-score relative to three standard deviations in context.
