export const STARS_CORRECT   = 10;
export const STARS_HINT      = 5;
export const WORLD_BONUS     = { 1: 50, 2: 100, 3: 150 };

export function calcMultiplier(streak) {
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

export function calcStars(correct, streak, hintsUsed = 0) {
  if (!correct) return 0;
  const base = hintsUsed > 0 ? STARS_HINT : STARS_CORRECT;
  return base * calcMultiplier(streak);
}

export function getStarRating(correct, total) {
  const pct = correct / total;
  if (pct >= 0.75) return 3;
  if (pct >= 0.5)  return 2;
  return 1;
}
