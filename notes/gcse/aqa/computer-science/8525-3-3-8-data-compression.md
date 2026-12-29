**Specification:** AQA GCSE Computer Science 8525 — 3.3.8 Data compression

## Key facts

Compression reduces the number of bits needed to store data, which saves storage space and speeds up transmission. **Huffman coding** is a lossless method that gives shorter codes to more frequent characters and longer codes to less frequent characters. Read a Huffman tree from left to right: each branch adds a bit (0 or 1), and each character's code is the path to its leaf. For example, if `A` has code `0`, `B` has `10` and `C` has `11`, then the text `AAAAABC` (5 A, 1 B, 1 C) takes 5×1 + 1×2 + 1×2 = **9 bits**. Uncompressed 7-bit ASCII would take 7 characters × 7 bits = 49 bits, saving 40 bits. **Run length encoding (RLE)** stores each run of identical values as a frequency/data pair.

## Exam focus

The examiner wants correct working and clear units. For conversions, show the place values or binary groups. For file sizes, write the formula before substituting numbers.

## Specification link

This note covers AQA GCSE Computer Science 8525 area 3.3.8: Data compression. Use it with the official specification and your class notes.
