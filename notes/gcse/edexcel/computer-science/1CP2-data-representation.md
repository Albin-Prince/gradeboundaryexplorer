**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Data Representation: Binary, Hex and Data Units

Computers store everything as binary. This topic asks you to convert between denary, binary and hexadecimal, add and shift binary numbers, explain how text, images and sound are stored, and calculate file sizes. Show your working every time: marks are often for the method as well as the final answer.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Paper | Paper 1: Principles of Computer Science (1CP2/01) |
| Specification | Topic 2 Data: 2.1 Binary, 2.2 Data representation, 2.3 Data storage and compression |
| Question styles | Convert between number bases, binary addition and shifts, two's complement, calculate image and sound sizes, storage calculations, explain compression |
| Key numbers | 1 byte = 8 bits · 1 nibble = 4 bits · 1 KiB = 1024 bytes |
| Calculator | Not allowed |

## 2. What you need to know

### Why computers use binary

A computer's circuits have two stable states: off and on, written as 0 and 1. A single binary digit is a **bit**. A pattern of n bits can represent 2 to the power of n different states. For example, 4 bits give 16 states, 8 bits give 256 states and 16 bits give 65,536 states.

An 8-bit binary number has these place values:

| Place value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bit position | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |

![8-bit place values and hexadecimal nibbles](images/edexcel/computer-science/1CP2-binary-hex-place-values.png)

### Converting denary to binary and back

To convert denary to binary, subtract the largest place value that fits, then repeat with the remainder. To convert binary to denary, add the place values where the bit is 1.

| Worked conversion | Working | Answer |
| --- | --- | --- |
| Denary 173 to binary | 173 − 128 = 45; 45 − 32 = 13; 13 − 8 = 5; 5 − 4 = 1; 1 − 1 = 0 → bits 7, 5, 3, 2, 0 are 1 | `10101101` |
| Denary 202 to binary | 202 − 128 = 74; 74 − 64 = 10; 10 − 8 = 2; 2 − 2 = 0 → bits 7, 6, 3, 1 are 1 | `11001010` |
| Binary `00110110` to denary | 32 + 16 + 4 + 2 | 54 |
| Binary `11010001` to denary | 128 + 64 + 16 + 1 | 209 |

### Hexadecimal

**Hexadecimal** is base 16 and uses the digits 0–9 and A–F, where A = 10, B = 11, C = 12, D = 13, E = 14 and F = 15. Each hexadecimal digit matches exactly four binary bits (one nibble). Split a binary number into groups of four from the right, then convert each group.

| Worked conversion | Working | Answer |
| --- | --- | --- |
| Binary `1011 0110` to hex | 1011 = 11 = B; 0110 = 6 | `B6` |
| Binary `1100 0101` to hex | 1100 = 12 = C; 0101 = 5 | `C5` |
| Hex `2F` to binary | 2 = 0010; F = 1111 | `0010 1111` |
| Hex `7D` to binary | 7 = 0111; D = 1101 | `0111 1101` |

Hexadecimal is used because it is shorter than binary, less error-prone for humans to read and write, and easy to convert to and from binary. It is used for memory addresses, colour codes and machine-code dumps.

### Two's complement and signed numbers

Unsigned 8-bit binary stores 0 to 255. To store negative numbers, 1CP2 uses **two's complement** in 8 bits, giving a range of −128 to +127. The most significant bit has a weight of −128 instead of +128.

To write a negative number, convert the positive value to 8-bit binary, invert every bit, then add 1.

- **Worked example: −45.** +45 = `00101101`. Invert: `11010010`. Add 1: `11010011`. Check: −128 + 64 + 16 + 2 + 1 = −45.
- **Worked example: `11110000`.** Invert: `00001111`; add 1: `00010000` = 16, so the value is −16. Check: −128 + 64 + 32 + 16 = −16.

Two's complement lets the same binary addition hardware work for positive and negative numbers, and it has only one representation of zero.

### Binary addition, shifts and overflow

Binary addition rules: 0 + 0 = 0; 0 + 1 = 1; 1 + 1 = 0 carry 1; 1 + 1 + 1 = 1 carry 1.

```text
   00110101   (53)
 + 01001110   (78)
 ----------
   10000011   (131)
```

A **logical shift left** moves bits left and fills the right side with 0. Each shift left by one place multiplies the value by 2. A **logical shift right** moves bits right and fills the left side with 0, dividing by 2 and discarding the remainder. An **arithmetic shift right** keeps the sign bit, so it divides a two's complement number by 2 while preserving a negative sign.

- `00010110` (22) shifted left by 1 → `00101100` (44).
- `00010110` (22) shifted right by 1 → `00001011` (11), remainder 1 lost.
- `11110000` (−16) arithmetic shift right by 1 → `11111000` (−8). A logical right shift would give `01111000` (120), which is wrong for a signed number.

**Overflow** happens when a result needs more bits than are available. Adding 200 (`11001000`) and 100 (`01100100`) gives 300, which needs 9 bits; the 8-bit result wraps to 44 and an overflow has occurred.

### ASCII, images and sound

- **7-bit ASCII** encodes characters using 7 bits, giving 128 codes. `A` = 65 (`01000001`), `a` = 97 (`01100001`) and `0` = 48 (`00110000`). "Hi" is 72 and 105: `01001000 01101001`. With only 128 codes, 7-bit ASCII cannot represent every alphabet or symbol; Unicode is used when more characters are needed.
- **Bitmap images** are grids of pixels. **Resolution** is the number of pixels across and down (width × height). **Colour depth** is the number of bits used per pixel; a depth of b bits allows 2 to the power of b colours. File size in bits = width × height × colour depth. A 640 × 480 image at 16-bit colour needs 640 × 480 × 16 = 4,915,200 bits = 614,400 bytes = 600 KiB.
- **Sound** is sampled from an analogue wave. **Sample rate** is samples per second (Hz); **bit depth** is bits per sample; the **sample interval** is the time between samples (1 ÷ sample rate); **amplitude** is the height of the wave at each sample, which sets the binary value. File size in bits = sample rate × bit depth × duration in seconds (double it for stereo). A 10-second mono recording at 44,100 Hz and 16-bit depth needs 44,100 × 16 × 10 = 7,056,000 bits = 882,000 bytes ≈ 861 KiB. Higher sample rate and bit depth improve accuracy but make files larger. A limited number of bits limits how many values or levels can be stored.

### Storage units and file size calculations

Data storage uses binary multiples: 1 nibble = 4 bits, 1 byte = 8 bits, 1 kibibyte (KiB) = 1024 bytes, 1 mebibyte (MiB) = 1024 KiB, 1 gibibyte (GiB) = 1024 MiB and 1 tebibyte (TiB) = 1024 GiB.

To find a file size, multiply the dimensions or sample rate by the bit depth and duration, then divide by 8 for bytes and by 1024 for KiB. To find how many files fit in storage, divide capacity by file size using the same units. To find transfer time over a network, convert the file size to bits and divide by the rate in bits per second (network speed prefixes use 1000, as in the networks note).

### Compression

**Compression** reduces file size so files use less storage and take less time to transmit. **Lossless compression** stores the data in fewer bits without losing anything, so the original can be restored exactly; examples include ZIP archives, PNG images and FLAC audio. **Lossy compression** permanently removes some detail that people are less likely to notice; examples include JPEG images and MP3 audio. Lossy compression can make files much smaller but reduces quality and cannot recreate the original exactly. Choose lossless for text, code or medical images where every detail matters, and lossy for photos, music and video where some quality loss is acceptable.

## 3. What the examiner wants

- **Clear working.** For conversions, show place values or the subtraction steps. For image and sound sizes, write the expression before the answer.
- **Correct units.** State bits, bytes, KiB, MiB, Hz, seconds or colours. A number without units can lose a mark.
- **Correct terminology.** Use "nibble", "colour depth", "sample rate", "bit depth", "two's complement" and "overflow" precisely.
- **Explanations with consequences.** For "why is hexadecimal used?" or "why compress?", give a reason and its effect, such as shorter representation reducing human error.
- **Care with signed numbers.** Check whether the question says unsigned or two's complement, and check whether the answer should be negative.

## 4. Mark scheme in plain words

| Question type | How marks are earned |
| --- | --- |
| Convert a number base | 1 mark for the correct answer; 2 marks if working is required. Write the binary grouped in nibbles (4 bits) when converting to hex. |
| Binary addition, shift or two's complement | 1 mark for the correct result and often 1 mark for correct working or showing the carry/inversion. |
| Explain why hex or compression is used | 1 mark for a valid point with a consequence, such as "shorter to write, so fewer errors are made". |
| Calculate image or sound size | Marks for the correct expression or intermediate values and for the final answer in the required unit. Follow through any earlier arithmetic slip if the method is right. |
| Compare compression methods | Marks for a correct statement about each method with an example or consequence, such as lossy permanently removes data while lossless allows exact reconstruction. |

## 5. Worked example

**Question:** An uncompressed bitmap image is 640 pixels wide and 480 pixels high with a colour depth of 16 bits. Calculate the file size in KiB. (3 marks)

**Model answer:** Number of pixels = 640 × 480 = 307,200. File size in bits = 307,200 × 16 = 4,915,200 bits. Divide by 8 to get bytes: 4,915,200 ÷ 8 = 614,400 bytes. Divide by 1024 to get KiB: 614,400 ÷ 1024 = 600 KiB. The image is 600 KiB.

## 6. Exam tips

- For denary to binary, subtract place values from 128 downwards and write 1 for each place used, 0 for each place not used. Always write all 8 bits when asked for an 8-bit pattern.
- For binary to hex, group by four bits from the right and pad the left with zeros if needed, for example `10110` becomes `0001 0110` = 16.
- Check a two's complement answer by adding the place values with the leftmost bit worth −128.
- In binary addition, write the carries above the columns so you do not lose them.
- For image and sound calculations, write one expression first, then convert units. Leave the final answer in the unit the question asks for.
- Use KiB, MiB and GiB (powers of 1024) for file storage, bit/s, kbit/s, Mbit/s and Gbit/s (powers of 1000) for network speeds.
- If a question asks for the number of colours, calculate 2 to the power of the colour depth, not the colour depth itself.

## 7. Common mistakes

- **Mixing place values and bit positions.** The rightmost place value is 1 (2 to the power 0), not 2.
- **Dividing by 1000 instead of 1024 for KiB, MiB and GiB.** Storage uses binary multiples.
- **Forgetting to multiply by 8 when converting bytes to bits.** Network rates are in bits per second, so a file size in bytes must be multiplied by 8.
- **Using logical shift right on a negative two's complement number.** Use an arithmetic shift right to preserve the sign bit.
- **Ignoring overflow.** If the sum of two 8-bit numbers is 256 or more, the 8-bit result cannot represent the true value.
- **Confusing sample rate with bit depth.** Sample rate is samples per second; bit depth is bits per sample.
- **Saying lossy compression is reversible.** It permanently discards data, so the original cannot be restored exactly.
- **Thinking hex is a different way for the computer to store data.** It is only a shorter way for humans to write binary; the computer still stores bits.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Bit | A single binary digit, 0 or 1. |
| Nibble | Four bits, equal to one hexadecimal digit. |
| Byte | Eight bits. |
| Place value | The value of a bit position, such as 128, 64, 32 and so on in an 8-bit number. |
| Two's complement | A system for representing signed integers in binary; in 8 bits the range is −128 to +127. |
| Overflow | When a result is too large for the number of bits available. |
| Hexadecimal | Base 16 number system using digits 0–9 and A–F. |
| ASCII | A character encoding standard; 7-bit ASCII has 128 character codes. |
| Pixel | A single dot in a bitmap image. |
| Resolution | The width and height of an image in pixels. |
| Colour depth | The number of bits used to store each pixel's colour. |
| Sample rate | The number of sound samples taken per second. |
| Bit depth | The number of bits used to store each sound sample. |
| Lossless compression | Compression that allows the original data to be restored exactly. |
| Lossy compression | Compression that permanently removes some data to reduce file size. |

## 9. Specification links

- Topic 2 Data: 2.1.1 binary and states; 2.1.2 unsigned and two's complement; 2.1.3 denary and 8-bit binary conversions; 2.1.4 binary addition and logical/arithmetic shifts; 2.1.5 overflow; 2.1.6 hexadecimal.
- 2.2.1 7-bit ASCII; 2.2.2 bitmap images; 2.2.3 analogue sound; 2.2.4 limitations of a fixed number of bits.
- 2.3.1 binary multiples and file size/capacity expressions; 2.3.2 lossless and lossy compression.
- Confirm with your teacher that you are using 8-bit two's complement and the binary storage units (KiB, MiB, GiB, TiB) from the current Edexcel 1CP2 specification.
