**Specification:** AQA A-Level Physics 7408 — 3.13.1.1 MOSFET, 3.13.1.2 Zener diode, 3.13.1.3 Photodiode and 3.13.1.4 Hall effect sensor (A-level only).

## 1. MOSFET

A **metal-oxide-semiconductor field-effect transistor (MOSFET)** is a voltage-controlled device with source, drain and gate terminals. In an enhancement-mode n-channel MOSFET, a positive gate–source voltage above the threshold voltage creates a conducting channel between drain and source, allowing current to flow. The gate is insulated from the channel by a thin oxide layer, so the input resistance is extremely high and the gate draws almost no current. MOSFETs are used as electronic switches in digital circuits, power supplies and amplifiers. They are sensitive to static electricity, which can damage the gate oxide.

## 2. Zener diode

A **Zener diode** is a p-n junction designed to operate reliably in reverse breakdown at a well-defined **Zener voltage** $V_Z$ (for example 5.1 V). In forward bias it conducts like an ordinary diode; in reverse bias above $V_Z$ it conducts heavily while keeping the voltage across it approximately constant. With a series resistor to limit current, a Zener diode provides a stable voltage reference or simple voltage regulator. The Zener voltage depends on doping; heat dissipation limits the current.

## 3. Photodiode

A **photodiode** is a p-n junction operated in reverse bias. Light absorbed near the junction creates electron–hole pairs, which are separated by the junction field and produce a reverse **photocurrent** approximately proportional to light intensity. Photodiodes are fast and are used in optical fibre receivers, light meters, remote controls and cameras. In the dark only a small reverse saturation current flows.

## 4. Hall effect sensor

When a current $I$ flows through a thin conducting or semiconducting slab of thickness $t$ in a magnetic field $B$ perpendicular to the slab, charge carriers are deflected to one side by the magnetic force. This creates a transverse **Hall voltage**

$$V_H=\frac{BI}{nqt},$$

where $n$ is charge carrier number density and $q$ the carrier charge. The Hall voltage is proportional to $B$ and depends on the material and thickness. Hall sensors are used to measure magnetic flux density, detect position, measure rotational speed (for example in ABS wheel sensors) and sense current without breaking the circuit.

**Worked example.** A Hall probe in a field of 0.20 T carries a current of 5.0 mA. With $n=1.0\times10^{23}\text{ m}^{-3}$, $t=0.10\text{ mm}$, $q=e$: $V_H=BI/(nqt)=0.20\times5.0\times10^{-3}/(1.0\times10^{23}\times1.60\times10^{-19}\times1.0\times10^{-4})=6.25\times10^{-4}\text{ V}$.

## 5. Exam tips and common mistakes

- Link each device to its key characteristic and one practical use.
- For the Hall effect, state that the Hall voltage is proportional to $B$ and $I$ and inversely proportional to $nqt$.
- For a Zener regulator, calculate the series resistor from $(V_{\text{in}}-V_Z)/I$.
- Do not say that a MOSFET gate current controls the channel; it is gate voltage.
- Use a photodiode in reverse bias for light detection.
- Do not confuse designed Zener breakdown with ordinary diode reverse breakdown.

## 6. Specification link

AQA A-Level Physics 7408, 3.13.1.1–3.13.1.4 (A-level only).
