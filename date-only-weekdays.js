function parseDateOnly(value) {
  const [year, month, day] = value.split("-").map(Number);
  return { year, month, day };
}

function addOneDay(date) {
  const next = new Date(Date.UTC(date.year, date.month - 1, date.day + 1));
  return {
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
  };
}

function weekdayCount(startValue, endValue) {
  let current = parseDateOnly(startValue);
  const end = parseDateOnly(endValue);
  let count = 0;

  while (true) {
    const weekday = new Date(Date.UTC(current.year, current.month - 1, current.day)).getUTCDay();
    if (weekday !== 0 && weekday !== 6) count += 1;
    if (current.year === end.year && current.month === end.month && current.day === end.day) break;
    current = addOneDay(current);
  }

  return count;
}

console.log(weekdayCount("2027-03-29", "2027-04-02"));
