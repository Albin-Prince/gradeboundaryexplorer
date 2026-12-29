**Specification:** AQA A-Level Computer Science 7517 — 4.10.5 Client server databases.

## 1. Key facts

A **client–server database** provides simultaneous access to a central database for many clients. The database server manages storage, queries, transactions and security, while client applications send requests and receive results. This centralisation keeps data consistent and supports backup and access control, but concurrent access creates the risk of **lost updates** and other conflicts.

For example, two clients both read a stock level of 10, each subtracts 1 and writes back 9. The two sales should give 8, but the second write overwrites the first, losing one update. The database must control concurrent access while preserving data integrity.

## 2. Concurrency controls

- **Record locks:** a client locks a record while reading or updating it, preventing other clients from changing it until the lock is released. Locks can be shared (read) or exclusive (write). They guarantee correctness but can cause waiting and deadlock if clients lock records in different orders.
- **Serialisation:** transactions are ordered or scheduled so that the final result is the same as if each transaction had run one after another (serial schedule). This avoids conflicting interleavings.
- **Timestamp ordering:** each transaction gets a timestamp when it starts. The database checks read and write operations against other transactions' timestamps and aborts or restarts a conflicting transaction if the order would violate serialisability.
- **Commitment ordering:** transactions are ordered by the time they commit, or by their dependencies, to ensure that concurrent transactions produce a serialisable result. It is used in distributed and replicated databases.
- **Transactions:** a transaction is a group of operations that must either all succeed (commit) or all fail and be undone (rollback). This supports atomicity, consistency, isolation and durability (ACID).

## 3. Worked example

Two clients update the same bank account balance. With a record lock, client 2 must wait until client 1 commits its debit before reading and updating the balance. With optimistic timestamp ordering, both may read the old balance, but when client 2 tries to write with an older read timestamp, the database aborts client 2's transaction and makes it retry with fresh data. In both cases the final balance includes both transactions.

## 4. Exam tips and common mistakes

- Explain lost update with a concrete interleaving of read and write operations.
- Do not say locks eliminate all concurrency problems: deadlock and contention remain.
- Distinguish locking (prevents access) from timestamp ordering (detects conflicts and aborts/restarts).
- A client-server database is a database architecture, different from a client-server network generally.

## 5. Specification link

AQA 7517, 4.10.5 Client server databases: simultaneous access for multiple clients and concurrency controls including record locks, serialisation, timestamp ordering and commitment ordering.
