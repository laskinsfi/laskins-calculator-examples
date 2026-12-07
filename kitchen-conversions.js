const millilitresPerDecilitre = 100;

function decilitresToMillilitres(decilitres) {
  return decilitres * millilitresPerDecilitre;
}

function cupsToGramsFlour(cups) {
  return Math.round(cups * 120);
}

console.log(decilitresToMillilitres(2.5));
console.log(cupsToGramsFlour(0.5));
