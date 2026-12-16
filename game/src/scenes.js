// The atlas itself: six scenes in rising difficulty, 51 differences in all.
// Each scene painter draws the original with an empty alt set and the twin
// with every difference id switched on.

import { alpineScene, oasisScene, balloonScene } from "./scenes-land.js";
import { reefScene, greenhouseScene } from "./scenes-water-night.js";
import { workshopScene } from "./scenes-workshop.js";

export const SCENES = [
  alpineScene,     // 7 differences, 150 seconds
  oasisScene,      // 8 differences, 150 seconds
  reefScene,       // 8 differences, 140 seconds
  workshopScene,   // 9 differences, 140 seconds
  balloonScene,    // 9 differences, 130 seconds
  greenhouseScene, // 10 differences, 130 seconds
];

export const TOTAL_DIFFERENCES = SCENES.reduce((n, s) => n + s.differences.length, 0);

/** The alt set that paints a scene's altered twin: every difference on. */
export function twinAltSet(scene) {
  return new Set(scene.differences.map((d) => d.id));
}

/** The alt set that paints a scene's original: nothing switched on. */
export function originalAltSet() {
  return new Set();
}
