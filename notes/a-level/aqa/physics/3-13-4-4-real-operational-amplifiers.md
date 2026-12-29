**Specification:** AQA A-Level Physics 7408 — 3.13.4.4 Real operational amplifiers.

## Key facts

Real op-amps differ from the ideal model. They have finite open-loop gain (often 10⁵–10⁷), finite input resistance (very high for FET-input types, lower for bipolar types), non-zero output resistance, input offset voltage and bias current, finite bandwidth and gain–bandwidth product, limited slew rate and output current, and saturation a little inside the supply rails. Common-mode rejection and noise are also finite. Negative feedback makes the closed-loop gain close to the ideal value when the loop gain is large: A_cl = A_OL/(1 + A_OLβ), where β is the feedback fraction. At high frequencies open-loop gain falls, so the ideal virtual-earth approximation becomes less accurate.

## Equations and relationships

- Closed-loop gain: A_cl = A_OL/(1 + A_OLβ), where β = feedback fraction
- If A_OLβ ≫ 1, A_cl ≈ 1/β (set by external components)
- Output saturates inside supply rails; gain–bandwidth product ≈ constant

## Worked example

An op-amp has A_OL = 1.0 × 10⁵ and a feedback fraction β = 0.010, giving ideal non-inverting gain 1/β = 100. Actual gain = 1.0 × 10⁵/(1 + 1.0 × 10⁵ × 0.010) = 1.0 × 10⁵/1001 ≈ 99.9, very close to 100. For a voltage follower β = 1, gain ≈ 0.99999.

## Exam tips and common mistakes

**Exam tips**

- List the main real deviations: finite gain, finite input resistance, non-zero output resistance, offset/bias current, limited bandwidth and slew rate, and rail saturation.
- Explain how negative feedback stabilises gain against open-loop variations when loop gain is large.

**Common mistakes**

- Assuming real op-amps have infinite bandwidth and zero output resistance; real devices have finite gain, bandwidth and drive limits.
- Assuming ideal virtual-earth rules hold for comparator circuits with no negative feedback.

## Specification link

AQA A-Level Physics 7408, 3.13.4.4 Real operational amplifiers. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
