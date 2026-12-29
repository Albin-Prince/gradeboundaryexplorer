**Specification:** OCR A-Level Computer Science H446 — 2.1.2 Thinking ahead (Component 02, Algorithms and programming).

## 1. Inputs, outputs and preconditions

**Thinking ahead** means planning a solution before writing code: identifying what information goes in, what must come out, and what must be true before the process can start.

- **Inputs:** data or signals the system receives (for example, a list of marks, a sensor reading, user credentials).
- **Outputs:** the required result (a grade, an alert, a sorted list, a report).
- **Preconditions:** conditions that must hold before an operation is valid, such as a file existing, a list not being empty, the user being logged in, or inputs being within range.

Checking preconditions prevents errors. For example, a binary search requires a sorted list as a precondition; if the list is unsorted, the search may return a wrong result. A function that calculates an average requires a non-empty list. Preconditions can be enforced by validation, assertions or documented contracts.

## 2. Caching

**Caching** stores the result of an expensive operation or frequently accessed data in a fast location (memory, browser cache, content delivery network or database cache) so future requests are quicker.

Benefits include reduced latency, less load on origin servers and lower bandwidth use. Drawbacks include **staleness** (cached data may be out of date), extra memory use, complexity of invalidation and potential inconsistency between caches. A cache needs a policy for expiry and eviction (for example LRU: least recently used). The cache hit rate measures how often data is found in the cache; a higher hit rate gives more benefit.

## 3. Reusable program components

Reusable components are modules, functions, classes or libraries written once and used in many projects. They reduce development time, promote consistent behaviour and are tested repeatedly in different contexts. Good components have clear interfaces, low coupling, high cohesion, documentation and versioning.

The drawbacks are that a general component may be less efficient than one written for a specific case, and an update can break dependent programs (a compatibility risk). Reuse requires design up front: identify parts likely to recur, such as input validation, authentication, logging or sorting, and define a clean interface.

## 4. Worked example

A school app needs to display a timetable. Inputs: student ID and week number. Preconditions: the student is authenticated and the timetable data is loaded. Output: the list of lessons for that week. The app caches the timetable for 10 minutes to reduce requests. Benefit: faster page loads; drawback: a room change may not appear until the cache expires, so the app allows a manual refresh.

## 5. Exam tips and common mistakes

- State preconditions as conditions that must be true before an operation, not as postconditions.
- Give one benefit and one drawback of caching; mention staleness and invalidation.
- Reusable components still need testing in the new context.
- Inputs and outputs should include data types or formats where relevant.

## 6. Specification link

OCR A-Level Computer Science H446, 2.1.2 Thinking ahead.
