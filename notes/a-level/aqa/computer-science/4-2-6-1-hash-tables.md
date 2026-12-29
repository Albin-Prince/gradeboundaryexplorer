**Specification:** AQA A-Level Computer Science 7517 — 4.2.6.1 Hash tables.

## 1. Specification content

Be familiar with the concept of a hash table and its uses. A hash table is a data structure that creates a mapping between keys and values. Be able to apply simple hashing algorithms. Know what is meant by a collision and how collisions are handled using rehashing. A collision occurs when two key values compute the same hash.

## 2. Detail and application

- A **hash table** stores key–value pairs in an array. A **hash function** takes a key and produces an integer index, usually by calculating a hash value and taking it modulo the table size. On…
- A **collision** happens when two different keys hash to the same index. Collisions must be resolved so that neither item is lost.
- **Applied example:** Hash the keys 18, 25 and 11 into a table of size 7 using h(key) = key MOD 7. 18 MOD 7 = 4, so 18 goes in slot 4. 25 MOD 7 =…

## 3. Exam tip and common mistake

- **Exam tip:** Always calculate the hash value and the final index separately.
- **Common mistake:** Claiming O(1) worst-case time: worst case is O(n) when all keys collide.

## 4. Specification link

AQA A-Level Computer Science 7517, 4.2.6.1 Hash tables.