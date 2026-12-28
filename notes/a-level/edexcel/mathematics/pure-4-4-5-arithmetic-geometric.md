**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 4 Sequences and series (4.4–4.5)

## 1. Arithmetic sequences and series

An arithmetic sequence has a first term $a$ and a common difference $d$:

$$u_n=a+(n-1)d.$$

The sum of the first $n$ terms is

$$S_n=\frac{n}{2}(2a+(n-1)d)=\frac{n}{2}(a+l),$$

where $l$ is the last term. An arithmetic series converges only if $d=0$.

## 2. Geometric sequences and series

A geometric sequence has first term $a$ and common ratio $r$:

$$u_n=ar^{n-1}.$$

For $r\ne1$, the sum of the first $n$ terms is

$$S_n=\frac{a(1-r^n)}{1-r}=\frac{a(r^n-1)}{r-1}.$$

The sum to infinity exists when $|r|<1$ and equals

$$S_\infty=\frac{a}{1-r}.$$

If $|r|\ge1$, the series does not converge.

## 3. Worked examples

Find the sum of the first 20 terms of an arithmetic sequence with $a=5$ and $d=3$:

$$S_{20}=\frac{20}{2}(2\cdot5+19\cdot3)=10(10+57)=670.$$

For a geometric series with $a=8$ and $r=\frac12$:

$$S_\infty=\frac{8}{1-\frac12}=16.$$

Find the number of terms in $3+7+11+\dots+99$: $u_n=3+(n-1)4=99\Rightarrow n=25$. Then $S_{25}=\frac{25}{2}(3+99)=25\cdot51=1275$.

## 4. Choosing the right method

Decide whether the sequence is arithmetic (add a constant) or geometric (multiply by a constant). For a geometric series, check $|r|<1$ before using $S_\infty$. For an arithmetic series, the sum formula requires the first term, number of terms and last term or common difference. In questions with unknowns, form simultaneous equations using $u_n$ and $S_n$.

## 5. Exam tips

- Write down $a$, $d$ or $r$ explicitly before using a formula.
- Use $S_\infty$ only when $|r|<1$; state this condition.
- For geometric series with $r<0$, keep signs carefully.
- Check whether $n$ must be a positive integer.

## 6. Common mistakes

- Using $a+(n-1)d$ for a geometric sequence.
- Using $S_\infty$ when $|r|\ge1$.
- Mixing up $\frac{a(1-r^n)}{1-r}$ with $\frac{a}{1-r}$.
- Forgetting that the last term in the arithmetic sum formula is $l=u_n$, not $n$.
