// Game rules and state: scoring, streaks, hints, the lantern timer and
// scene progression. Pure logic — rendering and input live elsewhere, and
// main.js wires the three together.

import { SCENES } from "./scenes.js";

export const HINTS_PER_SCENE = 3;
export const WRONG_TIME_PENALTY = 5;
export const WRONG_SCORE_PENALTY = 50;
export const HINT_SCORE_COST = 150;
export const HINT_SECONDS = 2.6;

/** A fresh run of the whole atlas. */
export function createGame() {
  const game = {
    sceneIndex: 0,
    phase: "playing", // playing | paused | sceneDone | lost | won
    score: 0,
    streak: 0,
    bestStreak: 0,
    totalFound: 0,
    unlocked: 0, // highest scene index the player may jump to
    completed: new Set(),
    message: "Click a difference in either picture. Gold rings mark what you have found.",
    // per-scene fields, set by startScene
    found: new Set(),
    foundAt: new Map(),
    timeLeft: 0,
    hintsLeft: HINTS_PER_SCENE,
    hint: null, // { id, until } in performance.now() milliseconds
    wrongMarks: [], // { x, y, at }
    particles: [], // { x, y, vx, vy, born, life, colour }
    reticle: { x: 300, y: 225, active: false },
    lastTickSecond: -1,
  };
  startScene(game, 0);
  return game;
}

export function currentScene(game) {
  return SCENES[game.sceneIndex];
}

export function remainingCount(game) {
  return currentScene(game).differences.length - game.found.size;
}

/** Reset the per-scene fields and light the lantern for scene `index`. */
export function startScene(game, index) {
  game.sceneIndex = index;
  game.phase = "playing";
  game.found = new Set();
  game.foundAt = new Map();
  game.timeLeft = currentScene(game).seconds;
  game.hintsLeft = HINTS_PER_SCENE;
  game.hint = null;
  game.wrongMarks = [];
  game.particles = [];
  game.streak = 0;
  game.lastTickSecond = -1;
  game.reticle = { x: 300, y: 225, active: game.reticle.active };
  const scene = currentScene(game);
  game.message = `${scene.name}: ${scene.differences.length} differences hide between the twins.`;
}

/**
 * The nearest unfound difference within its radius of (x, y), or null.
 * Clicking an already-found ring is forgiven and also returns null with
 * `alreadyFound` set on the result object.
 */
export function differenceAt(game, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const d of currentScene(game).differences) {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  if (!best) return { diff: null, alreadyFound: false };
  return { diff: best, alreadyFound: game.found.has(best.id) };
}

/**
 * Register a mark attempt at panel coordinates (x, y) at time `now`.
 * Returns "found" | "wrong" | "already" | "ignored" so main.js can play
 * the right sound and shake the right panel.
 */
export function attemptMark(game, x, y, now) {
  if (game.phase !== "playing") return "ignored";
  const { diff, alreadyFound } = differenceAt(game, x, y);
  if (diff && alreadyFound) {
    game.message = "That one is already ringed in gold — keep hunting.";
    return "already";
  }
  if (diff) {
    game.found.add(diff.id);
    game.foundAt.set(diff.id, now);
    game.totalFound += 1;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    const gained = 100 + (game.streak - 1) * 25;
    game.score += gained;
    if (game.hint && game.hint.id === diff.id) game.hint = null;
    spawnSparkles(game, diff.x, diff.y, now);
    const left = remainingCount(game);
    game.message = left === 0
      ? `Found: ${diff.label}. That was the last one!`
      : `Found: ${diff.label}. +${gained} — ${left} still hiding.`;
    if (left === 0) finishScene(game);
    return "found";
  }
  game.streak = 0;
  game.score = Math.max(0, game.score - WRONG_SCORE_PENALTY);
  game.timeLeft = Math.max(0, game.timeLeft - WRONG_TIME_PENALTY);
  game.wrongMarks.push({ x, y, at: now });
  game.message = `Nothing differs there. −${WRONG_TIME_PENALTY} seconds, −${WRONG_SCORE_PENALTY} points.`;
  if (game.timeLeft <= 0) loseScene(game);
  return "wrong";
}

/** Burst of gold sparkles from a found difference, drawn by render.js. */
export function spawnSparkles(game, x, y, now) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 34 + Math.random() * 78;
    game.particles.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 26,
      born: now,
      life: 620 + Math.random() * 420,
      colour: ["#ffd76e", "#fff3c4", "#ffb52e", "#ffffff"][i % 4],
    });
  }
}

/**
 * Spend a hint: ring one unfound difference (the one the player has been
 * missing longest is unknowable, so the first unfound in atlas order) for
 * a few seconds. Returns true when a hint was actually spent.
 */
export function spendHint(game, now) {
  if (game.phase !== "playing" || game.hintsLeft <= 0) return false;
  const target = currentScene(game).differences.find((d) => !game.found.has(d.id));
  if (!target) return false;
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_SCORE_COST);
  game.hint = { id: target.id, until: now + HINT_SECONDS * 1000 };
  game.message = `The lantern flares toward something… (−${HINT_SCORE_COST} points)`;
  return true;
}

/** Advance the lantern timer by dt seconds; returns "ticked" | "lost" | null. */
export function tickTimer(game, dt) {
  if (game.phase !== "playing") return null;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  if (game.timeLeft <= 0) {
    loseScene(game);
    return "lost";
  }
  const whole = Math.ceil(game.timeLeft);
  if (whole <= 10 && whole !== game.lastTickSecond) {
    game.lastTickSecond = whole;
    return "ticked";
  }
  return null;
}

/** Scene cleared: bank the time bonus and unlock the next place. */
export function finishScene(game) {
  const bonus = Math.ceil(game.timeLeft) * 5;
  game.score += bonus;
  game.completed.add(game.sceneIndex);
  game.unlocked = Math.max(game.unlocked, Math.min(SCENES.length - 1, game.sceneIndex + 1));
  game.phase = game.sceneIndex === SCENES.length - 1 ? "won" : "sceneDone";
  game.lastBonus = bonus;
}

/** Lantern out: the scene is lost but can be retried at once. */
export function loseScene(game) {
  game.phase = "lost";
  game.message = "The lantern burned down with differences still hiding.";
}

/** Move to the next scene after a clear; returns false at the atlas end. */
export function advanceScene(game) {
  if (game.sceneIndex >= SCENES.length - 1) return false;
  startScene(game, game.sceneIndex + 1);
  return true;
}

/** Format seconds as m:ss for the HUD. */
export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
