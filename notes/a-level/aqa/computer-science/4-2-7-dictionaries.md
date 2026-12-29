**Specification:** AQA A-Level Computer Science 7517 — 4.2.7 Dictionaries.

## 1. Key facts

A **dictionary** (also called an associative array or map) stores a collection of **key–value pairs**. Each key is unique and is used to look up its associated value. Keys must be immutable or at least hashable; values can be any data type.

Typical operations are **insert/put**, **lookup/get**, **update**, **delete** and **contains**, together with iterating over keys or values and checking the size or emptiness of the dictionary.

## 2. Implementation and complexity

Dictionaries are usually implemented using a **hash table**. A hash function converts each key into an index, and collisions are handled by chaining or open addressing. With a good hash function and a low load factor, lookup, insertion and deletion take **O(1)** average time and **O(n)** worst-case time. A balanced search tree implementation gives **O(log n)** operations and keeps keys ordered, but a hash table does not preserve key order.

Unlike an array indexed by consecutive integers, a dictionary can use meaningful keys such as names, IDs or words. This makes the code easier to read and avoids wasted space for sparse indices.

## 3. Worked example

A program counts word frequencies in a sentence. Start with an empty dictionary counts = {}. For each word, if it is already a key, add 1 to its value; otherwise insert it with value 1. For "the cat and the dog" the result is {"the": 2, "cat": 1, "and": 1, "dog": 1}. Updating counts["the"] takes average O(1), whereas searching an unsorted list each time would take O(n) per word.

## 4. Applications and exam tips

Dictionaries are used for symbol tables in compilers, JSON-like data, caches, lookup tables, graph adjacency mappings and database indexes. When tracing a dictionary, show each key with its value after every operation. State both average and worst-case complexity.

## 5. Common mistakes

- Allowing duplicate keys: inserting an existing key updates its value rather than creating a second entry.
- Confusing a dictionary with a list of pairs that allows lookup only by position.
- Claiming hash-table dictionaries keep keys sorted.

## 6. Specification link

AQA 7517, 4.2.7 Dictionaries (4.2.7.1): key–value storage, operations, hash-table implementation and average-case complexity.
