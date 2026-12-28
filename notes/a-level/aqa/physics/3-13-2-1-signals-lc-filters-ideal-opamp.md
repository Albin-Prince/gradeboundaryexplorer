**Specification:** AQA A-Level Physics 7408 — 3.13.2.1 Difference between analogue and digital signals, 3.13.3.1 LC resonance filters and 3.13.3.2 The ideal operational amplifier (A-level only).

## 1. Analogue and digital signals

An **analogue signal** varies continuously in time and can take any value within a range, for example the voltage from a microphone. A **digital signal** takes only discrete levels (usually two: high/low, 1/0). Converting analogue to digital requires **sampling** at regular intervals and **quantisation** to a finite number of levels. The sampling rate must be at least twice the highest signal frequency (Nyquist criterion) to avoid aliasing. Digital signals are more immune to noise, can be stored and processed reliably, compressed and error-corrected; however, digital processing introduces quantisation error and requires more bandwidth.

## 2. LC resonance filters

An inductor $L$ and capacitor $C$ in series or parallel form an **LC resonant circuit**. At the resonant frequency

$$f_0=\frac{1}{2\pi\sqrt{LC}},$$

the reactances of inductor and capacitor are equal in magnitude and cancel, giving maximum current in a series LC circuit (minimum impedance) or maximum impedance in a parallel LC circuit. A tuned LC circuit acts as a **band-pass** or **band-stop** filter: frequencies near $f_0$ pass (or are blocked) while others are attenuated. The sharpness of the resonance (Q factor) depends on resistance; lower resistance gives a narrower bandwidth. LC filters are used in radio tuners, transmitters and signal conditioning.

## 3. Ideal operational amplifier

An **operational amplifier (op-amp)** is a high-gain differential amplifier with two inputs (inverting $-$ and non-inverting $+$) and one output. An **ideal** op-amp has:

- infinite open-loop voltage gain;
- infinite input impedance (no input current);
- zero output impedance (can supply any load);
- infinite bandwidth and zero output offset.

In a circuit with **negative feedback**, the op-amp adjusts its output so that the potential difference between the two inputs is virtually zero; this is a **virtual earth** if the non-inverting input is earthed. The output cannot exceed the supply rails (saturation). Real op-amps approximate these ideals but have finite gain, bias currents, offset voltage and limited bandwidth (gain–bandwidth product).

**Worked example.** An LC tuned circuit has $L=100\text{ μH}$ and $C=10\text{ nF}$. Resonant frequency $f_0=1/(2\pi\sqrt{100\times10^{-6}\times10\times10^{-9}})=1/(2\pi\times10^{-6})\approx1.59\times10^5\text{ Hz}=159\text{ kHz}$ (long-wave radio band).

## 4. Exam tips

- State the sampling condition: $f_s>2f_{\max}$.
- For LC resonance, remember energy oscillates between capacitor electric field and inductor magnetic field.
- Describe ideal op-amp assumptions before analysing a circuit.

## 5. Common mistakes

- Thinking digital signals have no noise; noise still affects them but can be regenerated and errors corrected.
- Using $f=1/(2\pi LC)$ instead of $1/(2\pi\sqrt{LC})$.
- Assuming an ideal op-amp output can exceed the power supply voltage.

## 6. Specification link

AQA A-Level Physics 7408, 3.13.2.1, 3.13.3.1–3.13.3.2 (A-level only).
