**Specification:** OCR A-Level Computer Science H446 — 1.4.1 Data types (Component 01, Computer systems).

## 1. Primitive data types and number bases

Primitive data types include **integer**, **real/floating point**, **character**, **string** and **Boolean**. A byte is 8 bits; an unsigned 8-bit integer stores 0–255. Convert between denary, binary and hexadecimal by grouping four binary bits per hex digit (for example `1010 1111` = `AF` = 175). Hexadecimal is compact for humans and maps neatly to binary, so it is used for colours, MAC addresses and memory dumps.

## 2. Signed integers and binary arithmetic

**Sign and magnitude** uses the most significant bit as the sign (0 positive, 1 negative) and the remaining bits for the value. It has two representations of zero (+0 and −0) and makes arithmetic harder.

**Two's complement** represents negative numbers by inverting all bits of the positive value and adding 1. For an 8-bit number, −5 is `11111011`. The most significant bit has value −128, so the range is −128 to +127. Addition in two's complement works directly; overflow occurs when the result exceeds the range and the sign changes unexpectedly. Subtraction is done by adding the two's complement of the number being subtracted.

**Worked example:** `00000101` (5) + `11111011` (−5) = `00000000` (0), with the carry discarded.

## 3. Floating point

A floating-point number has a **mantissa** (significand) and an **exponent**. Normalisation makes the mantissa have a leading 1 after the binary point (for positive numbers), for example `0.1011 × 2^3` instead of `0.01011 × 2^4`. This maximises precision for the number of bits available. Adding floating-point numbers requires aligning exponents first, then adding mantissas and renormalising. Precision is limited by mantissa bits; range is limited by exponent bits. Rounding errors accumulate in calculations.

## 4. Bitwise manipulation and character sets

Bit shifts move bits left or right: `x << 1` multiplies by 2 (if no overflow), and `x >> 1` divides by 2. Bitwise **AND** extracts bits (masks), **OR** sets bits, **XOR** toggles bits or checks difference, and a **mask** selects which bits to keep or change. For example, `n & 0x0F` keeps the lowest four bits.

**ASCII** uses 7 bits for 128 characters, extended by 8-bit variants; it is compact but limited mainly to English. **Unicode** assigns a code point to characters in almost every language and uses encodings such as UTF-8 and UTF-16, enabling international text at the cost of more bits per character.

## 5. Exam tips and common mistakes

- Two's complement is not sign-and-magnitude: do not just flip the sign bit.
- When adding two's complement, discard any final carry and check for signed overflow.
- Normalise floating point by shifting the mantissa and adjusting the exponent in opposite directions.
- ASCII is a subset of Unicode; Unicode file size depends on the encoding used.

## 6. Specification link

OCR A-Level Computer Science H446, 1.4.1 Data types.
