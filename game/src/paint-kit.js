// Shared brushwork for every scene painter: skies, hills, trees, houses,
// clouds and other small shapes, all drawn with plain canvas paths so the
// six places share one storybook style. Panel space is 600 by 450.

export const PANEL_W = 600;
export const PANEL_H = 450;

/** Fill the whole panel with a vertical two-stop sky gradient. */
export function paintSky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

/** A filled circle. */
export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

/** A filled ellipse. */
export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

/** A filled rounded rectangle. */
export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

/** A filled polygon from [x, y] points. */
export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

/** A stroked line with round caps. */
export function strokeLine(ctx, x1, y1, x2, y2, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

/** A soft glowing disc: halo first, bright core second. */
export function glowDisc(ctx, x, y, r, core, halo) {
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 3.2);
  g.addColorStop(0, halo);
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, x, y, r, core);
}

/** A puffy storybook cloud centred on (x, y), s scales it. */
export function paintCloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 46 * s, 17 * s, color);
  disc(ctx, x - 28 * s, y + 3 * s, 16 * s, color);
  disc(ctx, x - 6 * s, y - 10 * s, 21 * s, color);
  disc(ctx, x + 20 * s, y - 6 * s, 18 * s, color);
  disc(ctx, x + 38 * s, y + 4 * s, 13 * s, color);
}

/** A snow-capped mountain peak; the cap depth is a fraction of the height. */
export function paintMountain(ctx, x, baseY, w, h, rock, snow, capFrac = 0.34) {
  poly(ctx, [[x - w / 2, baseY], [x, baseY - h], [x + w / 2, baseY]], rock);
  const capH = h * capFrac;
  const capW = (w / 2) * capFrac;
  poly(ctx, [
    [x - capW, baseY - h + capH],
    [x, baseY - h],
    [x + capW, baseY - h + capH],
    [x + capW * 0.45, baseY - h + capH * 0.72],
    [x, baseY - h + capH * 1.08],
    [x - capW * 0.45, baseY - h + capH * 0.7],
  ], snow);
  poly(ctx, [[x, baseY - h], [x + w / 2, baseY], [x + w * 0.12, baseY]], "rgba(0,0,0,0.13)");
}

/** A layered pine: trunk plus three shrinking tiers, optional snow dusting. */
export function paintPine(ctx, x, baseY, h, green, snow = null) {
  ctx.fillStyle = "#6b4a2f";
  ctx.fillRect(x - 3, baseY - h * 0.16, 6, h * 0.16);
  for (let i = 0; i < 3; i++) {
    const tierY = baseY - h * 0.12 - i * h * 0.27;
    const tierW = h * (0.62 - i * 0.15);
    poly(ctx, [[x - tierW / 2, tierY], [x, tierY - h * 0.42], [x + tierW / 2, tierY]], green);
    if (snow) {
      poly(ctx, [
        [x - tierW * 0.2, tierY - h * 0.3],
        [x, tierY - h * 0.42],
        [x + tierW * 0.2, tierY - h * 0.3],
        [x, tierY - h * 0.24],
      ], snow);
    }
  }
}

/** A round-canopy tree with a few darker leaf clusters. */
export function paintRoundTree(ctx, x, baseY, h, greens, rng) {
  ctx.fillStyle = "#6b4a2f";
  ctx.beginPath();
  ctx.moveTo(x - 5, baseY);
  ctx.quadraticCurveTo(x - 2, baseY - h * 0.45, x - 9, baseY - h * 0.62);
  ctx.lineTo(x - 3, baseY - h * 0.66);
  ctx.quadraticCurveTo(x, baseY - h * 0.5, x + 4, baseY - h * 0.66);
  ctx.lineTo(x + 10, baseY - h * 0.6);
  ctx.quadraticCurveTo(x + 3, baseY - h * 0.4, x + 5, baseY);
  ctx.closePath();
  ctx.fill();
  const cy = baseY - h * 0.78;
  disc(ctx, x, cy, h * 0.3, greens[0]);
  disc(ctx, x - h * 0.22, cy + h * 0.1, h * 0.21, greens[1]);
  disc(ctx, x + h * 0.22, cy + h * 0.09, h * 0.22, greens[1]);
  disc(ctx, x + h * 0.05, cy - h * 0.18, h * 0.2, greens[2] || greens[0]);
  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2;
    const rr = rng() * h * 0.3;
    disc(ctx, x + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.8, 3.2, greens[2] || greens[1]);
  }
}

/**
 * A cottage with a pitched roof. opts: wall, roof, door, litWindows (array of
 * booleans, left to right), snowCap (white ridge), chimney (bool), smoke.
 */
export function paintHouse(ctx, x, baseY, w, h, opts) {
  const wallTop = baseY - h;
  ctx.fillStyle = opts.wall;
  ctx.fillRect(x - w / 2, wallTop, w, h);
  ctx.fillStyle = "rgba(0,0,0,0.10)";
  ctx.fillRect(x + w * 0.18, wallTop, w * 0.32, h);
  if (opts.chimney) {
    ctx.fillStyle = "#8a5a44";
    ctx.fillRect(x + w * 0.22, wallTop - h * 0.52, w * 0.14, h * 0.34);
    if (opts.smoke) {
      for (let i = 0; i < 4; i++) {
        disc(ctx, x + w * 0.29 + i * 7, wallTop - h * 0.58 - i * 13, 6 + i * 3.4, "rgba(255,255,255,0.75)");
      }
    }
  }
  poly(ctx, [
    [x - w * 0.62, wallTop + 2],
    [x, wallTop - h * 0.55],
    [x + w * 0.62, wallTop + 2],
  ], opts.roof);
  if (opts.snowCap) {
    poly(ctx, [
      [x - w * 0.34, wallTop - h * 0.27],
      [x, wallTop - h * 0.55],
      [x + w * 0.34, wallTop - h * 0.27],
      [x + w * 0.14, wallTop - h * 0.33],
      [x, wallTop - h * 0.26],
      [x - w * 0.15, wallTop - h * 0.34],
    ], "#ffffff");
  }
  // door
  roundRect(ctx, x - w * 0.1, baseY - h * 0.52, w * 0.2, h * 0.52, 5, opts.door || "#7a4a2b");
  disc(ctx, x + w * 0.055, baseY - h * 0.27, 2.4, "#ffd98a");
  // windows with cross frames
  const wins = opts.litWindows || [true, true];
  const spots = wins.length === 1 ? [0] : [-0.32, 0.32];
  wins.forEach((lit, i) => {
    const wx = x + w * spots[i] - w * 0.11;
    const wy = wallTop + h * 0.24;
    const ww = w * 0.22;
    const wh = h * 0.3;
    ctx.fillStyle = lit ? "#ffd76e" : "#33415e";
    ctx.fillRect(wx, wy, ww, wh);
    ctx.strokeStyle = "rgba(70,45,25,0.85)";
    ctx.lineWidth = 2.4;
    ctx.strokeRect(wx, wy, ww, wh);
    strokeLine(ctx, wx + ww / 2, wy, wx + ww / 2, wy + wh, 2, "rgba(70,45,25,0.85)");
    strokeLine(ctx, wx, wy + wh / 2, wx + ww, wy + wh / 2, 2, "rgba(70,45,25,0.85)");
    if (lit) glowDisc(ctx, wx + ww / 2, wy + wh / 2, 3, "rgba(255,215,110,0.0)", "rgba(255,200,90,0.28)");
  });
}

/** A tiny distant bird: two arcs. */
export function paintBird(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x - 6 * s, y, 6 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 6 * s, y, 6 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
}

/** A five-petal flower on a stem. */
export function paintFlower(ctx, x, baseY, h, petal, centre) {
  strokeLine(ctx, x, baseY, x, baseY - h, 2.4, "#3e7d46");
  ellipse(ctx, x - 5, baseY - h * 0.45, 6, 3, "#4c9455", -0.6);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    disc(ctx, x + Math.cos(a) * 6, baseY - h + Math.sin(a) * 6, 5, petal);
  }
  disc(ctx, x, baseY - h, 4, centre);
}

/** A lamp post with a glowing lantern head. */
export function paintLampPost(ctx, x, baseY, h, glowColor = "rgba(255,205,110,0.5)") {
  strokeLine(ctx, x, baseY, x, baseY - h, 4, "#2e3350");
  glowDisc(ctx, x, baseY - h - 6, 7, "#ffe6ae", glowColor);
  poly(ctx, [[x - 10, baseY - h - 12], [x, baseY - h - 22], [x + 10, baseY - h - 12]], "#2e3350");
}

/** Scattered speckles (snow sparkle, sand grain, plank knots) from the rng. */
export function speckle(ctx, rng, count, x0, y0, x1, y1, rMax, color) {
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x = x0 + rng() * (x1 - x0);
    const y = y0 + rng() * (y1 - y0);
    ctx.beginPath();
    ctx.arc(x, y, 0.8 + rng() * rMax, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** A field of stars in the top band of the panel. */
export function paintStars(ctx, rng, count, yMax, color = "#ffffff") {
  for (let i = 0; i < count; i++) {
    const x = rng() * PANEL_W;
    const y = rng() * yMax;
    const r = 0.8 + rng() * 1.7;
    ctx.globalAlpha = 0.45 + rng() * 0.55;
    disc(ctx, x, y, r, color);
    if (r > 2.1) {
      strokeLine(ctx, x - 5, y, x + 5, y, 1, color);
      strokeLine(ctx, x, y - 5, x, y + 5, 1, color);
    }
  }
  ctx.globalAlpha = 1;
}

/** A crescent or full moon; phase 0 = full, 1 = slim crescent. The shadow
 *  disc is painted in the sky colour so nothing behind is erased. */
export function paintMoon(ctx, x, y, r, phase, skyColour, color = "#fdf3cf") {
  glowDisc(ctx, x, y, r, color, "rgba(253,243,207,0.35)");
  disc(ctx, x - r * 0.18, y - r * 0.12, r * 0.16, "rgba(190,175,130,0.5)");
  disc(ctx, x + r * 0.25, y + r * 0.3, r * 0.12, "rgba(190,175,130,0.45)");
  if (phase > 0) {
    disc(ctx, x + r * (1.3 - phase * 0.9), y - r * 0.18, r * 0.94, skyColour);
  }
}
