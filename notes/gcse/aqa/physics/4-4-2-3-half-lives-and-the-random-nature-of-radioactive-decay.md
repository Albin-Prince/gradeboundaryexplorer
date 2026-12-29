**Specification:** AQA GCSE Physics 4.4.2.3 · **Sub-point:** Half-lives and the random nature of radioactive decay · **Tier:** Combined and Separate Science (Higher tier content marked)

## What you need to know

### Radioactive decay is random

Radioactive decay is a random process. Each unstable nucleus has a fixed probability of decaying each second, but there is no way to predict which nucleus in a sample will decay next or exactly when a particular nucleus will decay. Whether a nucleus decays depends only on the nucleus itself; it is not affected by the temperature, pressure, or the chemical compound the atom is in.

Because individual decays happen at random, the count-rate measured over a short time is not perfectly steady: it goes up and down a little. For a very large number of nuclei, these random fluctuations average out and the overall pattern is smooth and predictable. This is why the activity of a sample falls in a steady curve when it contains millions of nuclei, even though every single decay is random.

### What is half-life?

The **half-life** of a radioactive isotope is the time it takes for:

- the **number of nuclei** of the isotope in a sample to **halve**, or
- the **count-rate** (or **activity**) from a sample containing the isotope to **fall to half its initial level**.

Both definitions describe the same idea. After one half-life, half of the unstable nuclei have decayed and half remain. So the activity and the count-rate (once the background is subtracted) also fall to half of their starting value. Decay does not stop: after the first half-life, the remaining half continues to decay.

| Number of half-lives | Fraction of nuclei remaining | Fraction decayed |
| --- | --- | --- |
| 0 | $1$ | $0$ |
| 1 | $\frac{1}{2}$ | $\frac{1}{2}$ |
| 2 | $\frac{1}{4}$ | $\frac{3}{4}$ |
| 3 | $\frac{1}{8}$ | $\frac{7}{8}$ |
| 4 | $\frac{1}{16}$ | $\frac{15}{16}$ |
| $n$ | $\frac{1}{2^n}$ | $1 - \frac{1}{2^n}$ |

### How half-life is related to the random nature of decay

Every unstable nucleus has the same chance of decaying in a given time interval. If you start with $N$ nuclei, on average half of them will have decayed after one half-life, leaving $\frac{N}{2}$. After another half-life, half of those remaining nuclei will have decayed, leaving $\frac{N}{4}$. The half-life is the time over which half of whatever nuclei are present decay. It is the same value whether you start with 10 g or 10 kg or 10 million nuclei. The half-life depends only on the isotope.

### Finding half-life from a graph or table

Half-life is most often found from a graph of count-rate (or activity, or number of nuclei) against time:

1. Subtract the background count-rate first, if it is given, to get the count-rate from the source.
2. Read the starting value at time $= 0$.
3. Divide it by 2 and find the time on the graph when the count-rate reaches that value. This time is one half-life.
4. Check by halving again: the next halving should take the same length of time. Repeating gives a more reliable average.

When using a table, count how many times the count-rate must be halved until it reaches the given final value. Divide the total time by the number of halvings.

$$\text{half-life} = \frac{\text{total time}}{\text{number of half-lives}}$$

### Counting half-lives from a count-rate

| Count-rate (counts/s) | Number of half-lives | Fraction of original |
| --- | --- | --- |
| 800 | 0 | 1 |
| 400 | 1 | $\frac{1}{2}$ |
| 200 | 2 | $\frac{1}{4}$ |
| 100 | 3 | $\frac{1}{8}$ |

If it took 24 days for the count-rate to fall from 800 counts/s to 100 counts/s, that is 3 half-lives, so the half-life is $24 \div 3 = 8$ days.

### Higher tier only: net decline as a ratio

After $n$ half-lives, the activity is $\frac{1}{2^n}$ of the original value. The **net decline** is the fraction that has been lost:

$$\text{net decline} = 1 - \frac{1}{2^n}$$

This can be written as a **ratio**. For example, after 3 half-lives the activity is $\frac{1}{8}$ of the original. So the net decline is $\frac{7}{8}$ of the original, which as a ratio is $7:8$ (decline : original). After 4 half-lives the activity is $\frac{1}{16}$ of the original, so the net decline is $\frac{15}{16}$, giving the ratio $15:16$.

| Number of half-lives | Activity remaining | Net decline | Ratio of net decline to original |
| --- | --- | --- | --- |
| 1 | $\frac{1}{2}$ | $\frac{1}{2}$ | $1:2$ |
| 2 | $\frac{1}{4}$ | $\frac{3}{4}$ | $3:4$ |
| 3 | $\frac{1}{8}$ | $\frac{7}{8}$ | $7:8$ |
| 4 | $\frac{1}{16}$ | $\frac{15}{16}$ | $15:16$ |

Remember: the net decline is the amount **lost**, not the amount **remaining**. Read the question carefully to see which one it asks for.

## Key terms

| Term | Meaning |
| --- | --- |
| Random decay | Decay in which you cannot predict which nucleus will decay next or when; each nucleus has a fixed probability of decaying per unit time. |
| Half-life | The time it takes for the number of nuclei of an isotope in a sample to halve, or for the count-rate (or activity) from the sample to fall to half its initial level. |
| Activity | The number of decays per second from a source, measured in becquerel (Bq). |
| Count-rate | The number of decays recorded per second by a detector, in counts per second. |
| Isotope | Atoms of the same element with the same number of protons but different numbers of neutrons. |
| Net decline (HT only) | The fraction (or ratio) by which an emission has fallen after a number of half-lives; for $n$ half-lives it is $1 - \frac{1}{2^n}$ of the original. |
| Background radiation | Low-level ionising radiation that is always present; it must be subtracted from a measured count-rate before halving. |

## Worked examples

### Worked example 1: finding the half-life

The background-corrected count-rate of a radioactive source is measured over 24 days.

| Time (days) | Count-rate (counts/s) |
| --- | --- |
| 0 | 800 |
| 8 | 400 |
| 16 | 200 |
| 24 | 100 |

Calculate the half-life of the source.

**Step 1: count the halvings**

$800 \rightarrow 400$ (one halving), $400 \rightarrow 200$ (two halvings), $200 \rightarrow 100$ (three halvings). So 3 half-lives have passed in 24 days.

**Step 2: divide the time by the number of half-lives**

$$\text{half-life} = \frac{24\ \text{days}}{3} = 8\ \text{days}$$

**Answer:** the half-life is 8 days. The table confirms this: the count-rate halves every 8 days.

### Worked example 2: count-rate after a number of half-lives

An isotope has a half-life of 6.0 hours. A sample has an activity of 4800 Bq. Calculate the activity after 24 hours.

**Step 1: find the number of half-lives**

$$\text{number of half-lives} = \frac{24\ \text{h}}{6.0\ \text{h}} = 4$$

**Step 2: divide by 2 four times (or by $2^4 = 16$)**

$$4800 \rightarrow 2400 \rightarrow 1200 \rightarrow 600 \rightarrow 300\ \text{Bq}$$

**Answer:** 300 Bq.

### Worked example 3: correcting for background first

A Geiger–Müller tube measures a total count-rate of 1220 counts/min when a source is present. The background count-rate is 20 counts/min. The source has a half-life of 6.0 hours. Calculate the total count-rate (including background) after 24 hours.

**Step 1: subtract the background to get the count-rate from the source**

$$1220 - 20 = 1200\ \text{counts/min}$$

**Step 2: work out the number of half-lives**

$$\frac{24\ \text{h}}{6.0\ \text{h}} = 4\ \text{half-lives}$$

**Step 3: halve the source count-rate four times**

$$1200 \div 2^4 = 1200 \div 16 = 75\ \text{counts/min}$$

**Step 4: add the background back on**

$$75 + 20 = 95\ \text{counts/min}$$

**Answer:** the total count-rate after 24 hours is about 95 counts/min. If you forgot the background, you would wrongly get $1220 \div 16 = 76$ counts/min.

### Worked example 4 (Higher tier): net decline as a ratio

A radioactive source has an activity of 6400 Bq. After 32 years its activity has fallen to 400 Bq. Calculate the half-life of the source and the net decline after 32 years, expressed as a ratio.

**Step 1: find the number of half-lives**

$6400 \rightarrow 3200 \rightarrow 1600 \rightarrow 800 \rightarrow 400$: that is 4 halvings, so 4 half-lives.

**Step 2: calculate the half-life**

$$\text{half-life} = \frac{32\ \text{years}}{4} = 8\ \text{years}$$

**Step 3: find the fraction remaining and the net decline**

After 4 half-lives the activity is $\frac{1}{2^4} = \frac{1}{16}$ of the original.

$$\text{net decline} = 1 - \frac{1}{16} = \frac{15}{16}$$

**Step 4: write the ratio**

The decline is 15 parts out of 16 of the original, so the ratio of net decline to original is $15:16$.

**Answer:** half-life $= 8$ years; net decline ratio $= 15:16$.

### Worked example 5: reading a graph

The graph data below shows the background-corrected count-rate of a sample against time. Find the half-life.

| Time (min) | 0 | 5 | 10 | 15 | 20 |
| --- | --- | --- | --- | --- | --- |
| Count-rate (counts/min) | 600 | 300 | 150 | 75 | 37.5 |

At time $0$, the count-rate is $600$ counts/min. Half of $600$ is $300$ counts/min, which is reached at $t = 5$ min, so one half-life is 5 min. Half of $300$ is $150$, reached at $t = 10$ min, which is another 5 min. Half of $150$ is $75$, reached at $t = 15$ min. Every halving takes 5 min, so the half-life is 5 min.

## Exam technique and mark-scheme wording

| Marks | Typical question | What the mark scheme wants |
| --- | --- | --- |
| 1 | Define half-life | "The time taken for the number of nuclei of the isotope in a sample to halve, or for the count-rate (or activity) to fall to half its initial level." |
| 2 | State why decay is described as random | "You cannot predict which nucleus will decay next or when it will decay; each nucleus has a fixed probability per second." |
| 2-3 | Calculate the half-life from a table or graph | Show halving steps, count the number of half-lives, divide the total time by the number of half-lives, give the unit. |
| 3 | Calculate the count-rate after a number of half-lives | Subtract background; halve $n$ times (divide by $2^n$); add background back; give the unit. |
| 3 (HT) | Calculate the net decline as a ratio | Find $n$ half-lives; remaining fraction $\frac{1}{2^n}$; net decline $1 - \frac{1}{2^n}$; express as a ratio. |
| 4 | Explain, using a graph, how to find the half-life | Read starting value; halve it; read the time at that value; repeat to check; take the mean time for one halving. |
| 6 | Explain the random nature and use it to explain the half-life | Probability per nucleus, unpredictable individual events, large-sample average, halving every half-life, half-life constant for the isotope. |

Model sentences:

- "Half-life is the time taken for the count-rate from a sample to fall to half its initial level."
- "Radioactive decay is random because the decay of an individual nucleus cannot be predicted; only the overall behaviour of many nuclei is predictable."
- "To find the half-life, subtract the background count-rate, halve the starting count-rate and read the time when that value is reached on the graph."
- "(HT) After 4 half-lives, the activity is $\frac{1}{16}$ of the original, so the net decline is $\frac{15}{16}$, which is a ratio of 15:16."
- "The count-rate halves every half-life, so after 3 half-lives it is $\frac{1}{8}$ of its initial value."

## Common examiner mistakes

- Forgetting to subtract the background count-rate before halving. The background does not decay with the source, so leaving it in gives a half-life that is too long.
- Halving the count-rate by the number of half-lives (e.g. "$800 - 4 \times 100$") instead of halving repeatedly (dividing by 2 each time).
- Counting the number of rows instead of the number of halvings. Count how many times you divide by 2.
- Saying half-life is the time for all the radioactive atoms to decay. It is the time for the number of nuclei to halve, not reach zero; after each half-life the remaining activity keeps halving.
- Writing that the remaining count-rate after two half-lives is half the original. It is a quarter.
- In HT ratio questions, giving the ratio remaining : original instead of decline : original. Read whether the question asks for the decline or the amount remaining.
- Saying the half-life changes with temperature, pressure or the size of the sample. It does not.
- Saying decay is random, so the half-life is random. The individual decays are random, but the half-life of an isotope is fixed and predictable.
- Forgetting to add the background back on after halving when the question asks for the total count-rate measured by the tube.

## Self-check quiz

1. Define the half-life of a radioactive isotope.
2. Explain why radioactive decay is described as a random process (2 marks).
3. A source has a half-life of 4 hours and an activity of 960 Bq. Calculate its activity after 16 hours.
4. A source's background-corrected count-rate falls from 320 counts/s to 40 counts/s in 15 days. Calculate the half-life.
5. The background count-rate is 10 counts/min. With a source present the measured count-rate is 810 counts/min. The half-life is 3 days. Calculate the measured count-rate after 9 days.
6. Explain how you would find the half-life of a source from a count-rate–time graph (3 marks).
7. (Higher tier) After 3 half-lives, a source's activity has fallen. Calculate the net decline as a ratio.
8. (Higher tier) A source's activity falls from 3200 Bq to 200 Bq in 28 years. Calculate the half-life and the net decline after 28 years as a ratio.

```youtube
id: wvgT52mwM3Y
title: GCSE Physics - Radioactive Decay & Half-life | How to Calculate Activity & Half-life (2027/28 exams)
channel: Cognito
```

```youtube
id: wj9BzGFao8k
title: GCSE Physics Revision "Half Life"
channel: Freesciencelessons
```

## Self-check answers

1. The time it takes for the number of nuclei of the isotope in a sample to halve, or the time it takes for the count-rate (or activity) from the sample to fall to half its initial level.
2. You cannot predict which nucleus will decay next (1 mark); each nucleus has only a fixed probability of decaying per unit time, and the decay of one nucleus is not affected by other nuclei or outside conditions (1 mark).
3. $16 \div 4 = 4$ half-lives; $960 \div 2^4 = 960 \div 16 = 60\ \text{Bq}$.
4. $320 \rightarrow 160 \rightarrow 80 \rightarrow 40$: 3 half-lives. Half-life $= 15\ \text{days} \div 3 = 5\ \text{days}$.
5. Source count-rate $= 810 - 10 = 800$ counts/min (1 mark). Number of half-lives $= 9 \div 3 = 3$ (1 mark). Source count-rate after 3 half-lives $= 800 \div 8 = 100$ counts/min (1 mark). Total measured count-rate $= 100 + 10 = 110$ counts/min (1 mark).
6. Read the starting count-rate at time $0$ (1 mark); halve it and read the time at which the count-rate reaches that value (1 mark); repeat the halving to check that the time for one halving is the same, and take the average time for one half-life (1 mark).
7. After 3 half-lives the activity remaining is $\frac{1}{2^3} = \frac{1}{8}$ of the original. Net decline $= 1 - \frac{1}{8} = \frac{7}{8}$, so the ratio is $7:8$.
8. $3200 \rightarrow 1600 \rightarrow 800 \rightarrow 400 \rightarrow 200$: 4 half-lives. Half-life $= 28 \div 4 = 7\ \text{years}$. After 4 half-lives, $\frac{1}{16}$ remains, so the net decline is $\frac{15}{16}$, a ratio of $15:16$.
