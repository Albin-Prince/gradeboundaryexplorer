# AQA GCSE Engineering 8852 — Testing, investigation and calculations

Source: AQA GCSE Engineering Specification 8852, Section 3.4 Testing and investigation (AQA subject content pages for testing and investigation and for engineering materials). Rewritten in our own words; AQA is the source. Formulae are shown in KaTeX where they help.

## 1. Why testing and investigation matter

Testing proves that a material, component or structure really does what you think it does before you build it for real. Investigation is how you find out something you do not yet know — for example which material is strongest, or whether a sensor threshold works.

Both the written paper (8852/W) and the NEA (8852/C) reward this. On the written paper you may calculate stiffness, stress, strain, resistance or a factor of safety, and you may describe a test. In the NEA you plan and carry out tests on your product and explain what the results mean.

A good answer does not just name a test. It says what you are finding out, what you change, what you measure, how you keep it fair, and what the result means for an engineering decision.

## 2. Modelling and calculating (Section 3.4.1)

Predicting performance means working out, before you build, what a system will do. AQA expects you to use calculations, simulations or modelling — by hand or with CAD — to design and test electronic circuits and to calculate hydraulic and pneumatic forces.

AQA also lists the calculations you should be able to do. Learn the formula, the units, and when to use each one.

### Area and volume

- Area of a rectangle: $A = w \times h$
- Volume of a prism: $V = A \times L$

Use these when you need the cross-section of a rod, the volume of a block, or the material volume behind a cost or density calculation.

### Density

$$\rho = \frac{m}{V}$$

- $\rho$ = density (kg/m³ or g/cm³)
- $m$ = mass
- $V$ = volume

Density matters when weight is part of the design — for example choosing between aluminium and steel for a moving part.

### Stiffness of a component

For a simple beam or rod under a load, a basic model of stiffness is:

$$k \approx \frac{F}{x}$$

- $F$ = applied force (N)
- $x$ = extension or deflection (m)
- $k$ = stiffness (N/m)

A stiffer material or a thicker section gives a larger $k$, so the same load produces less deflection. This is only a simple model — real stiffness also depends on the shape and how the part is supported — but it is the idea AQA starts from.

### Young's modulus

Young's modulus is a material's stiffness in the linear region of a stress–strain curve:

$$E = \frac{\sigma}{\varepsilon}$$

with

$$\sigma = \frac{F}{A}$$

$$\varepsilon = \frac{x}{L}$$

- $E$ = Young's modulus (Pa or N/m²)
- $\sigma$ = stress (N/m² or Pa)
- $\varepsilon$ = strain (no units)
- $F$ = force (N)
- $A$ = cross-sectional area (m²)
- $x$ = extension (m)
- $L$ = original length (m)

Young's modulus tells you how much a material stretches for a given stress, in the region where stress is proportional to strain. A high $E$ means the material is stiff; a low $E$ means it is more flexible.

### Factors of safety

$$FoS = \frac{\text{failure load}}{\text{working load}}$$

- failure load = the load at which the component fails
- working load = the load the component must carry in use

A factor of safety of 2 means the component can carry twice the working load before failing. You choose a factor of safety to give margin for uncertainty, unexpected loads and material variation.

### Forces within or applied to a component or system

This includes finding resultants and resolving forces. You may need to find the overall effect of several forces on a component or system — adding forces in the same direction, subtracting opposite ones, or resolving a force into components when it acts at an angle.

### Load/extension to stress/strain and tensile strength

When you investigate the tensile strength of a material, you convert a load/extension reading into stress and strain:

$$\sigma = \frac{F}{A}$$

$$\varepsilon = \frac{x}{L}$$

- stress = force per unit area
- strain = fractional change in length

The tensile strength is the stress at which the material breaks (the maximum stress it can take in tension). A tensile test gives you the data to plot a stress–strain curve and read off properties such as Young's modulus and tensile strength.

### Resistance in series and parallel

- Series: $R = R_1 + R_2 + \dots$
- Parallel: $\displaystyle \frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$

Use the series rule when resistors are end-to-end in one path. Use the parallel rule when they are in separate branches. The two rules give very different results, so read the circuit carefully.

### Current or voltage

Ohm's law links current, voltage and resistance:

$$V = I R$$

- $V$ = voltage (V)
- $I$ = current (A)
- $R$ = resistance (Ω)

You can rearrange it to $I = V/R$ or $R = V/I$ as the question needs.

### An important limit

Exam questions will **not** examine complex systems with more than four major component parts. So do not expect a question that asks you to analyse a large system end to end — the calculations stay focused on one or two parts at a time.

## 3. Testing materials and structures (Section 3.4.2)

### Tensile and compressive strength

- **Tensile strength** is how much pulling force a material can take before it breaks.
- **Compressive strength** is how much pushing force a material can take before it fails.

A material may be strong in one and weak in the other — concrete, for example, is strong in compression but weak in tension.

### Destructive and non-destructive testing

- **Destructive testing** tests a specimen to destruction — for example a tensile test that pulls a sample until it breaks. You learn a lot, but the sample is gone.
- **Non-destructive testing** checks a part without damaging it — for example a visual inspection, a dye-penetrant check, or imaging. You can test the actual part in service.

The key difference to remember: destructive testing gives detailed material data on a sample; non-destructive testing checks a real part without ruining it.

### Testing structural behaviour under load

This means loading a component or structure and seeing how it behaves — does it bend too much, does it buckle, does it hold the load with the factor of safety you planned? You may calculate the stress or deflection and compare it to the limit you need.

### Testing control programs through modelling and enactment

For programmable devices, you test the program by modelling it and by running it (enactment). That can mean stepping through the logic on paper or in a simulation, then running it on the actual device to see whether it behaves as expected.

### Modifying a program to improve performance

Once you have tested a program, you change parameters to improve it — for example adjusting motor speed or sensor threshold ranges. AQA's example is using a microcontroller as part of an engineered solution and tuning those parameters.

### Quality control methods

Quality control keeps production on target. AQA expects you to understand:

- **Tolerances** — the allowed variation in a dimension or property. A dimension outside tolerance is a reject.
- **Checks during production** — inspecting or measuring at the right points so a fault is caught early, not after many wrong parts are made.

Measurement and tolerances are part of making a product reliable and repeatable, whether you are making one prototype or a batch.

## 4. Aerodynamics (Section 3.4.3)

You should understand three terms and be able to use them in a context:

- **Lift** — the force that acts perpendicular to the motion of an object moving through a fluid, lifting it.
- **Drag** — the force that opposes motion through a fluid, slowing the object down.
- **Thrust** — the force that pushes an object forward through a fluid.

AQA's example is refining the design of a **compressed-gas-powered dragster**: you might reduce drag to go faster, or change the shape to balance thrust and drag. Any sensible example is acceptable, so be ready to explain lift, drag or thrust in a different context too.

## 5. How to design a test

A sensible test has a clear aim, controlled variables and a repeatable method. Here is what examiners look for.

### Top-band test design

- States a clear aim or hypothesis — what is being found out.
- Lists the **independent variable** (what you change), the **dependent variable** (what you measure) and at least one **control variable** (what you keep the same).
- Describes a repeatable method with the equipment you would use.
- Explains how you will record and reduce the data — for example converting load/extension to stress/strain.
- States a safety step that fits the test.

### Low-band test design

- No clear aim.
- No variables, or the variables are confused.
- No repeatable method.
- No safety step.

If a question asks you to design or improve a test, structure your answer like a method, not like a list of opinions.

## 6. Turning test results into a choice

Test data only matters if it changes a decision. A common pattern is:

1. Take a tensile or beam test.
2. Reduce the data to stress, strain, Young's modulus or deflection.
3. Compare the result with the working load and the factor of safety you need.
4. Weigh it against cost, weight and manufacturability.
5. Choose the material or section, or reject it and test another.

For example, a tensile test might show that a material reaches a higher stress before breaking than another, but if it is much heavier or more expensive, it may not be the best choice for the job. The test gives you the evidence; the engineering decision weighs it against the rest of the design.

## 7. How examiners mark this (plain-words mark scheme)

### Top band

- Chooses the correct formula for the question.
- Substitutes correctly and gives the right units.
- Reaches a sensible result and ties it back to the engineering decision — for example "the rod meets the factor of safety, so it is acceptable", or "the stress is too high, so a larger area is needed".
- For a test-design question, states aim, variables, a repeatable method, data reduction and a safety step.

### Low band

- Uses the wrong formula or the wrong form of a formula (for example series instead of parallel resistance).
- Omits units, or uses the wrong units.
- Gives a number with no conclusion, or a conclusion that does not follow from the result.
- For a test-design question, gives no aim, no variables or no repeatable method.

For any calculation, show the formula, the substitution and the units. A wrong final answer with correct steps can still get method marks; a right number with no working may not.

## 8. How to revise this topic

- Learn the formulas first, with their units: area, volume, density, stiffness, Young's modulus, stress, strain, factor of safety, series and parallel resistance, Ohm's law.
- Practise one full calculation each session: pick the formula, substitute, include units, and state what the result means.
- Learn the testing vocabulary: tensile and compressive strength, destructive and non-destructive testing, load/extension, stress/strain, tolerance, quality control.
- Learn aerodynamics: lift, drag, thrust, and one concrete example such as a compressed-gas dragster.
- Practise designing a simple test: state the aim, the variables, the method, how you record and reduce the data, and one safety step.
- Remember the four-component limit when you think about systems calculations — questions stay focused.

## Key terms

- **Modelling** — representing a system or calculation to predict how it will behave before you build it.
- **Hypothesis** — a clear statement of what you think a test will show, which the test is designed to check.
- **Independent variable** — the quantity you change in a test.
- **Dependent variable** — the quantity you measure in a test.
- **Control variable** — a quantity you keep the same so the test is fair.
- **Repeatable** — a method that gives consistent results when repeated under the same conditions.
- **Tensile strength** — the maximum stress a material can take in tension before breaking.
- **Compressive strength** — the maximum stress a material can take in compression before failing.
- **Destructive testing** — testing to destruction, so the specimen is not usable afterwards.
- **Non-destructive testing** — testing without damaging the part, so it can still be used.
- **Stress** ($\sigma$) — force per unit area, $\sigma = F/A$.
- **Strain** ($\varepsilon$) — fractional change in length, $\varepsilon = x/L$.
- **Young's modulus** ($E$) — the ratio of stress to strain in the linear region, $E = \sigma / \varepsilon$.
- **Factor of safety** ($FoS$) — how much stronger a component is than it needs to be, $FoS = \text{failure load} / \text{working load}$.
- **Load** — a force applied to a component or structure.
- **Extension** — the increase in length of a component under load.
- **Tensile test** — a test that pulls a specimen until it breaks to find its tensile properties.
- **Tolerance** — the allowed variation in a dimension or property.
- **Quality control** — methods that keep production on target, including tolerances and checks during production.
- **Lift** — the force that acts perpendicular to the motion of an object through a fluid and can lift it.
- **Drag** — the force that opposes motion through a fluid.
- **Thrust** — the force that pushes an object forward through a fluid.
- **Aerodynamics** — the study of how objects move through a fluid and the forces on them.
- **Dragster** — an example AQA uses for aerodynamics: a compressed-gas-powered dragster whose shape can be refined to reduce drag.

## Worked example

A steel rod has a cross-sectional area of $2.5 \times 10^{-4}\ \text{m}^2$ and carries a working load of $5000\ \text{N}$.

**Step 1 — Find the stress.**

$$\sigma = \frac{F}{A} = \frac{5000}{2.5 \times 10^{-4}} = 2.0 \times 10^7\ \text{Pa}$$

So the working stress is $2.0 \times 10^7\ \text{Pa}$ (or $20\ \text{MPa}$).

**Step 2 — Find the failure load for a factor of safety of 2.0.**

Rearrange the factor of safety formula:

$$FoS = \frac{\text{failure load}}{\text{working load}}$$

$$\text{failure load} = FoS \times \text{working load} = 2.0 \times 5000 = 10000\ \text{N}$$

So the rod must be able to carry at least $10000\ \text{N}$ before failing.

**Step 3 — How to check it.**

Carry out a tensile test on a sample of the same steel: mount the sample, apply a gradually increasing load, record the load and extension, convert the breaking load to stress using $\sigma = F/A$, and compare the breaking stress with the required failure load (or the stress at the working load with the factor of safety). If the measured failure load is below $10000\ \text{N}$, the rod is not strong enough for this design.

This is the pattern the examiners look for: a formula, a substitution with units, and a result that is linked back to the engineering decision.

## Exam tips

- Write the formula first, then substitute, then give the answer with units. That order gets method marks.
- Choose the correct resistance rule: series is a straight sum; parallel uses reciprocals. Read the circuit, not the words around it.
- For stress and strain, keep the units straight: stress is in pascals (N/m²); strain has no units.
- For Young's modulus, remember it only applies in the linear region and it is a material property, not a component property.
- For factor of safety, state which load is the working load and which is the failure load before you divide — the direction matters.
- Remember the four-component limit: systems calculations stay focused on one or two parts at a time.
- In a test-design question, include an independent variable, a dependent variable, one control variable, a repeatable method, data reduction and a safety step.
- Use a concrete aerodynamics example, such as refining a compressed-gas dragster, if a question asks for one.

## Common mistakes

- Forgetting units, or giving a stress in newtons instead of pascals.
- Confusing stress and strain — stress is force per area; strain is fractional length change.
- Using the wrong resistance formula (series instead of parallel, or vice versa).
- Using the working load as if it were the failure load when calculating a factor of safety.
- Calculating a number but not saying what it means for the design.
- Leaving out the control variable when designing a test.
- Designing a test that does not match the quantity being investigated — for example measuring the wrong variable.
- Assuming a large system calculation is required — questions are limited to systems with at most four major component parts.

## Specification and tier notes

AQA GCSE Engineering **8852**, Section **3.4 Testing and investigation**: 3.4.1 Modelling and calculating; 3.4.2 Testing (including tensile/compressive strength, destructive and non-destructive testing, testing control programs, modifying a program to improve performance, and quality control methods); 3.4.3 Aerodynamics (lift, drag, thrust). Material-property content such as stress, strain and Young's modulus also comes from Section 3.1 Engineering materials. Source: AQA. Engineering is **untiered 9–1**, so this topic is assessed for all candidates.
