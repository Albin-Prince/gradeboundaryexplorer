**Specification:** AQA A-Level Mathematics 7357 — 3.14 M: Probability, M3 (modelling with probability, critiquing assumptions and assessing more realistic assumptions).

## 1. Probability models

A probability model assigns probabilities to the outcomes of a real situation. To build one:

1. Define the outcomes and the sample space.
2. State assumptions that make outcomes equally likely or independent.
3. Assign probabilities and calculate the required probability.
4. Compare the model's prediction with reality and critique the assumptions.

Common assumptions include equally likely outcomes (fair dice, fair coins, random selection) and independence between trials or events. These are simplifications: real coins and dice may be biased, weather events are not independent, and people do not respond randomly.

## 2. Critiquing assumptions

When a question asks whether a probability model is reasonable, identify each assumption and say how reality may differ and in which direction the probability estimate is likely to change.

**Example: rain on two consecutive days.** A simple model says $P(\text{rain})=0.3$ each day and assumes independence, giving $P(\text{rain both days})=0.3^2=0.09$. In reality, weather systems persist, so rain today makes rain tomorrow more likely; the true probability is higher than 0.09. A more realistic model uses conditional probability $P(\text{rain tomorrow}\mid\text{rain today})>0.3$.

**Example: guessing multiple-choice answers.** A model assumes each of five options is equally likely, giving $P(\text{correct})=\frac15$. If a student can eliminate one wrong option, the probability rises to $\frac14$. If answers are not guessed independently (for example copied from a neighbour), independence fails.

## 3. More realistic assumptions

Extending a model might mean:

- using unequal probabilities for biased dice or unequal groups;
- allowing dependence between successive events (sampling without replacement, weather persistence);
- conditioning on a subgroup rather than using an overall probability;
- using empirical relative frequencies from data instead of theoretical symmetry.

After changing an assumption, recalculate the probability and compare it with the original. Explain clearly why the new probability is larger or smaller.

## 4. Worked example

A game uses a spinner that is assumed fair with 4 equal sectors. In 200 spins, sector 1 occurs 68 times. The empirical probability is $\frac{68}{200}=0.34$, compared with the model's $0.25$. This suggests the spinner may be biased or the sectors unequal; the fair-spinner model may not be appropriate. With more data you could test this formally using a hypothesis test (Section O).

## 5. Exam tips and common mistakes

- Link each assumption to a specific feature of the context.
- Say whether the real probability is likely to be higher or lower than the model's value.
- Do not write only "the assumption is wrong"; explain the effect.
- For a model question, state whether independence or equal likelihood is being assumed.
- Check that probabilities are between 0 and 1 and that outcomes are mutually exclusive and exhaustive where required.
