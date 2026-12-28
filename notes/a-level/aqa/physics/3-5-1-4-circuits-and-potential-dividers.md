**Specification:** AQA A-Level Physics 7408 — 3.5.1.4 Circuits and 3.5.1.5 Potential divider.

## 1. Series and parallel circuits

In a **series** circuit there is one path for current, so the current is the same at every point. The total potential difference is the sum of the p.d.s across components, and total resistance is $R_{\text{total}}=R_1+R_2+\dots$. In a **parallel** circuit the potential difference is the same across each branch, the total current is the sum of branch currents, and

$$\frac{1}{R_{\text{total}}}=\frac{1}{R_1}+\frac{1}{R_2}+\dots$$

These rules follow from conservation of charge (current at a junction) and conservation of energy (p.d. around a loop), which are Kirchhoff's first and second laws. Ammeters are connected in series and have low resistance; voltmeters are connected in parallel and have high resistance.

## 2. Potential dividers

A **potential divider** consists of two or more resistors in series across a supply $V_{\text{in}}$. The output voltage across resistor $R_2$ is

$$V_{\text{out}}=V_{\text{in}}\frac{R_2}{R_1+R_2}.$$

A variable resistor gives a variable output. Replacing one resistor with a **thermistor** or **LDR** produces a sensor circuit whose output voltage changes with temperature or light intensity. For example, if the thermistor is $R_2$ (to ground) and its resistance falls as temperature rises, $V_{\text{out}}$ falls; if it is $R_1$ (top), $V_{\text{out}}$ rises as temperature rises.

**Worked example.** A 12 V supply is connected across a 6.0 kΩ resistor in series with a thermistor of resistance 3.0 kΩ. Output across the thermistor: $V_{\text{out}}=12\times\frac{3.0}{6.0+3.0}=4.0\text{ V}$. If temperature rises and the thermistor resistance falls to 1.5 kΩ, $V_{\text{out}}=12\times\frac{1.5}{6.0+1.5}=2.4\text{ V}$.

## 3. Exam tips

- Reduce networks step by step: parallel branches first, then series.
- For sensor circuits, state which resistance rises or falls and how that changes the share of voltage.
- Remember that adding a load in parallel with the output resistor changes the divider ratio.

## 4. Common mistakes

- Adding parallel resistances directly instead of using reciprocals.
- Connecting an ammeter in parallel or a voltmeter in series.
- Ignoring the internal resistance of the supply or the load in a potential divider.

## 5. Specification link

AQA A-Level Physics 7408, 3.5.1.4 Circuits and 3.5.1.5 Potential divider.
