// Screenshot presets: ?shot=<name> drops the game into a fixed mid-hunt
// state — some differences ringed in gold, several still hiding, the
// counter mid-count — so the entry's screenshots are real renders of the
// game itself. Without the parameter this module does nothing.

import { SCENES } from "./scenes.js";
import { startScene } from "./state.js";

const PRESETS = {
  // cover: balloon festival, 3 of 9 found, 6 left, streak running
  cover: { scene: 4, found: 3, timeLeft: 96, score: 1450, streak: 3, hintsLeft: 2 },
  // alpine dawn, 2 of 7 found
  alpine: { scene: 0, found: 2, timeLeft: 118, score: 350, streak: 2, hintsLeft: 3 },
  // reef with a hint ring flaring, 3 of 8 found
  reef: { scene: 2, found: 3, timeLeft: 74, score: 980, streak: 1, hintsLeft: 1, hint: true },
  // night greenhouse near the end, 7 of 10 found, lantern low
  greenhouse: { scene: 5, found: 7, timeLeft: 41, score: 3260, streak: 4, hintsLeft: 1 },
};

/** Apply a ?shot= preset if present; returns true when one was applied. */
export function applyShotPreset(game, now) {
  const name = new URLSearchParams(window.location.search).get("shot");
  const preset = name ? PRESETS[name] : null;
  if (!preset) return false;
  game.unlocked = SCENES.length - 1;
  for (let i = 0; i < preset.scene; i++) game.completed.add(i);
  startScene(game, preset.scene);
  const scene = SCENES[preset.scene];
  // ring a spread of differences, oldest first, all long settled
  const spread = [0, 2, 4, 1, 5, 7, 3, 6, 8, 9];
  for (let i = 0; i < preset.found; i++) {
    const d = scene.differences[spread[i] % scene.differences.length];
    game.found.add(d.id);
    game.foundAt.set(d.id, now - 4000 - i * 900);
  }
  game.totalFound = preset.found;
  game.timeLeft = preset.timeLeft;
  game.score = preset.score;
  game.streak = preset.streak;
  game.bestStreak = preset.streak;
  game.hintsLeft = preset.hintsLeft;
  if (preset.hint) {
    const target = scene.differences.find((d) => !game.found.has(d.id));
    // a long-lived hint so the screenshot catches the ring mid-pulse
    game.hint = { id: target.id, until: now + 60000 };
  }
  const left = scene.differences.length - preset.found;
  game.message = `Found a few already — ${left} differences still hide between the twins.`;
  return true;
}
