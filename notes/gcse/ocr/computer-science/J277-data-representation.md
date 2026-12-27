**Specification:** OCR GCSE (9–1) Computer Science J277 · **Topic:** Data Representation: Binary, Hex and Data Units

Computers store and process everything as binary. In Paper 1 you must convert between binary, denary and hexadecimal, add binary numbers, explain shifts, calculate file sizes, and explain how characters, images and sound are represented and compressed. Calculators are not allowed, so show your working clearly.

## 1. At a glance

| Item | Detail |
| --- | --- |
| Where assessed | J277/01 Computer systems: 1.2 Memory and storage, especially 1.2.3 Units, 1.2.4 Data storage and 1.2.5 Compression |
| Paper | J277/01: 1 hour 30 minutes, 80 marks, 50% of the GCSE |
| Calculator | Not allowed |
| Key sub-topics | 1.2.1 Primary storage, 1.2.2 Secondary storage, 1.2.3 Units, 1.2.4 Data storage (numbers, characters, images, sound), 1.2.5 Compression |
| Skills tested | Conversions, calculations, binary addition, shifts, explaining how data is represented, explaining the effects of changing resolution, colour depth, sample rate and bit depth |

This note focuses on data representation. For RAM, ROM, virtual memory, cache and secondary storage, see the Computer Systems note.

## 2. What you need to know

### Units of data (1.2.3)
Data must be converted into binary so that a computer can process it.

| Unit | Size |
| --- | --- |
| Bit | A single binary digit: 0 or 1 |
| Nibble | 4 bits |
| Byte | 8 bits |
| Kilobyte (KB) | 1,000 bytes (OCR also accepts 1,024 where appropriate) |
| Megabyte (MB) | 1,000 KB |
| Gigabyte (GB) | 1,000 MB |
| Terabyte (TB) | 1,000 GB |
| Petabyte (PB) | 1,000 TB |

OCR uses 1,000 for conversions, but 1,024 is accepted as an alternative. Follow the value stated in the question. To find capacity needs, multiply the size of one file by the number of files, then convert to a sensible unit. For example, 2,000 photographs at 4 MB each need 8,000 MB, which is 8 GB.

File-size formulas you must know:
- Text: bits per character × number of characters.
- Image: colour depth × image height in pixels × image width in pixels (in bits).
- Sound: sample rate in Hz × duration in seconds × bit depth (in bits).

### Binary and denary (1.2.4)
An 8-bit binary number has place values `128, 64, 32, 16, 8, 4, 2, 1`. The leftmost bit is the **most significant bit** (highest value) and the rightmost bit is the **least significant bit** (value 1). Denary 0 to 255 maps to binary `00000000` to `11111111`.

**Denary to binary:** subtract the largest place value that fits, set that bit to 1, and repeat with the remainder.

- **202:** 128 + 64 + 8 + 2, so 202 = `11001010`.
- **157:** 128 + 16 + 8 + 4 + 1, so 157 = `10011101`.

**Binary to denary:** add the place values where the bit is 1.

- **`10110011`:** 128 + 32 + 16 + 2 + 1 = **179**.
- **`00101110`:** 32 + 8 + 4 + 2 = **46**.

### Hexadecimal (1.2.4)
Hexadecimal uses base 16 with digits `0–9` and `A–F`, where `A = 10`, `B = 11`, `C = 12`, `D = 13`, `E = 14` and `F = 15`. An 8-bit binary number becomes a two-digit hex number by splitting it into two nibbles (groups of 4 bits). Each nibble becomes one hex digit.

**Denary to hex:** divide by 16. The quotient is the first digit and the remainder is the second digit.

- **202:** 202 ÷ 16 = 12 remainder 10. 12 = C and 10 = A, so 202 = **CA** in hex.
- **95:** 95 ÷ 16 = 5 remainder 15. 5 = 5 and 15 = F, so 95 = **5F** in hex.

**Hex to denary:** multiply the first digit by 16 and add the second digit.

- **5F:** (5 × 16) + 15 = 80 + 15 = **95**.
- **3C:** (3 × 16) + 12 = 48 + 12 = **60**.

**Binary to hex:** split into nibbles and convert each nibble.

- `11001010` becomes `1100 1010` → `C A` → **CA**.
- `01011011` becomes `0101 1011` → `5 B` → **5B**.

**Hex to binary:** turn each hex digit into a 4-bit nibble.

- **5F** becomes `5 = 0101`, `F = 1111`, so **`01011111`**.
- **CA** becomes `C = 1100`, `A = 1010`, so **`11001010`**.

![Binary and hexadecimal place-value chart showing denary 202 converted to binary and hex](images/ocr/computer-science/J277-binary-hex-place-values.png)

### Binary addition and shifts (1.2.4)
Binary addition rules: `0 + 0 = 0`, `0 + 1 = 1`, `1 + 0 = 1`, and `1 + 1 = 10` (write 0 and carry 1). If three 1s are added, the answer is `11` (write 1 and carry 1).

```text
  00101101  (45)
+ 00010111  (23)
-----------
  01000100  (68)

  11001000  (200)
+ 01100100  (100)
-----------
1 00101100  (300 needs 9 bits)
```

The second sum is an **overflow error**: 8 bits can only hold values up to 255, so the carry out of the most significant bit is lost. The computer flags an overflow error rather than storing the correct 300.

A **binary shift** moves bits left or right:
- **Left shift by 1:** each bit moves left and a 0 fills the rightmost bit. If no 1 is lost, the value doubles (multiplies by 2). For example, `00001010` (10) becomes `00010100` (20).
- **Right shift by 1:** each bit moves right and a 0 fills the leftmost bit. The value is divided by 2, and any remainder is discarded. For example, `00001010` (10) becomes `00000101` (5).
- Shifting by 2 multiplies or divides by 4. Bits shifted out of the 8-bit register are lost.

### Characters (1.2.4)
A **character set** is a list of characters and the binary code used for each one. **ASCII** uses 7 bits for 128 characters; OCR exams use 8 bits, which allows 256 characters. **Unicode** has codes for far more characters, including other languages, symbols and emoji, so it needs more bits per character.

The number of characters a character set can represent is 2 raised to the power of the bits per character. With 8 bits, 2 to the power of 8 = 256 characters. Character codes are ordered: the code for `B` is one more than the code for `A`. You do not need to memorise character codes, but you should know that `A` is 65 in ASCII.

### Images (1.2.4)
An image is made of **pixels**. Each pixel has a binary code that represents its colour. **Resolution** is the number of pixels across and down (for example, 1920 × 1080). **Colour depth** is the number of bits used per pixel.

Image file size in bits = width in pixels × height in pixels × colour depth. **Metadata** stores extra information about the image, such as its width, height and format.

- Increasing resolution or colour depth improves quality and detail, but increases file size.
- Decreasing either reduces file size but may make the image blurry or show fewer colours (banding).

Worked example: a 100 × 200 image with 4-bit colour depth has 100 × 200 × 4 = 80,000 bits. Divide by 8 to get 10,000 bytes, which is 10 KB.

### Sound (1.2.4)
Analogue sound is sampled at regular intervals and each sample is stored as a binary number.
- **Sample rate** is the number of samples taken per second, measured in hertz (Hz).
- **Duration** is the length of the sound in seconds.
- **Bit depth** is the number of bits used for each sample.

Sound file size in bits = sample rate × duration × bit depth. A higher sample rate or bit depth improves playback quality but increases file size; a longer duration also increases file size.

Worked example: 8,000 Hz × 10 seconds × 8 bits = 640,000 bits. Divide by 8 to get 80,000 bytes, which is 80 KB.

### Compression (1.2.5)
**Lossy compression** permanently removes some data to make a file smaller. The file cannot be restored exactly, so quality may fall. It is used for JPEG images and MP3 audio, where a small loss of quality is acceptable.

**Lossless compression** stores the data in a more efficient way so the original can be reconstructed exactly. The file is still smaller, but usually not as small as a lossy file. It is used for PNG images, ZIP files and FLAC audio, where every detail must be kept.

## 3. What the examiner wants

- **Show your working.** Especially for conversions, binary addition and file-size calculations. OCR says working can earn marks even if the final answer is wrong.
- **Correct base and range.** Binary numbers are 8 bits (0–255) unless stated otherwise; hex is two digits (00–FF). Write leading zeros where they are needed.
- **Correct units.** State bits, bytes, KB, MB, GB or TB clearly. Remember 8 bits = 1 byte.
- **Precise explanations of effects.** Say how changing resolution, colour depth, sample rate or bit depth affects **both quality and file size**.
- **Clear comparison of compression.** Say what lossy and lossless do, whether the original can be restored, and give an example use.
- **Exact truth in calculations.** No calculator is allowed, so practise mental arithmetic and write out the place values.

## 4. Mark scheme in plain words

This topic is marked with a **points-based mark scheme**. Each correct conversion, correct digit, correct unit or valid explanation earns a mark. For "show your working" questions, marks are given for the method steps as well as the final answer. Always include the intermediate sum or division.

For explanation questions, a full-mark answer gives the effect and the reason. For example: "Increasing the sample rate means more samples are taken each second, so the sound is closer to the original and the file size increases." A one-sided answer such as "the file gets bigger" earns only partial credit.

For compression, a complete comparison states whether data is lost, whether the original can be restored, the effect on quality, and an example format. For binary addition, carry digits must be shown correctly; a misplaced carry changes the answer. For overflow, name the error and explain that 8 bits cannot store a value above 255.

A high-scoring answer is accurate, shows every step and includes units. A middle-scoring answer has the right method but an arithmetic slip, a missing unit or an incomplete explanation.

## 5. Worked example

**Question:** (a) Convert denary 157 to 8-bit binary and then to hexadecimal. (2 marks) (b) A mono sound clip has a sample rate of 12,000 Hz, a duration of 30 seconds and a bit depth of 16 bits. Calculate its file size in kilobytes. Use 1,000 bytes = 1 KB. (3 marks)

**Model answer:**

**(a)** Place values: `128, 64, 32, 16, 8, 4, 2, 1`.

```text
157 = 128 + 16 + 8 + 4 + 1
    = 1 0 0 1 1 1 0 1  (binary)
    = 1001 1101
    = 9 D  (hex)
```

So 157 = **`10011101`** in binary = **`9D`** in hexadecimal.

**(b)**

```text
File size = sample rate × duration × bit depth
          = 12,000 Hz × 30 s × 16 bits
          = 5,760,000 bits
Bytes     = 5,760,000 ÷ 8 = 720,000 bytes
Kilobytes = 720,000 ÷ 1,000 = 720 KB
```

The sound file is **720 KB**. The working also shows the intermediate answer in bits and bytes, which can earn method marks if a later slip occurs.

## 6. Exam tips

- Write the 8 place values across the top of every binary question before you start.
- Group bits into nibbles from the right to convert to hexadecimal; pad with zeros on the left if needed.
- Remember that `A` to `F` are 10 to 15; write the number under the letter if it helps.
- Convert bits to bytes by dividing by 8 before converting to KB, MB or GB.
- State whether you are using 1,000 or 1,024 bytes per KB, and follow the question's instruction.
- Learn the three file-size formulas and write the formula before substituting values.
- For compression, mention lossy and lossless with one example format each.

## 7. Common mistakes

- **Mixing bits and bytes.** Image and sound formulas give bits; divide by 8 for bytes.
- **Ignoring leading zeros.** An 8-bit answer should have 8 bits, such as `00011010`, not `11010`, unless the question says otherwise.
- **Getting hex digits wrong.** `A = 10`, `B = 11`, `C = 12`, `D = 13`, `E = 14`, `F = 15`.
- **Forgetting carries in binary addition.** Write the carry above the next column so you do not lose it.
- **Mixing up left and right shifts.** Left shift multiplies by 2 per place; right shift divides by 2 per place and drops the remainder.
- **Confusing resolution and colour depth.** Resolution is the number of pixels; colour depth is the number of bits per pixel.
- **Confusing sample rate and bit depth.** Sample rate is samples per second; bit depth is bits per sample.
- **Saying lossless compression loses no quality but has no cost.** Lossless files are still usually bigger than lossy files.
- **Using the wrong unit conversion.** 1 KB is 1,000 bytes in OCR conversions (or 1,024 when the question states it), not 1,000 bits.

## 8. Key terms

| Term | Simple definition |
| --- | --- |
| Bit | A single binary digit, 0 or 1. |
| Nibble | A group of 4 bits. |
| Byte | A group of 8 bits. |
| Denary | The base-10 number system used in everyday counting. |
| Binary | The base-2 number system using only 0 and 1. |
| Hexadecimal | The base-16 number system using 0–9 and A–F. |
| Most significant bit | The leftmost bit, which has the largest place value. |
| Overflow error | An error when a result needs more bits than the register can hold. |
| Character set | A list of characters and the binary codes used to represent them. |
| Pixel | A single dot in an image, stored as a binary colour code. |
| Resolution | The number of pixels across and down an image. |
| Colour depth | The number of bits used to store each pixel's colour. |
| Sample rate | The number of audio samples taken per second, in hertz. |
| Bit depth | The number of bits used to store each sample or pixel. |
| Lossy compression | Compression that permanently removes some data, reducing quality. |
| Lossless compression | Compression that allows the original data to be restored exactly. |

## 9. Specification links

This note covers **J277/01 Computer systems**: 1.2.3 Units, 1.2.4 Data storage (numbers, characters, images and sound) and 1.2.5 Compression. It also refers to 1.2.1 Primary storage and 1.2.2 Secondary storage for context. OCR J277 has no optional units: both J277/01 and J277/02 are compulsory. Confirm your entry and any specification updates with your teacher.
