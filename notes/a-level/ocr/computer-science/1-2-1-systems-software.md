**Specification:** OCR A-Level Computer Science H446 — 1.2.1 Systems software (Component 01, Computer systems).

## 1. Purpose of an operating system

An **operating system (OS)** manages hardware and software resources and provides a platform for applications. Its main roles are:

- providing a **user interface** (graphical, command-line or touch);
- **memory management**, allocating memory to processes and protecting them from each other;
- **process scheduling**, deciding which ready process runs on the CPU;
- **file management**, handling files, folders, permissions and storage;
- **device management** through device drivers;
- **security**, including user accounts, access rights and memory protection.

## 2. Memory management

**Paging** divides physical memory into fixed-size frames and logical memory into pages of the same size. A page table maps pages to frames, so a program does not need contiguous memory. Paging can cause internal fragmentation because the last page may be partly empty.

**Segmentation** divides memory into variable-size logical segments such as code, data and stack. Segments can be protected and shared, but variable sizes can cause external fragmentation.

**Virtual memory** uses secondary storage as an extension of RAM. Pages not currently needed are swapped to disk. This lets large programs run with limited RAM, but disk access is far slower than RAM, causing **thrashing** if too many pages are swapped repeatedly. A page fault occurs when a required page is not in RAM.

## 3. Interrupts and scheduling

An **interrupt** is a signal from hardware or software that asks the CPU to pause the current task. The CPU completes the current instruction, saves registers, looks up the handler in the interrupt vector table and runs the **Interrupt Service Routine (ISR)** before restoring state. Interrupts allow input/output devices to be serviced without constant polling.

Scheduling algorithms include:

- **Round robin:** each process gets a fixed time slice; fair for interactive systems.
- **First come first served (FCFS):** simple, but a long job can delay short ones (convoy effect).
- **Shortest job first:** good average waiting time if burst lengths are known, but risks starvation.
- **Shortest remaining time:** preemptive version of shortest job first.
- **Multi-level feedback queues:** processes move between priority queues based on behaviour; favours short interactive jobs but is complex and can starve low-priority jobs.

## 4. OS types, BIOS, drivers and virtual machines

OS types include **multi-tasking** (many processes share one CPU), **multi-user** (several users access one system), **distributed** (multiple networked machines appear as one), **embedded** (dedicated function inside a device) and **real-time** (must respond within fixed deadlines). The **BIOS/UEFI** initialises hardware and runs the bootloader at start-up. A **device driver** is software that translates generic OS commands into device-specific instructions. A **virtual machine** uses software to emulate a computer, allowing multiple OS instances on one host; benefits include isolation, testing and server consolidation, but performance overhead and complex management.

## 5. Exam tips and common mistakes

- Distinguish paging (fixed size) from segmentation (variable, logical units).
- Do not say virtual memory is faster than RAM; it is a slower extension.
- Learn one advantage and one drawback of each scheduling algorithm.
- An ISR runs after saving context; a device driver controls hardware, while an interrupt signals the CPU.

## 6. Specification link

OCR A-Level Computer Science H446, 1.2.1 Systems software.
