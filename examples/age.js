// Age in completed years, using calendar dates only.
// February 29 birthdays count on February 28 in non-leap years,
// the same policy the Laskin age calculator states on its page.
function isLeapYear(year) {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

function ageOn(birth, on) {
  let birthDay = birth.day;
  if (birth.month === 2 && birth.day === 29 && !isLeapYear(on.year)) {
    birthDay = 28;
  }
  let years = on.year - birth.year;
  const birthdayReached =
    on.month > birth.month ||
    (on.month === birth.month && on.day >= birthDay);
  return birthdayReached ? years : years - 1;
}

console.log(ageOn({ year: 1990, month: 6, day: 15 }, { year: 2026, month: 12, day: 9 })); // 36
console.log(ageOn({ year: 2000, month: 2, day: 29 }, { year: 2026, month: 2, day: 27 })); // 25
console.log(ageOn({ year: 2000, month: 2, day: 29 }, { year: 2026, month: 2, day: 28 })); // 26
