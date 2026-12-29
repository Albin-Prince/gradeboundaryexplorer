**Specification:** AQA A-Level Computer Science 7517 — 4.1.2 Programming paradigms.

## 1. Key facts

A **programming paradigm** is a style or approach to structuring programs. AQA requires the characteristics of the **procedural** and **object-oriented** paradigms, with practical experience of both.

**Procedural programming** structures a solution as a sequence of subroutines operating on shared data. A **hierarchy chart** shows the top-level task broken into subroutines and their children. The structured approach makes programs easier to read, test and maintain because each subroutine has one job and a clear interface.

## 2. Object-oriented concepts

- **Class:** a template defining attributes (fields) and methods shared by its objects.
- **Object:** an instance of a class, created by a constructor.
- **Encapsulation:** bundling data and methods and restricting direct access, usually with private fields and public methods.
- **Inheritance:** a subclass inherits attributes and methods from a superclass and can add or override behaviour.
- **Aggregation:** a whole–part relationship where the part can exist independently (white diamond in UML).
- **Composition:** a stronger whole–part relationship where the part belongs to the whole (black diamond in UML).
- **Polymorphism:** the same method call behaves differently for different classes; **overriding** replaces an inherited method with a subclass version.

UML class diagrams show classes, attributes and methods. Visibility symbols are **+** public, **-** private and **#** protected.

## 3. Worked example

Suppose class Animal has a method speak(). Dog and Cat inherit from Animal and override speak(). A list of Animal references can hold Dog and Cat objects. Calling speak() on each reference runs the version belonging to the object's actual class; this is polymorphism. If Dog contains a Collar object created inside Dog and destroyed with it, that is composition; if a Dog can point to a Toy shared with another Dog, that is aggregation.

## 4. Exam tips

- Explain the advantage of encapsulation: internal state is protected and can change without breaking code that uses the class.
- For UML questions, check diamond type and line direction carefully.
- Link design principles to real benefits: reuse, maintainability and reduced coupling.

## 5. Common mistakes

- Saying a class is an object; a class is the template and an object is an instance.
- Swapping aggregation and composition diamonds.
- Confusing overriding (same signature in a subclass) with overloading (same method name, different parameters).

## 6. Specification link

AQA 7517, 4.1.2 Programming paradigms (4.1.2.1–4.1.2.3): procedural and object-oriented paradigms, hierarchy charts, classes, objects, encapsulation, inheritance, aggregation, composition, polymorphism and overriding.
