**Specification:** AQA A-Level Physics 7408 — 3.13.4.2 Non-inverting amplifier configuration.

## Key facts

In a non-inverting amplifier, the input voltage is applied directly to the non-inverting input (+). Negative feedback is provided by a potential divider: R_f connects the output to the inverting input (−), and R₁ connects the inverting input to 0 V. Negative feedback makes V₋ ≈ V₊ = V_in. Since no current enters the op-amp, the divider gives V₋ = V_out R₁/(R₁ + R_f). Therefore V_out/V_in = 1 + R_f/R₁, which is always at least 1 and in phase with the input. The input impedance is very high, making this circuit good for buffering a weak source.

## Equations and relationships

- Gain A = V_out/V_in = 1 + R_f/R₁
- Divider feedback: V₋ = V_out × R₁/(R₁ + R_f) ≈ V_in
- Voltage follower (buffer): gain = 1 when R_f = 0, R₁ open

## Worked example

A non-inverting amplifier has R₁ = 10 kΩ and R_f = 90 kΩ. Gain = 1 + 90/10 = 10. With V_in = 0.20 V, V_out = 2.0 V. The feedback divider gives V₋ = 2.0 × 10/(10 + 90) = 0.20 V, matching V₊ as required.

## Exam tips and common mistakes

**Exam tips**

- Derive the gain by setting V₋ = V₊ = V_in and using the R₁–R_f potential divider equation.
- State the advantages: high input impedance and gain of at least 1 with no phase inversion.

**Common mistakes**

- Using the inverting gain formula −R_f/R_in; non-inverting gain is 1 + R_f/R₁.
- Confusing R₁ and R_f in the feedback divider; R₁ goes from inverting input to ground.

## Specification link

AQA A-Level Physics 7408, 3.13.4.2 Non-inverting amplifier configuration. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
