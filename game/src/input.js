// Input: mouse clicks on either panel, and a keyboard reticle for players
// who hunt without a mouse. Everything reports panel coordinates (600×450)
// to the callbacks main.js supplies.

import { PANEL_W, PANEL_H } from "./paint-kit.js";
import { clamp } from "./random.js";

/** Convert a mouse event on a panel canvas to panel coordinates. */
export function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: clamp(((event.clientX - rect.left) / rect.width) * PANEL_W, 0, PANEL_W),
    y: clamp(((event.clientY - rect.top) / rect.height) * PANEL_H, 0, PANEL_H),
  };
}

/**
 * Wire mouse and keyboard. Callbacks: onMark(x, y, side), onHint(),
 * onPause(), onRestart(), onConfirm() (Enter on overlays), onAnyGesture()
 * (to unlock audio). The reticle lives on the game object.
 */
export function bindInput(game, leftCanvas, rightCanvas, callbacks) {
  const click = (side) => (event) => {
    callbacks.onAnyGesture();
    const p = panelPoint(side === "left" ? leftCanvas : rightCanvas, event);
    game.reticle.x = p.x;
    game.reticle.y = p.y;
    callbacks.onMark(p.x, p.y, side);
  };
  leftCanvas.addEventListener("pointerdown", click("left"));
  rightCanvas.addEventListener("pointerdown", click("right"));

  const STEP = 16;
  const FINE = 5;
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? FINE : STEP;
    let moved = true;
    if (key === "arrowleft" || key === "a") game.reticle.x -= step;
    else if (key === "arrowright" || key === "d") game.reticle.x += step;
    else if (key === "arrowup" || key === "w") game.reticle.y -= step;
    else if (key === "arrowdown" || key === "s") game.reticle.y += step;
    else moved = false;
    if (moved) {
      event.preventDefault();
      callbacks.onAnyGesture();
      game.reticle.active = true;
      game.reticle.x = clamp(game.reticle.x, 8, PANEL_W - 8);
      game.reticle.y = clamp(game.reticle.y, 8, PANEL_H - 8);
      return;
    }
    if (key === "enter" || key === " ") {
      event.preventDefault();
      callbacks.onAnyGesture();
      if (game.phase === "playing" && game.reticle.active) {
        callbacks.onMark(game.reticle.x, game.reticle.y, "left");
      } else {
        callbacks.onConfirm();
      }
    } else if (key === "h") {
      callbacks.onAnyGesture();
      callbacks.onHint();
    } else if (key === "p" || key === "escape") {
      callbacks.onPause();
    } else if (key === "r") {
      callbacks.onRestart();
    }
  });
}
