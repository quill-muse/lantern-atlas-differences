// Deterministic seeded randomness: both panels of a scene must scatter their
// stars, stones and speckles in exactly the same places, so every painter
// reseeds from the scene's own seed before it draws.

/** A small fast PRNG (mulberry32) returning floats in [0, 1). */
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A float between lo and hi from the seeded rng. */
export function range(rng, lo, hi) {
  return lo + rng() * (hi - lo);
}

/** An integer between lo and hi inclusive from the seeded rng. */
export function intRange(rng, lo, hi) {
  return lo + Math.floor(rng() * (hi - lo + 1));
}

/** One entry of a palette, chosen by the seeded rng. */
export function pick(rng, list) {
  return list[Math.floor(rng() * list.length) % list.length];
}

/** Clamp v into [lo, hi]. */
export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/** Linear interpolation, for marker and particle animation. */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}
