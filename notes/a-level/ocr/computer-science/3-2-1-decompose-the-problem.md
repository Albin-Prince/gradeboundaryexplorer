**Specification:** OCR A-Level Computer Science H446 — 3.2.1 Decompose the problem (Component 03 or 04, Programming project).

## 1. Breaking the problem into parts

**Decomposition** is the first part of the 15-mark design section. Break the whole system into smaller parts that can be designed, built and tested separately. Each part should have a clear purpose and interface. Justify each decision: why is this boundary sensible, what does the part depend on, and how does it fit the overall solution?

A common decomposition includes:

- **User interface:** screens for entering members, events and attendance, viewing reports and logging in.
- **Authentication and roles:** login, password hashing, permissions for coach versus administrator.
- **Data layer:** database tables or data structures, validation rules, read/write functions.
- **Core logic:** attendance percentage, low-attendance flag, scheduling or allocation calculations.
- **Reporting/export:** summaries, CSV export or printable views.
- **Error handling and logging:** validation messages, prevention of duplicate records.

## 2. Modules and interfaces

For each module, record its inputs, processing and outputs, and the functions it provides. For example:

| Module | Inputs | Outputs | Depends on |
| --- | --- | --- | --- |
| `members` | member details | member records | database, validation |
| `events` | event details | event records | database, validation |
| `attendance` | member ID, event ID | attendance record, percentage | members, events |
| `reports` | date range | summary table, CSV | attendance |
| `auth` | email, password | session/role | database |

This shows cohesion (each module does one job) and coupling (modules depend on clear interfaces). Avoid a single giant module; also avoid splitting so finely that the system becomes hard to understand.

## 3. Algorithms and data structures

Identify the key algorithms each part needs: search, sorting, date handling, percentage calculation, conflict detection for double bookings, or a route-finding algorithm if relevant. Identify the key data structures: arrays/lists for temporary collections, records/classes for members and events, hash tables for lookups, trees or graphs where suitable. Justify choices against data size, access patterns and memory.

## 4. Worked example

A library booking system is decomposed into `catalogue`, `members`, `loans`, `reports` and `auth`. `loans` exposes `reserveBook`, `returnBook` and `checkOverdue`. `reserveBook` validates the member and book, checks availability and writes the loan inside a transaction so two reservations cannot both succeed for the last copy. `reports` calls `loans.checkOverdue` rather than querying the database directly, keeping business rules in one place. Decision justified: this separation lets the reporting module be tested with sample loan data without the user interface.

## 5. Exam tips and common mistakes

- Draw a structure chart or module table showing modules and data flow.
- Justify boundaries: say why modules are grouped as they are.
- Do not simply list screens; include data, logic, security and reporting parts.
- Explain how modules communicate; avoid hidden global dependencies.

## 6. Specification link

OCR A-Level Computer Science H446, 3.2.1 Decompose the problem (Programming project).
