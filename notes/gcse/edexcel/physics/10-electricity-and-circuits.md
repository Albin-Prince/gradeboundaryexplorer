**Spec:** Edexcel GCSE Physics 1PH0 Topic 10 (10.1–10.42) · Edexcel GCSE Combined Science 1SC0 (shared, Paper 6)
**Tier/availability:** Foundation and Higher · Combined Science and Separate Physics

## 1. Atoms, charge and current

An atom has a tiny positive **nucleus** made of **protons** (charge $+1$, relative mass 1) and **neutrons** (charge 0, relative mass 1). **Electrons** move around the nucleus, have charge $-1$, and have almost no mass. Objects become charged when electrons move from one object to another.

**Electric current** is the rate of flow of electric charge. In a metal, the charge carriers are free electrons.

$$Q = I t$$

- $Q$ = charge, in coulombs (C)
- $I$ = current, in amperes (A)
- $t$ = time, in seconds (s)

In a series circuit, current is the same everywhere. At a junction in a parallel circuit, the current entering equals the total current leaving (current is conserved). Conventional current flows from positive to negative; electrons flow the other way.

## 2. Circuit diagrams and meters

You must recognise and draw these symbols: cell, battery, switch, voltmeter, ammeter, fixed resistor, variable resistor, lamp, motor, diode, thermistor, light-dependent resistor (LDR) and LED.

- An **ammeter** is connected in **series** to measure current.
- A **voltmeter** is connected in **parallel** with a component to measure potential difference.
- A **variable resistor** changes resistance in a circuit and so changes current.

## 3. Potential difference, resistance and Ohm's law

**Potential difference (p.d.)** is the energy transferred per coulomb of charge. One volt is one joule per coulomb ($1\ \text{V} = 1\ \text{J/C}$).

$$E = Q V$$

$$\text{so} \qquad V = I R$$

- $V$ = potential difference, in volts (V)
- $E$ = energy transferred, in joules (J)
- $Q$ = charge, in coulombs (C)
- $R$ = resistance, in ohms ($\Omega$)
- $I$ = current, in amperes (A)

**Resistance** measures how hard it is for charge to flow. A larger resistance gives a smaller current for the same p.d.

| Component | How current changes with p.d. | What happens to resistance |
| --- | --- | --- |
| Fixed resistor at constant temperature | Current is directly proportional to p.d. | Constant (ohmic conductor) |
| Filament lamp | Graph curves; current is not proportional to p.d. | Increases as the lamp heats up |
| Diode | Current flows in one direction only above a small threshold p.d. | Very high in reverse; low in forward direction |
| Thermistor (NTC) | Current rises on heating | Resistance decreases as temperature rises |
| LDR | Current rises in brighter light | Resistance decreases as light intensity rises |

The **Core Practical** investigations test the $I$–$V$ relationship for a resistor and a filament lamp, and compare series and parallel circuits. Vary p.d. with a variable power supply or variable resistor. Reverse the connections to get negative values. Plot $I$ against $V$; the gradient is $1/R$.

## 4. Series and parallel circuits

| Feature | Series | Parallel |
| --- | --- | --- |
| Current | Same at every point: $I = I_1 = I_2$ | Splits between branches: $I = I_1 + I_2$ |
| Potential difference | Shared between components: $V = V_1 + V_2$ | Same across each branch: $V = V_1 = V_2$ |
| Resistance | $R = R_1 + R_2$ (total increases) | $\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2}$ (total decreases) |
| If one component breaks | The circuit stops working | Other branches still work |

Adding a resistor in series increases the total resistance. Adding a resistor in parallel gives the charge extra paths, so total resistance decreases.

![Series and parallel circuits](../../../images/edexcel/physics/edex2-series-parallel.png)

### Worked example: series and parallel

A 6.0 V battery is connected to a 10 $\Omega$ resistor and a 20 $\Omega$ resistor.

**In series:** total resistance $R = 10 + 20 = 30\ \Omega$.

$$I = \frac{V}{R} = \frac{6.0}{30} = 0.20\ \text{A}$$

The p.d. across the 10 $\Omega$ resistor is $V = I R = 0.20 \times 10 = 2.0\ \text{V}$.

**In parallel:** $\frac{1}{R} = \frac{1}{10} + \frac{1}{20} = \frac{3}{20}$, so $R = 6.67\ \Omega$. Total current is larger than for the same resistors in series.

## 5. Energy transfers and power

When current flows through a resistor, electrons collide with the ions in the metal lattice. This transfers energy to the thermal store of the resistor and then to the surroundings. This heating effect is useful in heaters and filament lamps, but wasteful in wires carrying electricity to devices. Thick, low-resistance wires reduce unwanted heating.

The total energy transferred by a device is:

$$E = V I t$$

**Power** is the energy transferred per second, measured in watts (W). One watt is one joule per second.

$$P = \frac{E}{t} = V I = I^2 R$$

### Worked example: power and energy

A 230 V heater draws a current of 5.0 A for 2.0 minutes. Find its power and the energy it transfers.

$$P = V I = 230 \times 5.0 = 1150\ \text{W}$$

$$t = 2.0 \times 60 = 120\ \text{s}$$

$$E = P t = 1150 \times 120 = 138\,000\ \text{J} = 1.38 \times 10^5\ \text{J}$$

## 6. Mains electricity and safety

**Direct current (d.c.)** flows in one direction only. Cells and batteries supply d.c. **Alternating current (a.c.)** changes direction repeatedly. The UK mains supply is a.c. at about 230 V and 50 Hz (50 cycles per second).

- The **live wire** carries the alternating potential difference (about 230 V relative to earth). It is dangerous to touch.
- The **neutral wire** completes the circuit and is at about 0 V relative to earth.
- The **earth wire** is at 0 V and carries current only if a fault lets the live wire touch a metal case.

Switches and fuses must be placed in the **live** wire so the appliance is disconnected from the high voltage when off or faulty. A **fuse** melts when current is too high; a **circuit breaker** trips and can be reset. Both break the live wire when a fault occurs. The earth wire and a metal case make a low-resistance path to earth, so a large current blows the fuse and protects the user from a shock.

A connection between live and earth is very dangerous because a large current can flow through a person or through the casing of an appliance. Power ratings show how much energy an appliance transfers per second: a 3 kW kettle transfers energy much faster than a 100 W lamp.

## Exam tips

- Always convert minutes to seconds before using $Q = I t$ and $E = V I t$.
- When calculating parallel resistance, calculate $\frac{1}{R}$ first and then take the reciprocal at the end.
- Read the axes of $I$–$V$ graphs carefully. The gradient of a $V$–$I$ graph is resistance; the gradient of an $I$–$V$ graph is $1/R$.
- Say "the p.d. across the component" or "the current through the component".

## Common mistakes

- Connecting an ammeter in parallel or a voltmeter in series.
- Thinking electrons travel from positive to negative; conventional current is from positive to negative, electrons move the other way.
- Saying a parallel resistor "slows" current. It decreases the total resistance and increases the total current.
- Forgetting that the resistance of a filament lamp increases as temperature rises.
- Placing a switch in the neutral wire. It must be in the live wire.
