// Boot and wiring: owns the DOM HUD, the animation loop, overlays for
// pause / scene-clear / lantern-out / atlas-complete, and translates input
// callbacks into state changes, sounds and panel shakes.

import { SCENES, TOTAL_DIFFERENCES } from "./scenes.js";
import {
  createGame, currentScene, remainingCount, startScene, attemptMark,
  spendHint, tickTimer, advanceScene, formatClock,
} from "./state.js";
import { paintScenePanels, drawFrame } from "./render.js";
import { bindInput } from "./input.js";
import { applyShotPreset } from "./shots.js";
import {
  unlockAudio, playFoundChime, playWrongBuzz, playHintCue, playTick,
  playSceneFanfare, playTimeUp,
} from "./audio.js";

const $ = (id) => document.getElementById(id);
const leftCanvas = $("panel-left");
const rightCanvas = $("panel-right");
const leftCtx = leftCanvas.getContext("2d");
const rightCtx = rightCanvas.getContext("2d");

const game = createGame();
applyShotPreset(game, performance.now());
let panels = paintScenePanels(currentScene(game));
let paintedScene = game.sceneIndex;

/** Rebuild the scene chips (locked, active, completed) in the header. */
function renderChips() {
  const wrap = $("scene-chips");
  wrap.textContent = "";
  SCENES.forEach((scene, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (i === game.sceneIndex ? " active" : "") + (game.completed.has(i) ? " done" : "");
    chip.textContent = `${i + 1}. ${scene.name.split(" ").slice(-1)[0]}${game.completed.has(i) ? " ✓" : ""}`;
    chip.disabled = i > game.unlocked;
    chip.title = scene.name;
    chip.addEventListener("click", () => {
      unlockAudio();
      jumpToScene(i);
    });
    wrap.appendChild(chip);
  });
}

let pipsKey = "";
/** Rebuild the found/remaining pips under the big counter (only on change,
 *  since syncHud runs every frame while the lantern burns). */
function renderPips() {
  const key = `${game.sceneIndex}:${[...game.found].sort().join(",")}`;
  if (key === pipsKey) return;
  pipsKey = key;
  const wrap = $("pips");
  wrap.textContent = "";
  for (const d of currentScene(game).differences) {
    const pip = document.createElement("span");
    pip.className = "pip" + (game.found.has(d.id) ? " found" : "");
    wrap.appendChild(pip);
  }
}

/** Push every HUD value from the game state into the DOM. */
function syncHud() {
  const scene = currentScene(game);
  $("scene-number").textContent = String(game.sceneIndex + 1);
  $("scene-name").textContent = scene.name;
  $("left-count").textContent = String(remainingCount(game));
  $("found-count").textContent = String(game.found.size);
  $("total-count").textContent = String(scene.differences.length);
  $("score").textContent = game.score.toLocaleString("en-US");
  $("streak").textContent = `×${game.streak}`;
  $("hints").textContent = String(game.hintsLeft);
  $("message").textContent = game.message;
  const frac = Math.max(0, game.timeLeft / scene.seconds);
  $("timer-fill").style.width = `${frac * 100}%`;
  $("timer-fill").className = game.timeLeft <= 20 ? "low" : "";
  $("timer-fill").id = "timer-fill";
  $("timer-text").textContent = formatClock(game.timeLeft);
  $("timer-text").className = game.timeLeft <= 20 ? "low" : "";
  $("btn-hint").disabled = game.hintsLeft <= 0 || game.phase !== "playing";
  renderPips();
}

/** Show or hide the centre overlay for the current phase. */
function syncOverlay() {
  const overlay = $("overlay");
  const title = $("overlay-title");
  const text = $("overlay-text");
  const button = $("overlay-button");
  const scene = currentScene(game);
  if (game.phase === "paused") {
    title.textContent = "Paused";
    text.textContent = `The lantern waits. ${remainingCount(game)} differences still hide in ${scene.name}.`;
    button.textContent = "Keep hunting (P)";
    overlay.hidden = false;
  } else if (game.phase === "sceneDone") {
    title.textContent = "Scene cleared!";
    text.textContent =
      `Every difference in ${scene.name} is ringed in gold.\n` +
      `Time bonus +${game.lastBonus ?? 0} · Score ${game.score.toLocaleString("en-US")}\n` +
      `Next: ${SCENES[game.sceneIndex + 1].name} — ${SCENES[game.sceneIndex + 1].differences.length} differences.`;
    button.textContent = "Next scene (Enter)";
    overlay.hidden = false;
  } else if (game.phase === "lost") {
    title.textContent = "The lantern burned down";
    text.textContent =
      `${remainingCount(game)} of ${scene.differences.length} differences in ${scene.name} stayed hidden.\n` +
      `Score ${game.score.toLocaleString("en-US")} — light the lantern and try again.`;
    button.textContent = "Retry scene (Enter)";
    overlay.hidden = false;
  } else if (game.phase === "won") {
    title.textContent = "The atlas is complete!";
    text.textContent =
      `All ${TOTAL_DIFFERENCES} differences across six places, found.\n` +
      `Final score ${game.score.toLocaleString("en-US")} · Best streak ×${game.bestStreak}`;
    button.textContent = "Play the atlas again (Enter)";
    overlay.hidden = false;
  } else {
    overlay.hidden = true;
  }
}

/** Repaint panels if the scene changed, then refresh chips, HUD, overlay. */
function refreshAll() {
  if (paintedScene !== game.sceneIndex) {
    panels = paintScenePanels(currentScene(game));
    paintedScene = game.sceneIndex;
  }
  renderChips();
  syncHud();
  syncOverlay();
}

function jumpToScene(index) {
  startScene(game, index);
  refreshAll();
}

function shakePanel(side) {
  const wrap = $(side === "left" ? "panel-left-wrap" : "panel-right-wrap");
  wrap.classList.remove("shake");
  void wrap.offsetWidth; // restart the CSS animation
  wrap.classList.add("shake");
}

/** The overlay button and Enter key share one meaning per phase. */
function confirmOverlay() {
  if (game.phase === "paused") {
    game.phase = "playing";
  } else if (game.phase === "sceneDone") {
    advanceScene(game);
  } else if (game.phase === "lost") {
    startScene(game, game.sceneIndex);
  } else if (game.phase === "won") {
    const fresh = createGame();
    Object.assign(game, fresh);
  } else {
    return;
  }
  refreshAll();
}

bindInput(game, leftCanvas, rightCanvas, {
  onAnyGesture: unlockAudio,
  onMark(x, y, side) {
    const before = game.phase;
    const result = attemptMark(game, x, y, performance.now());
    if (result === "found") {
      playFoundChime(game.streak);
      if (game.phase !== before) playSceneFanfare();
    } else if (result === "wrong") {
      playWrongBuzz();
      shakePanel(side);
      if (game.phase === "lost") playTimeUp();
    }
    refreshAll();
  },
  onHint() {
    if (spendHint(game, performance.now())) playHintCue();
    syncHud();
  },
  onPause() {
    if (game.phase === "playing") game.phase = "paused";
    else if (game.phase === "paused") game.phase = "playing";
    syncOverlay();
  },
  onRestart() {
    startScene(game, game.sceneIndex);
    refreshAll();
  },
  onConfirm: confirmOverlay,
});

$("btn-hint").addEventListener("click", () => {
  unlockAudio();
  if (spendHint(game, performance.now())) playHintCue();
  syncHud();
});
$("btn-pause").addEventListener("click", () => {
  if (game.phase === "playing") game.phase = "paused";
  else if (game.phase === "paused") game.phase = "playing";
  syncOverlay();
});
$("btn-restart").addEventListener("click", () => {
  startScene(game, game.sceneIndex);
  refreshAll();
});
$("overlay-button").addEventListener("click", () => {
  unlockAudio();
  confirmOverlay();
});

refreshAll();

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  const event = tickTimer(game, dt);
  if (event === "ticked") playTick();
  if (event === "lost") {
    playTimeUp();
    refreshAll();
  } else if (game.phase === "playing") {
    syncHud(); // the lantern bar and clock move every frame
  }
  drawFrame(game, panels, leftCtx, rightCtx, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
