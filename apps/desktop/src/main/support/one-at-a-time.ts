/**
 * `run`, skipped while its last run has not settled, so a timer that fires
 * faster than a slow page answers never piles work up (#826). A run that
 * fails only frees the next one: callers handle their own failures.
 */
export function oneAtATime(run: () => Promise<unknown>): () => void {
  let running = false;
  const release = (): void => {
    running = false;
  };
  return () => {
    if (!running) {
      running = true;
      run().then(release, release);
    }
  };
}
