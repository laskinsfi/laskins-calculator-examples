function fuelCost(distanceKm, litresPer100Km, pricePerLitre) {
  const litres = distanceKm * litresPer100Km / 100;
  return { litres, cost: litres * pricePerLitre };
}
console.log(fuelCost(260, 6.8, 1.79)); // { litres: 17.68, cost: 31.6472 }
