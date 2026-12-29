**Specification:** AQA GCSE Physics 4.2.2 · **Sub-point:** Series and parallel circuits · **Tier:** Combined and Separate Science

## What you need to know

There are two ways of joining electrical components: in **series** and in **parallel**. Some circuits include both series and parallel parts. You must be able to describe the difference between the two, explain qualitatively why adding resistors changes the total resistance, and calculate currents, potential differences and resistances in d.c. series circuits.

### Series circuits

In a **series circuit** the components are joined one after another in a single loop. All the charge must go through every component, one after the other.

- **Current:** There is the **same current through each component**. The current is the same at every point in the single loop, because charge is not used up.
- **Potential difference:** The **total potential difference of the power supply is shared between the components**. The sum of the potential differences across the components equals the potential difference of the supply: $V_{\text{total}} = V_1 + V_2 + \ldots$ A component with the larger resistance receives the larger share of the potential difference, because $V = I R$ and the current $I$ is the same for both.
- **Resistance:** The **total resistance of two components is the sum of the resistance of each component**: $R_{\text{total}} = R_1 + R_2$. For three or more resistors in series, add them all: $R_{\text{total}} = R_1 + R_2 + R_3 + \ldots$

**Why adding resistors in series increases the total resistance.** Each extra resistor is another obstacle in the same path. The charge has to pass through every resistor in turn, so the resistances add together. With a larger total resistance, the current from the same supply is smaller, because $I = V / R_{\text{total}}$.

A **d.c. series circuit** is useful for testing and measuring. For example, an ammeter anywhere in the loop gives the same current, and a component added in series shares the supply potential difference.

### Parallel circuits

In a **parallel circuit** the components are connected on separate branches between the same two points. The circuit splits into branches and then joins back together.

- **Potential difference:** The **potential difference across each component is the same**. Each branch is connected directly across the supply, so each branch gets the full supply potential difference (provided there is no other component in series with the branches).
- **Current:** The **total current through the whole circuit is the sum of the currents through the separate components**: $I_{\text{total}} = I_1 + I_2 + \ldots$ Charge splits at a junction and rejoins afterwards, because the total current into a junction equals the total current out.
- **Resistance:** The **total resistance of two resistors in parallel is less than the resistance of the smallest individual resistor**. You are **not** required to calculate the total resistance of two resistors in parallel, but you can show the result from $R = V / I_{\text{total}}$.

**Why adding resistors in parallel decreases the total resistance.** Each extra parallel resistor provides an **extra path** for charge to flow through. With more paths, the total current from the supply is larger for the same potential difference. Since $R = V / I$, a larger total current means a smaller total resistance. The total resistance is always less than the smallest branch resistance.

### Series and parallel compared

| Property | Series | Parallel |
| --- | --- | --- |
| Path for charge | One path only | More than one branch |
| Current | Same through every component | Total current splits between branches; branch currents add to the total |
| Potential difference | Supply pd is shared between the components | Same pd across each branch (equal to the supply pd) |
| Total resistance | $R_{\text{total}} = R_1 + R_2 + \ldots$ | Less than the smallest resistor; adding more branches decreases it further |
| If one component breaks | The whole circuit stops working | Other branches still work |
| Typical use | Testing circuits; decorative lights in a single loop | Domestic wiring; on/off switches for separate parts of a circuit |

### Circuits with both parts

Some circuits contain a series part and a parallel part. Work through them in stages. Find the current through the series part first, or the potential difference across the parallel branches first, then use those values to find the quantities in the other part. Apply the series rules to the series part and the parallel rules to each branch.

## Key terms

| Term | Meaning |
| --- | --- |
| Series circuit | A circuit in which components are joined one after another in a single loop. |
| Parallel circuit | A circuit in which components are connected on separate branches across the same two points. |
| Total resistance | The combined resistance of all the components in a circuit, in ohms ($\Omega$). |
| Equivalent resistance | The single resistance that would give the same current and potential difference as a combination of resistors; for resistors in series it is the sum of their resistances. |
| Potential difference | The energy transferred per coulomb of charge between two points; measured in volts (V). |
| Current | The rate of flow of electrical charge; measured in amperes (A). |
| Junction | A point in a circuit where a wire splits or joins. |
| Branch | One path between two junctions in a parallel circuit. |
| D.C. | Direct current: a current that flows in one direction only. |

## Worked examples

**Worked example 1 – two resistors in series.**

A 12 V battery is connected in series with a 4.0 $\Omega$ resistor and an 8.0 $\Omega$ resistor.

(a) Calculate the total resistance. (b) Calculate the current through each resistor. (c) Calculate the potential difference across each resistor and check that it adds up to the supply pd.

**Answer.**

(a) $R_{\text{total}} = R_1 + R_2 = 4.0\ \Omega + 8.0\ \Omega = 12\ \Omega$.

(b) $I = \dfrac{V}{R_{\text{total}}} = \dfrac{12\ \text{V}}{12\ \Omega} = 1.0\ \text{A}$. The current is **1.0 A through each resistor**, because the current is the same at every point in a series circuit.

(c) $V_1 = I R_1 = 1.0\ \text{A} \times 4.0\ \Omega = 4.0\ \text{V}$; $V_2 = I R_2 = 1.0\ \text{A} \times 8.0\ \Omega = 8.0\ \text{V}$. Check: $4.0\ \text{V} + 8.0\ \text{V} = 12\ \text{V}$, equal to the supply pd.

**Worked example 2 (exam-style) – finding a missing resistance in series.**

A 10.0 V supply is connected in series with resistor $R_1$ and resistor $R_2$. The potential difference across $R_1$ is 6.0 V and its resistance is 12 $\Omega$.

(a) Calculate the current in the circuit. (b) Calculate the resistance of $R_2$.

**Answer.**

(a) The current is the same through $R_1$ and the rest of the series circuit: $I = \dfrac{V_1}{R_1} = \dfrac{6.0\ \text{V}}{12\ \Omega} = 0.50\ \text{A}$.

(b) The potential differences in series add up to the supply pd, so $V_2 = 10.0\ \text{V} - 6.0\ \text{V} = 4.0\ \text{V}$. Then $R_2 = \dfrac{V_2}{I} = \dfrac{4.0\ \text{V}}{0.50\ \text{A}} = 8.0\ \Omega$.

**Worked example 3 – two resistors in parallel.**

A 6.0 V supply is connected across two parallel branches. Branch 1 has a 12 $\Omega$ resistor and branch 2 has a 6.0 $\Omega$ resistor.

(a) Calculate the current in each branch. (b) Calculate the total current from the supply. (c) Show that the total resistance is less than 6.0 $\Omega$.

**Answer.**

(a) The potential difference across each branch equals the supply pd, 6.0 V. $I_1 = \dfrac{6.0\ \text{V}}{12\ \Omega} = 0.50\ \text{A}$; $I_2 = \dfrac{6.0\ \text{V}}{6.0\ \Omega} = 1.0\ \text{A}$.

(b) $I_{\text{total}} = I_1 + I_2 = 0.50\ \text{A} + 1.0\ \text{A} = 1.50\ \text{A}$.

(c) Total resistance $= \dfrac{V}{I_{\text{total}}} = \dfrac{6.0\ \text{V}}{1.50\ \text{A}} = 4.0\ \Omega$. This is less than the smallest resistor, 6.0 $\Omega$.

**Worked example 4 – adding a resistor in series.**

A 6.0 V battery is connected to a 3.0 $\Omega$ resistor and the current is 2.0 A. A second 3.0 $\Omega$ resistor is added in series. Explain what happens to the current.

**Answer.** With one resistor, $R_{\text{total}} = 3.0\ \Omega$ and $I = 6.0/3.0 = 2.0\ \text{A}$. With the second resistor in series, $R_{\text{total}} = 3.0 + 3.0 = 6.0\ \Omega$. The current becomes $I = 6.0/6.0 = 1.0\ \text{A}$. Adding a resistor in series increases the total resistance, so the current halves.

## Exam technique and mark-scheme wording

**1-mark questions.** Often "State the resistance of a 4 $\Omega$ and a 6 $\Omega$ resistor connected in series" (10 $\Omega$) or "State how the potential difference across each branch of a parallel circuit compares" (it is the same).

**2-mark questions.** Often "Describe the difference between a series and a parallel circuit."

- **Mark-scheme wording:** "In a series circuit components are connected in one loop, while in a parallel circuit components are connected on separate branches (1). In series the current is the same through each component; in parallel the potential difference across each component is the same (1)."

**3-mark calculations.** Show the rule you use, the substitution and the answer with units.

- *Example:* "Two resistors in series: $R_{\text{total}} = 4 + 6 = 10\ \Omega$ (1); $I = V/R = 12/10 = 1.2\ \text{A}$ (1); the current is the same through both resistors (1)."

**4-mark questions.** Often "Explain why adding resistors in parallel decreases the total resistance."

- **Model answer:** "Adding a resistor in parallel provides an extra path for the charge to flow through (1). The total current from the supply increases for the same potential difference (1). The total resistance is given by $R = V/I_{\text{total}}$ (1). A larger total current gives a smaller total resistance, so the total resistance is less than the smallest branch resistance (1)."

**6-mark extended response.** A typical question: "Compare series and parallel circuits for connecting two lamps to a cell. Include current, potential difference and what happens if one lamp breaks."

- **Model sentences:** "In series the lamps form one loop; the current through each lamp is the same (1). The potential difference of the cell is shared between the lamps, so each lamp is dimmer than it would be on its own (1). The total resistance is the sum of the two lamp resistances (1). If one lamp breaks the circuit is broken so both lamps go out (1). In parallel each lamp is on its own branch; the potential difference across each lamp equals the cell pd (1). The currents in the branches add to the total current and the total resistance is less than the resistance of one lamp, so each lamp is bright independently (1)."

**Equations.** $R_{\text{total}} = R_1 + R_2$ (for series), $V = I R$, $Q = I t$ and the parallel rules from this sub-topic. $V = I R$ is on the Physics Equations Sheet for 2025–2027; learn the series and parallel rules by heart.

## Common examiner mistakes

- Adding the currents in a series circuit instead of the potential differences.
- Adding the potential differences in a parallel circuit instead of the currents.
- Using $R_{\text{total}} = R_1 + R_2$ for resistors in parallel.
- Forgetting that the potential difference across each parallel branch is the same as the supply pd.
- Saying that the total resistance in parallel is the sum of the resistances.
- Mixing units: mA to A and k$\Omega$ to $\Omega$.
- Using the supply pd as the pd across one resistor in a series circuit. In series the supply pd is shared.
- Thinking a lamp stays lit in series when another lamp breaks.
- Rounding too early in a multi-step calculation.

## Self-check quiz

1. State what happens to the current at every point in a series circuit. **(1 mark)**
2. State the rule for the total resistance of two resistors connected in series. **(1 mark)**
3. State the rule for the potential difference across each component in a parallel circuit. **(1 mark)**
4. A 12 V battery is connected in series with a 4.0 $\Omega$ resistor and an 8.0 $\Omega$ resistor. Calculate the current and the potential difference across each resistor. **(4 marks)**
5. Two resistors are connected in parallel across a 6.0 V supply: 12 $\Omega$ and 6.0 $\Omega$. Calculate the current in each branch and the total current from the supply. **(3 marks)**
6. Explain why adding resistors in parallel decreases the total resistance. **(3 marks)**
7. Explain why adding resistors in series increases the total resistance. **(2 marks)**
8. A student says "the current used by the first lamp leaves less current for the second lamp in series". Explain why the student is wrong. **(2 marks)**

```youtube
id: CEBfn4ndQWI
title: GCSE Physics Revision "Current in Series Circuits"
channel: Freesciencelessons
```

```youtube
id: JhBrAmQYr2g
title: GCSE Physics Revision "Current in Parallel Circuits"
channel: Freesciencelessons
```

## Self-check answers

1. The current is the same at every point in the circuit. (1)
2. Total resistance $= R_1 + R_2$ (the sum of the two resistances). (1)
3. The potential difference across each component is the same. (1)
4. $R_{\text{total}} = 4.0 + 8.0 = 12\ \Omega$ (1); $I = V/R_{\text{total}} = 12/12 = 1.0\ \text{A}$ (1); $V_1 = IR_1 = 4.0\ \text{V}$ (1); $V_2 = IR_2 = 8.0\ \text{V}$ (1).
5. $I_1 = 6.0/12 = 0.50\ \text{A}$ (1); $I_2 = 6.0/6.0 = 1.0\ \text{A}$ (1); $I_{\text{total}} = 0.50 + 1.0 = 1.5\ \text{A}$ (1).
6. The extra resistor provides another path for the charge (1); the total current from the supply is larger for the same pd (1); since $R = V/I$, a larger total current means a smaller total resistance (1).
7. The current must pass through each resistor in turn, so the resistances add (1); the total resistance is larger, so the current is smaller for the same pd (1).
8. Charge is not used up by the lamp (1). In a single series loop the same charge passes every point each second, so the current is the same through both lamps (1).
