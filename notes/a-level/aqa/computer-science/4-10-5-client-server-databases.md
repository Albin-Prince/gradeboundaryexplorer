**Specification:** AQA A-Level Computer Science 7517 — 4.10.5 Client server databases.

## 1. Specification content

Know that a client server database system provides simultaneous access to the database for multiple clients. Know how concurrent access can be controlled to preserve the integrity of the database. Concurrent access can result in the problem of updates being lost if two clients edit a record at the same time. This problem can be managed by the use of record locks, serialisation, timestamp ordering, commitment ordering.

## 2. Detail and application

- A **client–server database** provides simultaneous access to a central database for many clients. The database server manages storage, queries, transactions and security, while client applications send requests and receive results. This centralisation keeps data…
- For example, two clients both read a stock level of 10, each subtracts 1 and writes back 9. The two sales should give 8, but the second write overwrites the first, losing one update.…

## 3. Exam tip and common mistake

- **Exam tip:** A client-server database is a database architecture, different from a client-server network generally.
- **Common mistake:** Do not confuse entities, attributes and relationships, or forget data types and primary/foreign keys.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.10.5 Client server databases.