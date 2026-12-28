# AQA GCSE Engineering 8852 — systems

Source: AQA GCSE Engineering Specification 8852 (specification for first teaching in 2017, exams from 2019), AQA subject content for systems. Rewritten in our own words; AQA is the source.

## 1. What a system is

A **system** is a set of parts that work together to do a job. In engineering, a system takes something in, does something with it, and produces something out.

The simplest way to describe a system is a **block diagram**: input → process → output. You can also describe a system with a **schematic drawing** (for electrical/electronic systems) or a **flow chart** (for the steps in a process or program).

Example: a simple lamp on a switch.
- Input: a finger pressing the switch (or a sensor signal).
- Process: the switch closes the circuit.
- Output: the lamp lights.

A big system is often made of smaller **sub-systems**. A car braking system, for example, has a mechanical sub-system (linkage, pads), a hydraulic sub-system (fluid, cylinders) and possibly an electronic sub-system (sensors, control). You should be able to split a system into its sub-systems and label what each one does.

## 2. Mechanical systems

Mechanical systems move, transmit or change force and motion.

### Linkages
A **linkage** is a set of rigid parts connected by pivots so that motion at one point creates a different motion somewhere else.
- What it does: turns one kind of movement into another, often changing direction or distance.
- Example: the linkage in a bicycle brake takes a small pull on the lever and turns it into a larger push on the brake block.
- Sketch idea: draw two bars joined by a pivot, one fixed, one moved by hand, and show how the far end moves in a different direction.

### Conversion of motion
Mechanical systems often change one motion into another.
- **Rotary to reciprocating**: a spinning motion becomes a back-and-forth motion. Example: a piston in an engine, or a saw that goes up and down from a rotating drive.
- **Linear to oscillating**: a straight push/pull becomes a repeated back-and-forth. Example: a pump handle that rocks back and forth from a steady push.
- Sketch idea: draw a crank turning a slider, or a slotted lever sliding a pin, and label the input motion and output motion.

### Gear trains, chains and sprockets
A **gear train** is a row of gears where one drives the next. A **chain and sprocket** is the same idea, but with a chain instead of teeth meshing directly.
- What they do: change speed and torque between parts.
- Example: a bicycle uses a chain and sprockets to let a small pedal gear turn a larger wheel gear, or vice versa.
- Sketch idea: draw two gears or two sprockets with a chain, label the driver and the driven, and label the teeth numbers.

**Gear ratio and speed**
For a simple gear train:
$$n_{\text{out}} = n_{\text{in}} \times \frac{T_{\text{in}}}{T_{\text{out}}}$$
- $n_{\text{in}}$ = input (driver) speed, in rev/min or the same unit.
- $n_{\text{out}}$ = output (driven) speed, same unit.
- $T_{\text{in}}$ = number of teeth on the input gear (or sprocket).
- $T_{\text{out}}$ = number of teeth on the output gear (or sprocket).

If the output gear is bigger (more teeth), the output turns slower but with more torque. If the output gear is smaller, it turns faster but with less torque. A chain and sprocket works the same way: the ratio depends on the sprocket teeth, not the chain.

![Mechanical systems: gear train and four-bar linkage](images/aqa/engineering/gear-and-linkage.png)

The diagram above shows a two-gear train (driver and driven) and a four-bar linkage (crank, coupler and rocker). Gears reverse the direction of rotation and set the speed ratio; a four-bar linkage turns continuous rotation into oscillation.




### Cams and followers
A **cam** is a specially shaped rotating part that makes a **follower** move in a particular way.
- What it does: turns rotary motion into a controlled reciprocating motion with a specific timing and lift.
- Example: the camshaft in an engine opens and closes valves in the right order.
- Sketch idea: draw a circular cam with one lobe, a follower resting on it, and show how the follower rises once per revolution then falls back.

### Pulleys
A **pulley** is a wheel with a groove for a belt or rope.
- What it does: can reduce the effort needed to lift a load, or can transfer power from one shaft to another.
- Example: a pulley block lets one person lift a heavier load; a belt drive between motor and fan transfers power without a direct shaft connection.
- Sketch idea: draw a single pulley with a load, or two pulleys with a belt, and label effort, load and direction of motion.

### Bearings
A **bearing** is a part that supports a rotating shaft and reduces friction between the shaft and the housing.
- What it does: lets a shaft turn smoothly and takes the load on the shaft.
- Example: the bearings in a wheel hub let the wheel turn with little friction.
- Sketch idea: draw a shaft, a bearing ring and a housing, and label the rotating and stationary parts.

## 3. Electrical systems

Electrical systems use electricity to carry energy or signals.

### Power supplies
- **Mains**: electricity from the wall supply, usually alternating current (AC), high voltage, from the grid.
- **Batteries**: electricity stored chemically, usually direct current (DC), lower voltage, portable.
- One-line difference: mains is a high-voltage AC supply from the grid; batteries are a portable DC store of energy.

### Input and control devices
- **Switches**: open or close a circuit to start or stop flow. Example: a light switch.
- **Relays**: a switch operated by an electromagnet, so a small current can control a larger load. Example: a low-power control circuit switching a motor on and off.

### Output devices
- **Motors**: turn electrical energy into rotation. Example: a motor turning a fan.
- **Buzzers**: make a sound from an electrical signal. Example: a warning buzzer.
- **Bells**: make a ringing sound. Example: an old-style indicator bell.
- **Lamps**: produce light. Example: a warning lamp.
- **Solenoids**: convert electrical energy into a straight push or pull. Example: a solenoid valve opening and closing.

### AC and DC
- **Alternating current (AC)**: the current changes direction repeatedly. Example: mains electricity in the UK.
- **Direct current (DC)**: the current flows the same way all the time. Example: a battery powering a torch.
- One-line difference: AC changes direction; DC does not.

## 4. Electronic systems

Electronic systems process signals, often at low power, and can make decisions.

### Inputs
- **Light sensors**: detect light level. Example: a sensor that turns a lamp on when it gets dark.
- **Temperature sensors**: detect temperature. Example: a sensor that switches a fan on when it gets hot.

### Analogue and digital signals
- **Analogue signal**: a continuously varying signal. Example: a temperature reading that can be any value in a range.
- **Digital signal**: a signal with two states, often on/off or high/low. Example: a switch signal that is either on or off.
- One-line difference: analogue varies smoothly; digital has discrete states.

### Process devices
- **Timers**: delay an event or time how long something happens. Example: a timer keeping a light on for 30 seconds after a sensor triggers.
- **Counters**: count events. Example: counting how many parts pass a sensor.
- **Comparators**: compare two values and act on the result. Example: turning on a heater when the temperature drops below a set point.
- **Logic (AND, OR, NOT)**:
  - **AND**: output is on only when all inputs are on.
  - **OR**: output is on when any input is on.
  - **NOT**: output is the opposite of the input.
  - Example: a safety circuit where an output only happens when two conditions are both true (AND).

### Programmable devices
- **Microcontrollers** (for example a PIC): small programmable computers that can monitor inputs and control outputs.
- What they do: perform more complex operations than a few discrete logic chips, and can be reprogrammed for different tasks.
- Simple programming: write a flow chart for monitoring and controlling a process.
- Important limit: exam questions on simple programming are limited to **three inputs and three outputs** within an engineered system (for example a pick and place machine used to produce electronic circuits).

### Interfacing components
Process and programmable devices often cannot supply enough current for a load directly, so they use a **driver**.
- **Transistor**: a small current controls a larger current. Example: a microcontroller switching a motor.
- **FET (field-effect transistor)**: a transistor type that can switch larger loads with a small control signal. Example: driving a high-current output from a low-power device.

### ADC (analogue to digital conversion)
- **ADC** turns an analogue signal into a digital value a programmable device can use.
- One line: a temperature sensor gives an analogue signal; an ADC turns it into a number the microcontroller can compare and act on.

### Output components
- **LEDs**: small lights that show a state. Example: a power-on indicator.
- **7-segment display**: shows digits. Example: a count on a display.
- **Buzzer**: makes a sound. Example: an alarm.
- **Piezo sounder**: makes sound from a vibrating piezo element. Example: a high-pitched alert.

### Discrete components
- **Resistors (fixed)**: set a fixed resistance. Example: limiting current to an LED.
- **Resistors (variable)**: change resistance, for example a knob or slider. Example: a volume or setting control.
- **Diodes (signal)**: direct a small signal the right way round. Example: protecting a circuit from a reverse signal.
- **Diodes (rectifying)**: convert AC to DC by letting current through one way only. Example: in a power supply.
- **Capacitors (polarised)**: store charge, but must be connected the right way round. Example: smoothing in a power supply.
- **Capacitors (non-polarised)**: store charge with no fixed polarity. Example: a coupling or timing capacitor.

### Simple programming
- Use a **flow chart** to explain monitoring and controlling a process.
- Limit: **three inputs and three outputs** in the engineered system.

## 5. Structural systems

Structural systems carry and transmit loads.

### Loads
- **Static (dead) load**: a load that stays the same, like the weight of a structure itself.
- **Dynamic (live) load**: a load that changes, like people moving on a floor, or a machine vibrating.
- **Imposed load**: a load added to the structure by use, such as the weight of equipment or people.
- One line each: dead load is the structure's own weight; live load changes; imposed load is added by use.

### Structures
- **Space frame**: a strong, lightweight frame of many small members forming a 3D structure. Example: a bridge truss or a roof structure made of many small bars.
- **Monocoque**: a structure where the outer skin carries the load, like the body of a light aircraft or a chassis panel. Example: a vehicle body shell.

### Failure modes
- **Bending**: a beam bends when a load is applied sideways. Example: a shelf sagging under weight.
- **Torsion**: a part is twisted by a turning force. Example: a shaft being twisted by an off-centre load.
- **Buckling**: a slender member suddenly bends sideways under compression. Example: a thin column collapsing when pushed too hard.

### Factor of safety
The **factor of safety** says how much stronger a component is than it needs to be under working conditions.

$$FoS = \frac{\text{failure load}}{\text{working load}}$$

- A factor of safety of 2 means the component can carry twice the working load before failing.
- You use it to choose a component that is strong enough for the real load, with margin for uncertainty and unexpected loads.

## 6. Pneumatic systems

**Pneumatic** systems use a gas (usually air) under pressure to do work. **Hydraulic** systems use a liquid under pressure.

### Differences
- Pneumatic: uses air, compressible, cleaner, usually lower forces, fast movement, easy to exhaust to the air.
- Hydraulic: uses liquid, nearly incompressible, can transmit much higher forces, slower and more contained.

### Uses
Examples where the different types are used include:
- Robotics.
- Process and factory automation.
- Machinery.

Give an example and a reason: for example pneumatics for fast, repeat clamp actions in a factory cell; hydraulics for a high-force lift.

## 7. How examiners mark systems (plain-words mark scheme)

**Top band**: the student draws a correct block diagram, labels input, process and output, explains how a mechanism or circuit achieves a function, chooses a gear, pulley, sensor or motor and gives a reason, and splits a system into sensible sub-systems.

**Low band**: the student draws something without labels, confuses input and output, cannot explain why a component is chosen, or cannot describe what the system does.

## 8. How to revise systems

1. Learn the building blocks first: input, process, output; then sensors, logic, drivers, outputs.
2. Learn the mechanical mechanisms one by one: linkages, motion conversion, gears/sprockets, cams, pulleys, bearings.
3. Learn electrical vs electronic: power supplies, switches, relays, motors, solenoids, lamps, buzzers, AC/DC.
4. Learn structural loads and structures: dead, live and imposed loads; space frame and monocoque; bending, torsion, buckling; factor of safety.
5. Learn pneumatics vs hydraulics and when each is used.
6. Practise drawing block diagrams for real devices: a lamp, a winch, an automatic door, a conveyor.

## Key terms

- **System** — a set of parts that work together to do a job.
- **Input** — what goes into a system (signal, force, energy, command).
- **Process** — what the system does to the input.
- **Output** — what comes out of the system (movement, light, sound, force).
- **Block diagram** — a simple diagram showing a system as blocks, often input → process → output.
- **Schematic** — a drawing that represents an electrical/electronic circuit with standard symbols.
- **Flowchart** — a diagram showing the steps in a process or program in order.
- **Linkage** — rigid parts connected by pivots that transmit motion.
- **Reciprocating motion** — back-and-forth motion in a straight line.
- **Oscillating motion** — repeated back-and-forth motion.
- **Gear train** — a row of gears where one drives the next.
- **Sprocket** — a toothed wheel that drives or is driven by a chain.
- **Cam and follower** — a shaped rotating part that makes a follower move in a controlled way.
- **Pulley** — a grooved wheel that carries a belt or rope.
- **Bearing** — a part that supports a rotating shaft and reduces friction.
- **Gear ratio** — the ratio of teeth between driver and driven; it controls speed and torque.
- **Torque** — a twisting force that makes something rotate.
- **AC (alternating current)** — current that changes direction repeatedly.
- **DC (direct current)** — current that flows the same way all the time.
- **Relay** — a switch operated by an electromagnet.
- **Solenoid** — a device that turns electricity into a straight push or pull.
- **Analogue signal** — a continuously varying signal.
- **Digital signal** — a signal with discrete states (often on/off).
- **Sensor** — a device that detects a quantity such as light or temperature.
- **Comparator** — a device that compares two values and acts on the result.
- **Timer** — a device that delays an event or times an interval.
- **Counter** — a device that counts events.
- **Logic gate** — a device that performs a basic logic function: AND, OR or NOT.
- **Microcontroller** — a small programmable device that can monitor inputs and control outputs (for example a PIC).
- **ADC (analogue to digital conversion)** — turning an analogue signal into a digital value a programmable device can use.
- **Transistor** — a device in which a small current controls a larger current.
- **FET (field-effect transistor)** — a transistor used as a driver for loads a weak device cannot supply directly.
- **LED** — a small light that emits light when current flows through it.
- **7-segment display** — a display that can show digits using seven shaped segments.
- **Piezo sounder** — a sound output that uses a vibrating piezo element.
- **Resistor (fixed)** — a component with a set resistance.
- **Resistor (variable)** — a component whose resistance can be changed (for example a knob or slider).
- **Diode (signal)** — a diode used to direct small signals.
- **Diode (rectifying)** — a diode used to convert AC to DC.
- **Capacitor (polarised)** — a capacitor that must be connected the correct way round.
- **Capacitor (non-polarised)** — a capacitor with no fixed polarity.
- **Dead load** — a static load from the weight of the structure itself.
- **Live (dynamic) load** — a changing load from use or motion.
- **Imposed load** — a load added to a structure by its use.
- **Space frame** — a strong 3D framework of many small members.
- **Monocoque** — a structure where the skin carries the load.
- **Bending** — a beam deforming sideways under load.
- **Torsion** — a part being twisted by a turning force.
- **Buckling** — a slender member collapsing sideways under compression.
- **Factor of safety** — how much stronger a component is than its working load.
- **Pneumatic** — using compressed gas (usually air) to do work.
- **Hydraulic** — using a liquid under pressure to do work.

## Worked example

Design the systems for a simple automatic door opener.

- **Input**: a motion sensor or light sensor detects a person approaching.
- **Process**: a microcontroller or comparator checks the input, waits if needed with a timer, and decides to open the door. A logic decision could be: if sensor is on AND the door is not already open, open it.
- **Output**: a motor or solenoid moves the door; a lamp shows the door is active; a buzzer could warn if the door is obstructed.

Block diagram in words:
- motion sensor (input) → microcontroller logic with a timer (process) → motor to open the door and a lamp indicator (output).

If the door must open against a load, a mechanical system can help: for example a pulley or a gear train could reduce the effort the motor needs, or a cam and follower could convert the motor's rotation into the door's sliding motion.

One safety consideration: the system should detect an obstruction and stop or reverse the door, so the output is not just on all the time — that is a feedback idea in the block diagram.

## Exam tips

- Always label your block diagrams: input, process and output. An unlabelled diagram loses marks quickly.
- For a gear train, remember the direction: bigger driven gear → slower output, more torque; smaller driven gear → faster output, less torque.
- Chain and sprocket use the same ratio idea as gears — the teeth numbers matter, not the chain length.
- Do not confuse AC and DC: mains is AC, batteries are DC.
- For programmable-device questions, remember the limit: three inputs and three outputs.
- When choosing a sensor or output, say why it fits the job, not just what it is.
- For structural questions, say what kind of load you are dealing with and what failure mode (bending, torsion, buckling) is likely.
- For factor of safety, state the formula and which way you are calculating it.

## Common mistakes

- Mixing up input and output in a block diagram (for example calling a motor an input when it is an output).
- Confusing AC and DC, or giving mains as DC.
- Forgetting the gear-ratio direction: a larger driven gear does not make the output faster.
- Treating a cam like a gear: a cam controls timing and lift, not a constant speed ratio.
- Forgetting that pneumatic uses a compressible gas and hydraulic uses a liquid, so they are used for different jobs.
- Forgetting the 3-in/3-out limit when describing a programmable system.
- Not giving an example when the question asks for one (for example, when to use pneumatic vs hydraulic).

## Specification and tier notes

AQA GCSE Engineering **8852**, Section **3.3 Systems**: 3.3.1 Mechanical systems; 3.3.2 Electrical systems; 3.3.3 Electronic systems; 3.3.4 Structural systems; 3.3.5 Pneumatic systems. Source: AQA. Engineering is **untiered 9–1**, so this content is the same for all candidates.
