**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Sequences · **Spec references:** 6.06a–b

A sequence is an ordered list of numbers or terms that follows a rule. In Higher tier you need to find the $n$th term of linear, quadratic and simple geometric sequences, and recognise special sequences.

## Key terms and formulas

- **Sequence:** an ordered list of numbers, such as $3, 7, 11, 15, \ldots$
- **Term:** one number in a sequence. The $n$th term is written $u_n$ or $T(n)$.
- **Term-to-term rule:** a rule that tells you how to get from one term to the next, such as "add 4".
- **Position-to-term rule ($n$th term):** a formula that gives any term directly from its position $n$.
- **Arithmetic (linear) sequence:** a sequence with a constant first difference, such as $5, 8, 11, 14, \ldots$
- **Quadratic sequence:** a sequence with a constant second difference. Its $n$th term has the form $an^2+bn+c$.
- **Geometric sequence:** a sequence where each term is multiplied by the same number, called the common ratio $r$. Its $n$th term is $ar^{n-1}$.
- **Fibonacci sequence:** a sequence where each term is the sum of the previous two: $1, 1, 2, 3, 5, 8, \ldots$
- **Triangular numbers:** $1, 3, 6, 10, 15, \ldots$ with $n$th term $\dfrac{n(n+1)}{2}$.

## Linear sequences

For a linear sequence, find the common difference $d$. The $n$th term starts with $dn$. Compare $dn$ with the sequence to find the constant that must be added or subtracted.

For $5, 8, 11, 14, \ldots$ the common difference is $3$, so the rule starts $3n$. When $n=1$, $3n=3$ but the first term is 5, so add 2:

$$u_n = 3n+2$$

Check: when $n=4$, $3(4)+2=14$. To find the 50th term, substitute $n=50$: $3(50)+2=152$. To test whether 101 is a term, solve $3n+2=101$, giving $n=33$, which is a whole number, so 101 is the 33rd term.

## Quadratic sequences (Higher only)

**Higher only:** in a quadratic sequence, the first differences are not constant, but the second differences are constant. If the second difference is $2a$, then the coefficient of $n^2$ is $a$.

![Difference table for the quadratic sequence 3, 10, 21, 36](images/ocr/maths-higher/ocr-h-quadratic-sequence.png)

For $3, 10, 21, 36, \ldots$ the first differences are $7, 11, 15$ and the second differences are $4, 4$. So $2a=4$ and $a=2$. Subtract $2n^2$ from the sequence:

- $n=1$: $3-2=1$
- $n=2$: $10-8=2$
- $n=3$: $21-18=3$
- $n=4$: $36-32=4$

The remainder is $n$, giving $u_n = 2n^2+n$. Always check the formula on the first few terms.

## Geometric and special sequences (Higher only)

**Higher only:** in a geometric sequence, divide a term by the previous term to find the common ratio $r$. For $3, 6, 12, 24, \ldots$, $r=2$ and the first term $a=3$. The $n$th term is:

$$u_n = ar^{n-1} = 3 \times 2^{n-1}$$

The 10th term is $3 \times 2^9 = 3 \times 512 = 1536$.

**Higher only:** recognise these special sequences:

| Sequence | Rule or $n$th term |
| --- | --- |
| Triangular numbers: $1, 3, 6, 10, 15, \ldots$ | $\dfrac{n(n+1)}{2}$ |
| Square numbers: $1, 4, 9, 16, 25, \ldots$ | $n^2$ |
| Cube numbers: $1, 8, 27, 64, \ldots$ | $n^3$ |
| Fibonacci: $1, 1, 2, 3, 5, 8, \ldots$ | add the previous two terms |
| Powers of 2: $2, 4, 8, 16, \ldots$ | $2^n$ |

## Using sequences to solve problems

Sequences often describe patterns, such as matchsticks, tiles or dots. Count the first few terms and look for a pattern. If the first difference is constant, the formula is linear; if the second difference is constant, it is quadratic. For example, if a pattern has 4 squares in Figure 1, 7 in Figure 2, 10 in Figure 3, the common difference is 3 and the formula is $3n+1$. Figure 20 has $3(20)+1=61$ squares.

Sometimes a sequence is defined by a term-to-term rule with algebra, such as $u_{n+1}=2u_n-3$ with $u_1=5$. Generate the terms one at a time: $5, 7, 11, 19, \ldots$

## Worked examples

### Worked example 1 (easy)

Find the $n$th term of the sequence $7, 11, 15, 19, \ldots$

The common difference is $11-7=4$, so the formula starts $4n$.

For $n=1$, $4n=4$, but the first term is 7, so add 3:

$$u_n = 4n+3$$

Check $n=3$: $4(3)+3=15$, which matches the third term.

### Worked example 2 (exam-style)

A quadratic sequence begins $5, 12, 23, 38, \ldots$ Find the $n$th term and use it to find the 20th term.

Write the first and second differences:

- Sequence: $5, 12, 23, 38$
- First differences: $7, 11, 15$
- Second differences: $4, 4$

The second difference is 4, so $2a=4$ and $a=2$. Subtract $2n^2$:

$$5-2=3, \qquad 12-8=4, \qquad 23-18=5, \qquad 38-32=6$$

The remainder is $n+2$, so the $n$th term is:

$$u_n = 2n^2+n+2$$

For the 20th term, substitute $n=20$:

$$u_{20} = 2(20)^2 + 20 + 2 = 2(400) + 22 = 822$$

The 20th term is 822.

## Exam tips

- Write the differences below the sequence. For quadratic sequences, show both the first and second difference rows.
- For a linear sequence, test your formula on $n=1$ and $n=2$ before moving on.
- For a quadratic sequence, remember that the coefficient of $n^2$ is half the second difference.
- If a question asks whether a number is in a sequence, solve $u_n = \text{number}$ and check that $n$ is a positive integer.
- For a pattern question, state what $n$ represents before writing the formula.

## Common mistakes

- Using $n$ instead of $n-1$ in the geometric sequence formula. For $3, 6, 12, \ldots$ the first term needs $r^{n-1}$, not $r^n$.
- Taking half the first difference instead of half the second difference to find the coefficient of $n^2$.
- Forgetting to subtract $an^2$ before finding the remaining linear part of a quadratic sequence.
- Assuming a sequence is linear because the first two differences look regular. Check at least three first differences.
- Accepting a negative or non-integer value of $n$ when checking whether a number belongs to a sequence.

## Higher tier notes

- **Higher only:** find the $n$th term of a quadratic sequence and use the second difference (6.06a).
- **Higher only:** recognise and use Fibonacci sequences and simple geometric sequences with common ratio $r\gt 0$ (6.06b).
- **Higher only:** generate and find the $n$th term of other sequences, such as those with a term-to-term rule involving a fraction or power.
- Both tiers generate terms from a rule and recognise triangular, square and cube numbers.

## Spec references

- 6.06a Generate terms of a sequence; find the $n$th term of a quadratic sequence (Higher only)
- 6.06b Special sequences: triangular, square and cube numbers; Fibonacci; geometric sequences
