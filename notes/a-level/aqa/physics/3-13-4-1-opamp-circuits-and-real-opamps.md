**Specification:** AQA A-Level Physics 7408 — 3.13.4.1 Inverting amplifier, 3.13.4.2 Non-inverting amplifier, 3.13.4.3 Summing amplifier and 3.13.4.4 Real operational amplifiers (A-level only).

## 1. Inverting amplifier

In an **inverting amplifier**, the non-inverting input is earthed and the input signal is applied through resistor $R_{\text{in}}$ to the inverting input. A feedback resistor $R_f$ connects the output back to the inverting input (negative feedback). The inverting input is a virtual earth (about 0 V), so the input current is $V_{\text{in}}/R_{\text{in}}$ and flows through $R_f$. The voltage gain is

$$G=\frac{V_{\text{out}}}{V_{\text{in}}}=-\frac{R_f}{R_{\text{in}}}.$$

The minus sign shows the output is inverted (180° out of phase). Input impedance is approximately $R_{\text{in}}$.

## 2. Non-inverting amplifier

In a **non-inverting amplifier**, the input signal is applied to the non-inverting input, and negative feedback from the output to the inverting input is provided by a potential divider ($R_f$ from output to inverting input, $R_1$ from inverting input to earth). The gain is

$$G=1+\frac{R_f}{R_1}.$$

The output is in phase with the input and the gain is always at least 1. Input impedance is very high. This configuration is useful as a buffer amplifier because it draws negligible current from the source.

## 3. Summing amplifier

A **summing amplifier** is an inverting amplifier with several inputs connected through separate resistors to the same virtual-earth inverting input. Each input current adds at the virtual earth, so the output is a weighted sum:

$$V_{\text{out}}=-R_f\left(\frac{V_1}{R_1}+\frac{V_2}{R_2}+\frac{V_3}{R_3}\right).$$

If all input resistors are equal, the output is proportional to the sum (inverted) of the inputs. Summing amplifiers are used in audio mixers and analogue computers.

## 4. Real op-amps

Real op-amps differ from the ideal model:

- **Finite open-loop gain** (typically $10^5$–$10^7$); negative feedback makes the closed-loop gain depend on external resistors.
- **Input bias current** flows into the inputs and can create offset voltages across source resistances.
- **Input offset voltage** means output is not exactly zero when inputs are equal.
- **Slew rate** limits how fast the output can change; this limits high-frequency large-signal performance.
- **Gain–bandwidth product** is constant, so higher closed-loop gain reduces bandwidth.
- Output **saturates** at voltages near the supply rails.

**Worked example.** An inverting amplifier has $R_{\text{in}}=10\text{ k}\Omega$ and $R_f=47\text{ k}\Omega$. Gain $=-47/10=-4.7$. With $V_{\text{in}}=0.20\text{ V}$, $V_{\text{out}}=-0.94\text{ V}$. For a non-inverting amplifier with $R_f=47\text{ k}\Omega$ and $R_1=10\text{ k}\Omega$, gain $=1+4.7=5.7$.

## 5. Exam tips and common mistakes

- Identify the configuration from where the input is applied.
- Use the virtual-earth assumption for inverting circuits.
- Remember gain is set by external resistor ratios, not the op-amp's open-loop gain.
- Do not drop the minus sign for an inverting amplifier.
- Do not write non-inverting gain as $R_f/R_1$; it is $1+R_f/R_1$.
- Do not assume the output can exceed the supply rails; it clips or saturates.

## 6. Specification link

AQA A-Level Physics 7408, 3.13.4.1–3.13.4.4 (A-level only).
