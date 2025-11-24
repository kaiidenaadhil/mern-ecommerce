// backend/scripts/clearLogs.js
const fs = require("fs");
const path = require("path");

const logsDir = path.join(__dirname, "..", "logs");

console.log("Clearing logs...");

// If logs folder doesn’t exist → nothing to clear
if (!fs.existsSync(logsDir)) {
  console.log("No logs directory found.");
  process.exit(0);
}

// Read all files in logs directory
const files = fs.readdirSync(logsDir);

files.forEach((file) => {
  const filePath = path.join(logsDir, file);

  // Delete each file
  fs.unlinkSync(filePath);
  console.log("Deleted:", file);
});

console.log("Logs cleared successfully!");
