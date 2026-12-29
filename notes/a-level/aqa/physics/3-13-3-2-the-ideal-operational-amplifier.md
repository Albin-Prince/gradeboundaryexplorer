**Specification:** AQA A-Level Physics 7408 — 3.13.3.2 The ideal operational amplifier.

## Key facts

An operational amplifier (op-amp) is a high-gain differential voltage amplifier with an inverting input (−), a non-inverting input (+) and one output. Its open-loop output is V_out = A_OL(V₊ − V₋), where the open-loop gain A_OL is very large, and the output is limited by the positive and negative supply rails. An ideal op-amp has infinite open-loop gain, infinite input impedance (zero input current), zero output impedance and infinite bandwidth, with no offset. When negative feedback is applied, these assumptions lead to two key rules: the input currents are zero, and the two inputs are at almost the same potential (virtual short). These rules make negative-feedback circuit gains depend only on external resistors.

## Equations and relationships

- V_out = A_OL(V₊ − V₋), with A_OL → ∞ for ideal op-amp
- Negative feedback: V₊ ≈ V₋ and input currents ≈ 0
- Output saturates within the supply rails (e.g., ±12 V rails give output near ±10.5 V)

## Worked example

An ideal op-amp has 1.0 V at both inputs, so the differential input is zero and the output stays at a finite value set by feedback. In an inverting amplifier with R_in = 10 kΩ, R_f = 100 kΩ and V_in = 1.0 V, ideal gain = −R_f/R_in = −10, giving V_out = −10 V if the supply rails exceed ±10 V.

## Exam tips and common mistakes

**Exam tips**

- State the two ideal negative-feedback assumptions: input currents are zero and the input terminals are at the same potential.
- Check the supply rails: an op-amp output cannot exceed its supply voltages and saturates near them.

**Common mistakes**

- Applying virtual-earth/equal-input assumptions when there is no negative feedback, such as in a comparator.
- Thinking a real op-amp output can reach or exceed the supply rails; it saturates inside them.

## Specification link

AQA A-Level Physics 7408, 3.13.3.2 The ideal operational amplifier. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
