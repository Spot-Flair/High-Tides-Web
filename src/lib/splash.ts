/** Seconds to hold an entrance animation so it starts as the opening splash lifts away. */
export function splashDelay() {
  const lift = document.querySelector("[data-splash-sheet]")?.getAnimations()[0];
  if (!lift?.effect) return 0;
  const left = Number(lift.effect.getComputedTiming().endTime) - Number(lift.currentTime);
  return Math.max(0, left - 500) / 1000;
}
