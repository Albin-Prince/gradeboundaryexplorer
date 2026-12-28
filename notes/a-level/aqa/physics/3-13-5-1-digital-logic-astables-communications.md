**Specification:** AQA A-Level Physics 7408 — 3.13.5.1 Combinational logic, 3.13.5.2 Sequential logic, 3.13.5.3 Astables, 3.13.6.1 Principles of communication systems, 3.13.6.2 Transmission media, 3.13.6.3 Time-division multiplexing and 3.13.6.4 AM and FM techniques (A-level only).

## 1. Combinational and sequential logic

**Combinational logic** circuits have outputs that depend only on the present inputs; they contain logic gates such as NOT, AND, OR, NAND, NOR and XOR. Their behaviour is described by truth tables and Boolean expressions, for example $Y=A\cdot B$ (AND), $Y=A+B$ (OR), $Y=\overline{A}$ (NOT), $Y=\overline{A\cdot B}$ (NAND) and $Y=A\oplus B$ (XOR). NAND and NOR are universal gates: any logic function can be built from them alone.

**Sequential logic** circuits have memory, so their output depends on present inputs and previous states. A bistable (latch/flip-flop) has two stable states and stores one bit; an edge-triggered D-type flip-flop samples the input on a clock transition. Sequential circuits are used in registers, counters and memory.

An **astable multivibrator** has no stable state and switches continuously between two states, producing a square wave. A 555 timer configured as an astable oscillates at a frequency set by $R$ and $C$ (approximately $f=1.44/[(R_1+2R_2)C]$). Astables are used for clocks, tone generators and flashing indicators.

## 2. Communication systems

A communication system transfers information from a source to a destination: a **transmitter** encodes and modulates the signal, a **transmission medium** carries it, and a **receiver** demodulates and decodes it. Signals suffer **attenuation** (loss of amplitude with distance) and **noise** (random unwanted energy); the signal-to-noise ratio limits reliable data. **Bandwidth** is the range of frequencies a channel can carry; higher bandwidth allows higher data rates.

**Transmission media** include twisted-pair copper cable, coaxial cable, optical fibre (low loss, high bandwidth, immune to electrical interference), radio/microwave links and satellites. **Time-division multiplexing (TDM)** shares one channel by assigning each signal a short time slot in turn; the receiver separates the interleaved samples. **Amplitude modulation (AM)** varies the amplitude of a carrier wave in proportion to the information signal; it has a simple receiver but is susceptible to amplitude noise and uses a band of frequencies around the carrier. **Frequency modulation (FM)** varies the carrier frequency; it is more resistant to amplitude noise and gives better audio quality, but uses greater bandwidth. For sinusoidal AM with modulation index $m$, the bandwidth is $2f_m$; for FM it is approximately $2(\Delta f+f_m)$ (Carson's rule).

**Worked example.** A 1 MHz carrier is amplitude-modulated by a 5 kHz audio signal. The AM signal contains frequencies 995 kHz, 1000 kHz and 1005 kHz (carrier plus lower and upper sidebands), so its bandwidth is 10 kHz.

## 3. Exam tips

- Write truth tables for each gate combination before simplifying.
- Distinguish combinational (no memory) from sequential (memory) logic.
- Compare AM and FM on noise immunity and bandwidth.

## 4. Common mistakes

- Thinking an astable has one stable state; it has none.
- Confusing TDM (shared time) with frequency-division multiplexing (shared frequency band).
- Stating FM bandwidth equals the audio bandwidth; it includes the deviation and sidebands.

## 5. Specification link

AQA A-Level Physics 7408, 3.13.5.1–3.13.5.3 and 3.13.6.1–3.13.6.4 (A-level only).
