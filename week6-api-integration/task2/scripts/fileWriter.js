const fs = require("fs");
const path = require("path");

const outputPath = path.join(__dirname, "../data/output.txt");

const content = `Week 7 - Node.js File System Practice
=======================================
Generated on: ${new Date().toLocaleString()}

This file was created by Node.js using the fs.writeFile method.
The fs module is a built-in Node.js module for working with files.

Key learning:
- fs.writeFile creates or overwrites a file
- fs.appendFile adds content to an existing file
- Always use path.join for cross-platform file paths
`;

fs.writeFile(outputPath, content, "utf8", (err) => {
    if (err) {
        console.error("Error writing file:", err.message);
        return;
    }
    console.log("File written successfully to:", outputPath);

    fs.appendFile(outputPath, "\nAppended line using fs.appendFile\n", (appendErr) => {
        if (appendErr) {
            console.error("Error appending to file:", appendErr.message);
            return;
        }
        console.log("Content appended successfully.");

        fs.readFile(outputPath, "utf8", (readErr, data) => {
            if (readErr) {
                console.error("Error reading back the file:", readErr.message);
                return;
            }
            console.log("\n=== Final File Content ===");
            console.log(data);
        });
    });
});
