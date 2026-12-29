**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Sequences · **Spec references:** 6.06a–b

**Sub-topic:** Sequences — Key terms and formulas.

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
