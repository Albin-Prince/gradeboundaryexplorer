**Specification:** OCR A-Level Computer Science H446 — 2.1.5 Thinking concurrently (Component 02, Algorithms and programming).

## 1. Concurrent processing

**Concurrency** is when multiple tasks make progress in overlapping time periods. On a single core, concurrency is achieved by rapid switching between tasks (time slicing); on multiple cores, tasks can also run in **parallel** at the same instant. Concurrency is useful when a program must handle many events or I/O operations, such as a web server serving many clients or a user interface staying responsive while a file downloads.

## 2. Identifying parts that can run together

Look for independent tasks that do not depend on each other's intermediate results. For example, in an image processor, different sections of an image can be filtered by separate threads, and each thread writes to its own output region. In a web application, fetching data from two independent APIs can happen at the same time. If task B needs the output of task A, they cannot run concurrently unless the dependency is handled by waiting or pipelining.

## 3. Benefits

- **Speed:** independent work uses multiple cores, reducing total elapsed time.
- **Responsiveness:** long tasks run in the background so the user interface remains usable.
- **Resource utilisation:** CPU work can overlap with I/O waiting, keeping the system busy.
- **Scalability:** servers can handle more requests with more worker threads or processes.

## 4. Trade-offs and risks

- **Race conditions:** two threads access shared data at the same time and the result depends on timing. Locks, mutexes or atomic operations prevent this, but incorrect use can cause **deadlock** (threads wait for each other forever).
- **Synchronisation overhead:** locking and communication add time and complexity.
- **Non-deterministic bugs:** timing-dependent faults are hard to reproduce and test.
- **Shared resource contention:** memory bandwidth, disk and network can become bottlenecks.
- **Not all work is parallelisable:** serial parts limit speed-up (Amdahl's law), and creating too many threads adds context-switching overhead.

## 5. Worked comparison

A photo editor applies a blur filter. Sequentially, 100 tiles take 100 seconds. With 4 worker threads on 4 cores and fully independent tiles, the ideal time is 25 seconds. If loading and saving the image take 10 seconds serially, the practical time is about 10 + 90/4 = 32.5 seconds, showing the limit imposed by serial work and overhead. Threads must not write to the same pixel boundary without coordination.

## 6. Exam tips and common mistakes

- Do not say concurrency always means multiple cores; time slicing is concurrency on one core.
- Always give a benefit and a trade-off for the specific situation.
- Identify shared data and explain how it is protected.
- More threads do not guarantee proportional speed-up because of dependencies and overhead.

## 7. Specification link

OCR A-Level Computer Science H446, 2.1.5 Thinking concurrently.
