/** A new seed for one page load. */
export const newShuffleSeed = () => Math.floor(Math.random() * 0x7fffffff);

/** Small seeded generator (mulberry32): the same seed always gives the same numbers. */
function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Random project order, repeatable for a given seed so paging stays consistent.
 * A lower sortOrder still shows first; projects sharing one are shuffled.
 */
export function shuffleProjects<T extends { sortOrder?: number }>(items: readonly T[], seed: number): T[] {
  const random = seededRandom(seed);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
}
