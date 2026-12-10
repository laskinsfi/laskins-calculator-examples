// Simple interest example: the day-count basis changes the result.
// Some contracts divide by 360, others by 365.

function simpleInterest(principal, annualRatePercent, days, basis) {
  return principal * (annualRatePercent / 100) * (days / basis);
}

// 5000 euros at 3.6 percent for 73 days.
console.log(simpleInterest(5000, 3.6, 73, 360).toFixed(2)); // 36.50
console.log(simpleInterest(5000, 3.6, 73, 365).toFixed(2)); // 36.00

// Same rate and days, half a euro apart from the basis alone.
