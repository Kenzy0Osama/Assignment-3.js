//Q 1
//The Event Loop is a mechanism in Node.js that allows it to handle asynchronous operations
//without blocking the main thread. It continuously checks whether the Call Stack is empty
//and executes pending callbacks from the Event Queue.

//Q 2
//Libuv is a C library used by Node.js to handle asynchronous operations.
//It provides the Event Loop,Thread Pool, and non-blocking I/O operations,
//allowing Node.js to handle multiple tasks efficiently.

//Q 3
//Node.js uses the Event Loop and Libuv to handle asynchronous operations.
//When an operation takes time,Node.js delegates it to the operating system or the Thread Pool.
//When the operation finishes, its callback isplaced in a queue and executed when the Call Stack is empty.

//Q 4
//Call Stack: Executes synchronous code and function calls.
//Event Queue: Holds callbacks waiting to be executed.
//Event Loop: Checks the Call Stack and moves callbacks for execution when it is empty.

//Q 5
//The Thread Pool is a group of worker threads provided by Libuv to handle
//certain asynchronous operations,such as file system operations and
//some cryptographic tasks.

//Q 6
//Blocking code stops the execution of other operations until the current operation finishes.
//Non-blocking code allows Node.js to continue executing other operations while waiting for
//a task to complete.


