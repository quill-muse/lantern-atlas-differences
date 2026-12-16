// Two scenes of blue hour: an underwater reef and a night greenhouse under
// a glass dome. Same contract as the land scenes — `alt` holds the
// difference ids switched on for the altered twin.

import {
  PANEL_W, paintSky, disc, ellipse, roundRect, poly, strokeLine, glowDisc,
  paintStars, paintMoon, paintFlower, speckle,
} from "./paint-kit.js";
import { range, pick } from "./random.js";

/* ------------------------------------------------------------------ */
/* Scene 3 — Underwater Reef                                           */
/* ------------------------------------------------------------------ */

function paintFish(ctx, x, y, s, body, fin, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  ellipse(ctx, 0, 0, 20, 11, body);
  poly(ctx, [[-16, 0], [-30, -11], [-30, 11]], fin);
  poly(ctx, [[-2, -9], [6, -18], [10, -8]], fin);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.fillRect(2, -10, 5, 20);
  disc(ctx, 11, -3, 3, "#10233a");
  disc(ctx, 12, -4, 1.1, "#ffffff");
  ctx.strokeStyle = "rgba(16,35,58,0.6)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(6, 0, 7, -0.9, 0.9);
  ctx.stroke();
  ctx.restore();
}

function paintCoralBranch(ctx, x, baseY, h, colour, rng) {
  ctx.strokeStyle = colour;
  ctx.lineCap = "round";
  const branch = (bx, by, len, angle, width, depth) => {
    const ex = bx + Math.cos(angle) * len;
    const ey = by + Math.sin(angle) * len;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    disc(ctx, ex, ey, width * 0.62, colour);
    if (depth <= 0) return;
    branch(ex, ey, len * 0.72, angle - range(rng, 0.25, 0.55), width * 0.72, depth - 1);
    branch(ex, ey, len * 0.72, angle + range(rng, 0.25, 0.55), width * 0.72, depth - 1);
  };
  branch(x, baseY, h * 0.4, -Math.PI / 2, 14, 3);
  branch(x - 16, baseY, h * 0.3, -Math.PI / 2 - 0.35, 10, 2);
  branch(x + 16, baseY, h * 0.32, -Math.PI / 2 + 0.35, 10, 2);
}

function paintAnemone(ctx, x, baseY, s, colour) {
  ellipse(ctx, x, baseY, 24 * s, 10 * s, colour);
  ctx.strokeStyle = colour;
  ctx.lineCap = "round";
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const sx = x - 20 * s + t * 40 * s;
    ctx.lineWidth = 4.4 * s;
    ctx.beginPath();
    ctx.moveTo(sx, baseY - 4 * s);
    ctx.quadraticCurveTo(sx + (t - 0.5) * 14 * s, baseY - 22 * s, sx + (t - 0.5) * 26 * s, baseY - 30 * s);
    ctx.stroke();
    disc(ctx, sx + (t - 0.5) * 26 * s, baseY - 30 * s, 3.4 * s, "#ffd9ec");
  }
}

function paintTurtle(ctx, x, y, s, spots) {
  // flippers, big and pale so the turtle reads at a glance
  ellipse(ctx, x - 38 * s, y + 20 * s, 21 * s, 10 * s, "#6fc49c", 0.7);
  ellipse(ctx, x + 34 * s, y + 22 * s, 21 * s, 10 * s, "#6fc49c", -0.6);
  ellipse(ctx, x - 34 * s, y - 18 * s, 19 * s, 9 * s, "#7fd0aa", -0.7);
  ellipse(ctx, x + 30 * s, y - 20 * s, 17 * s, 8 * s, "#7fd0aa", 0.6);
  // shell
  ellipse(ctx, x, y, 44 * s, 30 * s, "#2e7d5f");
  ellipse(ctx, x, y - 3 * s, 37 * s, 24 * s, "#3e9e77");
  ctx.strokeStyle = "rgba(16,60,44,0.65)";
  ctx.lineWidth = 2.4 * s;
  for (const dx of [-22, 0, 22]) {
    ctx.beginPath();
    ctx.ellipse(x + dx * s, y - 3 * s, 11 * s, 13 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (spots) {
    for (const [dx, dy] of [[-22, -8], [0, 4], [22, -8], [-11, 8], [12, 9]]) {
      disc(ctx, x + dx * s, y + dy * s, 4.6 * s, "#ffd76e");
    }
  }
  // head
  disc(ctx, x + 52 * s, y - 6 * s, 12 * s, "#57b08c");
  disc(ctx, x + 56 * s, y - 9 * s, 2.6 * s, "#10233a");
  ctx.strokeStyle = "rgba(16,35,58,0.7)";
  ctx.lineWidth = 1.8 * s;
  ctx.beginPath();
  ctx.arc(x + 55 * s, y - 2 * s, 5 * s, 0.2, 1.5);
  ctx.stroke();
}

function paintJellyfish(ctx, x, y, s, colour) {
  ctx.globalAlpha = 0.88;
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, 26 * s, Math.PI, 0);
  ctx.quadraticCurveTo(x + 13 * s, y + 10 * s, x, y + 6 * s);
  ctx.quadraticCurveTo(x - 13 * s, y + 10 * s, x - 26 * s, y);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  ellipse(ctx, x - 8 * s, y - 12 * s, 8 * s, 5 * s, "rgba(255,255,255,0.5)", -0.5);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3.4 * s;
  ctx.lineCap = "round";
  for (let i = 0; i < 5; i++) {
    const sx = x - 18 * s + i * 9 * s;
    ctx.beginPath();
    ctx.moveTo(sx, y + 6 * s);
    ctx.bezierCurveTo(sx - 6 * s, y + 22 * s, sx + 6 * s, y + 34 * s, sx - 2 * s, y + 50 * s);
    ctx.stroke();
  }
}

function paintTreasureChest(ctx, x, baseY, open) {
  if (open) {
    // lid thrown back, coins spilling
    ctx.save();
    ctx.translate(x - 34, baseY - 34);
    ctx.rotate(-0.85);
    roundRect(ctx, 0, -16, 68, 18, 8, "#7a4a2b");
    ctx.fillStyle = "#e2a63d";
    ctx.fillRect(30, -16, 8, 18);
    ctx.restore();
    for (const [cx, cy, r] of [[-24, -38, 8], [-6, -44, 9], [12, -40, 8], [26, -34, 7], [2, -34, 8]]) {
      disc(ctx, x + cx, baseY + cy, r, "#ffd76e");
      disc(ctx, x + cx, baseY + cy, r * 0.62, "#f2b63d");
    }
    glowDisc(ctx, x, baseY - 40, 6, "rgba(255,215,110,0)", "rgba(255,215,110,0.4)");
  } else {
    ctx.beginPath();
    ctx.arc(x, baseY - 32, 35, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = "#8a5a34";
    ctx.fill();
    ctx.fillStyle = "#e2a63d";
    ctx.fillRect(x - 4, baseY - 67, 8, 35);
  }
  roundRect(ctx, x - 36, baseY - 34, 72, 34, 4, "#6e4a2b");
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(x - 36, baseY - 14, 72, 4);
  ctx.fillStyle = "#e2a63d";
  ctx.fillRect(x - 36, baseY - 34, 72, 6);
  ctx.fillRect(x - 4, baseY - 34, 8, 34);
  roundRect(ctx, x - 8, baseY - 26, 16, 18, 3, "#ffd76e");
  disc(ctx, x, baseY - 19, 3.4, "#7a4d12");
  ctx.fillStyle = "#7a4d12";
  ctx.fillRect(x - 1.6, baseY - 19, 3.2, 7);
}

function paintStarfish(ctx, x, y, s, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 17 * s : 7.5 * s;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    disc(ctx, x + Math.cos(a) * 9 * s, y + Math.sin(a) * 9 * s, 2 * s, "rgba(255,255,255,0.7)");
  }
  disc(ctx, x, y, 3 * s, "rgba(255,255,255,0.7)");
}

function paintSeaweed(ctx, x, baseY, h, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.bezierCurveTo(x - 14, baseY - h * 0.35, x + 14, baseY - h * 0.65, x - 4, baseY - h);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 12, baseY);
  ctx.bezierCurveTo(x + 24, baseY - h * 0.3, x + 2, baseY - h * 0.55, x + 14, baseY - h * 0.78);
  ctx.stroke();
}

function paintReef(ctx, alt, rng) {
  paintSky(ctx, "#1d6f9e", "#0d3f63");
  // sun rays slanting through the water
  ctx.fillStyle = "rgba(190,235,255,0.13)";
  for (const [rx, rw] of [[70, 60], [210, 84], [380, 56], [500, 74]]) {
    poly(ctx, [[rx, 0], [rx + rw, 0], [rx + rw - 90, 450], [rx - 90, 450]], "rgba(190,235,255,0.10)");
  }
  ellipse(ctx, 300, 14, 330, 26, "rgba(220,245,255,0.35)");
  // distant rock silhouettes
  poly(ctx, [[0, 450], [0, 300], [90, 252], [170, 330], [230, 450]], "#14486e");
  poly(ctx, [[600, 450], [600, 286], [508, 240], [436, 336], [392, 450]], "#14486e");
  // sandy floor
  poly(ctx, [[0, 398], [160, 380], [360, 392], [600, 378], [600, 450], [0, 450]], "#e8d9ae");
  poly(ctx, [[0, 424], [240, 408], [480, 420], [600, 412], [600, 450], [0, 450]], "#dcc794");
  speckle(ctx, rng, 120, 0, 392, PANEL_W, 448, 1.8, "rgba(170,140,90,0.4)");
  // corals — the left staghorn changes colour in the twin
  paintCoralBranch(ctx, 84, 412, 128, alt.has("coral-colour") ? "#2ec4b6" : "#f2789f", rng);
  paintCoralBranch(ctx, 524, 408, 112, "#f49a4a", rng);
  paintAnemone(ctx, 176, 420, 1, "#9b6dd6");
  paintAnemone(ctx, 438, 424, 0.85, "#e86aa8");
  // brain coral and tube sponges
  disc(ctx, 262, 416, 27, "#e8a13d");
  ctx.strokeStyle = "rgba(150,90,30,0.7)";
  ctx.lineWidth = 2.6;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(262, 416, 8 + i * 6, Math.PI * 0.1, Math.PI * 0.95);
    ctx.stroke();
  }
  for (const [sx, sh] of [[330, 44], [348, 60], [366, 38]]) {
    roundRect(ctx, sx, 424 - sh, 15, sh, 7, "#c95d8e");
    ellipse(ctx, sx + 7.5, 424 - sh, 7.5, 3.6, "#8e3a63");
  }
  // seaweed — one stand grows taller in the twin
  paintSeaweed(ctx, 128, 428, 96, "#2e8e5f");
  paintSeaweed(ctx, 478, 430, alt.has("tall-seaweed") ? 158 : 92, "#2e8e5f");
  paintSeaweed(ctx, 40, 434, 70, "#3aa06b");
  // treasure chest, starfish, shells
  paintTreasureChest(ctx, 300, 440, alt.has("open-chest"));
  paintStarfish(ctx, 196, 434, 1, "#f49a4a");
  if (alt.has("extra-starfish")) paintStarfish(ctx, 402, 436, 0.9, "#e86aa8");
  for (let i = 0; i < 6; i++) {
    const sx = range(rng, 30, 570);
    const sy = range(rng, 420, 444);
    ctx.fillStyle = pick(rng, ["#fdf0e0", "#f6c9d4", "#e8d9ae"]);
    ctx.beginPath();
    ctx.arc(sx, sy, range(rng, 5, 9), Math.PI, 0);
    ctx.closePath();
    ctx.fill();
  }
  // the turtle cruises mid-water; its shell spots vanish in the twin
  paintTurtle(ctx, 300, 208, 1.05, !alt.has("turtle-spots"));
  // fish school — the leader changes colour
  paintFish(ctx, 128, 128, 1, alt.has("fish-colour") ? "#2ec4b6" : "#f2b63d", "#e07b2e");
  paintFish(ctx, 196, 102, 0.8, "#f2789f", "#c94f7d");
  paintFish(ctx, 178, 162, 0.72, "#57b8c9", "#2e7d9e");
  paintFish(ctx, 452, 118, 0.9, "#f2b63d", "#e07b2e", -1);
  paintFish(ctx, 506, 156, 0.7, "#9b6dd6", "#7448b0", -1);
  paintFish(ctx, 84, 216, 0.66, "#e86aa8", "#c94f7d");
  paintFish(ctx, 528, 238, 0.62, "#57b8c9", "#2e7d9e", -1);
  // jellyfish drifting top-right — recoloured in the twin
  paintJellyfish(ctx, 492, 62, 0.95, alt.has("jelly-colour") ? "#57d9c9" : "#c99bf2");
  paintJellyfish(ctx, 96, 52, 0.62, "#f2a6c9");
  // bubbles; the twin adds one big bubble by the chest
  ctx.strokeStyle = "rgba(230,250,255,0.85)";
  for (let i = 0; i < 26; i++) {
    const bx = range(rng, 16, 584);
    const by = range(rng, 30, 400);
    const br = range(rng, 2.4, 6.5);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.stroke();
    disc(ctx, bx - br * 0.35, by - br * 0.35, br * 0.28, "rgba(255,255,255,0.8)");
  }
  if (alt.has("big-bubble")) {
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(356, 352, 17, 0, Math.PI * 2);
    ctx.stroke();
    disc(ctx, 350, 345, 4.6, "rgba(255,255,255,0.85)");
  }
}

export const reefScene = {
  id: "reef",
  name: "Underwater Reef",
  seconds: 140,
  seed: 60221,
  differences: [
    { id: "fish-colour", x: 128, y: 128, r: 36, label: "the lead fish changed colour" },
    { id: "turtle-spots", x: 300, y: 208, r: 48, label: "the turtle lost its golden spots" },
    { id: "jelly-colour", x: 492, y: 74, r: 40, label: "a jellyfish turned sea-green" },
    { id: "coral-colour", x: 84, y: 348, r: 42, label: "the pink coral turned teal" },
    { id: "open-chest", x: 300, y: 402, r: 44, label: "the treasure chest sprang open" },
    { id: "extra-starfish", x: 402, y: 436, r: 28, label: "another starfish settled on the sand" },
    { id: "tall-seaweed", x: 478, y: 330, r: 42, label: "a seaweed stand grew taller" },
    { id: "big-bubble", x: 356, y: 352, r: 30, label: "one big bubble rose from the chest" },
  ],
  paint: paintReef,
};

/* ------------------------------------------------------------------ */
/* Scene 6 — Night Greenhouse                                          */
/* ------------------------------------------------------------------ */

function paintPottedPlant(ctx, x, baseY, s, pot, leaf, blooms) {
  // leaves first, pot over their stems
  ctx.strokeStyle = leaf;
  ctx.lineWidth = 4 * s;
  ctx.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    const len = (34 + (i % 3) * 9) * s;
    ctx.beginPath();
    ctx.moveTo(x, baseY - 22 * s);
    ctx.quadraticCurveTo(
      x + Math.cos(a) * len * 0.55, baseY - 22 * s + Math.sin(a) * len * 0.7,
      x + Math.cos(a) * len, baseY - 22 * s + Math.sin(a) * len,
    );
    ctx.stroke();
    ellipse(ctx, x + Math.cos(a) * len, baseY - 22 * s + Math.sin(a) * len, 8 * s, 4.4 * s, leaf, a);
  }
  if (blooms) {
    for (const [dx, dy] of [[-20, -52], [2, -64], [22, -50]]) {
      disc(ctx, x + dx * s, baseY + dy * s, 6 * s, blooms);
      disc(ctx, x + dx * s, baseY + dy * s, 2.6 * s, "#ffd76e");
    }
  }
  poly(ctx, [[x - 17 * s, baseY - 26 * s], [x + 17 * s, baseY - 26 * s], [x + 12 * s, baseY], [x - 12 * s, baseY]], pot);
  roundRect(ctx, x - 19 * s, baseY - 32 * s, 38 * s, 9 * s, 3 * s, pot);
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(x - 19 * s, baseY - 32 * s, 38 * s, 3 * s);
}

function paintHangingLantern(ctx, x, y, drop, colour) {
  strokeLine(ctx, x, y - drop, x, y, 2.2, "rgba(220,225,255,0.55)");
  glowDisc(ctx, x, y + 12, 11, "#fff3c4", colour);
  roundRect(ctx, x - 10, y, 20, 24, 7, colour.replace(/[\d.]+\)$/, "0.95)"));
  ctx.fillStyle = "rgba(255,246,220,0.9)";
  ctx.fillRect(x - 5, y + 4, 10, 16);
  poly(ctx, [[x - 12, y + 1], [x, y - 8], [x + 12, y + 1]], "#2e3350");
  strokeLine(ctx, x, y + 24, x, y + 32, 2.4, "#e2a63d");
  disc(ctx, x, y + 35, 3, "#e2a63d");
}

function paintGreenhouseCat(ctx, x, baseY, tailUp) {
  const fur = "#3a3f5c";
  ellipse(ctx, x, baseY - 12, 30, 15, fur); // curled body
  disc(ctx, x + 24, baseY - 20, 13, fur); // head
  poly(ctx, [[x + 15, baseY - 29], [x + 18, baseY - 41], [x + 24, baseY - 31]], fur);
  poly(ctx, [[x + 26, baseY - 31], [x + 32, baseY - 41], [x + 34, baseY - 28]], fur);
  poly(ctx, [[x + 17, baseY - 31], [x + 19, baseY - 37], [x + 22, baseY - 31]], "#f2a6c9");
  // closed, contented eyes
  ctx.strokeStyle = "#cfd6f5";
  ctx.lineWidth = 2;
  for (const dx of [19, 29]) {
    ctx.beginPath();
    ctx.arc(x + dx, baseY - 21, 3.4, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  disc(ctx, x + 24, baseY - 15, 2, "#f2a6c9");
  // tail: curled round the body, or lifted in the twin
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  if (tailUp) {
    ctx.moveTo(x - 26, baseY - 14);
    ctx.bezierCurveTo(x - 44, baseY - 30, x - 40, baseY - 58, x - 26, baseY - 64);
  } else {
    ctx.moveTo(x - 26, baseY - 10);
    ctx.bezierCurveTo(x - 42, baseY - 2, x - 20, baseY + 4, x + 6, baseY + 2);
  }
  ctx.stroke();
  disc(ctx, x + 14, baseY - 4, 7, fur); // front paw
}

function paintFountain(ctx, x, baseY, droplets) {
  ellipse(ctx, x, baseY, 62, 15, "#8fa3c8");
  ellipse(ctx, x, baseY - 4, 54, 12, "#79cfe0");
  ctx.fillStyle = "#aebfe0";
  ctx.fillRect(x - 7, baseY - 52, 14, 48);
  ellipse(ctx, x, baseY - 52, 30, 9, "#8fa3c8");
  ellipse(ctx, x, baseY - 55, 24, 7, "#79cfe0");
  disc(ctx, x, baseY - 68, 9, "#aebfe0");
  // falling arcs of water
  ctx.strokeStyle = "rgba(190,235,255,0.85)";
  ctx.lineWidth = 2.6;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + side * 6, baseY - 66);
    ctx.quadraticCurveTo(x + side * 30, baseY - 58, x + side * 34, baseY - 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + side * 22, baseY - 52);
    ctx.quadraticCurveTo(x + side * 46, baseY - 40, x + side * 48, baseY - 8);
    ctx.stroke();
  }
  if (droplets) {
    for (const [dx, dy] of [[-34, -30], [34, -26], [-48, -22], [48, -30], [0, -84]]) {
      disc(ctx, x + dx, baseY + dy, 3.6, "#cdefff");
    }
  }
}

function paintGreenhouse(ctx, alt, rng) {
  paintSky(ctx, "#141c42", "#2c3a6e");
  paintStars(ctx, rng, 90, 300);
  paintMoon(ctx, 506, 66, 27, alt.has("moon-phase") ? 0.85 : 0, "#1c2650");
  // glass dome: great arcs and ribs over the garden
  ctx.strokeStyle = "rgba(190,215,255,0.5)";
  ctx.lineWidth = 3;
  for (const inset of [0, 64, 128]) {
    ctx.beginPath();
    ctx.arc(300, 452, 330 - inset, Math.PI, 0);
    ctx.stroke();
  }
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    strokeLine(ctx, 300 + Math.cos(a) * 330, 452 + Math.sin(a) * 330,
      300 + Math.cos(a) * 196, 452 + Math.sin(a) * 196, 2.4, "rgba(190,215,255,0.4)");
  }
  ctx.fillStyle = "rgba(160,200,255,0.06)";
  ctx.beginPath();
  ctx.arc(300, 452, 330, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  // garden floor and stone path
  poly(ctx, [[0, 378], [600, 378], [600, 450], [0, 450]], "#23402f");
  poly(ctx, [[252, 450], [282, 386], [322, 386], [356, 450]], "#8a8fa8");
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 302 + (i % 2) * 8, 398 + i * 15, 20 - i * 2, 5.5, "#a7abc0");
  }
  speckle(ctx, rng, 90, 0, 384, PANEL_W, 448, 1.6, "rgba(140,220,160,0.35)");
  // back shelf of small pots
  ctx.fillStyle = "#5d4630";
  ctx.fillRect(36, 322, 168, 8);
  ctx.fillRect(44, 330, 8, 34);
  ctx.fillRect(188, 330, 8, 34);
  paintPottedPlant(ctx, 66, 322, 0.72, "#b96a44", "#3e9455", "#f28bb4");
  paintPottedPlant(ctx, 118, 322, 0.8, "#5468c8", "#2e7d46", null);
  paintPottedPlant(ctx, 172, 322, 0.7, "#c23b4e", "#4c9455", "#ffd76e");
  // tall leafy plants flanking the dome
  paintPottedPlant(ctx, 58, 440, 1.5, "#8a5a34", "#2e7d46", null);
  paintPottedPlant(ctx, 548, 440, 1.55, "#7a4a6e", "#357d49", "#f2a6c9");
  // flower bed — the hero blooms change colour in the twin
  paintFlower(ctx, 150, 442, 34, alt.has("flower-colour") ? "#57d9c9" : "#f28bb4", "#ffd76e");
  paintFlower(ctx, 182, 446, 28, "#ffd76e", "#e07b2e");
  paintFlower(ctx, 122, 446, 26, "#c99bf2", "#ffd76e");
  paintFlower(ctx, 452, 444, 32, "#f28bb4", "#ffd76e");
  paintFlower(ctx, 484, 447, 26, "#fdf6e8", "#e2a63d");
  // fountain at the centre of the path
  paintFountain(ctx, 302, 392, !alt.has("fountain-drops"));
  // bench with a cushion — cushion recoloured in the twin
  ctx.fillStyle = "#6e4a2f";
  ctx.fillRect(392, 392, 96, 9);
  ctx.fillRect(392, 366, 96, 8);
  ctx.fillRect(396, 374, 7, 20);
  ctx.fillRect(477, 374, 7, 20);
  ctx.fillRect(398, 401, 8, 26);
  ctx.fillRect(474, 401, 8, 26);
  roundRect(ctx, 406, 380, 68, 13, 6, alt.has("bench-cushion") ? "#2ec4b6" : "#c23b4e");
  paintGreenhouseCat(ctx, 512, 444, alt.has("cat-tail"));
  // watering can by the flower bed — repainted in the twin
  const can = alt.has("watering-can") ? "#e2a63d" : "#3f7d8e";
  roundRect(ctx, 206, 412, 34, 26, 5, can);
  ctx.strokeStyle = can;
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(240, 418);
  ctx.lineTo(262, 404);
  ctx.stroke();
  disc(ctx, 264, 402, 6, can);
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.arc(223, 410, 13, Math.PI, 0);
  ctx.stroke();
  // hanging lanterns from the dome ribs; one changes colour
  paintHangingLantern(ctx, 150, 150, 92, "rgba(255,180,90,0.5)");
  paintHangingLantern(ctx, 300, 108, 108, alt.has("lantern-colour") ? "rgba(110,220,255,0.55)" : "rgba(255,180,90,0.5)");
  paintHangingLantern(ctx, 448, 152, 96, "rgba(255,160,190,0.5)");
  // a hanging fern that vanishes in the twin
  if (!alt.has("hanging-fern")) {
    strokeLine(ctx, 222, 96, 222, 148, 2.2, "rgba(220,225,255,0.55)");
    paintPottedPlant(ctx, 222, 196, 0.85, "#5468c8", "#3e9455", null);
  }
  // an extra pot appears on the path in the twin
  if (alt.has("extra-pot")) paintPottedPlant(ctx, 366, 446, 0.95, "#c23b4e", "#4c9455", "#ffd76e");
  // fireflies — the twin gathers a bright cluster by the bench
  for (let i = 0; i < 22; i++) {
    const fx = range(rng, 24, 576);
    const fy = range(rng, 190, 400);
    glowDisc(ctx, fx, fy, 2.2, "#fff3a6", "rgba(255,240,150,0.4)");
  }
  if (alt.has("firefly-cluster")) {
    for (const [fx, fy] of [[398, 330], [420, 312], [446, 328], [468, 310], [486, 332], [432, 342]]) {
      glowDisc(ctx, fx, fy, 3.2, "#fff3a6", "rgba(255,240,150,0.55)");
    }
  }
}

export const greenhouseScene = {
  id: "greenhouse",
  name: "Night Greenhouse",
  seconds: 130,
  seed: 99031,
  differences: [
    { id: "moon-phase", x: 506, y: 66, r: 38, label: "the moon thinned to a crescent" },
    { id: "lantern-colour", x: 300, y: 122, r: 34, label: "the middle lantern turned icy blue" },
    { id: "hanging-fern", x: 222, y: 170, r: 40, label: "a hanging fern was taken down" },
    { id: "flower-colour", x: 150, y: 402, r: 30, label: "the tall flower changed colour" },
    { id: "fountain-drops", x: 302, y: 330, r: 40, label: "the fountain droplets dried up" },
    { id: "bench-cushion", x: 440, y: 386, r: 36, label: "the bench cushion changed colour" },
    { id: "cat-tail", x: 490, y: 408, r: 40, label: "the cat lifted its tail" },
    { id: "watering-can", x: 232, y: 420, r: 36, label: "the watering can was repainted" },
    { id: "extra-pot", x: 366, y: 416, r: 36, label: "an extra pot appeared by the path" },
    { id: "firefly-cluster", x: 442, y: 326, r: 44, label: "fireflies gathered over the bench" },
  ],
  paint: paintGreenhouse,
};
