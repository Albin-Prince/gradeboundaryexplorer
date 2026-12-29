**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.9 I: Differential equations (I4–I6).

## 1. Homogeneous equations

For $y''+ay'+by=0$ with constants $a,b$, try $y=e^{mx}$. The auxiliary equation is $m^2+am+b=0$. Its discriminant $\Delta=a^2-4b$ determines the complementary function (CF):
- $\Delta>0$: two distinct real roots $m_1,m_2$, $y_c=Ae^{m_1x}+Be^{m_2x}$.
- $\Delta=0$: repeated root $m$, $y_c=(A+Bx)e^{mx}$.
- $\Delta<0$: roots $\alpha\pm i\beta$, $y_c=e^{\alpha x}(A\cos\beta x+B\sin\beta x)$.

## 2. Non-homogeneous equations

For $y''+ay'+by=f(x)$, the general solution is $y=y_c+y_p$, where $y_p$ is a particular integral. Choose a trial form based on $f(x)$: a polynomial of the same degree, $ke^{\lambda x}$, or $k\cos\lambda x+k\sin\lambda x$ (or with $x$ multipliers if the trial form repeats a CF term). Substitute into the differential equation and equate coefficients. If $f(x)$ is a sum, find a particular integral for each part and add.

## 3. Worked example

Solve $y''-3y'+2y=e^{3x}$. Auxiliary equation $m^2-3m+2=(m-1)(m-2)=0$ gives $y_c=Ae^x+Be^{2x}$. Try $y_p=ke^{3x}$: $(9-9+2)ke^{3x}=e^{3x}$, so $2k=1$, $k=\frac12$. General solution $y=Ae^x+Be^{2x}+\frac12e^{3x}$.

## 4. Exam tips and common mistakes

- Solve the auxiliary equation first and write the CF from the discriminant case.
- Choose a particular integral whose form matches $f(x)$; adjust if it duplicates a CF term.
- Apply two initial conditions only after finding the general solution.
- Common mistakes: using $(A+Bx)e^{mx}$ when roots are distinct, and forgetting the $e^{\alpha x}$ factor in the complex case.
