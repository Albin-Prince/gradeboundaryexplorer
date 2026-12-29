**Specification:** AQA A-Level Computer Science 7517 — 4.2.6 Hash tables.

## 1. Key facts

A **hash table** stores key–value pairs in an array. A **hash function** takes a key and produces an integer index, usually by calculating a hash value and taking it modulo the table size. On average, insertion, deletion and lookup take **O(1)** time if the table is not too full and the hash function distributes keys well.

A **collision** happens when two different keys hash to the same index. Collisions must be resolved so that neither item is lost.

## 2. Collision resolution

- **Chaining:** each array slot holds a linked list of entries that hash to that index. Lookup searches the short list.
- **Open addressing:** if the slot is occupied, probe another slot. **Linear probing** checks the next slot repeatedly; **quadratic probing** uses increasing quadratic steps. Deletion needs a deleted marker so search chains are not broken.
- **Load factor** is the number of stored entries divided by the table size. As it rises, collisions and probe lengths increase, so tables are resized and rehashed.

## 3. Worked example

Hash the keys 18, 25 and 11 into a table of size 7 using h(key) = key MOD 7. 18 MOD 7 = 4, so 18 goes in slot 4. 25 MOD 7 = 4 as well, a collision. With chaining, slot 4 now holds the list 18 → 25. 11 MOD 7 = 4 too, so the list becomes 18 → 25 → 11. Looking up 25 hashes to slot 4 and searches three entries. With linear probing instead, 18 sits at 4, 25 probes 5, and 11 probes 5 (occupied) and then 6.

## 4. Exam tips

- Always calculate the hash value and the final index separately.
- State whether you are using chaining or open addressing when tracing collisions.
- Explain why a low load factor improves performance.

## 5. Common mistakes

- Overwriting the existing item on a collision.
- Forgetting the table size when using modulo.
- Claiming O(1) worst-case time: worst case is O(n) when all keys collide.

## 6. Specification link

AQA 7517, 4.2.6 Hash tables (4.2.6.1): hash functions, collisions, chaining, open addressing, load factor and typical applications.
