**Specification:** AQA A-Level Further Mathematics 7367 — Compulsory content, I4.

## Specification point

Specification content: Second order homogeneous equations by the auxiliary equation. The specification links this point to: Second order equations.

## Key facts and method

For $y''+ay'+by=0$ with constants $a,b$, try $y=e^{mx}$. The auxiliary equation is $m^2+am+b=0$. Its discriminant $\Delta=a^2-4b$ determines the complementary function (CF):
- $\Delta>0$: two distinct real roots $m_1,m_2$, $y_c=Ae^{m_1x}+Be^{m_2x}$.
- $\Delta=0$: repeated root $m$, $y_c=(A+Bx)e^{mx}$.
- $\Delta<0$: roots $\alpha\pm i\beta$, $y_c=e^{\alpha x}(A\cos\beta x+B\sin\beta x)$.

## Worked example

Solve $y''-3y'+2y=e^{3x}$. Auxiliary equation $m^2-3m+2=(m-1)(m-2)=0$ gives $y_c=Ae^x+Be^{2x}$. Try $y_p=ke^{3x}$: $(9-9+2)ke^{3x}=e^{3x}$, so $2k=1$, $k=\frac12$. General solution $y=Ae^x+Be^{2x}+\frac12e^{3x}$.

## Exam tip and common mistake

**Exam tip:** Solve the auxiliary equation first and write the CF from the discriminant case.

**Common mistake:** Choose a particular integral whose form matches $f(x)$; adjust if it duplicates a CF term.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
