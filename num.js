const fs = require("fs");

const crore = 1000000;

const start = -189000;
const end = crore;
const step = 1;

const numberRange = [];
for (let i = start; i <= end; i += step) {
  numberRange.push(i);
}

const jsonData = JSON.stringify(numberRange, null, 2);

// Write to a text file
fs.writeFileSync("numberRange.json", jsonData);

console.log("Text data has been written to numberRange.txt");
