**Specification:** Pearson Edexcel GCSE (9–1) Computer Science 1CP2 · **Topic:** Programming Fundamentals in Python

## Key facts

Paper 2 is a practical Python 3 exam, so programming must be practised at a keyboard. This note covers the constructs, data structures, file handling and subprograms listed in Topic 6, with short Python examples you can run and adapt.

## Input and output

`input()` always returns a string, even if the user types digits. Convert it before doing arithmetic:

```python name = input("Enter your name: ") age = int(input("Enter your age: ")) print("Hello", name) print("Next…

## Selection and repetition

```python
mark = int(input("Enter a mark from 0 to 100: "))
if mark >= 50:
    print("Pass")
elif mark >= 40:
    print("Near pass")
else:
    print("Fail")

## Subprograms

A **procedure** performs a task and does not return a value. A **function** returns a value with `return`.

```python
def greet(name):
    print("Hello,", name)

def average(numbers): total = 0 for number in numbers: total =…

## What the examiner wants

- **Code that runs and meets the task.** Marks are linked to specific requirements in the question, so read the input, process and output carefully. - **Correct data types.** Convert inputs…

## Exam tips
