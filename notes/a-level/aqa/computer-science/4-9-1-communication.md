**Specification:** AQA A-Level Computer Science 7517 — 4.9.1 Communication.

## 1. Transmission methods

**Serial transmission** sends bits one after another along a single channel. **Parallel transmission** sends several bits at the same time across multiple wires. Serial is now preferred for high-speed links because it avoids skew between wires (different arrival times), needs fewer wires, is cheaper and can be clocked at higher rates. Parallel is still used inside some buses and short connections.

**Synchronous transmission** sends data in blocks with timing controlled by a shared clock signal; no start or stop bits are needed per character, so it is efficient for large volumes. **Asynchronous transmission** sends characters separately, each framed by a **start bit** and one or more **stop bits**, so the receiver can detect the beginning and end of each character without a shared clock. Start and stop bits add overhead, but the link can stay idle between characters.

## 2. Communication basics

- **Bit rate:** number of bits transmitted per second (bps).
- **Baud rate:** number of signal changes per second (symbols per second). If each signal change encodes more than one bit, bit rate can be higher than baud rate.
- **Bandwidth:** the range of frequencies available on a channel; higher bandwidth generally allows a higher bit rate.
- **Latency:** the delay between sending and receiving data, including propagation, transmission, queuing and processing delays.
- **Protocol:** an agreed set of rules for communication, covering format, timing, error handling and meaning of messages.

## 3. Worked example

A link has baud rate 600 symbols per second and uses 4 bits per symbol. The bit rate is 600 × 4 = 2,400 bps. To send an 8-bit character asynchronously with 1 start bit and 1 stop bit, 10 bits are transmitted, so at 2,400 bps each character takes 10 / 2,400 seconds ≈ 4.17 ms. Synchronous transmission of a 1,000-character block would avoid 2,000 framing bits.

## 4. Exam tips and common mistakes

- Do not say baud rate always equals bit rate.
- Parallel is not always faster; skew and crosstalk limit it.
- Latency is a delay, not the same as bandwidth or throughput.
- Protocol examples include TCP, IP, HTTP and Ethernet.

## 5. Specification link

AQA 7517, 4.9.1 Communication (4.9.1.1–4.9.1.2): serial/parallel, synchronous/asynchronous, start and stop bits, baud rate, bit rate, bandwidth, latency and protocol.
