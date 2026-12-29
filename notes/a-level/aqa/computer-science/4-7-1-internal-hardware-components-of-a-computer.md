**Specification:** AQA A-Level Computer Science 7517 — 4.7.1 Internal hardware components of a computer.

## 1. Main components

A computer system contains a **processor (CPU)**, **main memory (RAM)**, **I/O controllers** and the **buses** that connect them. Main memory stores both instructions and data as binary values in addressable locations; each location has a unique address. An I/O controller provides an interface between the CPU and an external device, converting signals and managing data transfer.

## 2. Buses

A **bus** is a set of parallel wires carrying signals between components:

- **Address bus:** carries the address of the memory location or I/O device being accessed. Its width limits the number of addressable locations (n address lines give 2ⁿ addresses).
- **Data bus:** carries data and instructions between the processor, memory and I/O. Its width is the number of bits transferred at once.
- **Control bus:** carries control and timing signals, such as read, write, clock and interrupt signals, that coordinate operations.

The processor places an address on the address bus, asserts a read or write signal on the control bus, and sends or receives data on the data bus. Multiple components share buses, so only one transfer can use a bus at a time.

## 3. Architectures

In **von Neumann architecture**, instructions and data share the same main memory and the same buses. This is simple and flexible, but only one can be fetched at a time, creating the **von Neumann bottleneck**. General-purpose computers use this architecture.

In **Harvard architecture**, instructions and data have separate memories and separate buses, so an instruction and data can be fetched simultaneously. It is faster for signal processing but more complex and costly. Embedded systems such as digital signal processors use Harvard architecture extensively.

## 4. Worked example

A processor with a 16-bit address bus can address 2¹⁶ = 65,536 memory locations. If each location holds 1 byte, the addressable memory is 64 KiB. With a 32-bit address bus it can address 2³² bytes = 4 GiB. The data bus width determines how many bits are fetched or stored in one transfer.

## 5. Exam tips and common mistakes

- Do not confuse address bus width with data bus width.
- Addressable memory depends on the number of address lines, not the data bus width.
- State that von Neumann shares memory and buses for instructions and data; Harvard separates them.
- Buses are shared communication paths, not storage.

## 6. Specification link

AQA 7517, 4.7.1 Internal hardware components of a computer (4.7.1.1): processor, main memory, address/data/control buses, I/O controllers, addressable memory and von Neumann versus Harvard architecture.
