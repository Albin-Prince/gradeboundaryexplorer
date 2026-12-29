**Specification:** AQA A-Level Physics 7408 — 3.13.4.1 Inverting amplifier configuration.

## Key facts

In an inverting amplifier, the non-inverting input (+) is connected to 0 V (ground). The input voltage V_in is applied through resistor R_in to the inverting input (−), and a feedback resistor R_f connects the output back to the inverting input. Negative feedback holds the inverting input at a virtual earth (≈0 V) because V₊ = 0 V and V₋ ≈ V₊. No current enters the op-amp, so the input current I = V_in/R_in flows through R_f. The output is therefore V_out = −(R_f/R_in)V_in, giving voltage gain A = −R_f/R_in. The input resistance of the circuit is approximately R_in.

## Equations and relationships

- Gain A = V_out/V_in = −R_f/R_in
- V_out = −(R_f/R_in)V_in
- Virtual earth: V₋ ≈ 0 V; I = V_in/R_in = −V_out/R_f

## Worked example

An inverting amplifier has R_in = 10 kΩ, R_f = 100 kΩ and V_in = 0.50 V. Gain = −100/10 = −10, so V_out = −5.0 V (provided the negative supply rail allows it). The input current is 0.50/10 kΩ = 50 μA, which flows through R_f and produces a 5.0 V drop.

## Exam tips and common mistakes

**Exam tips**

- Derive the gain using virtual earth: current through R_in equals current through R_f because no current enters the op-amp.
- Check output saturation against the supply rails.

**Common mistakes**

- Forgetting the inversion sign and using +R_f/R_in.
- Assuming the inverting input is at 0 V without negative feedback operating; virtual earth requires negative feedback.

## Specification link

AQA A-Level Physics 7408, 3.13.4.1 Inverting amplifier configuration. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
