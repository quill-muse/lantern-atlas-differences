// The clockwork workshop: a lamplit interior of gears, shelves, a workbench
// and a small tin robot. Same contract as the other scene files — `alt`
// holds the difference ids switched on for the altered twin.

import {
  PANEL_W, disc, ellipse, roundRect, poly, strokeLine, glowDisc,
  paintStars, paintMoon, speckle,
} from "./paint-kit.js";
import { range, pick } from "./random.js";

/** A toothed brass gear with spokes and a hub. */
function paintGear(ctx, x, y, r, teeth, colour, angle = 0) {
  ctx.fillStyle = colour;
  for (let i = 0; i < teeth; i++) {
    const a = angle + (i / teeth) * Math.PI * 2;
    ctx.save();
    ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.rotate(a);
    ctx.fillRect(-r * 0.16, -r * 0.14, r * 0.34, r * 0.28);
    ctx.restore();
  }
  disc(ctx, x, y, r, colour);
  disc(ctx, x, y, r * 0.78, "rgba(0,0,0,0.16)");
  disc(ctx, x, y, r * 0.7, colour);
  for (let i = 0; i < 4; i++) {
    const a = angle + (i / 4) * Math.PI * 2 + 0.4;
    disc(ctx, x + Math.cos(a) * r * 0.44, y + Math.sin(a) * r * 0.44, r * 0.17, "rgba(40,30,50,0.55)");
  }
  disc(ctx, x, y, r * 0.2, "#5d4630");
  disc(ctx, x, y, r * 0.09, "#ffd98a");
}

/** A row of book spines; `gapAt` leaves one slot empty. */
function paintBooks(ctx, x, baseY, count, gapAt, rng) {
  let bx = x;
  for (let i = 0; i < count; i++) {
    const w = range(rng, 13, 19);
    const h = range(rng, 44, 60);
    const colour = pick(rng, ["#c23b4e", "#5468c8", "#3e9455", "#e2a63d", "#7a4fd0", "#2e7d9e"]);
    if (i !== gapAt) {
      roundRect(ctx, bx, baseY - h, w, h, 2, colour);
      ctx.fillStyle = "rgba(255,240,200,0.8)";
      ctx.fillRect(bx + 2, baseY - h + 7, w - 4, 3);
      ctx.fillRect(bx + 2, baseY - 12, w - 4, 3);
    }
    bx += w + 3;
  }
  return bx;
}

/** A glass jar with coloured contents and a cork. */
function paintJarShelf(ctx, x, baseY, s, contents) {
  roundRect(ctx, x - 13 * s, baseY - 40 * s, 26 * s, 40 * s, 6 * s, "rgba(205,230,245,0.5)");
  roundRect(ctx, x - 10 * s, baseY - 26 * s, 20 * s, 23 * s, 5 * s, contents);
  ctx.fillStyle = "#c9a06a";
  ctx.fillRect(x - 8 * s, baseY - 47 * s, 16 * s, 9 * s);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.fillRect(x - 9 * s, baseY - 37 * s, 4 * s, 30 * s);
}

/** The tin robot standing on the workbench; its eyes change colour. */
function paintRobot(ctx, x, baseY, eyeColour) {
  // legs and feet
  ctx.fillStyle = "#7d8aa8";
  ctx.fillRect(x - 16, baseY - 26, 11, 24);
  ctx.fillRect(x + 6, baseY - 26, 11, 24);
  roundRect(ctx, x - 20, baseY - 6, 18, 7, 3, "#54618f");
  roundRect(ctx, x + 3, baseY - 6, 18, 7, 3, "#54618f");
  // arms, one raised in a wave
  ctx.strokeStyle = "#7d8aa8";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 26, baseY - 84);
  ctx.quadraticCurveTo(x - 42, baseY - 66, x - 40, baseY - 44);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 26, baseY - 84);
  ctx.quadraticCurveTo(x + 46, baseY - 96, x + 48, baseY - 118);
  ctx.stroke();
  disc(ctx, x - 40, baseY - 42, 7, "#aebfe0");
  disc(ctx, x + 48, baseY - 120, 7, "#aebfe0");
  // body with a gauge and buttons
  roundRect(ctx, x - 28, baseY - 96, 56, 72, 10, "#aebfe0");
  roundRect(ctx, x - 28, baseY - 96, 56, 14, 7, "#8fa3c8");
  disc(ctx, x, baseY - 62, 14, "#fdf6e8");
  ctx.strokeStyle = "#54618f";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(x, baseY - 62, 14, 0, Math.PI * 2);
  ctx.stroke();
  strokeLine(ctx, x, baseY - 62, x + 8, baseY - 70, 3, "#c23b4e");
  disc(ctx, x, baseY - 62, 2.6, "#33240a");
  disc(ctx, x - 14, baseY - 38, 5, "#c23b4e");
  disc(ctx, x, baseY - 38, 5, "#e2a63d");
  disc(ctx, x + 14, baseY - 38, 5, "#3e9455");
  // wind-up key in its side
  strokeLine(ctx, x - 28, baseY - 70, x - 40, baseY - 70, 5, "#c9a06a");
  ellipse(ctx, x - 46, baseY - 76, 6, 9, "#e2a63d");
  ellipse(ctx, x - 46, baseY - 64, 6, 9, "#e2a63d");
  // head with antenna
  strokeLine(ctx, x, baseY - 140, x, baseY - 156, 4, "#7d8aa8");
  glowDisc(ctx, x, baseY - 162, 6, "#ffe6ae", "rgba(255,205,110,0.5)");
  roundRect(ctx, x - 26, baseY - 142, 52, 46, 12, "#c3d2ec");
  roundRect(ctx, x - 32, baseY - 128, 8, 18, 4, "#7d8aa8");
  roundRect(ctx, x + 24, baseY - 128, 8, 18, 4, "#7d8aa8");
  glowDisc(ctx, x - 12, baseY - 122, 6.5, eyeColour, "rgba(255,255,255,0.25)");
  glowDisc(ctx, x + 12, baseY - 122, 6.5, eyeColour, "rgba(255,255,255,0.25)");
  ctx.strokeStyle = "#54618f";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, baseY - 110, 10, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  disc(ctx, x - 19, baseY - 110, 4.4, "rgba(242,139,180,0.75)");
  disc(ctx, x + 19, baseY - 110, 4.4, "rgba(242,139,180,0.75)");
}

/** A sleeping cat on the rug, tail curled or lifted. */
function paintWorkshopCat(ctx, x, baseY, tailUp) {
  const fur = "#e08a3d";
  ellipse(ctx, x, baseY - 11, 32, 15, fur);
  ctx.strokeStyle = "rgba(150,85,30,0.8)";
  ctx.lineWidth = 3.4;
  for (const dx of [-16, -4, 8]) {
    ctx.beginPath();
    ctx.arc(x + dx, baseY - 12, 9, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  disc(ctx, x + 26, baseY - 18, 13, fur);
  poly(ctx, [[x + 17, baseY - 27], [x + 20, baseY - 39], [x + 26, baseY - 29]], fur);
  poly(ctx, [[x + 28, baseY - 29], [x + 34, baseY - 39], [x + 36, baseY - 26]], fur);
  ctx.strokeStyle = "#7a4a1e";
  ctx.lineWidth = 2;
  for (const dx of [21, 31]) {
    ctx.beginPath();
    ctx.arc(x + dx, baseY - 19, 3.4, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  disc(ctx, x + 26, baseY - 13, 2, "#c94f7d");
  ctx.strokeStyle = fur;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  if (tailUp) {
    ctx.moveTo(x - 28, baseY - 12);
    ctx.bezierCurveTo(x - 46, baseY - 28, x - 42, baseY - 56, x - 28, baseY - 62);
  } else {
    ctx.moveTo(x - 28, baseY - 9);
    ctx.bezierCurveTo(x - 44, baseY - 1, x - 20, baseY + 5, x + 8, baseY + 3);
  }
  ctx.stroke();
  disc(ctx, x + 16, baseY - 3, 7, fur);
}

function paintWorkshop(ctx, alt, rng) {
  // plank wall and floor
  const wall = ctx.createLinearGradient(0, 0, 0, 450);
  wall.addColorStop(0, "#4a3a5e");
  wall.addColorStop(0.72, "#5e4a6e");
  wall.addColorStop(0.73, "#7a5a3e");
  wall.addColorStop(1, "#8a6a48");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, PANEL_W, 450);
  ctx.strokeStyle = "rgba(0,0,0,0.16)";
  ctx.lineWidth = 2;
  for (let y = 44; y < 326; y += 44) strokeLine(ctx, 0, y, PANEL_W, y, 2, "rgba(0,0,0,0.14)");
  for (let x = 30; x < PANEL_W; x += 74) strokeLine(ctx, x, 330, x - 26, 450, 2.4, "rgba(70,45,25,0.4)");
  speckle(ctx, rng, 70, 0, 0, PANEL_W, 326, 1.4, "rgba(255,230,190,0.10)");
  // round window with the night outside
  disc(ctx, 96, 92, 56, "#1a2350");
  ctx.save();
  ctx.beginPath();
  ctx.arc(96, 92, 56, 0, Math.PI * 2);
  ctx.clip();
  paintStars(ctx, rng, 26, 150);
  paintMoon(ctx, 122, 66, 17, 0.25, "#1a2350");
  poly(ctx, [[30, 148], [80, 108], [130, 132], [168, 112], [168, 152], [30, 152]], "#232c5c");
  ctx.restore();
  ctx.strokeStyle = "#c9a06a";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(96, 92, 56, 0, Math.PI * 2);
  ctx.stroke();
  strokeLine(ctx, 96, 38, 96, 146, 5, "#c9a06a");
  strokeLine(ctx, 42, 92, 150, 92, 5, "#c9a06a");
  // gear wall — the big gear is repainted in the twin
  paintGear(ctx, 252, 88, 40, 12, alt.has("gear-colour") ? "#57b8c9" : "#e2a63d", 0.3);
  paintGear(ctx, 322, 128, 27, 10, "#c97b4a", 0.9);
  paintGear(ctx, 214, 150, 21, 9, "#a8b8d8", 0.1);
  paintGear(ctx, 300, 52, 17, 8, "#c23b4e", 0.6);
  // wall clock — its hands jump in the twin
  disc(ctx, 452, 80, 34, "#fdf6e8");
  ctx.strokeStyle = "#7a4d12";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(452, 80, 34, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 452 + Math.sin(a) * 27, 80 - Math.cos(a) * 27, i % 3 === 0 ? 2.6 : 1.6, "#7a4d12");
  }
  const hourA = alt.has("workshop-clock") ? 5.2 : 0.9;
  const minA = alt.has("workshop-clock") ? 1.4 : 4.4;
  strokeLine(ctx, 452, 80, 452 + Math.sin(hourA) * 17, 80 - Math.cos(hourA) * 17, 5, "#33240a");
  strokeLine(ctx, 452, 80, 452 + Math.sin(minA) * 25, 80 - Math.cos(minA) * 25, 3.6, "#33240a");
  disc(ctx, 452, 80, 3.4, "#c23b4e");
  // blueprint pinned beside the clock: rocket, or a star in the twin
  ctx.save();
  ctx.translate(540, 96);
  ctx.rotate(0.05);
  roundRect(ctx, -42, -52, 84, 104, 3, "#2e5a8e");
  ctx.strokeStyle = "rgba(205,230,255,0.35)";
  ctx.lineWidth = 1.2;
  for (let gx = -42; gx <= 42; gx += 14) strokeLine(ctx, gx, -52, gx, 52, 1, "rgba(205,230,255,0.3)");
  for (let gy = -52; gy <= 52; gy += 14) strokeLine(ctx, -42, gy, 42, gy, 1, "rgba(205,230,255,0.3)");
  ctx.strokeStyle = "#eaf6ff";
  ctx.lineWidth = 3;
  if (alt.has("blueprint")) {
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) {
      const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? 30 : 13;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r - 4;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    disc(ctx, 0, -4, 5, "#eaf6ff");
  } else {
    ctx.beginPath();
    ctx.moveTo(0, -38);
    ctx.quadraticCurveTo(16, -16, 13, 14);
    ctx.lineTo(-13, 14);
    ctx.quadraticCurveTo(-16, -16, 0, -38);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -12, 7, 0, Math.PI * 2);
    ctx.stroke();
    poly(ctx, [[-13, 4], [-26, 26], [-12, 22]], "rgba(234,246,255,0.85)");
    poly(ctx, [[13, 4], [26, 26], [12, 22]], "rgba(234,246,255,0.85)");
    ctx.beginPath();
    ctx.moveTo(-7, 18);
    ctx.quadraticCurveTo(0, 40, 7, 18);
    ctx.stroke();
  }
  disc(ctx, -36, -46, 4, "#e2a63d");
  disc(ctx, 36, -46, 4, "#e2a63d");
  ctx.restore();
  // shelves: books (one missing in the twin) and jars (one refilled)
  ctx.fillStyle = "#6e4a2f";
  ctx.fillRect(28, 238, 252, 9);
  ctx.fillRect(36, 247, 8, 26);
  ctx.fillRect(264, 247, 8, 26);
  paintBooks(ctx, 40, 238, 8, alt.has("missing-book") ? 4 : -1, rng);
  paintJarShelf(ctx, 196, 238, 1, "#e86aa8");
  paintJarShelf(ctx, 232, 238, 0.85, alt.has("jar-contents") ? "#57d9c9" : "#f2b63d");
  paintJarShelf(ctx, 262, 238, 0.7, "#9b6dd6");
  // second shelf with tools and a plant
  ctx.fillRect(392, 196, 180, 9);
  ctx.fillRect(400, 205, 8, 24);
  ctx.fillRect(556, 205, 8, 24);
  // wrench, hammer, screwdriver silhouettes
  ctx.strokeStyle = "#aebfe0";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(424, 188);
  ctx.lineTo(448, 158);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(454, 152, 9, Math.PI * 0.7, Math.PI * 2.15);
  ctx.stroke();
  strokeLine(ctx, 486, 190, 502, 160, 6, "#c9a06a");
  roundRect(ctx, 488, 146, 30, 14, 4, "#7d8aa8");
  strokeLine(ctx, 534, 190, 544, 164, 5, "#c23b4e");
  strokeLine(ctx, 544, 164, 550, 148, 4, "#aebfe0");
  // workbench across the middle
  ctx.fillStyle = "#8a5a34";
  ctx.fillRect(120, 330, 380, 16);
  ctx.fillStyle = "#6e4a2f";
  ctx.fillRect(136, 346, 14, 74);
  ctx.fillRect(470, 346, 14, 74);
  ctx.fillRect(136, 392, 348, 10);
  ctx.fillStyle = "rgba(255,220,170,0.18)";
  ctx.fillRect(120, 330, 380, 5);
  // desk lamp — shade recoloured in the twin
  ellipse(ctx, 176, 330, 26, 7, "#2e3350");
  ctx.strokeStyle = "#2e3350";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(176, 328);
  ctx.quadraticCurveTo(168, 268, 206, 240);
  ctx.stroke();
  const shade = alt.has("lamp-shade") ? "#c23b4e" : "#2e8e7d";
  poly(ctx, [[192, 222], [238, 252], [206, 268], [182, 240]], shade);
  glowDisc(ctx, 222, 262, 12, "#ffe6ae", "rgba(255,205,110,0.55)");
  poly(ctx, [[206, 268], [238, 252], [330, 332], [220, 332]], "rgba(255,220,150,0.14)");
  // the robot, a mug that appears in the twin, scattered cogs and plans
  paintRobot(ctx, 330, 330, alt.has("robot-eyes") ? "#57d9c9" : "#ffd76e");
  if (alt.has("extra-mug")) {
    roundRect(ctx, 420, 302, 26, 28, 4, "#e86aa8");
    ctx.strokeStyle = "#e86aa8";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(450, 316, 9, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 2.6;
    for (const dx of [428, 438]) {
      ctx.beginPath();
      ctx.moveTo(dx, 296);
      ctx.quadraticCurveTo(dx - 4, 286, dx, 276);
      ctx.stroke();
    }
  }
  paintGear(ctx, 252, 318, 15, 9, "#c97b4a", 0.4);
  paintGear(ctx, 462, 320, 12, 8, "#a8b8d8", 1.1);
  ctx.save();
  ctx.translate(398, 322);
  ctx.rotate(-0.08);
  roundRect(ctx, -30, -8, 60, 16, 2, "#fdf6e8");
  ctx.strokeStyle = "rgba(84,97,143,0.8)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(-14, 0, 6, 0, Math.PI * 2);
  ctx.stroke();
  strokeLine(ctx, 0, -4, 24, -4, 1.6, "rgba(84,97,143,0.8)");
  strokeLine(ctx, 0, 2, 18, 2, 1.6, "rgba(84,97,143,0.8)");
  ctx.restore();
  // stool, crates, rug and the cat
  ellipse(ctx, 300, 436, 190, 17, "#7a3a5e");
  ellipse(ctx, 300, 436, 150, 12, "#8e4a6e");
  ellipse(ctx, 300, 436, 104, 8, "#a63a5e");
  roundRect(ctx, 36, 372, 62, 52, 4, "#a8763e");
  ctx.strokeStyle = "rgba(90,60,35,0.7)";
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 372, 62, 52);
  strokeLine(ctx, 36, 372, 98, 424, 3, "rgba(90,60,35,0.55)");
  strokeLine(ctx, 98, 372, 36, 424, 3, "rgba(90,60,35,0.55)");
  roundRect(ctx, 52, 332, 46, 42, 4, "#c0914f");
  ctx.strokeRect(52, 332, 46, 42);
  disc(ctx, 75, 353, 11, "#e2a63d");
  disc(ctx, 75, 353, 5, "#7a4d12");
  // stool
  ellipse(ctx, 520, 386, 30, 9, "#a8763e");
  strokeLine(ctx, 502, 392, 494, 432, 6, "#6e4a2f");
  strokeLine(ctx, 538, 392, 546, 432, 6, "#6e4a2f");
  strokeLine(ctx, 520, 394, 520, 430, 6, "#6e4a2f");
  paintWorkshopCat(ctx, 178, 438, alt.has("workshop-cat-tail"));
}

export const workshopScene = {
  id: "workshop",
  name: "Clockwork Workshop",
  seconds: 140,
  seed: 31415,
  differences: [
    { id: "gear-colour", x: 252, y: 88, r: 48, label: "the big wall gear turned blue" },
    { id: "workshop-clock", x: 452, y: 80, r: 42, label: "the wall clock jumped hours" },
    { id: "blueprint", x: 540, y: 92, r: 44, label: "the blueprint now shows a star" },
    { id: "missing-book", x: 112, y: 208, r: 36, label: "a book left the shelf" },
    { id: "jar-contents", x: 232, y: 212, r: 32, label: "a jar was refilled with something green" },
    { id: "lamp-shade", x: 210, y: 244, r: 38, label: "the desk lamp shade turned red" },
    { id: "robot-eyes", x: 330, y: 208, r: 40, label: "the robot's eyes changed colour" },
    { id: "extra-mug", x: 434, y: 300, r: 34, label: "a steaming mug appeared on the bench" },
    { id: "workshop-cat-tail", x: 146, y: 406, r: 42, label: "the cat lifted its tail" },
  ],
  paint: paintWorkshop,
};
