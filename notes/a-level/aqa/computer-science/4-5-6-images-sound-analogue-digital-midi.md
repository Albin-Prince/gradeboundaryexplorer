**Specification:** AQA A-Level Computer Science 7517 — 4.5.6 Representing images, sound and other data (4.5.6.1–4.5.6.8).

## 1. Bit patterns, analogue and digital

Any data can be represented as bit patterns, with an agreed format giving the bits meaning. **Analogue data** varies continuously; **digital data** takes discrete values. Analogue signals are continuous waves; digital signals switch between discrete levels. An **ADC** samples an analogue signal (for example from a sensor or microphone) and converts it to binary. A **DAC** converts digital values back to an analogue signal, commonly for audio output.

## 2. Bitmapped graphics

A bitmap is a grid of **pixels**. Each pixel stores a colour using a fixed number of bits called the **colour depth**. **Resolution** is the number of pixels (width × height) or pixels per inch. Ignoring metadata:

    file size in bits = width in pixels × height in pixels × colour depth

Metadata may store width, height and colour depth. For example, a 100 × 80 image at 8-bit colour needs 100 × 80 × 8 = 64,000 bits = 8,000 bytes. Larger images or greater colour depth need more storage; scaling a bitmap up reveals pixels.

## 3. Vector graphics

A vector image stores a **list of geometric objects** such as lines, rectangles, ellipses and polygons, each with properties like position, size, fill colour, line colour and line width. Vector graphics scale without pixelation and usually use less space for simple shapes; they are used for logos, diagrams and fonts. Bitmaps are better for photographs with complex continuous colour. Vector primitives include move-to, line-to, rectangle and circle commands.

## 4. Digital sound and MIDI

Digital sound is recorded by sampling an analogue wave. **Sampling rate** is the number of samples per second; **sample resolution** is the number of bits per sample. The **Nyquist theorem** says the sampling rate must be at least twice the highest frequency in the signal to reconstruct it faithfully. Sample size in bits = sampling rate × resolution × duration × number of channels; divide by 8 for bytes. For example, 44,100 Hz, 16-bit, stereo, 10 s = 44,100 × 16 × 2 × 10 = 14,112,000 bits = 1,764,000 bytes.

**MIDI** does not record audio. It stores **event messages** such as note on, note off, pitch, velocity, instrument and timing. MIDI files are small and editable and can control synthesizers, but playback depends on the sound source.

## 5. Exam tips and common mistakes

- Distinguish resolution (pixels) from colour depth (bits per pixel).
- Apply Nyquist: sampling rate ≥ 2 × highest frequency.
- Keep bits and bytes conversions straight.
- Do not say MIDI is a compressed audio format.

## 6. Specification link

AQA 7517, 4.5.6 (4.5.6.1–4.5.6.8): bit patterns, analogue and digital data and signals, ADC/DAC, bitmaps, vector graphics, comparison, digital sound, sampling, Nyquist and MIDI.
