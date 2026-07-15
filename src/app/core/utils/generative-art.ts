/**
 * Tiny deterministic PRNG utilities used to generate unique-but-stable
 * "generative art" thumbnails per project — same seed always produces the
 * same shapes, so a project's card looks identical across reloads/builds.
 */

/** djb2-style string hash → 32-bit unsigned int. */
export function hashSeed(seed: string): number {
  let hash = 5381;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 33) ^ seed.charCodeAt(i);
  }
  return hash >>> 0;
}

/** mulberry32 PRNG — fast, tiny, good-enough distribution for decorative art. */
export function mulberry32(seed: number): () => number {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Convenience: build a seeded RNG directly from a string. */
export function rngFromSeed(seed: string): () => number {
  return mulberry32(hashSeed(seed));
}
