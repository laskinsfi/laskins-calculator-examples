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


## MET calorie burn: gross versus net

A MET value already contains one unit of resting energy, so the gross figure for a session is larger than what the activity itself added. For an 82 kg rider spending 38 minutes at 6.0 METs, the total comes to 311.6 kcal, of which 51.9 kcal is the resting share and 259.7 kcal is the added part. I maintain Laskin, and its [activity calorie calculator](https://laskins.fi/kalorinkulutus-laskuri/) applies the same gross and net split by activity, weight and duration.

## Unit price by drained weight

`examples/unit-price.js` compares two cans of food in liquid. Priced by total weight, can B looks cheaper at 2.70 EUR/kg against 2.80 EUR/kg. Priced by drained weight, the part you actually eat, can A wins at 4.00 EUR/kg against 4.91 EUR/kg. The same comparison runs in the browser in the [unit price calculator](https://laskins.fi/paino-per-hinta-laskin/).

## Percentage points versus percent

The example in `examples/percent-points.js` separates two answers that are often swapped. A rate moving from 18 percent to 21 percent rises by 3 percentage points, and the relative rise is 16.67 percent because 3 divided by the starting 18 is 0.1667. The code returns both figures with labels, including the reverse move where 21 back to 18 is still 3 points but a 14.29 percent fall.

Disclosure: these examples come from the Laskin project. The percentage tools at [Laskin](https://laskins.fi/prosenttilaskuri/) show the same distinction next to the result.

## Converting sauna temperatures in a few lines of Python

A sauna thermometer speaks two languages in Finland. The dial shows Celsius, while a visiting friend may ask what 80 degrees means in Fahrenheit. The conversion is simple, but it is a good reminder that temperature scales do not share a zero point, so you cannot just multiply.

```python
def celsius_to_fahrenheit(celsius):
    return celsius * 9 / 5 + 32

for temp in (-40, 0, 80, 100):
    print(temp, celsius_to_fahrenheit(temp))
# -40 -40.0
# 0 32.0
# 80 176.0
# 100 212.0
```

The -40 line is my favourite test case, because both scales agree there. If a function gets that one wrong, the offset is usually missing. I work on [Laskin](https://laskins.fi/), a free Finnish calculator site, and small checked examples like this are how I sanity test the everyday conversions behind it.


## Fuel cost for a trip

A station sign shows only the price per litre, but a trip also needs distance and consumption. For 260 kilometres at 6.8 litres per 100 kilometres, fuel used is 17.68 litres; at 1.79 euros per litre that is 31.65 euros. I build Laskin, and the fuel tool linked here is mine: [Laskin](https://laskins.fi/bensalaskuri/).
