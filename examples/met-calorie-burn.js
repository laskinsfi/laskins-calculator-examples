function activityBurn(met, kilograms, minutes) {
  if (!(met > 0) || !(kilograms > 0) || !(minutes > 0)) throw new Error("inputs must be positive");
  const hours = minutes / 60;
  const grossKcal = met * kilograms * hours;
  const netKcal = (met - 1) * kilograms * hours;
  return { grossKcal: round1(grossKcal), netKcal: round1(netKcal), restingShareKcal: round1(grossKcal - netKcal), grossKilojoules: Math.round(grossKcal * 4.184) };
}
function round1(n) { return Math.round(n * 10) / 10; }
console.log(activityBurn(6.0, 82, 38)); // { grossKcal: 311.6, netKcal: 259.7, restingShareKcal: 51.9, grossKilojoules: 1304 }
