**Specification:** AQA A-Level Physics 7408 — 3.13.2.1 Difference between analogue and digital signals.

## Key facts

An analogue signal varies continuously and can take any value within a range, for example the voltage from a microphone. Noise and distortion add to an analogue signal and cannot easily be removed once present. A digital signal takes discrete values, usually two levels representing binary 0 and 1. Digital signals can be regenerated: a receiver decides whether each pulse is high or low and restores a clean signal, so small noise does not accumulate. Digital data is easy to store, compress, encrypt and process by computer. However, converting analogue to digital introduces quantisation error because values are rounded to discrete levels. The Nyquist sampling theorem requires a sampling frequency at least twice the highest signal frequency.

## Equations and relationships

- Nyquist condition: f_s ≥ 2f_max
- n-bit ADC levels = 2ⁿ; step size = voltage range ÷ 2ⁿ
- Signal-to-quantisation-noise ratio ≈ 6.02n + 1.76 dB for a full-scale sine wave

## Worked example

An audio signal with frequencies up to 20 kHz needs a sampling rate of at least 40 kHz. A CD uses 44.1 kHz sampling with 16-bit samples, giving 2¹⁶ = 65,536 levels. An 8-bit ADC with a 5.0 V range has a step size of 5.0/256 = 19.5 mV, so small changes below this are lost.

## Exam tips and common mistakes

**Exam tips**

- Compare analogue and digital using noise immunity, regeneration, storage/processing and quantisation error.
- Apply f_s ≥ 2f_max and 2ⁿ levels for an n-bit converter.

**Common mistakes**

- Thinking digital signals are immune to all errors; severe noise can still cause bit errors.
- Forgetting that ADC quantisation rounds analogue values and introduces quantisation noise; higher bit depth reduces step size.

## Specification link

AQA A-Level Physics 7408, 3.13.2.1 Difference between analogue and digital signals. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
