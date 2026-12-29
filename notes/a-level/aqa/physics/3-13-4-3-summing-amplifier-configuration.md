**Specification:** AQA A-Level Physics 7408 — 3.13.4.3 Summing amplifier configuration.

## Key facts

An inverting summing amplifier has several input voltages V₁, V₂, V₃ connected through resistors R₁, R₂, R₃ to the inverting input (−), with the non-inverting input grounded and feedback resistor R_f from output to inverting input. Negative feedback creates a virtual earth at the inverting input (V₋ ≈ 0 V). Input currents Vi/Ri do not enter the op-amp and instead add through R_f. Hence V_out = −R_f(V₁/R₁ + V₂/R₂ + V₃/R₃). If all input resistors equal R, the output is the inverted scaled sum −(R_f/R)(V₁ + V₂ + V₃). It is used in audio mixers, digital-to-analogue conversion and analogue computing.

## Equations and relationships

- V_out = −R_f(V₁/R₁ + V₂/R₂ + V₃/R₃)
- If R₁ = R₂ = R₃ = R: V_out = −(R_f/R)(V₁ + V₂ + V₃)
- Virtual earth: V₋ ≈ 0 V; each input current Vi/Ri adds

## Worked example

A summing amplifier has R₁ = R₂ = R₃ = R_f = 10 kΩ, with V₁ = 0.20 V, V₂ = 0.40 V and V₃ = −0.10 V. Then V_out = −1 × (0.20 + 0.40 − 0.10) = −0.50 V. With R_f = 20 kΩ, the output would be −1.0 V.

## Exam tips and common mistakes

**Exam tips**

- Use virtual earth and zero input current: the currents from all input branches add at the inverting node and flow through R_f.
- Explain weighting: different input resistors scale inputs differently; output is inverted.

**Common mistakes**

- Adding input voltages directly without scaling when input resistors are unequal.
- Forgetting the inversion sign and output saturation limits.

## Specification link

AQA A-Level Physics 7408, 3.13.4.3 Summing amplifier configuration. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
