// Compare two cans by price per kilogram.
// Shelf labels often price by total (net) weight, but food in liquid
// is eaten by drained weight. The two rankings can disagree.

function pricePerKg(priceEur, grams) {
  return priceEur / (grams / 1000);
}

const canA = { price: 2.24, netGrams: 800, drainedGrams: 560 };
const canB = { price: 1.08, netGrams: 400, drainedGrams: 220 };

for (const [name, can] of [["A", canA], ["B", canB]]) {
  const byNet = pricePerKg(can.price, can.netGrams).toFixed(2);
  const byDrained = pricePerKg(can.price, can.drainedGrams).toFixed(2);
  console.log(`Can ${name}: ${byNet} EUR/kg by net weight, ${byDrained} EUR/kg by drained weight`);
}

// Output:
// Can A: 2.80 EUR/kg by net weight, 4.00 EUR/kg by drained weight
// Can B: 2.70 EUR/kg by net weight, 4.91 EUR/kg by drained weight
// By net weight B looks cheaper. By drained weight, the weight you
// actually eat, A is cheaper by 0.91 EUR/kg.
