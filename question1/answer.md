Node.js Internals – Theory
1. Node.js Architecture

Node.js is built to handle many tasks at the same time without blocking the application.
Its architecture is event-driven and non-blocking, which means it does not wait for one task to finish before starting another.

At a high level, Node.js consists of:

JavaScript Engine (V8)

Node.js Core APIs

Native Bindings

Event Loop

libuv

All these parts work together to make Node.js fast and scalable.

![Node.js Architecture Diagram 1](https://www.scaler.com/topics/images/node-js-architecture-1.webp)

![Node.js Architecture Diagram 2](https://miro.medium.com/1%2Axm_WajiPlaOeJWcqgJb1xQ.png)

![libuv Architecture Diagram](https://docs.libuv.org/en/v1.x/_images/architecture.png)

2. JavaScript Engine (V8)

V8 is the JavaScript engine used by Node.js

It is written in C++

It converts JavaScript code into machine code so the computer can execute it

Role of V8

Executes JavaScript code

Manages memory using garbage collection

Runs JavaScript very fast by compiling it instead of interpreting line by line

V8 does not handle files, networking, or timers. That responsibility belongs to Node.js.

3. Node.js Core APIs

Node.js provides built-in APIs that allow JavaScript to interact with the system.

Examples:

File system operations

HTTP server creation

Timers like setTimeout

Network operations

These APIs act as a bridge between JavaScript and low-level system features.

4. Native Bindings

Native bindings connect:

JavaScript code

C/C++ code inside Node.js

Why they are needed:

JavaScript alone cannot directly access OS-level features

Native bindings allow Node.js to call C/C++ functions safely

They translate JavaScript calls into native system calls.

5. Event Loop

The Event Loop is the heart of Node.js.

What it does:

Continuously checks for pending tasks

Executes callbacks when their turn comes

Ensures non-blocking execution

Instead of waiting for slow tasks (like file reading), Node.js registers callbacks and moves on.

6. libuv
What is libuv?

libuv is a C library that Node.js uses to handle:

Asynchronous I/O

Event loop

Thread pool

OS-level operations

Why Node.js needs libuv

JavaScript is single-threaded and cannot manage low-level OS operations efficiently.
libuv handles these tasks in the background.

Responsibilities of libuv

Managing the event loop

Handling asynchronous file and network operations

Managing the thread pool

Providing cross-platform support

libuv is the reason Node.js works the same on Windows, Linux, and macOS.

7. Thread Pool
What is a Thread Pool?

A thread pool is a group of background threads used to perform heavy or blocking tasks.

Why Node.js uses a thread pool

Some operations are too slow to run on the main thread.
Using the thread pool prevents blocking the event loop.

Operations handled by the thread pool

File system operations

DNS lookups

Compression

Cryptography tasks

By default, Node.js has 4 threads in the thread pool.

8. Worker Threads
What are Worker Threads?

Worker threads allow running JavaScript code in parallel threads.

Each worker thread:

Has its own event loop

Runs independently

Can communicate with the main thread

Why worker threads are needed

They are useful for:

CPU-intensive tasks

Heavy calculations

Data processing

Without worker threads, such tasks would block the main thread.

Difference between Thread Pool and Worker Threads
Feature	Thread Pool	Worker Threads
Purpose	Handle internal async tasks	Run JS code in parallel
Used for	I/O-heavy tasks	CPU-heavy tasks
Developer control	No	Yes
JavaScript execution	No	Yes
9. Event Loop Queues

The event loop processes tasks using different queues.

Macro Task Queue

Contains tasks like:

setTimeout

setInterval

setImmediate

I/O callbacks

These tasks are executed after microtasks are cleared.

Micro Task Queue

Contains tasks like:

Promise.then

Promise.catch

queueMicrotask

process.nextTick

These tasks are executed immediately after the current operation.

Execution Priority

Current JavaScript execution

Micro Task Queue

Macro Task Queue

Microtasks always run before macrotasks.

Examples

Micro Task Example

Promise resolution

process.nextTick

Macro Task Example

Timer callbacks

Network events

File read callbacks

✅ Conclusion

Node.js works efficiently because:

V8 executes JavaScript fast

libuv manages async operations

Event loop prevents blocking

Thread pool handles heavy background work

Worker threads enable true parallelism

Together, these components make Node.js suitable for scalable, high-performance applications.