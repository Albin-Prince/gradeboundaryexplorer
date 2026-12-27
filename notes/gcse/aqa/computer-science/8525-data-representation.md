**Specification:** AQA GCSE Computer Science 8525 · **Topic:** Data Representation: Binary, Hex and Data Units

Computers store everything as binary: 0s and 1s. Paper 2 tests whether you can convert between binary, denary and hexadecimal, calculate file sizes, and explain how characters, images and sound are represented and compressed. Show your working for every calculation.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Section | 3.3 Fundamentals of data representation: 3.3.1 Number bases, 3.3.2 Converting between number bases, 3.3.3 Units of information, 3.3.4 Binary arithmetic, 3.3.5 Character encoding, 3.3.6 Representing images, 3.3.7 Representing sound, 3.3.8 Data compression |
| Exam | Paper 2: Computing Concepts (1 hour 45 minutes, 90 marks, 50%) |
| Typical questions | Convert values, add binary numbers, apply a binary shift, calculate image or sound file size, interpret Huffman trees, use run length encoding, explain why hexadecimal or compression is useful |
| Calculations | No calculator allowed; show the formula, substitution and answer |

## 2. What you need to know

### Number bases and why hexadecimal is used

Denary is base 10 and uses digits 0–9. Binary is base 2 and uses only 0 and 1. Hexadecimal is base 16 and uses 0–9 plus A=10, B=11, C=12, D=13, E=14 and F=15. Computers use binary because electronic circuits have two reliable states, such as high or low voltage. Hexadecimal is used as a shorthand because one hexadecimal digit represents exactly four binary bits, so long binary values are shorter and easier for people to read and check.

![Binary and hexadecimal place-value chart with a worked example](images/aqa/computer-science/8525-binary-hex-place-value.png)

### Converting between binary, denary and hexadecimal

For 8-bit binary, the place values are 128, 64, 32, 16, 8, 4, 2 and 1.

**Worked conversion 1: binary to denary.** Convert `10110100`:

| Place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bit | 1 | 0 | 1 | 1 | 0 | 1 | 0 | 0 |

Add the place values where the bit is 1: 128 + 32 + 16 + 4 = **180**.

**Worked conversion 2: denary to binary.** Convert `90`:

- 90 is at least 64, so put 1 in the 64 column (remainder 26).
- 26 is less than 32, so put 0 in the 32 column.
- 26 is at least 16, so put 1 in the 16 column (remainder 10).
- 10 is at least 8, so put 1 in the 8 column (remainder 2).
- Put 0 in the 4 column, 1 in the 2 column and 0 in the 1 column.

So `90` = **01011010** in binary.

**Hexadecimal to binary and denary.** Split each hexadecimal digit into four bits and use the digit values: `5A` becomes `5` = `0101` and `A` (10) = `1010`, giving `01011010`. In denary that is 90. A second example: `2F` becomes `0010 1111`, which is 32 + 8 + 4 + 2 + 1 = **47**.

**Denary to hexadecimal.** Convert denary to 8-bit binary first, then split into two groups of four bits. For `201`: 201 = 128 + 64 + 8 + 1, which is `1100 1001`; `1100` is 12 = `C` and `1001` is 9, so `201` = **C9**. For `180`: `1011 0100` gives `B4`.

**Binary to hexadecimal.** Group the bits into fours from the right and convert each group. `1111 1010` becomes `F` (15) and `A` (10), so it is **FA** in hexadecimal and 250 in denary.

### Units of information

A **bit** is a single binary digit, 0 or 1. A **byte** is a group of 8 bits. Quantities of bytes are described using decimal prefixes: kilo (k), mega (M), giga (G) and tera (T). The specification uses these values:

| Unit | Value |
| --- | --- |
| 1 kB | 1,000 bytes |
| 1 MB | 1,000 kB (1,000,000 bytes) |
| 1 GB | 1,000 MB (1,000,000,000 bytes) |
| 1 TB | 1,000 GB (1,000,000,000,000 bytes) |

To compare quantities, convert them to the same unit first. For example, 2,500 kB = 2.5 MB, so 2,500 kB is smaller than 3 MB.

### Binary arithmetic and shifts

To add binary numbers, add each column from right to left. The rules are: 0 + 0 = 0; 1 + 0 = 1; 1 + 1 = 10 (write 0, carry 1); 1 + 1 + 1 = 11 (write 1, carry 1). You may add up to three 8-bit numbers, with at most three 1s in a column.

**Worked addition:** 53 + 78.

```text
  00110101   (53)
+ 01001110   (78)
  --------
  10000011   (131)
```

**Logical binary shifts:** a left shift moves every bit left and fills the right-hand side with 0. Each left shift by 1 multiplies by 2 if no 1 is lost off the left end. A right shift moves every bit right and fills the left-hand side with 0. Each right shift by 1 performs integer division by 2 (for non-negative values). Shifts are used to multiply or divide quickly by powers of 2.

- `00001010` (10) shifted left by 2 places becomes `00101000` (40), which is 10 × 4.
- `00001100` (12) shifted right by 2 places becomes `00000011` (3), which is 12 divided by 4, rounded down.

### Character encoding

A **character set** is a list of characters and the binary codes used to represent them. **7-bit ASCII** has 128 codes and represents English letters, digits and punctuation. The codes are grouped and run in sequence: 'A' is 65, 'B' is 66 and so on; 'a' is 97; '0' is 48. **Unicode** represents far more characters, including other alphabets, symbols and emoji. Unicode uses the same codes as ASCII up to 127, so ASCII text is compatible with Unicode.

### Representing images

A bitmap image is made of **pixels** (picture elements) arranged in a grid. **Image size** is the width × height in pixels. **Colour depth** is the number of bits used to store each pixel, so a colour depth of 4 bits allows 16 colours. More pixels or more bits per pixel gives better quality but a larger file.

File size in bits = width × height × colour depth. Divide by 8 for bytes. For a 100 × 80 image at 4-bit colour depth: 100 × 80 × 4 = 32,000 bits = 4,000 bytes. At 24-bit colour depth the same image needs 100 × 80 × 24 = 192,000 bits = 24,000 bytes.

### Representing sound

Sound in the real world is analogue: a continuous wave. To store it digitally, the wave is **sampled** by measuring its amplitude at regular intervals. **Sampling rate** is the number of samples taken per second, measured in hertz (Hz). **Sample resolution** is the number of bits used per sample. A higher sampling rate or resolution gives a more accurate copy of the sound but a larger file.

File size in bits = sampling rate × sample resolution × number of seconds. For 5 seconds at 8,000 Hz and 16-bit resolution: 8,000 × 16 × 5 = 640,000 bits = 80,000 bytes.

### Data compression

Compression reduces the number of bits needed to store data, which saves storage space and speeds up transmission. **Huffman coding** is a lossless method that gives shorter codes to more frequent characters and longer codes to less frequent characters. Read a Huffman tree from left to right: each branch adds a bit (0 or 1), and each character's code is the path to its leaf. For example, if `A` has code `0`, `B` has `10` and `C` has `11`, then the text `AAAAABC` (5 A, 1 B, 1 C) takes 5×1 + 1×2 + 1×2 = **9 bits**. Uncompressed 7-bit ASCII would take 7 characters × 7 bits = 49 bits, saving 40 bits.

**Run length encoding (RLE)** stores each run of identical values as a frequency/data pair. The bitmap row `0000011100000011` becomes `5 0 3 1 6 0 2 1`. RLE works well for images with large blocks of the same colour, but can make complex data larger if there are few repeated values.

## 3. What the examiner wants

The examiner wants correct working and clear units. For conversions, show the place values or binary groups. For file sizes, write the formula before substituting numbers. For explanations of compression, say that common characters get shorter codes (Huffman) or repeated values are stored once with a count (RLE), and link this to reduced file size.

## 4. Mark scheme in plain words

- **Conversions:** usually one mark for the correct answer. Show working so a small arithmetic slip does not cost every mark in a multi-step question.
- **Calculations:** one mark for the correct formula or method, one for correct substitution, one for the final answer with units. Read the unit asked for: bits, bytes, kB or MB.
- **Binary addition and shifts:** award marks for each correct column or shifted bit pattern. Keep the answer to 8 bits.
- **Explanations:** mark per correct point. For hexadecimal, mention compactness or 4 bits per digit. For compression, mention fewer bits, storage space or transmission speed, and method-specific detail.
- **Huffman and RLE:** for Huffman, calculate frequency × code length and compare with the uncompressed size; for RLE, write frequency first, then the value.

## 5. Worked example

**Question (4 marks):** (a) Convert the denary number `202` to 8-bit binary and to hexadecimal. (2 marks) (b) A bitmap image is 800 pixels wide and 600 pixels high with a colour depth of 16 bits. Calculate its file size in bytes and in kB. Use 1 kB = 1,000 bytes. (2 marks)

**Model answer:** (a) 202 = 128 + 64 + 8 + 2, so in binary it is `11001010`. Split into `1100` (= 12 = C) and `1010` (= 10 = A), so in hexadecimal it is `CA`. (b) File size = width × height × colour depth = 800 × 600 × 16 = 7,680,000 bits. Divide by 8: 960,000 bytes. Divide by 1,000: 960 kB.

## 6. Exam tips

1. Learn the place values 128, 64, 32, 16, 8, 4, 2 and 1 until you can write them instantly.
2. To convert denary to binary, subtract the largest place value that fits and repeat. To convert binary to denary, add the place values where the bit is 1.
3. Convert binary to hexadecimal by grouping into fours from the right; pad with leading zeros to make 8 bits if needed.
4. Always write the formula for file size and check whether the answer needs bits or bytes.
5. For Huffman, count how many times each character appears before multiplying by its code length.
6. For RLE, pair the count with the value, such as `5 0` for five zeros, not the other way round.
7. Check that binary answers stay within 8 bits and do not carry beyond the eighth bit.

## 7. Common mistakes

- **Mixing up hexadecimal digit values.** `A` is 10, `B` is 11 and so on up to `F` = 15. Do not read `A` as 1 or 11.
- **Forgetting to divide by 8 for image and sound file sizes.** Image and sound formulas give bits; divide by 8 to get bytes.
- **Using 1,024 instead of 1,000.** This specification uses decimal prefixes such as 1 kB = 1,000 bytes.
- **Miscounting bits in a shift.** A left shift moves bits towards the most significant end and fills with zeros on the right; a right shift moves bits right and fills with zeros on the left. Bits shifted out are lost.
- **Adding binary digits without carrying.** In binary, 1 + 1 = 10, so write 0 and carry 1 to the next column.
- **Saying hexadecimal makes a computer run faster.** Hexadecimal is a convenient shorthand for humans; it is not what the computer stores internally.
- **Mixing up Huffman coding and run length encoding.** Huffman uses character frequencies and variable-length codes; RLE uses frequency/data pairs for repeated values.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Bit | A single binary digit, 0 or 1; the basic unit of information |
| Byte | A group of 8 bits |
| Denary | The base-10 number system used by people |
| Binary | The base-2 number system using only 0 and 1 |
| Hexadecimal | The base-16 number system using 0–9 and A–F |
| Pixel | A single point in a bitmap image |
| Colour depth | The number of bits used to represent each pixel's colour |
| Sampling rate | The number of samples taken per second when digitising sound |
| Sample resolution | The number of bits used to store each sound sample |
| Character set | A defined list of characters and their numeric codes |
| Compression | Reducing the number of bits needed to store data |
| Huffman coding | A lossless compression method where frequent characters get shorter binary codes |
| Run length encoding | A compression method that stores repeated values as frequency/data pairs |

## 9. Specification links

- 3.3 Fundamentals of data representation: 3.3.1 Number bases, 3.3.2 Converting between number bases, 3.3.3 Units of information, 3.3.4 Binary arithmetic, 3.3.5 Character encoding, 3.3.6 Representing images, 3.3.7 Representing sound, 3.3.8 Data compression.
- Assessed on Paper 2 (8525/2).
- This note matches AQA GCSE Computer Science 8525 specification version 1.5 (November 2026) for exams from summer 2027. Confirm any specification updates with your teacher.
