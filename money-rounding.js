function percentOffCents(cents, percent) {
  return Math.round(cents * (100 - percent) / 100);
}

function formatEuros(cents) {
  return (cents / 100).toFixed(2) + " EUR";
}

const start = 12900;
const afterFirst = percentOffCents(start, 20);
const afterSecond = percentOffCents(afterFirst, 5);

console.log(formatEuros(start));
console.log(formatEuros(afterFirst));
console.log(formatEuros(afterSecond));
