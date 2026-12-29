**Specification:** AQA A-Level Physics 7408 — 3.13.5.3 Astable circuits.

## Key facts

An astable circuit has no stable state: it repeatedly switches between two quasi-stable states and so generates a continuous rectangular wave. It needs no external trigger once powered and is used as a clock, tone or pulse generator. A common implementation is the 555 timer in astable mode with an external resistor–capacitor timing network; another is two cross-coupled inverters or logic gates with an RC feedback network. The timing is set by RC time constants. For a 555 astable, T_high ≈ 0.693(R_A + R_B)C, T_low ≈ 0.693 R_B C, so period T ≈ 0.693(R_A + 2R_B)C and frequency f ≈ 1/T. Astable circuits differ from monostable circuits (one stable state, one output pulse) and bistable circuits (two stable states, latch).

## Equations and relationships

- 555 astable: T_high ≈ 0.693(R_A + R_B)C; T_low ≈ 0.693 R_B C
- Period T ≈ 0.693(R_A + 2R_B)C; frequency f ≈ 1/T
- Duty cycle = T_high/T × 100%

## Worked example

A 555 astable uses R_A = 10 kΩ, R_B = 68 kΩ and C = 0.10 μF. T ≈ 0.693 × (10 × 10³ + 2 × 68 × 10³) × 0.10 × 10⁻⁶ = 0.693 × 0.0146 = 0.0101 s. The frequency is f ≈ 1/0.0101 ≈ 99 Hz, and T_high = 0.693 × 78 × 10³ × 0.10 × 10⁻⁶ = 5.41 ms, giving a duty cycle of about 54%.

## Exam tips and common mistakes

**Exam tips**

- Explain astable operation: the circuit has no stable state and oscillates continuously; RC components set the timing.
- Contrast astable (oscillator) with monostable (one-shot pulse) and bistable (two stable states).

**Common mistakes**

- Thinking an astable circuit needs a trigger for every cycle; it oscillates continuously once powered.
- Confusing astable with monostable; a monostable produces one pulse, while an astable is a continuous oscillator.

## Specification link

AQA A-Level Physics 7408, 3.13.5.3 Astable circuits. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
