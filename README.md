# Laskins calculator examples

Small, readable JavaScript examples for the everyday maths behind Laskins, a free Finnish calculator website at https://laskins.fi/.

The examples focus on the parts that are easy to get wrong in browser tools:

- money rounding in integer cents
- stacked percentage reductions
- date-only weekday counting across daylight-saving changes
- kitchen volume conversions with the arithmetic shown
- monthly compound interest example in `examples/compound-interest.js`
- [Percentage change](examples/percentage-change.js) - percent change versus percentage points, checked with the [percentage calculator](https://laskins.fi/prosenttilaskuri/)
- BMI example in `examples/bmi.js` - body mass index with height squared in metres, checked with the [BMI calculator](https://laskins.fi/bmi-laskin/)

## Age in completed years

Subtracting birth years gives the wrong answer whenever this year's birthday is still ahead, and February 29 birthdays need a stated policy for non-leap years. This example compares calendar dates directly and counts a February 29 birthday on February 28 in non-leap years, matching [the Laskin age calculator](https://laskins.fi/ikalaskuri/).

Each file is standalone and can be run with Node.js. The goal is clarity, not a framework.
