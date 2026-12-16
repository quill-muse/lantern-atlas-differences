// Three land scenes: an alpine cable-car village at dawn, a desert oasis
// caravan at noon, and a hot-air balloon festival at sunset. Each painter
// receives `alt`, the set of difference ids switched on for the altered
// twin; the original panel is painted with an empty set.

import {
  PANEL_W, paintSky, disc, ellipse, roundRect, poly, strokeLine, glowDisc,
  paintCloud, paintMountain, paintPine, paintRoundTree, paintHouse,
  paintBird, paintFlower, paintLampPost, speckle,
} from "./paint-kit.js";
import { range, pick } from "./random.js";

/* ------------------------------------------------------------------ */
/* Scene 1 — Alpine Cable-Car Village                                  */
/* ------------------------------------------------------------------ */

function paintGondola(ctx, x, y, body) {
  strokeLine(ctx, x, y - 26, x, y - 6, 3, "#3a3f5c");
  roundRect(ctx, x - 17, y - 6, 34, 30, 6, body);
  ctx.fillStyle = "#cfe8ff";
  ctx.fillRect(x - 13, y - 2, 26, 12);
  strokeLine(ctx, x, y - 2, x, y + 10, 2.4, "rgba(40,45,75,0.8)");
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(x - 17, y + 16, 34, 8);
  disc(ctx, x - 7, y + 5, 3.4, "#5b4632");
  disc(ctx, x + 7, y + 5, 3.4, "#31456e");
}

function paintClockTower(ctx, x, baseY, alt) {
  ctx.fillStyle = "#e8dcc4";
  ctx.fillRect(x - 20, baseY - 132, 40, 132);
  ctx.fillStyle = "rgba(0,0,0,0.10)";
  ctx.fillRect(x + 6, baseY - 132, 14, 132);
  poly(ctx, [[x - 27, baseY - 132], [x, baseY - 182], [x + 27, baseY - 132]], "#54618f");
  poly(ctx, [[x - 12, baseY - 160], [x, baseY - 182], [x + 12, baseY - 160], [x, baseY - 152]], "#ffffff");
  strokeLine(ctx, x, baseY - 182, x, baseY - 196, 3, "#3a3f5c");
  poly(ctx, [[x, baseY - 196], [x + 16, baseY - 191], [x, baseY - 186]], "#e2543e");
  // arched window and door
  roundRect(ctx, x - 7, baseY - 78, 14, 24, 7, "#ffd76e");
  roundRect(ctx, x - 9, baseY - 40, 18, 40, 8, "#6e4a2f");
  // the clock face — its hands are one of the differences
  disc(ctx, x, baseY - 112, 16, "#fff8e6");
  ctx.strokeStyle = "#7a4d12";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, baseY - 112, 16, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, x + Math.sin(a) * 12.5, baseY - 112 - Math.cos(a) * 12.5, 1.5, "#7a4d12");
  }
  const hourA = alt.has("clock-hands") ? 4.6 : 1.15;
  const minA = alt.has("clock-hands") ? 2.4 : 5.5;
  strokeLine(ctx, x, baseY - 112, x + Math.sin(hourA) * 8, baseY - 112 - Math.cos(hourA) * 8, 3.4, "#33240a");
  strokeLine(ctx, x, baseY - 112, x + Math.sin(minA) * 12, baseY - 112 - Math.cos(minA) * 12, 2.4, "#33240a");
  disc(ctx, x, baseY - 112, 2.2, "#33240a");
}

function paintAlpine(ctx, alt, rng) {
  paintSky(ctx, "#7fb2e8", "#f6d9b8");
  glowDisc(ctx, 512, 66, 30, "#fff3c4", "rgba(255,220,150,0.55)");
  paintCloud(ctx, 118, 58, 0.95, "rgba(255,250,240,0.95)");
  paintCloud(ctx, 330, 42, 0.7, "rgba(255,246,235,0.9)");
  paintCloud(ctx, 452, 104, 0.6, "rgba(255,250,240,0.85)");
  // birds — one goes missing in the twin
  paintBird(ctx, 196, 84, 1, "#3a4468");
  paintBird(ctx, 232, 66, 0.8, "#3a4468");
  if (!alt.has("missing-bird")) paintBird(ctx, 262, 92, 0.9, "#3a4468");
  paintBird(ctx, 150, 108, 0.7, "#3a4468");
  // mountain wall
  paintMountain(ctx, 86, 300, 300, 218, "#6d7fae", "#ffffff");
  paintMountain(ctx, 300, 306, 340, 252, "#5d6f9e", "#ffffff");
  paintMountain(ctx, 512, 300, 300, 196, "#7688b4", "#ffffff");
  // cable-car lines sweeping down to the village station
  ctx.strokeStyle = "rgba(45,50,80,0.85)";
  ctx.lineWidth = 2.2;
  for (const dy of [0, 13]) {
    ctx.beginPath();
    ctx.moveTo(-6, 96 + dy);
    ctx.quadraticCurveTo(300, 168 + dy, 606, 128 + dy);
    ctx.stroke();
  }
  paintGondola(ctx, 128, 138, "#e2a63d");
  paintGondola(ctx, 300, 158, alt.has("gondola-colour") ? "#1f9e8f" : "#d94f3d");
  paintGondola(ctx, 470, 140, "#5468c8");
  // snowy meadow
  poly(ctx, [[0, 296], [180, 282], [400, 292], [600, 280], [600, 450], [0, 450]], "#eef4fb");
  poly(ctx, [[0, 356], [220, 340], [460, 352], [600, 342], [600, 450], [0, 450]], "#e2ecf8");
  speckle(ctx, rng, 130, 0, 300, PANEL_W, 448, 1.6, "rgba(255,255,255,0.9)");
  // winding path to the church
  ctx.strokeStyle = "#cdb894";
  ctx.lineWidth = 17;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(268, 450);
  ctx.quadraticCurveTo(310, 396, 356, 368);
  ctx.quadraticCurveTo(392, 346, 398, 330);
  ctx.stroke();
  // back row of pines
  for (const [x, h] of [[36, 84], [78, 64], [150, 76], [520, 80], [566, 62]]) {
    paintPine(ctx, x, 330, h, "#2e6b4f", "#ffffff");
  }
  // cottages
  paintHouse(ctx, 118, 372, 92, 66, {
    wall: "#f2e3c8", roof: "#a34a3a", door: "#6e4a2f",
    litWindows: [true, true], snowCap: true, chimney: true,
    smoke: !alt.has("chimney-smoke"),
  });
  paintHouse(ctx, 228, 382, 80, 58, {
    wall: "#dfe9f2", roof: "#54618f", door: "#54402e",
    litWindows: [true, !alt.has("dark-window")], snowCap: true, chimney: false,
  });
  paintClockTower(ctx, 402, 384, alt);
  paintHouse(ctx, 498, 376, 84, 62, {
    wall: "#f6dcc0", roof: "#7a5a34", door: "#5d3d24",
    litWindows: [true, true], snowCap: true, chimney: true, smoke: true,
  });
  // fence along the path
  for (let i = 0; i < 7; i++) {
    const fx = 44 + i * 34;
    const fy = 404 + Math.sin(i * 0.9) * 3;
    ctx.fillStyle = "#8a6a48";
    ctx.fillRect(fx, fy - 20, 5, 22);
    disc(ctx, fx + 2.5, fy - 21, 4, "#ffffff");
  }
  strokeLine(ctx, 40, 392, 252, 396, 4, "#8a6a48");
  strokeLine(ctx, 40, 402, 252, 406, 4, "#8a6a48");
  // a sled waiting by the fence — repainted in the twin
  const sled = alt.has("sled-colour") ? "#7a4fd0" : "#d94f3d";
  ctx.strokeStyle = "#6e4a2f";
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(292, 424);
  ctx.lineTo(344, 424);
  ctx.quadraticCurveTo(358, 424, 356, 410);
  ctx.stroke();
  roundRect(ctx, 296, 408, 48, 9, 4, sled);
  strokeLine(ctx, 306, 417, 306, 424, 3, "#6e4a2f");
  strokeLine(ctx, 334, 417, 334, 424, 3, "#6e4a2f");
  roundRect(ctx, 308, 394, 26, 15, 5, "#3f7d5a");
  // foreground pines and lamps; the twin grows one extra pine
  paintPine(ctx, 26, 448, 118, "#24573f", "#ffffff");
  if (alt.has("extra-pine")) paintPine(ctx, 452, 446, 96, "#24573f", "#ffffff");
  paintPine(ctx, 576, 450, 128, "#24573f", "#ffffff");
  paintLampPost(ctx, 336, 432, 52);
  paintLampPost(ctx, 540, 420, 46);
  // snowman by the church path
  disc(ctx, 448, 414, 17, "#ffffff");
  disc(ctx, 448, 388, 12, "#ffffff");
  disc(ctx, 444, 386, 1.8, "#33240a");
  disc(ctx, 452, 386, 1.8, "#33240a");
  poly(ctx, [[448, 389], [462, 392], [448, 394]], "#e07b2e");
  strokeLine(ctx, 436, 406, 418, 394, 3, "#6e4a2f");
  strokeLine(ctx, 460, 406, 478, 392, 3, "#6e4a2f");
  disc(ctx, 448, 406, 2.2, "#33240a");
  disc(ctx, 448, 416, 2.2, "#33240a");
  ctx.fillStyle = "#c23b4e";
  ctx.fillRect(438, 396, 20, 6);
}

export const alpineScene = {
  id: "alpine",
  name: "Alpine Cable-Car Village",
  seconds: 150,
  seed: 120716,
  differences: [
    { id: "gondola-colour", x: 300, y: 164, r: 34, label: "the middle gondola changed colour" },
    { id: "clock-hands", x: 402, y: 272, r: 30, label: "the church clock tells a different time" },
    { id: "chimney-smoke", x: 150, y: 252, r: 34, label: "a cottage chimney stopped smoking" },
    { id: "dark-window", x: 254, y: 342, r: 28, label: "one lit window went dark" },
    { id: "extra-pine", x: 452, y: 396, r: 40, label: "an extra pine grew by the path" },
    { id: "sled-colour", x: 322, y: 410, r: 34, label: "the sled was repainted" },
    { id: "missing-bird", x: 262, y: 92, r: 28, label: "a bird flew away" },
  ],
  paint: paintAlpine,
};

/* ------------------------------------------------------------------ */
/* Scene 2 — Desert Oasis Caravan                                      */
/* ------------------------------------------------------------------ */

function paintPalm(ctx, x, baseY, h, lean, coconuts) {
  ctx.strokeStyle = "#8a6a48";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + lean * 0.3, baseY - h * 0.6, x + lean, baseY - h);
  ctx.stroke();
  ctx.strokeStyle = "rgba(90,64,40,0.55)";
  ctx.lineWidth = 2;
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const px = x + lean * t * t;
    const py = baseY - h * t;
    strokeLine(ctx, px - 5, py, px + 5, py - 3, 2, "rgba(90,64,40,0.55)");
  }
  const tx = x + lean;
  const ty = baseY - h;
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI * 0.92 + (i / 7) * Math.PI * 0.95;
    const len = 52 + (i % 3) * 9;
    ctx.strokeStyle = i % 2 ? "#3e9455" : "#2e7d46";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.quadraticCurveTo(
      tx + Math.cos(a) * len * 0.6, ty + Math.sin(a) * len * 0.55 - 12,
      tx + Math.cos(a) * len, ty + Math.sin(a) * len * 0.55 + 20,
    );
    ctx.stroke();
  }
  for (let i = 0; i < coconuts; i++) {
    disc(ctx, tx - 9 + i * 9, ty + 8 + (i % 2) * 5, 6, "#6e4a2f");
  }
}

function paintCamel(ctx, x, baseY, s, saddle) {
  const body = "#d9a05f";
  const dark = "#b97f42";
  // legs
  for (const dx of [-30, -18, 20, 32]) {
    strokeLine(ctx, x + dx * s, baseY - 34 * s, x + dx * s + (dx < 0 ? -3 : 3) * s, baseY, 7 * s, dark);
  }
  ellipse(ctx, x, baseY - 46 * s, 44 * s, 21 * s, body);
  ellipse(ctx, x - 8 * s, baseY - 66 * s, 17 * s, 14 * s, body); // hump
  // neck and head
  ctx.strokeStyle = body;
  ctx.lineWidth = 13 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 36 * s, baseY - 52 * s);
  ctx.quadraticCurveTo(x + 56 * s, baseY - 78 * s, x + 62 * s, baseY - 92 * s);
  ctx.stroke();
  ellipse(ctx, x + 70 * s, baseY - 94 * s, 13 * s, 8 * s, body, 0.25);
  disc(ctx, x + 66 * s, baseY - 97 * s, 2.4 * s, "#33240a");
  poly(ctx, [[x + 58 * s, baseY - 100 * s], [x + 62 * s, baseY - 110 * s], [x + 66 * s, baseY - 100 * s]], dark);
  // tail
  ctx.strokeStyle = dark;
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(x - 43 * s, baseY - 54 * s);
  ctx.quadraticCurveTo(x - 52 * s, baseY - 34 * s, x - 48 * s, baseY - 20 * s);
  ctx.stroke();
  disc(ctx, x - 48 * s, baseY - 18 * s, 4.5 * s, "#6e4a2f");
  // saddle blanket and pack
  roundRect(ctx, x - 24 * s, baseY - 74 * s, 34 * s, 26 * s, 5 * s, saddle);
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  for (let i = 0; i < 3; i++) ctx.fillRect(x - 24 * s, baseY - (68 - i * 8) * s, 34 * s, 3 * s);
  roundRect(ctx, x - 16 * s, baseY - 92 * s, 20 * s, 16 * s, 4 * s, "#8a6a48");
  strokeLine(ctx, x - 16 * s, baseY - 84 * s, x + 4 * s, baseY - 84 * s, 2.4 * s, "#5d4630");
}

function paintTent(ctx, x, baseY, w, h, stripe, flagColour) {
  poly(ctx, [[x - w / 2, baseY], [x, baseY - h], [x + w / 2, baseY]], "#f2e3c8");
  poly(ctx, [[x - w * 0.3, baseY], [x, baseY - h], [x - w * 0.08, baseY]], stripe);
  poly(ctx, [[x + w * 0.08, baseY], [x, baseY - h], [x + w * 0.3, baseY]], stripe);
  poly(ctx, [[x - 15, baseY], [x, baseY - h * 0.52], [x + 15, baseY]], "#4a3826");
  strokeLine(ctx, x, baseY - h, x, baseY - h - 26, 3, "#6e4a2f");
  if (flagColour) {
    poly(ctx, [[x, baseY - h - 26], [x + 24, baseY - h - 20], [x, baseY - h - 14]], flagColour);
  }
  strokeLine(ctx, x - w / 2, baseY, x - w / 2 - 14, baseY + 8, 2, "#8a6a48");
  strokeLine(ctx, x + w / 2, baseY, x + w / 2 + 14, baseY + 8, 2, "#8a6a48");
}

function paintJar(ctx, x, baseY, s, colour) {
  ellipse(ctx, x, baseY - 16 * s, 13 * s, 17 * s, colour);
  ctx.fillStyle = colour;
  ctx.fillRect(x - 6 * s, baseY - 40 * s, 12 * s, 12 * s);
  ellipse(ctx, x, baseY - 40 * s, 8 * s, 3.4 * s, "rgba(0,0,0,0.25)");
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 2.4 * s;
  ctx.beginPath();
  ctx.arc(x, baseY - 18 * s, 10 * s, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
}

function paintOasis(ctx, alt, rng) {
  paintSky(ctx, "#8fd4f2", "#fdf0cd");
  glowDisc(ctx, 88, 70, alt.has("smaller-sun") ? 22 : 34, "#fff3c4", "rgba(255,225,150,0.6)");
  paintCloud(ctx, 330, 54, 0.8, "rgba(255,255,255,0.92)");
  paintCloud(ctx, 512, 86, 0.62, "rgba(255,255,255,0.88)");
  paintBird(ctx, 238, 96, 0.9, "#5a6a8a");
  paintBird(ctx, 272, 78, 0.75, "#5a6a8a");
  // far dunes
  poly(ctx, [[0, 238], [140, 186], [320, 226], [470, 180], [600, 222], [600, 450], [0, 450]], "#f0cf96");
  poly(ctx, [[0, 292], [180, 248], [380, 284], [600, 252], [600, 450], [0, 450]], "#eac07e");
  speckle(ctx, rng, 160, 0, 250, PANEL_W, 448, 1.7, "rgba(190,140,70,0.35)");
  // oasis pond
  ellipse(ctx, 300, 392, 150, 40, "#57b8c9");
  ellipse(ctx, 300, 386, 138, 33, "#79cfe0");
  ctx.strokeStyle = "rgba(255,255,255,0.75)";
  ctx.lineWidth = 2.6;
  for (const [wx, wy, wl] of [[226, 384, 42], [318, 398, 56], [262, 406, 34], [372, 382, 30]]) {
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.quadraticCurveTo(wx + wl / 2, wy - 5, wx + wl, wy);
    ctx.stroke();
  }
  // lily pads; the twin blooms one flower
  ellipse(ctx, 248, 396, 17, 7, "#3e9455");
  ellipse(ctx, 356, 404, 14, 6, "#357d49");
  if (alt.has("lily-flower")) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      disc(ctx, 248 + Math.cos(a) * 6, 390 + Math.sin(a) * 4, 5, "#f28bb4");
    }
    disc(ctx, 248, 390, 3.6, "#ffd76e");
  }
  // palms around the water
  paintPalm(ctx, 150, 380, 168, 34, alt.has("coconuts") ? 2 : 4);
  paintPalm(ctx, 452, 372, 150, -30, 3);
  paintPalm(ctx, 528, 396, 116, -22, 3);
  paintPalm(ctx, 84, 404, 104, 20, 2);
  // tents on the far bank
  paintTent(ctx, 208, 318, 118, 84, alt.has("tent-stripes") ? "#1f9e8f" : "#c23b4e",
    alt.has("missing-flag") ? null : "#e2a63d");
  paintTent(ctx, 402, 310, 96, 68, "#5468c8", "#c23b4e");
  // caravan camels
  paintCamel(ctx, 108, 344, 0.78, "#c23b4e");
  paintCamel(ctx, 492, 338, 0.86, alt.has("saddle-colour") ? "#2e7d9e" : "#7a4fd0");
  // rug, jars and camp goods in front of the big tent
  poly(ctx, [[168, 352], [252, 352], [266, 372], [154, 372]], "#a63a5e");
  poly(ctx, [[182, 356], [238, 356], [246, 368], [174, 368]], "#e2a63d");
  paintJar(ctx, 140, 366, 0.9, "#b96a44");
  paintJar(ctx, 164, 370, 0.7, "#8a5a8e");
  if (alt.has("extra-jar")) paintJar(ctx, 282, 368, 0.85, "#3f7d8e");
  // cactus with (sometimes) a flower
  roundRect(ctx, 44, 356, 20, 62, 10, "#3e9455");
  roundRect(ctx, 22, 376, 12, 30, 6, "#357d49");
  roundRect(ctx, 22, 396, 24, 11, 5, "#357d49");
  roundRect(ctx, 72, 368, 12, 34, 6, "#357d49");
  roundRect(ctx, 62, 392, 22, 11, 5, "#357d49");
  if (!alt.has("cactus-flower")) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      disc(ctx, 54 + Math.cos(a) * 6, 350 + Math.sin(a) * 6, 5, "#f28bb4");
    }
    disc(ctx, 54, 350, 3.6, "#ffd76e");
  }
  // rocks and tufts
  for (let i = 0; i < 9; i++) {
    const rx = range(rng, 16, 584);
    const ry = range(rng, 404, 440);
    ellipse(ctx, rx, ry, range(rng, 8, 18), range(rng, 4, 8), pick(rng, ["#c9a06a", "#b98d55", "#d9b57e"]));
  }
  for (let i = 0; i < 16; i++) {
    const gx = range(rng, 10, 590);
    const gy = range(rng, 356, 444);
    strokeLine(ctx, gx, gy, gx - 4, gy - 11, 2.2, "#7a9e4a");
    strokeLine(ctx, gx, gy, gx + 1, gy - 13, 2.2, "#8cb356");
    strokeLine(ctx, gx, gy, gx + 5, gy - 10, 2.2, "#7a9e4a");
  }
}

export const oasisScene = {
  id: "oasis",
  name: "Desert Oasis Caravan",
  seconds: 150,
  seed: 88410,
  differences: [
    { id: "smaller-sun", x: 88, y: 70, r: 40, label: "the sun shrank" },
    { id: "tent-stripes", x: 208, y: 282, r: 38, label: "the big tent changed its stripes" },
    { id: "missing-flag", x: 218, y: 216, r: 30, label: "a tent flag vanished" },
    { id: "coconuts", x: 184, y: 222, r: 34, label: "two coconuts were picked" },
    { id: "saddle-colour", x: 484, y: 282, r: 36, label: "a camel blanket changed colour" },
    { id: "extra-jar", x: 282, y: 344, r: 30, label: "an extra jar appeared by the rug" },
    { id: "lily-flower", x: 248, y: 392, r: 28, label: "a lily bloomed on the pond" },
    { id: "cactus-flower", x: 54, y: 350, r: 28, label: "the cactus flower fell" },
  ],
  paint: paintOasis,
};

/* ------------------------------------------------------------------ */
/* Scene 5 — Hot-Air Balloon Festival                                  */
/* ------------------------------------------------------------------ */

function paintBalloon(ctx, x, y, s, colours, pattern) {
  // envelope: a teardrop built from a circle and a tapered skirt
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + 62 * s);
  ctx.bezierCurveTo(x - 52 * s, y + 32 * s, x - 58 * s, y - 16 * s, x - 36 * s, y - 44 * s);
  ctx.bezierCurveTo(x - 17 * s, y - 64 * s, x + 17 * s, y - 64 * s, x + 36 * s, y - 44 * s);
  ctx.bezierCurveTo(x + 58 * s, y - 16 * s, x + 52 * s, y + 32 * s, x, y + 62 * s);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = colours[0];
  ctx.fillRect(x - 52 * s, y - 64 * s, 104 * s, 130 * s);
  if (pattern === "stripes") {
    ctx.fillStyle = colours[1];
    for (const dx of [-34, -12, 12, 34]) {
      ctx.beginPath();
      ctx.ellipse(x + dx * s, y, 10 * s, 64 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = colours[2] || colours[0];
    ctx.fillRect(x - 52 * s, y + 26 * s, 104 * s, 12 * s);
  } else if (pattern === "bands") {
    const bands = [colours[1], colours[2] || colours[0], colours[1]];
    bands.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(x - 52 * s, y - 40 * s + i * 30 * s, 104 * s, 15 * s);
    });
  } else { // dots
    ctx.fillStyle = colours[1];
    for (const [dx, dy] of [[-24, -34], [0, -44], [24, -34], [-34, -6], [-10, -14], [14, -14], [34, -6], [-20, 16], [4, 8], [26, 18], [0, 34]]) {
      disc(ctx, x + dx * s, y + dy * s, 8 * s, colours[1]);
    }
  }
  ctx.fillStyle = "rgba(255,255,255,0.20)";
  ctx.beginPath();
  ctx.ellipse(x - 20 * s, y - 26 * s, 12 * s, 30 * s, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // ropes and basket
  strokeLine(ctx, x - 13 * s, y + 52 * s, x - 11 * s, y + 76 * s, 2.2 * s, "#5d4630");
  strokeLine(ctx, x + 13 * s, y + 52 * s, x + 11 * s, y + 76 * s, 2.2 * s, "#5d4630");
  roundRect(ctx, x - 14 * s, y + 76 * s, 28 * s, 20 * s, 3 * s, "#a8763e");
  ctx.fillStyle = "rgba(0,0,0,0.20)";
  ctx.fillRect(x - 14 * s, y + 84 * s, 28 * s, 3 * s);
  ctx.fillRect(x - 14 * s, y + 91 * s, 28 * s, 3 * s);
  disc(ctx, x - 5 * s, y + 70 * s, 5 * s, "#5b4632");
  disc(ctx, x + 6 * s, y + 70 * s, 5 * s, "#31456e");
}

function paintFestivalTent(ctx, x, baseY, w, h, stripe, flag) {
  poly(ctx, [[x - w / 2, baseY], [x, baseY - h], [x + w / 2, baseY]], "#fdf6e8");
  poly(ctx, [[x - w * 0.28, baseY], [x, baseY - h], [x - w * 0.07, baseY]], stripe);
  poly(ctx, [[x + w * 0.07, baseY], [x, baseY - h], [x + w * 0.28, baseY]], stripe);
  poly(ctx, [[x - 13, baseY], [x, baseY - h * 0.5], [x + 13, baseY]], "#4a3826");
  strokeLine(ctx, x, baseY - h, x, baseY - h - 22, 3, "#6e4a2f");
  poly(ctx, [[x, baseY - h - 22], [x + 22, baseY - h - 16], [x, baseY - h - 10]], flag);
}

function paintStringLights(ctx, x1, y1, x2, y2, sag, bulbColour, rng) {
  ctx.strokeStyle = "rgba(50,40,70,0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  const n = 9;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    glowDisc(ctx, bx, by + 7, 4.6, "#fff3c4", bulbColour);
    void rng;
  }
}

function paintBalloonFestival(ctx, alt, rng) {
  paintSky(ctx, "#5a4a9e", "#f6a86b");
  glowDisc(ctx, 300, 318, 44, "#ffd98a", "rgba(255,180,100,0.55)");
  paintCloud(ctx, 96, 66, 0.85, "rgba(255,214,190,0.9)");
  paintCloud(ctx, 486, 52, 0.95, "rgba(255,205,180,0.88)");
  if (alt.has("extra-cloud-puff")) paintCloud(ctx, 392, 128, 0.55, "rgba(255,220,200,0.9)");
  paintBird(ctx, 180, 120, 0.85, "#3a3058");
  if (!alt.has("festival-bird")) paintBird(ctx, 214, 100, 0.7, "#3a3058");
  paintBird(ctx, 448, 150, 0.75, "#3a3058");
  // distant hills
  poly(ctx, [[0, 330], [130, 282], [300, 322], [470, 278], [600, 318], [600, 450], [0, 450]], "#5d7a5e");
  poly(ctx, [[0, 372], [200, 338], [420, 366], [600, 344], [600, 450], [0, 450]], "#4a6b4e");
  // the fleet — hero balloon centre-left, its stripes change in the twin
  paintBalloon(ctx, 148, 168, 1.18,
    alt.has("hero-stripes") ? ["#1f9e8f", "#fdf6e8", "#e2a63d"] : ["#c23b4e", "#fdf6e8", "#e2a63d"], "stripes");
  paintBalloon(ctx, 330, 116, 0.92, ["#5468c8", "#ffd76e", "#fdf6e8"], "bands");
  paintBalloon(ctx, 472, 186, 1.02, ["#7a4fd0", "#ffd76e"], alt.has("dot-pattern") ? "stripes" : "dots");
  paintBalloon(ctx, 66, 292, 0.55, ["#e2a63d", "#c23b4e", "#fdf6e8"], "bands");
  if (!alt.has("missing-balloon")) {
    paintBalloon(ctx, 548, 84, 0.5, ["#3e9455", "#fdf6e8", "#ffd76e"], "stripes");
  }
  paintBalloon(ctx, 252, 238, 0.48, ["#e07b2e", "#fdf6e8"], "dots");
  // sandbags on the hero basket — one is cut away in the twin
  roundRect(ctx, 118, 262, 13, 17, 5, "#8a6a48");
  if (!alt.has("sandbag")) roundRect(ctx, 166, 262, 13, 17, 5, "#8a6a48");
  // festival ground: tents, lights, crowd
  paintFestivalTent(ctx, 104, 434, 128, 82, "#c23b4e", alt.has("tent-flag") ? "#1f9e8f" : "#e2a63d");
  paintFestivalTent(ctx, 300, 442, 110, 70, "#5468c8", "#c23b4e");
  paintFestivalTent(ctx, 492, 436, 122, 78, "#e2a63d", "#5468c8");
  paintStringLights(ctx, 40, 372, 236, 386, 34, "rgba(255,205,110,0.45)", rng);
  paintStringLights(ctx, 364, 386, 560, 370, 34,
    alt.has("bulb-colour") ? "rgba(110,220,255,0.55)" : "rgba(255,205,110,0.45)", rng);
  // trees on the hill; the twin grows one more
  paintRoundTree(ctx, 52, 392, 74, ["#3e6b45", "#4a7d52", "#5d945f"], rng);
  paintRoundTree(ctx, 566, 396, 80, ["#3e6b45", "#4a7d52", "#5d945f"], rng);
  // crowd silhouettes with raised arms
  for (let i = 0; i < 22; i++) {
    const cx = 24 + i * 26 + range(rng, -5, 5);
    const cy = 442 + range(rng, -3, 4);
    const tone = pick(rng, ["#2c2444", "#3a3058", "#241e3a"]);
    disc(ctx, cx, cy - 16, 6, tone);
    roundRect(ctx, cx - 6, cy - 11, 12, 14, 5, tone);
    if (i % 3 === 0) strokeLine(ctx, cx + 5, cy - 8, cx + 13, cy - 20, 3.4, tone);
    if (i % 4 === 1) strokeLine(ctx, cx - 5, cy - 8, cx - 13, cy - 19, 3.4, tone);
  }
  speckle(ctx, rng, 60, 0, 380, PANEL_W, 448, 1.5, "rgba(255,240,200,0.25)");
  // flowers in the grass
  for (let i = 0; i < 7; i++) {
    paintFlower(ctx, range(rng, 20, 580), range(rng, 408, 444), 14,
      pick(rng, ["#f28bb4", "#ffd76e", "#fdf6e8"]), "#e07b2e");
  }
  // painted last so its rng draws never shift the crowd between panels
  if (alt.has("hill-tree")) paintRoundTree(ctx, 404, 398, 66, ["#3e6b45", "#4a7d52", "#5d945f"], rng);
}

export const balloonScene = {
  id: "balloons",
  name: "Hot-Air Balloon Festival",
  seconds: 130,
  seed: 51773,
  differences: [
    { id: "hero-stripes", x: 148, y: 168, r: 52, label: "the big balloon changed colour" },
    { id: "dot-pattern", x: 472, y: 186, r: 48, label: "a spotted balloon turned stripy" },
    { id: "missing-balloon", x: 548, y: 84, r: 38, label: "a small balloon drifted away" },
    { id: "extra-cloud-puff", x: 392, y: 128, r: 36, label: "a new cloud puffed into being" },
    { id: "sandbag", x: 172, y: 270, r: 28, label: "a sandbag was cut from the basket" },
    { id: "tent-flag", x: 114, y: 342, r: 30, label: "a festival tent flag changed colour" },
    { id: "bulb-colour", x: 462, y: 404, r: 40, label: "the string lights turned icy blue" },
    { id: "hill-tree", x: 404, y: 362, r: 38, label: "a tree grew on the hill" },
    { id: "festival-bird", x: 214, y: 100, r: 28, label: "a bird left the festival" },
  ],
  paint: paintBalloonFestival,
};
