**Specification:** AQA A-Level Computer Science 7517 — 4.5.4 Binary number system.

## 1. Unsigned and signed integers

In **unsigned binary** with n bits, values range from 0 to 2ⁿ − 1. For 8 bits that is 0 to 255. Unsigned addition and multiplication follow normal binary arithmetic; a carry out of the most significant bit is overflow.

**Two's complement** represents signed integers. The most significant bit has negative place value. For n bits, the range is −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1; for 8 bits, −128 to +127. To negate a value, invert all bits and add 1. To subtract A − B, compute A + (two's complement of B). Overflow occurs when the result falls outside the representable range; it is detected when two same-sign operands give a result of the opposite sign.

## 2. Fractions, shifting and normalisation

**Fixed point** splits the bits into an integer part and a fractional part, for example 8.4 binary has 8 integer bits and 4 fractional bits (place values 1/2, 1/4, 1/8, 1/16). **Floating point** uses a mantissa and an exponent, both in two's complement in AQA questions. Normalisation shifts the mantissa so that, for a positive number, it starts 01..., and for a negative number, it starts 10.... This keeps as many significant bits as possible. Shifting left multiplies by 2 and shifting right divides by 2 (with bits lost from the end). Overflow occurs when a value is too large for the exponent's range; underflow when it is too small (close to zero). Fixed-point and floating-point values may be inexact because many decimal fractions (such as 0.1) cannot be represented exactly in binary.

## 3. Errors and precision

**Absolute error** = |stored value − actual value|. **Relative error** = absolute error / actual value (often shown as a percentage). Relative error is useful when comparing large and small numbers. **Range** is the span between the largest and smallest representable values; **precision** is how finely values can be distinguished, controlled by the number of bits in the mantissa (or fractional part).

## 4. Worked example and exam tips

Represent −5 in 8-bit two's complement: +5 = 00000101; invert = 11111010; add 1 = 11111011. Check: −128 + 64 + 32 + 16 + 8 + 2 + 1 = −5. For floating point, show the sign, normalised mantissa and exponent separately. A common mistake is normalising a negative mantissa to start 01 instead of 10.

## 5. Specification link

AQA 7517, 4.5.4 Binary number system (4.5.4.1–4.5.4.9): unsigned, arithmetic, two's complement, fixed and floating point, rounding, absolute and relative error, range and precision, normalisation, underflow and overflow.
