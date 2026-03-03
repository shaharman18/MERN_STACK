const os = require("os");
const path = require("path");

console.log("=== Node.js Architecture & Environment ===");
console.log("Node version  :", process.version);
console.log("Platform      :", process.platform);
console.log("Architecture  :", process.arch);
console.log("OS hostname   :", os.hostname());
console.log("Total memory  :", (os.totalmem() / 1024 / 1024 / 1024).toFixed(2), "GB");
console.log("Free memory   :", (os.freemem() / 1024 / 1024 / 1024).toFixed(2), "GB");
console.log("CPU cores     :", os.cpus().length);
console.log("Current dir   :", path.resolve("."));

console.log("\n=== Event Loop Demo ===");
console.log("1. Synchronous - runs first");

setTimeout(() => {
    console.log("3. setTimeout callback - runs after current call stack clears");
}, 0);

Promise.resolve().then(() => {
    console.log("2. Promise microtask - runs before setTimeout");
});

console.log("4. Also synchronous - runs before any async callbacks");

console.log("\n=== Process Info ===");
console.log("PID           :", process.pid);
console.log("Uptime        :", process.uptime().toFixed(2), "seconds");

process.argv.slice(2).forEach((arg, i) => {
    console.log(`Arg[${i}]: ${arg}`);
});
