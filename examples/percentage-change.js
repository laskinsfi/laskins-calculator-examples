// Percentage change between two values.
// Example: rent rises from 950 to 1016.50 euros.
// (1016.50 - 950) / 950 * 100 = 7 percent.
// A loan rate moving from 2.4 to 3.0 percent is +0.6 percentage
// points, which is a 25 percent relative increase.
function percentageChange(oldValue, newValue) {
  return ((newValue - oldValue) / oldValue) * 100;
}
console.log(percentageChange(950, 1016.50).toFixed(2)); // 7.00
console.log(percentageChange(2.4, 3.0).toFixed(2)); // 25.00
