const DAY_MS = 24 * 60 * 60 * 1000;

// Returns whether the trial has ended
export function trialHasEnded(startedAt: Date, trialDays: number): boolean {
  // Open question for the product owner: does a trial end at the start of its
  // last day or at the end of it? This counts whole days from the start time.
  const endsAt = startedAt.getTime() + trialDays * DAY_MS;
  return Date.now() >= endsAt;
}
