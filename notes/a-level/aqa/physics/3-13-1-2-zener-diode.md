**Specification:** AQA A-Level Physics 7408 — 3.13.1.2 Zener diode.

## Key facts

A Zener diode is designed to work in reverse breakdown at a well-defined Zener voltage V_Z. In forward bias it conducts like a normal diode; in reverse bias the current is tiny until the reverse voltage reaches V_Z, then increases sharply while the voltage across the diode stays nearly constant. This makes it useful as a voltage reference or simple voltage regulator and for protection. It must be connected in reverse bias with a series resistor to limit current. The series resistor drops V_in − V_Z; the current through it equals the Zener current plus any load current.

## Equations and relationships

- Zener in reverse breakdown: V_out ≈ V_Z
- Series resistor: R_s = (V_in − V_Z)/(I_Z + I_L)
- Power in Zener: P_Z = V_Z I_Z

## Worked example

A 12 V supply feeds a 5.1 V Zener diode through a 330 Ω series resistor with no load. I_Z = (12 − 5.1)/330 = 20.9 mA and P_Z = 5.1 × 0.0209 = 0.107 W. If a load takes 10 mA, the Zener current falls to 10.9 mA while V_out stays near 5.1 V.

## Exam tips and common mistakes

**Exam tips**

- Draw the Zener I–V characteristic with a sharp reverse breakdown at V_Z and explain why it is operated reverse-biased.
- Calculate the series resistor from the supply voltage, Zener voltage and total current, and check the Zener power rating.

**Common mistakes**

- Connecting a Zener diode in forward bias for voltage regulation; it must be reverse-biased at breakdown.
- Forgetting the series resistor; without it the Zener current can rise dangerously.

## Specification link

AQA A-Level Physics 7408, 3.13.1.2 Zener diode. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
