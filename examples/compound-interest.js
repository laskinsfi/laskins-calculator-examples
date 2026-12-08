// Monthly compound interest example.
// The annual rate is split into twelve monthly steps, and each
// month the balance grows by that monthly rate.

function futureValueMonthly(principal, annualRatePercent, months) {
  const monthlyRate = annualRatePercent / 100 / 12;
  return principal * Math.pow(1 + monthlyRate, months);
}

// Saving 1200 euros at 4.8 percent a year for 24 months.
const result = futureValueMonthly(1200, 4.8, 24);
console.log(result.toFixed(2)); // 1320.66

// Interest earned over the two years.
console.log((result - 1200).toFixed(2)); // 120.66
