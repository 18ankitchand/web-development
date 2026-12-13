export function grade(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) throw new RangeError('Invalid score');
  return score >= 80 ? 'A' : score >= 60 ? 'B' : score >= 40 ? 'C' : 'F';
}
console.log(grade(75));
