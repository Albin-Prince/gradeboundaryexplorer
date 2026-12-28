**Specification:** AQA A-Level Mathematics 7357 — 3.5 D: Sequences and series, D4–D6 (arithmetic and geometric sequences, series and modelling).

## 1. Arithmetic sequences and series

An **arithmetic sequence** has a constant common difference $d$. The $n$th term is

$$
u_n=a+(n-1)d,
$$

where $a$ is the first term. The sum of the first $n$ terms is

$$
S_n=\frac n2\bigl(2a+(n-1)d\bigr)=\frac n2(a+l),
$$

where $l$ is the last term. Use the second form when the first and last terms are known, and the first form when $n$ and $d$ are known. If you know two terms, set up simultaneous equations to find $a$ and $d$.

**Worked example.** The 5th term of an arithmetic sequence is 17 and the 9th term is 29. Then $4d=12$, so $d=3$. From $a+4d=17$, $a=5$. The sum of the first 20 terms is $\frac{20}{2}(2\cdot5+19\cdot3)=10(10+57)=670$.

## 2. Geometric sequences and series

A **geometric sequence** has a constant common ratio $r$. The $n$th term is

$$
u_n=ar^{n-1}.
$$

For $r\ne1$, the sum of the first $n$ terms is

$$
S_n=\frac{a(1-r^n)}{1-r}=\frac{a(r^n-1)}{r-1}.
$$

If $|r|<1$, the series converges and the sum to infinity is

$$
S_\infty=\frac{a}{1-r}.
$$

If $|r|\ge1$ (and $a\ne0$), the series does not converge to a finite sum. Use modulus notation $|r|<1$ to state the convergence condition. For a decreasing geometric sequence with positive terms, $0<r<1$.

**Worked example.** A geometric series has first term 8 and sum to infinity 12. Then $\frac{8}{1-r}=12$, so $1-r=\frac23$ and $r=\frac13$.

## 3. Modelling with sequences and series

Arithmetic sequences model constant changes per step, such as a fixed annual increase in salary or equal yearly depreciation by a fixed amount. Geometric sequences model repeated percentage changes, such as compound interest, depreciation by a fixed rate, or population growth with a constant multiplier. Define the terms clearly (for example whether year 1 is $n=0$ or $n=1$), check whether the model should be discrete or continuous, and comment on limitations such as changing rates or a maximum capacity.

## 4. Exam tips and common mistakes

- Check whether a question asks for a term, a sum, or the number of terms.
- For a geometric series, write the convergence condition before using $S_\infty$.
- Remember $S_\infty$ exists only when $|r|<1$.
- Do not mix up $u_n$ and $S_n$.
- In modelling, say what the common difference or ratio represents in context.
