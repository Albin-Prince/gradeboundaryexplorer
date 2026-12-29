**Specification:** AQA A-Level Physics 7408 — 3.13.6.3 Time-division multiplexing.

## Key facts

Time-division multiplexing (TDM) lets several signals share one communication channel by giving each signal a different repeating time slot. Each input is sampled and encoded, and a multiplexer places samples into a repeating frame; the receiver synchronises to the frame and separates the channels (demultiplexing). Synchronous TDM gives each channel a fixed slot; statistical or asynchronous TDM allocates slots only when data is available. TDM requires accurate timing and synchronisation and guard intervals to prevent overlap. It is widely used in digital telephone networks and optical transmission. Unlike frequency-division multiplexing (FDM), which assigns each channel its own frequency band, TDM uses the whole channel bandwidth at different times.

## Equations and relationships

- Frame time = N × slot time for N channels (synchronous TDM)
- Each channel bit rate = total link bit rate ÷ N (ignoring overhead)
- Total bit rate = channels × samples per second × bits per sample + overhead

## Worked example

A TDM system carries 24 voice channels, each sampled 8000 times per second with 8 bits per sample. Each channel needs 8000 × 8 = 64 kbit s⁻¹; combining 24 channels gives 24 × 64 = 1536 kbit s⁻¹ = 1.536 Mbit s⁻¹ before framing overhead.

## Exam tips and common mistakes

**Exam tips**

- Describe TDM as sharing a channel by allocating repeating time slots in frames; the receiver uses synchronisation to demultiplex channels.
- Compare TDM (different time slots, whole bandwidth) with FDM (different frequency bands, continuous time).

**Common mistakes**

- Thinking TDM gives each channel its own frequency band; that is FDM.
- Ignoring synchronisation; the receiver needs accurate timing to identify each time slot.

## Specification link

AQA A-Level Physics 7408, 3.13.6.3 Time-division multiplexing. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
