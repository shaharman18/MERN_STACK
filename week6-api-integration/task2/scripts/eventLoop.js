console.log("=== Node.js Event Loop Demo ===\n");

console.log("Step 1: Synchronous code starts (Call Stack)");

setTimeout(() => {
    console.log("Step 5: setTimeout with 0ms - Macrotask Queue (runs last)");
}, 0);

setTimeout(() => {
    console.log("Step 6: setTimeout with 100ms - Macrotask Queue");
}, 100);

Promise.resolve().then(() => {
    console.log("Step 3: Promise.resolve - Microtask Queue (runs before macrotasks)");
});

Promise.resolve().then(() => {
    console.log("Step 4: Second Promise - also Microtask Queue");
});

process.nextTick(() => {
    console.log("Step 2: process.nextTick - runs before Promises (highest priority)");
});

console.log("Step 1b: Still synchronous - end of main script\n");

console.log("--- Summary ---");
console.log("Order: Sync -> nextTick -> Promises -> setTimeout(0) -> setTimeout(100)");
console.log("This is how the Node.js event loop works!\n");
