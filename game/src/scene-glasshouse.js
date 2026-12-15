// scene-glasshouse.js — Scene 2: The Glasshouse, a plant hunter's greenhouse.
// Eight differences hide among the leaves: fair, but you must look twice.

import {
  skyGradient, circle, ellipse, triangle, line, curve, label, cloud,
  fillRect, roundRect, strokeRoundRect, pottedPlant, isTwinDiff, seededRandom,
} from './draw-helpers.js';

export const glasshouseDiffs = [
  { id: 'butterfly-wings', x: 398, y: 116, r: 34, hint: 'Something with wings changed colour.' },
  { id: 'hanging-planter', x: 280, y: 128, r: 38, hint: 'One planter was taken down.' },
  { id: 'watering-can', x: 116, y: 452, r: 40, hint: 'The watering can got painted.' },
  { id: 'cactus-flower', x: 472, y: 286, r: 32, hint: 'The cactus stopped blooming.' },
  { id: 'plant-label', x: 204, y: 362, r: 32, hint: 'A label number is wrong.' },
  { id: 'orchid-blooms', x: 356, y: 246, r: 36, hint: 'The orchid blushed pink.' },
  { id: 'garden-snail', x: 302, y: 450, r: 32, hint: 'A slow visitor moved on.' },
  { id: 'beam-nest', x: 92, y: 152, r: 34, hint: 'No nest on that beam now.' },
];

function paintGlassPanes(ctx) {
  skyGradient(ctx, '#cdeffd', '#eafbe7', 520);
  circle(ctx, 486, 66, 28, '#ffd93b');
  cloud(ctx, 120, 70, 0.8, 'rgba(255,255,255,.85)');
  cloud(ctx, 340, 52, 0.6, 'rgba(255,255,255,.8)');
  // Arched glass roof: vertical mullions and two arch bands.
  for (let x = 40; x <= 520; x += 80) line(ctx, x, 26, x, 400, 'rgba(46,110,90,.45)', 5);
  for (const y of [96, 196, 296, 396]) line(ctx, 0, y, 560, y, 'rgba(46,110,90,.4)', 5);
  ctx.strokeStyle = 'rgba(46,110,90,.55)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(280, 210, 272, Math.PI, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(280, 210, 196, Math.PI, 0);
  ctx.stroke();
  // Distant garden blobs seen through the glass.
  const rand = seededRandom(7);
  for (let i = 0; i < 26; i++) {
    circle(ctx, rand() * 560, 250 + rand() * 150, 16 + rand() * 26, 'rgba(90,170,110,.28)');
  }
}

function paintHangingPlanter(ctx, x, y, leaf) {
  line(ctx, x - 26, y - 66, x, y - 6, '#5b4636', 3);
  line(ctx, x + 26, y - 66, x, y - 6, '#5b4636', 3);
  line(ctx, x, y - 84, x, y - 6, '#5b4636', 3);
  ellipse(ctx, x, y + 8, 34, 17, '#c65d33');
  fillRect(ctx, x - 36, y - 8, 72, 10, '#a34a28');
  for (const [dx, len] of [[-28, 44], [-14, 62], [0, 52], [15, 66], [29, 42]]) {
    curve(ctx, x + dx, y + 12, x + dx * 1.25, y + len * 0.6, x + dx * 1.1, y + len, leaf, 5);
    ellipse(ctx, x + dx * 1.12, y + len, 7, 11, leaf, dx * 0.02);
    ellipse(ctx, x + dx * 1.2, y + len * 0.55, 6, 10, '#3f9e63', -dx * 0.02);
  }
}

function paintBench(ctx, x, y, w) {
  fillRect(ctx, x, y, w, 12, '#8a5a2b');
  fillRect(ctx, x + 10, y + 12, 10, 44, '#6f4520');
  fillRect(ctx, x + w - 20, y + 12, 10, 44, '#6f4520');
  for (let i = 0; i < w / 26; i++) line(ctx, x + 8 + i * 26, y + 2, x + 8 + i * 26, y + 10, 'rgba(60,35,10,.4)', 3);
}

function paintCactus(ctx, x, y, flower) {
  roundRect(ctx, x - 17, y - 78, 34, 84, 17, '#2e8b57');
  roundRect(ctx, x - 44, y - 52, 20, 44, 10, '#359e63');
  roundRect(ctx, x + 24, y - 62, 20, 52, 10, '#359e63');
  fillRect(ctx, x - 44, y - 16, 26, 14, '#359e63');
  fillRect(ctx, x + 18, y - 18, 26, 14, '#359e63');
  for (const dx of [-8, 0, 8]) line(ctx, x + dx, y - 70, x + dx, y - 6, 'rgba(20,90,50,.5)', 3);
  if (flower) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ellipse(ctx, x + Math.cos(a) * 11, y - 88 + Math.sin(a) * 8, 9, 6, '#ef6aa5', a);
    }
    circle(ctx, x, y - 88, 6, '#ffd93b');
  }
  triangle(ctx, x - 30, y + 4, x + 30, y + 4, x + 21, y + 40, '#0e7c7b');
  triangle(ctx, x - 30, y + 4, x - 21, y + 40, x + 21, y + 40, '#0e7c7b');
  fillRect(ctx, x - 33, y - 4, 66, 10, '#0a5e5d');
}

function paintOrchid(ctx, x, y, bloom) {
  curve(ctx, x, y, x + 6, y - 52, x + 30, y - 78, '#2e8b57', 5);
  ellipse(ctx, x - 18, y - 8, 20, 8, '#2e8b57', -0.4);
  ellipse(ctx, x + 16, y - 6, 20, 8, '#359e63', 0.4);
  for (const [dx, dy] of [[30, -82], [48, -68], [14, -64], [38, -46]]) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ellipse(ctx, x + dx + Math.cos(a) * 8, y + dy + Math.sin(a) * 7, 8, 5.5, bloom, a);
    }
    circle(ctx, x + dx, y + dy, 4, '#f2b134');
  }
  triangle(ctx, x - 24, y + 2, x + 24, y + 2, x + 16, y + 34, '#7a4a8c');
  triangle(ctx, x - 24, y + 2, x - 16, y + 34, x + 16, y + 34, '#7a4a8c');
  fillRect(ctx, x - 27, y - 5, 54, 9, '#633a73');
}

function paintWateringCan(ctx, x, y, color) {
  roundRect(ctx, x - 34, y - 26, 68, 52, 12, color);
  curve(ctx, x - 30, y - 18, x - 62, y - 30, x - 72, y - 52, color, 13); // spout
  ellipse(ctx, x - 74, y - 54, 13, 8, color, -0.7); // rose head
  curve(ctx, x + 32, y - 20, x + 58, y - 6, x + 34, y + 18, color, 9); // handle
  curve(ctx, x - 18, y - 26, x, y - 48, x + 20, y - 26, color, 8); // top handle
  circle(ctx, x, y, 13, 'rgba(255,255,255,.35)');
  label(ctx, 'H2O', x, y + 1, 13, '#ffffff');
}

function paintButterfly(ctx, x, y, wing) {
  ellipse(ctx, x - 17, y - 10, 17, 11, wing, -0.6);
  ellipse(ctx, x + 17, y - 10, 17, 11, wing, 0.6);
  ellipse(ctx, x - 13, y + 9, 13, 9, wing, 0.5);
  ellipse(ctx, x + 13, y + 9, 13, 9, wing, -0.5);
  circle(ctx, x - 18, y - 12, 4.5, '#ffffff');
  circle(ctx, x + 18, y - 12, 4.5, '#ffffff');
  ellipse(ctx, x, y, 5, 17, '#22303c');
  curve(ctx, x - 3, y - 15, x - 12, y - 28, x - 18, y - 30, '#22303c', 2.5);
  curve(ctx, x + 3, y - 15, x + 12, y - 28, x + 18, y - 30, '#22303c', 2.5);
}

function paintSnail(ctx, x, y) {
  ellipse(ctx, x + 8, y + 8, 24, 9, '#a8d94e');
  circle(ctx, x - 8, y - 4, 17, '#e4572e');
  circle(ctx, x - 8, y - 4, 11, '#f2b134');
  circle(ctx, x - 8, y - 4, 5.5, '#c65d33');
  line(ctx, x + 26, y + 2, x + 34, y - 14, '#a8d94e', 4);
  line(ctx, x + 20, y + 1, x + 24, y - 16, '#a8d94e', 4);
  circle(ctx, x + 35, y - 16, 4, '#22303c');
  circle(ctx, x + 24, y - 18, 4, '#22303c');
}

function paintNest(ctx, x, y) {
  curve(ctx, x - 52, y + 22, x, y + 10, x + 54, y + 18, '#6f4520', 8);
  ellipse(ctx, x, y, 30, 13, '#8a5a2b');
  ellipse(ctx, x, y - 5, 24, 10, '#a97a45');
  ellipse(ctx, x - 9, y - 10, 8, 10, '#bfe3f0');
  ellipse(ctx, x + 8, y - 10, 8, 10, '#bfe3f0');
  for (const dx of [-22, -8, 6, 20]) line(ctx, x + dx, y + 4, x + dx + 8, y + 12, '#6f4520', 3);
}

export function paintGlasshouse(ctx, side, changed) {
  paintGlassPanes(ctx);
  fillRect(ctx, 0, 452, 560, 68, '#d9c39a');
  for (let x = 0; x < 560; x += 70) line(ctx, x, 452, x - 24, 520, 'rgba(150,115,70,.5)', 4);
  line(ctx, 0, 452, 560, 452, 'rgba(120,90,50,.6)', 4);

  // Hanging planters; the middle one vanishes in the twin.
  paintHangingPlanter(ctx, 168, 158, '#2e8b57');
  if (!isTwinDiff(side, 'hanging-planter', changed)) paintHangingPlanter(ctx, 280, 128, '#3f9e63');
  paintHangingPlanter(ctx, 448, 158, '#2e8b57');
  if (!isTwinDiff(side, 'beam-nest', changed)) paintNest(ctx, 92, 152);
  paintButterfly(ctx, 398, 116, isTwinDiff(side, 'butterfly-wings', changed) ? '#f07f13' : '#8e6cc8');

  // Back bench of small pots.
  paintBench(ctx, 36, 356, 488);
  const backPots = [
    [76, '#c65d33', '#2e8b57'], [140, '#0e7c7b', '#3f9e63'], [204, '#e4572e', '#2e8b57'],
    [268, '#f2b134', '#359e63'], [428, '#c65d33', '#2e8b57'], [492, '#7a4a8c', '#3f9e63'],
  ];
  for (const [x, pot, leaf] of backPots) pottedPlant(ctx, x, 330, 0.95, leaf, pot);
  paintOrchid(ctx, 356, 322, isTwinDiff(side, 'orchid-blooms', changed) ? '#ef6aa5' : '#ffffff');

  // Numbered plant label in front of the third pot.
  line(ctx, 204, 356, 204, 330, '#5b4636', 4);
  roundRect(ctx, 182, 344, 44, 34, 6, '#fff8ec');
  strokeRoundRect(ctx, 182, 344, 44, 34, 6, '#22303c', 3);
  label(ctx, isTwinDiff(side, 'plant-label', changed) ? '3' : '7', 204, 362, 26, '#0e7c7b');

  // Front row: big monstera, cactus, tools and the snail's pot.
  pottedPlant(ctx, 196, 452, 1.7, '#1f7a4d', '#c65d33');
  paintCactus(ctx, 472, 374, !isTwinDiff(side, 'cactus-flower', changed));
  pottedPlant(ctx, 302, 466, 1.25, '#359e63', '#b5651d');
  if (!isTwinDiff(side, 'garden-snail', changed)) paintSnail(ctx, 302, 442);
  paintWateringCan(ctx, 116, 452, isTwinDiff(side, 'watering-can', changed) ? '#f2b134' : '#0e7c7b');

  // Seed packets and a trowel on the floor for clutter.
  for (const [x, color, text] of [[392, '#e4572e', 'S'], [424, '#0e7c7b', 'M']]) {
    roundRect(ctx, x, 470, 26, 36, 4, color);
    label(ctx, text, x + 13, 488, 18, '#ffffff');
  }
  line(ctx, 500, 486, 532, 466, '#8a5a2b', 7);
  triangle(ctx, 532, 466, 548, 452, 540, 478, '#9aa5b1');
}
