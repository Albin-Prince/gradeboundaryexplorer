**Specification:** Edexcel GCSE Mathematics 1MA1 · **Tier:** Higher · **Topic:** Sequences · **Spec references:** A23, A24, A25

A sequence is an ordered list of numbers that follows a rule. Higher tier includes quadratic sequences and geometric sequences as well as linear and special sequences.

## 1. Key terms and formulas

- **Term:** each number in a sequence, often written $u_1, u_2, u_3, \dots$ or $T(n)$.
- **Position-to-term rule:** a formula for the $n$th term, written in terms of $n$.
- **Term-to-term rule:** a rule for getting the next term from the previous one.
- **Arithmetic (linear) sequence:** a sequence with a constant first difference.
- **Quadratic sequence:** a sequence whose second differences are constant.
- **Geometric sequence:** a sequence where each term is multiplied by a constant **common ratio**.
- **Fibonacci-type sequence:** each term is the sum of the two before it.

Linear sequences have $n$th term $an+b$, where $a$ is the common difference.

For a quadratic sequence with $n$th term $an^2+bn+c$:

- the second difference is $2a$;
- $3a+b$ equals the first term of the first differences;
- $a+b+c$ equals the first term of the sequence.

Geometric sequences have $n$th term $ar^{n-1}$, where $a$ is the first term and $r$ is the common ratio.

![Second differences of a quadratic sequence](images/edexcel/maths-higher/edexcel-h-sequences.png)

## 2. Special sequences

Learn these patterns:

- **Triangular numbers:** $1, 3, 6, 10, 15, \dots$, with $n$th term $\frac{n(n+1)}{2}$.
- **Square numbers:** $1, 4, 9, 16, 25, \dots$, with $n$th term $n^2$.
- **Cube numbers:** $1, 8, 27, 64, 125, \dots$, with $n$th term $n^3$.
- **Fibonacci-type:** after the first two terms, each term is the sum of the previous two.

To generate terms, substitute $n=1,2,3,\dots$ into the position-to-term rule, or apply the term-to-term rule repeatedly.

## 3. Linear sequences and the nth term

Find the common difference $a$. The $n$th term starts with $an$. Compare the sequence with multiples of $a$ to find the constant added or subtracted.

For $5, 8, 11, 14, \dots$, the common difference is 3, so compare with $3n$: $3, 6, 9, 12$. Each term is 2 more, so the $n$th term is $3n+2$. Check: $n=4$ gives $3(4)+2=14$.

To find a particular term, substitute its position. The 20th term of $3n+2$ is $3(20)+2=62$.

## 4. Quadratic sequences

**Higher only:** find the $n$th term of a quadratic sequence by using second differences.

For $3, 8, 15, 24, 35, \dots$:

- First differences: $5, 7, 9, 11, \dots$
- Second differences: $2, 2, 2, \dots$

Since the second difference is $2$, $2a=2$ so $a=1$. The $n$th term starts with $n^2$: $1, 4, 9, 16, 25$. Subtract this from the original sequence: $2, 4, 6, 8, 10$. This is the linear sequence $2n$. So the $n$th term is $n^2+2n$.

Alternatively use $3a+b=5$: with $a=1$, $3+b=5$, so $b=2$. Then $a+b+c=3$ gives $1+2+c=3$, so $c=0$.

## 5. Geometric sequences

**Higher only:** geometric sequences have a common ratio $r$, found by dividing a term by the previous term. For $2, 6, 18, 54, \dots$, $r=3$, so the $n$th term is $2 \times 3^{n-1}$.

Geometric sequences may involve surds. For $2, 2\sqrt{3}, 6, 6\sqrt{3}, \dots$, the common ratio is $\frac{2\sqrt{3}}{2}=\sqrt{3}$, so the $n$th term is $2(\sqrt{3})^{n-1}$.

Geometric sequences can increase, decrease (when $0\lt r\lt 1$) or alternate in sign (when $r\lt 0$).

## 6. Worked examples

### Worked example 1 (easy)

Find the $n$th term of the sequence $5, 8, 11, 14, \dots$ and the 20th term.

The common difference is 3. Compare with $3n$: $3, 6, 9, 12, \dots$. Each term is 2 more, so the $n$th term is $3n+2$.

The 20th term is $3 \times 20 + 2 = 62$.

### Worked example 2 (exam-style)

The sequence $3, 8, 15, 24, \dots$ has $n$th term $n^2+2n$. Find the 20th term and decide whether 170 is a term of the sequence.

For $n=20$: $20^2+2(20)=400+40=440$.

If 170 is a term, then $n^2+2n=170$, so $n^2+2n-170=0$.

$$n=\frac{-2 \pm \sqrt{4-4(1)(-170)}}{2}=\frac{-2 \pm \sqrt{684}}{2}$$

$\sqrt{684} \approx 26.15$, giving $n \approx 12.08$ or $n \approx -14.08$. Neither is a positive integer, so 170 is not a term of the sequence.

## 7. Exam tips

- For a linear sequence, always check your $n$th term by substituting $n=1$ and $n=2$.
- Write the first and second differences neatly in rows when tackling a quadratic sequence.
- For geometric sequences, find the ratio using two consecutive terms and check it again with the next pair.
- If a question asks whether a number is in a sequence, set the $n$th term equal to that number and check for a positive whole-number solution.
- Learn the triangular, square and cube numbers so you recognise them quickly.

## 8. Common mistakes

- Writing the $n$th term of $5, 8, 11, 14$ as $3n+5$. Check $n=1$: $3n+2$ gives 5, not $3n+5$.
- Using the common difference as $a$ in a quadratic sequence. Remember the second difference is $2a$.
- Confusing geometric sequences with linear sequences: a geometric sequence multiplies by a common ratio; a linear sequence adds a common difference.
- Thinking $n$ can be 0 or a fraction when checking whether a number is a sequence term; positions are positive integers.
- Writing $ar^n$ instead of $ar^{n-1}$ for the $n$th term of a geometric sequence.

## 9. Higher tier notes

**Higher only:** finding the $n$th term of a quadratic sequence, geometric sequences including those with surds, and other sequences in the Higher specification. Foundation tier covers generating terms, term-to-term and position-to-term rules, special sequences, linear sequences and the $n$th term of a linear sequence only.

## 10. Spec references

- **A23:** generating terms of a sequence from a term-to-term or position-to-term rule.
- **A24:** special sequences (triangular, square and cube numbers, arithmetic and Fibonacci-type sequences); Higher-only quadratic and geometric sequences, including geometric sequences with surds and other sequences.
- **A25:** the $n$th term of a linear sequence; Higher-only the $n$th term of a quadratic sequence.
