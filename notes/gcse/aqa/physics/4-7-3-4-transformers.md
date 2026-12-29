**Specification:** AQA GCSE Physics 4.7.3.4 · **Sub-point:** Transformers · **Tier:** Separate Physics only (Higher tier only)

## What you need to know

A **transformer** changes the size of an alternating potential difference. It can step the voltage up or down.

A basic transformer consists of:

- a **primary coil** of wire;
- a **secondary coil** of wire;
- an **iron core** that the coils are wound around.

The two coils are not connected to each other. They are linked only by the **iron core**. Iron is used for the core because it is **easily magnetised**, so it carries the changing magnetic field from the primary coil to the secondary coil.

### How a transformer works

1. An **alternating current** flows through the primary coil.
2. The alternating current produces a **changing magnetic field** around the primary coil. This magnetises and demagnetises the iron core many times each second.
3. The changing magnetic field is carried through the iron core to the secondary coil. So the magnetic field around the secondary coil is **changing**.
4. The changing magnetic field induces a **potential difference** across the secondary coil by the **generator effect**.
5. If the secondary coil is connected to a complete circuit, an alternating current is induced in it.

A transformer only works with **alternating current**. A steady direct current would produce a constant magnetic field, so there would be no change in the field around the secondary coil and no induced potential difference.

This is why transformers are used in the **National Grid**: the grid supplies alternating current.

### The turns ratio

The ratio of the potential differences across the primary and secondary coils depends on the ratio of the number of turns on each coil:

$$\frac{V_p}{V_s} = \frac{n_p}{n_s}$$

This equation is given on the Physics equation sheet.

| Symbol | Quantity | Unit |
| --- | --- | --- |
| $V_p$ | potential difference across the primary coil | volt, V |
| $V_s$ | potential difference across the secondary coil | volt, V |
| $n_p$ | number of turns on the primary coil | (a count, no unit) |
| $n_s$ | number of turns on the secondary coil | (a count, no unit) |

You can rearrange the equation:

- $V_s = V_p \times \dfrac{n_s}{n_p}$
- $V_p = V_s \times \dfrac{n_p}{n_s}$
- $n_s = n_p \times \dfrac{V_s}{V_p}$
- $n_p = n_s \times \dfrac{V_p}{V_s}$

### Step-up and step-down transformers

- In a **step-up transformer**, $V_s > V_p$. The secondary coil has **more turns** than the primary coil ($n_s > n_p$), so the potential difference is increased.
- In a **step-down transformer**, $V_s < V_p$. The secondary coil has **fewer turns** than the primary coil ($n_s < n_p$), so the potential difference is decreased.

The transformer does **not** increase the energy or the power. If the transformer were 100% efficient, the electrical power output would equal the electrical power input.

### Power in an ideal transformer

For a 100% efficient (ideal) transformer:

$$\text{power output} = \text{power input}$$

$$V_s \times I_s = V_p \times I_p$$

This equation is given on the Physics equation sheet. $V_s \times I_s$ is the power output from the secondary coil and $V_p \times I_p$ is the power input to the primary coil. Power is measured in watts, W.

In a transformer, the potential difference and the current change in **opposite** ways. If a step-up transformer increases the p.d., the current in the secondary coil is smaller (for the same power). If a step-down transformer decreases the p.d., the current in the secondary coil is larger.

### Transformers and the National Grid

The National Grid uses transformers to transmit electrical power efficiently:

1. A **step-up transformer** near the power station increases the potential difference to a very high value (for example, $400\,000\ \text{V}$).
2. The power is transmitted at high p.d. For a given power, power = p.d. × current, so a high p.d. means a **smaller current** in the cables.
3. The energy wasted as thermal energy in the cables depends on the current: the smaller the current, the less heating in the cables (for a fixed cable resistance). This makes transmission more efficient, and thinner, cheaper cables can be used.
4. Near homes and factories, **step-down transformers** reduce the p.d. to a safe value for use (for example, $230\ \text{V}$).

## Key terms

| Term | Meaning |
| --- | --- |
| Transformer | A device that changes the size of an alternating potential difference using electromagnetic induction between two coils. |
| Primary coil | The coil of a transformer connected to the input supply; the coil in which the alternating current produces a changing magnetic field. |
| Secondary coil | The coil of a transformer connected to the output circuit; the changing magnetic field induces a p.d. across it. |
| Iron core | The soft iron core that links the two coils and is easily magnetised, so it carries the changing magnetic field from the primary to the secondary. |
| Step-up transformer | A transformer with more turns on the secondary coil than on the primary coil; it increases the potential difference. |
| Step-down transformer | A transformer with fewer turns on the secondary coil than on the primary coil; it decreases the potential difference. |
| Turns ratio | The ratio $n_p / n_s$ of the number of turns on the two coils, which equals $V_p / V_s$. |
| Alternating current (a.c.) | A current that changes direction repeatedly; needed for a transformer to work. |
| Induced potential difference | The p.d. produced across the secondary coil by the changing magnetic field (generator effect). |
| Power | The rate of energy transfer, measured in watts (W); power = p.d. × current for an electrical supply. |
| National Grid | The network of cables and transformers that distributes electrical power across the country. |
| Generator effect | The induction of a p.d. when the magnetic field around a conductor changes. |

## Worked examples

### Worked example 1: finding the number of turns on the secondary coil (3 marks)

A step-down transformer has $2000$ turns on the primary coil and is connected to a $230\ \text{V}$ alternating supply. It produces an output of $23\ \text{V}$ across the secondary coil. Calculate the number of turns on the secondary coil.

$$n_s = n_p \times \frac{V_s}{V_p} = 2000 \times \frac{23}{230} = 2000 \times 0.10 = 200\ \text{turns}$$

**Answer:** $n_s = 200$ turns (1 mark for rearranging, 1 mark for the value, 1 mark for the correct unit/answer).

### Worked example 2: a step-up transformer (3 marks)

A power station generator produces a p.d. of $230\ \text{V}$ across the primary coil of a step-up transformer. The primary coil has $500$ turns and the secondary coil has $25\,000$ turns. Calculate the output p.d.

$$V_s = V_p \times \frac{n_s}{n_p} = 230 \times \frac{25\,000}{500} = 230 \times 50 = 11\,500\ \text{V}$$

**Answer:** $V_s = 11\,500\ \text{V}$ (or $1.15 \times 10^4\ \text{V}$). (1 mark for substitution, 1 mark for the value, 1 mark for the unit.)

### Worked example 3: current in the primary coil (4 marks)

The step-up transformer in Worked example 2 is 100% efficient. The secondary coil supplies a current of $2.0\ \text{A}$ at $11\,500\ \text{V}$. Calculate the current drawn from the input supply at $230\ \text{V}$.

Power output:

$$P_{\text{out}} = V_s I_s = 11\,500 \times 2.0 = 23\,000\ \text{W}$$

Power input equals power output for a 100% efficient transformer:

$$V_p I_p = V_s I_s \quad \Rightarrow \quad I_p = \frac{V_s I_s}{V_p} = \frac{23\,000}{230} = 100\ \text{A}$$

**Answer:** $I_p = 100\ \text{A}$ (1 mark for using $V_s I_s = V_p I_p$ or calculating the output power, 1 mark for rearranging, 1 mark for the value, 1 mark for the unit). Notice how the step-up transformer makes the p.d. 50 times bigger and the current 50 times smaller for the same power.

### Worked example 4: current in the secondary coil (3 marks)

A 100% efficient transformer has an input p.d. of $230\ \text{V}$ and an input current of $0.10\ \text{A}$. The output p.d. is $46\ \text{V}$. Calculate the output current.

Power input: $P = V_p I_p = 230 \times 0.10 = 23\ \text{W}$.

For 100% efficiency: $V_s I_s = 23\ \text{W}$, so

$$I_s = \frac{23}{46} = 0.50\ \text{A}$$

**Answer:** $I_s = 0.50\ \text{A}$ (2 marks for the working, 1 mark for the unit).

### Worked example 5: why high p.d. is used for transmission (4 marks)

Explain why the National Grid transmits electrical power at a very high potential difference.

**Mark-scheme answer.** A step-up transformer raises the p.d. to a very high value (1 mark). For the same power, a higher p.d. means a smaller current in the transmission cables, because $P = V I$ (1 mark). The energy wasted as thermal energy by heating in the cables depends on the current, so a smaller current means less energy is wasted (1 mark). This makes the transmission more efficient; the p.d. is then stepped down by a step-down transformer to a safe value (for example, $230\ \text{V}$) for homes (1 mark).

## Exam technique and mark-scheme wording

This topic has two equations you must be able to use: $\dfrac{V_p}{V_s} = \dfrac{n_p}{n_s}$ and $V_s I_s = V_p I_p$.

- **1-mark questions** ask for a name, a unit or a reading. Example: "State the unit of potential difference." Model answer: "Volt, V." Example: "State the name of the core material used in a transformer." Model answer: "Iron."
- **2-mark questions** need two points or substitute into an equation. Example: "State why iron is used for the core of a transformer." Answer: "Iron is easily magnetised (1); so it carries the changing magnetic field from the primary coil to the secondary coil (1)."
- **3-mark calculation questions** need the equation, the substitution and the answer with the correct unit. Write the rearranged equation first, then substitute, then give the value with V, turns or A.
- **4-mark questions** combine a calculation with power: calculate the output power using $P = V_s I_s$, then use $V_p I_p = V_s I_s$ to find the input current. Show each step.
- **6-mark extended-response questions** (for example, "Explain how a transformer works and explain why step-up transformers are used in the National Grid") need: primary coil, alternating current, changing magnetic field in the iron core, induced p.d. in the secondary coil, the turns ratio for step-up or step-down, and the transmission advantage of high p.d. with low current. The mark scheme uses levels, so write in full sentences and use key terms correctly.

Rules for calculations:

- Always use the **turns ratio** in the same order as the p.d. ratio: primary values on top, secondary values on the bottom.
- For a 100% efficient transformer, the power input equals the power output; never set the currents equal.
- Check whether the question asks for a **step-up** or **step-down** answer: a step-up transformer has more turns on the secondary coil and a bigger output p.d.

Useful sentence starters:

- "An alternating current in the primary coil produces a changing magnetic field ..."
- "The iron core is easily magnetised, so ..."
- "The changing magnetic field induces a potential difference across the secondary coil because ..."
- "For a 100% efficient transformer, $V_p I_p = V_s I_s$, so ..."

## Common examiner mistakes

1. **Saying a transformer works with direct current.** It only works with alternating current, which produces a changing magnetic field.
2. **Saying a transformer increases power.** For an ideal transformer the power output equals the power input; only the p.d. changes (up) and the current changes (down).
3. **Getting the turns ratio the wrong way up.** $\dfrac{V_p}{V_s} = \dfrac{n_p}{n_s}$: primary values go with primary values.
4. **Using the p.d. ratio for the currents.** The currents are in the opposite ratio: $V_p I_p = V_s I_s$.
5. **Saying the coils are connected by wires.** The coils are linked only by the iron core and its changing magnetic field.
6. **Forgetting to mention the changing magnetic field.** The p.d. is induced in the secondary coil because the field around it is changing.
7. **Forgetting the unit.** Give V for potential difference, turns for the number of turns, A for current and W for power.
8. **Saying laminations or eddy currents are needed in the answer.** The specification says these are not required; focus on the iron core being easily magnetised.

## Self-check quiz

1. Name the three main parts of a basic transformer.
2. Explain why iron is used for the core of a transformer.
3. Explain why a transformer does not work with a steady direct current.
4. A step-up transformer has $400$ turns on the primary coil and $8000$ turns on the secondary coil. The input p.d. is $230\ \text{V}$. Calculate the output p.d.
5. A transformer has an input p.d. of $230\ \text{V}$ and an output p.d. of $23\ \text{V}$. It has $1500$ turns on the primary coil. Calculate the number of turns on the secondary coil.
6. A 100% efficient transformer has an input p.d. of $20\ \text{V}$ and an input current of $1.5\ \text{A}$. Its output p.d. is $5.0\ \text{V}$. Calculate the output current.
7. Explain how a step-up transformer and a step-down transformer are different.
8. Explain why the National Grid transmits power at high potential difference and low current.

```youtube
id: 7RtBUEZbKmI
title: GCSE Physics - How Transformers Work (2026/27 exams)
channel: Cognito
```

```youtube
id: M9ytpIMB5d8
title: GCSE Physics Revision "Transformers" (Triple)
channel: Freesciencelessons
```

## Self-check answers

1. A primary coil, a secondary coil and an iron core (3 marks; 1 each).
2. Iron is easily magnetised (1 mark), so it carries the changing magnetic field from the primary coil to the secondary coil (1 mark).
3. A steady direct current produces a constant magnetic field (1 mark). There is no changing magnetic field around the secondary coil, so no potential difference is induced in it (1 mark).
4. $V_s = V_p \times \dfrac{n_s}{n_p} = 230 \times \dfrac{8000}{400} = 230 \times 20 = 4600\ \text{V}$ (2 marks; 1 mark for substitution, 1 mark for answer; 1 mark for the unit).
5. $n_s = n_p \times \dfrac{V_s}{V_p} = 1500 \times \dfrac{23}{230} = 1500 \times 0.10 = 150$ turns (2 marks; 1 mark for substitution, 1 mark for answer).
6. Power input $= V_p I_p = 20 \times 1.5 = 30\ \text{W}$ (1 mark). For 100% efficiency, $V_s I_s = 30\ \text{W}$ (1 mark), so $I_s = \dfrac{30}{5.0} = 6.0\ \text{A}$ (1 mark). Unit: A (1 mark).
7. A step-up transformer has more turns on the secondary coil than on the primary coil ($n_s > n_p$) and increases the potential difference ($V_s > V_p$) (1 mark). A step-down transformer has fewer turns on the secondary coil than on the primary coil ($n_s < n_p$) and decreases the potential difference ($V_s < V_p$) (1 mark).
8. A higher p.d. gives a smaller current for the same power, because $P = V I$ (1 mark). A smaller current means less energy is wasted as thermal energy by heating in the transmission cables (1 mark), so transmission is more efficient (1 mark). Step-down transformers then reduce the p.d. to a safe value for homes (1 mark).
