// Laskin, Helsinki, Finland
// Mean versus median: one large value moves the mean far more.
const values = [2, 3, 3, 4, 38];
const mean = values.reduce((a, b) => a + b, 0) / values.length;
const sorted = [...values].sort((a, b) => a - b);
const median = sorted[Math.floor(sorted.length / 2)];
console.log("mean", mean);
console.log("median", median);
