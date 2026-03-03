const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/sample.txt");

console.log("=== Reading File (Async with Callback) ===");

fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
        console.error("Error reading file:", err.message);
        return;
    }
    console.log("File contents:\n");
    console.log(data);
    console.log("---");
    console.log("Total characters:", data.length);
    console.log("Total lines:", data.split("\n").length);
});

console.log("Reading file... (this logs first because fs.readFile is async)");

console.log("\n=== Reading File (Synchronous) ===");
try {
    const syncData = fs.readFileSync(filePath, "utf8");
    console.log("Sync read successful. First line:", syncData.split("\n")[0]);
} catch (err) {
    console.error("Sync read error:", err.message);
}
