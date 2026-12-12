// percent-points.js: when a rate moves, subtract first, divide second
//
// A rate that moves from 18 percent to 21 percent has risen by
// 3 percentage points. The relative rise is (21 - 18) / 18 x 100
// = 16.67 percent. Those two sentences describe the same move and
// answer different questions, so this example returns both and
// labels them. Subtract for points, divide by the starting rate
// for percent change. Mixing them up is how a 3 point move gets
// reported as 3 percent.
//
// Disclosure: these examples come from the Laskin project.

function rateMove(fromPercent, toPercent) {
  const points = toPercent - fromPercent;
  const relativePercent = fromPercent === 0
    ? null
    : (points / fromPercent) * 100;
  return { points, relativePercent };
}

const move = rateMove(18, 21);
console.log(move.points.toFixed(2) + " percentage points");
console.log(move.relativePercent.toFixed(2) + " percent relative rise");
// Expected output:
// 3.00 percentage points
// 16.67 percent relative rise

// A fall is not the mirror image in relative terms:
// 21 back to 18 is still 3 points, but -14.29 percent,
// because the starting rate in the division is now 21.
console.log(rateMove(21, 18));
