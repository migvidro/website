/** Counts the full years between a date written as YYYY-MM-DD and today. */
export function fullYearsSince(date: string, today = new Date()): number {
  const [year, month, day] = date.split('-').map(Number);
  const years = today.getFullYear() - year;

  // getMonth() counts from 0, so January is 0 and December is 11.
  const thisMonth = today.getMonth() + 1;
  const anniversaryPassed = thisMonth > month || (thisMonth === month && today.getDate() >= day);

  return anniversaryPassed ? years : years - 1;
}
