**Specification:** AQA A-Level Physics 7408 — 3.13.5.2 Sequential logic.

## Key facts

Sequential logic circuits have outputs that depend on both current inputs and previous states; they contain memory elements such as latches and flip-flops. Flip-flops change state on a clock edge and are used in registers, counters and finite-state machines. A D flip-flop captures the data input on the active clock edge: Q_next = D. A JK flip-flop has J and K inputs: J=1, K=0 sets Q=1; J=0, K=1 resets Q=0; J=K=0 holds the state; J=K=1 toggles the state, which is useful for frequency division. An SR latch made from cross-coupled NOR gates is set by S=1, reset by R=1 and holds when S=R=0; S=R=1 is invalid for a NOR latch. Sequential design needs timing diagrams, clock pulses and setup/hold times.

## Equations and relationships

- D flip-flop: Q_next = D on the active clock edge
- JK flip-flop: J=1,K=0 sets; J=0,K=1 resets; J=K=0 holds; J=K=1 toggles
- SR latch (NOR): S=1 sets, R=1 resets, S=R=0 holds, S=R=1 invalid

## Worked example

A D flip-flop samples D = 1 at a rising clock edge, so Q becomes 1. At the next rising edge with D = 0, Q becomes 0. A JK flip-flop with J = K = 1 toggles on every clock pulse, so its output frequency is half the clock frequency.

## Exam tips and common mistakes

**Exam tips**

- Distinguish combinational (no memory) from sequential (state and clock) logic and use timing diagrams to show state changes on clock edges.
- Describe flip-flop behaviour with a state table or truth table including previous state.

**Common mistakes**

- Giving a sequential circuit a truth table from current inputs alone; its output also depends on stored state and clock history.
- Treating S = R = 1 as a normal hold state for a NOR SR latch; it is invalid.

## Specification link

AQA A-Level Physics 7408, 3.13.5.2 Sequential logic. Examined in Paper 3 Section B, optional unit 3.13: Electronics.
