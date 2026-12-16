// Rendering: each scene's two pictures are painted once onto offscreen
// canvases, then every frame blits them and draws the living layer on top —
// gold found-rings, the pulsing hint ring, wrong-click crosses, sparkle
// particles and the keyboard reticle. Markers always appear on both panels.

import { PANEL_W, PANEL_H } from "./paint-kit.js";
import { makeRng } from "./random.js";
import { twinAltSet, originalAltSet } from "./scenes.js";
import { currentScene } from "./state.js";

/** Paint a scene's original and twin onto two offscreen canvases. */
export function paintScenePanels(scene) {
  const make = (alt) => {
    const c = document.createElement("canvas");
    c.width = PANEL_W;
    c.height = PANEL_H;
    // reseeding per panel keeps every scattered speckle identical
    scene.paint(c.getContext("2d"), alt, makeRng(scene.seed));
    return c;
  };
  return { original: make(originalAltSet()), twin: make(twinAltSet(scene)) };
}

/** One gold ring with a soft halo; `pop` scales it during the find animation. */
function drawGoldRing(ctx, x, y, r, pop) {
  const rr = r * pop;
  ctx.save();
  ctx.strokeStyle = "rgba(255,170,30,0.45)";
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.arc(x, y, rr, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#ffb52e";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x, y, rr, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#fff3c4";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(x, y, rr - 4, 0, Math.PI * 2);
  ctx.stroke();
  // a small diamond stud at the top of the ring
  ctx.fillStyle = "#ffd76e";
  ctx.beginPath();
  ctx.moveTo(x, y - rr - 9);
  ctx.lineTo(x + 7, y - rr);
  ctx.lineTo(x, y - rr + 9);
  ctx.lineTo(x - 7, y - rr);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

/** The hint ring: dashed cyan, breathing, with corner ticks. */
function drawHintRing(ctx, x, y, r, now) {
  const pulse = 1 + Math.sin(now / 160) * 0.07;
  ctx.save();
  ctx.strokeStyle = "#57e6ff";
  ctx.lineWidth = 5;
  ctx.setLineDash([14, 9]);
  ctx.lineDashOffset = -now / 28;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = "rgba(87,230,255,0.5)";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/** A fading red cross where a wrong click landed. */
function drawWrongCross(ctx, x, y, age) {
  const alpha = Math.max(0, 1 - age / 750);
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#ff5040";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  const s = 15;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s);
  ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s);
  ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.restore();
}

/** Gold sparkles bursting from a fresh find. */
function drawParticles(ctx, particles, now) {
  for (const p of particles) {
    const age = now - p.born;
    if (age < 0 || age > p.life) continue;
    const t = age / 1000;
    const x = p.x + p.vx * t;
    const y = p.y + p.vy * t + 120 * t * t;
    ctx.save();
    ctx.globalAlpha = 1 - age / p.life;
    ctx.fillStyle = p.colour;
    ctx.beginPath();
    ctx.arc(x, y, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/** The keyboard reticle: a brass crosshair, mirrored faintly on the twin. */
function drawReticle(ctx, x, y, strong) {
  ctx.save();
  ctx.globalAlpha = strong ? 1 : 0.45;
  ctx.strokeStyle = "#ffd98a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 19, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
    ctx.moveTo(x + dx * 24, y + dy * 24);
    ctx.lineTo(x + dx * 34, y + dy * 34);
  }
  ctx.stroke();
  ctx.fillStyle = "#ffd98a";
  ctx.beginPath();
  ctx.arc(x, y, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draw one frame: both panels plus every marker. `panels` comes from
 * paintScenePanels for the current scene.
 */
export function drawFrame(game, panels, leftCtx, rightCtx, now) {
  const scene = currentScene(game);
  const targets = [
    { ctx: leftCtx, img: panels.original, strong: true },
    { ctx: rightCtx, img: panels.twin, strong: false },
  ];
  for (const { ctx, img, strong } of targets) {
    ctx.clearRect(0, 0, PANEL_W, PANEL_H);
    ctx.drawImage(img, 0, 0);
    // found rings pop in over the first 380 ms, then rest at full size
    for (const d of scene.differences) {
      if (!game.found.has(d.id)) continue;
      const age = now - (game.foundAt.get(d.id) ?? now - 1000);
      const pop = age >= 380 ? 1 : 1 + Math.sin((age / 380) * Math.PI) * 0.38;
      drawGoldRing(ctx, d.x, d.y, Math.max(26, d.r - 4), pop);
    }
    if (game.hint && now < game.hint.until) {
      const d = scene.differences.find((q) => q.id === game.hint.id);
      if (d) drawHintRing(ctx, d.x, d.y, Math.max(30, d.r + 2), now);
    }
    for (const w of game.wrongMarks) drawWrongCross(ctx, w.x, w.y, now - w.at);
    drawParticles(ctx, game.particles, now);
    if (game.reticle.active && game.phase === "playing") {
      drawReticle(ctx, game.reticle.x, game.reticle.y, strong);
    }
    if (game.phase === "paused") {
      ctx.fillStyle = "rgba(14,18,41,0.45)";
      ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    }
  }
  // prune dead effects so the lists stay short
  game.wrongMarks = game.wrongMarks.filter((w) => now - w.at < 800);
  game.particles = game.particles.filter((p) => now - p.born < p.life);
  if (game.hint && now >= game.hint.until) game.hint = null;
}
