// Body mass index example.
// Height is squared in metres, so convert centimetres first.

function bmi(weightKg, heightCm) {
  const heightM = heightCm / 100;
  return weightKg / (heightM * heightM);
}

// 68 kg at 172 cm.
console.log(bmi(68, 172).toFixed(2)); // 22.99

// The same weight at 160 cm shows why height is squared.
console.log(bmi(68, 160).toFixed(2)); // 26.56
