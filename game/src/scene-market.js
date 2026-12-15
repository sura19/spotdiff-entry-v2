// scene-market.js — Scene 1: Pasar Pagi, an Indonesian morning market.
// Painted procedurally; the twin panel repaints with seven quiet changes.

import {
  skyGradient, circle, ellipse, triangle, line, curve, label, cloud, birdMark,
  stripedAwning, fruitPile, crate, pottedPlant, sittingCat, fillRect, roundRect,
  strokeRoundRect, isTwinDiff, seededRandom,
} from './draw-helpers.js';

export const marketDiffs = [
  { id: 'price-sign', x: 105, y: 292, r: 34, hint: 'A price changed overnight.' },
  { id: 'market-cat', x: 468, y: 342, r: 38, hint: 'Someone left their crate.' },
  { id: 'bunting-flag', x: 294, y: 82, r: 30, hint: 'Count the flags on the string.' },
  { id: 'scooter-paint', x: 482, y: 458, r: 42, hint: 'A fresh coat of paint?' },
  { id: 'banana-ripeness', x: 464, y: 262, r: 36, hint: 'Not ripe yet, those ones.' },
  { id: 'roof-bird', x: 148, y: 66, r: 30, hint: 'One bird flew off.' },
  { id: 'scale-pan', x: 400, y: 292, r: 34, hint: 'The weighing pan is empty.' },
];

function paintBunting(ctx, side, changed) {
  const flagColors = ['#e4572e', '#f2b134', '#0e7c7b', '#e4572e', '#7fb069', '#f2b134', '#0e7c7b', '#e4572e', '#f2b134', '#7fb069', '#e4572e', '#0e7c7b'];
  curve(ctx, -6, 38, 280, 108, 566, 34, '#5b4636', 3);
  for (let i = 0; i < 12; i++) {
    const t = (i + 0.5) / 12;
    const x = -6 + 572 * t;
    const y = 38 + (108 - 38) * 2 * t * (1 - t) + (34 - 38) * t * t + 26 * t * (1 - t);
    if (i === 6 && isTwinDiff(side, 'bunting-flag', changed)) continue; // the missing flag
    triangle(ctx, x - 15, y, x + 15, y, x, y + 30, flagColors[i]);
  }
}

function paintStall(ctx, x, awningA, awningB, counterColor) {
  fillRect(ctx, x + 8, 238, 9, 150, '#7a4a21');
  fillRect(ctx, x + 168, 238, 9, 150, '#7a4a21');
  roundRect(ctx, x, 332, 186, 66, 6, counterColor);
  fillRect(ctx, x, 332, 186, 12, 'rgba(255,255,255,.35)');
  for (let i = 0; i < 5; i++) line(ctx, x + 18 + i * 38, 350, x + 18 + i * 38, 392, 'rgba(34,48,60,.25)', 3);
  stripedAwning(ctx, x - 8, 202, 202, 34, awningA, awningB, 7);
}

function paintPriceSign(ctx, x, y, text) {
  line(ctx, x - 14, y - 34, x - 14, y - 14, '#5b4636', 3);
  line(ctx, x + 14, y - 34, x + 14, y - 14, '#5b4636', 3);
  roundRect(ctx, x - 30, y - 16, 60, 42, 7, '#fff8ec');
  strokeRoundRect(ctx, x - 30, y - 16, 60, 42, 7, '#22303c', 3);
  label(ctx, text, x, y + 6, 30, '#c0392b');
}

function paintBananas(ctx, x, y, ripe) {
  line(ctx, x, y - 58, x, y - 26, '#5b4636', 4);
  const skin = ripe ? '#f6c945' : '#8fbf4d';
  const shade = ripe ? '#d99a1f' : '#679c34';
  for (let i = -2; i <= 2; i++) {
    curve(ctx, x, y - 28, x + i * 16, y + 6, x + i * 11, y + 34, i % 2 ? shade : skin, 11);
  }
  circle(ctx, x, y - 28, 7, '#7a4a21');
}

function paintScale(ctx, x, y, loaded) {
  line(ctx, x, y - 62, x, y - 18, '#5b4636', 4);
  line(ctx, x - 26, y - 18, x + 26, y - 18, '#5b4636', 4);
  line(ctx, x - 26, y - 18, x - 38, y + 8, '#5b4636', 2.5);
  line(ctx, x - 26, y - 18, x - 14, y + 8, '#5b4636', 2.5);
  ellipse(ctx, x - 26, y + 12, 24, 8, '#9aa5b1');
  if (loaded) {
    circle(ctx, x - 36, y + 2, 9, '#f07f13');
    circle(ctx, x - 18, y + 2, 9, '#f07f13');
    circle(ctx, x - 27, y - 8, 9, '#f79c2e');
  }
  line(ctx, x + 26, y - 18, x + 26, y + 2, '#5b4636', 2.5);
  roundRect(ctx, x + 15, y + 2, 22, 20, 4, '#5b6b7a');
}

function paintScooter(ctx, x, y, bodyColor) {
  circle(ctx, x - 42, y + 26, 19, '#22303c');
  circle(ctx, x - 42, y + 26, 8, '#cfd8dc');
  circle(ctx, x + 46, y + 26, 19, '#22303c');
  circle(ctx, x + 46, y + 26, 8, '#cfd8dc');
  ellipse(ctx, x - 30, y + 8, 34, 17, bodyColor, -0.25); // rear body
  curve(ctx, x - 8, y + 22, x + 22, y + 24, x + 40, y - 16, bodyColor, 15); // leg shield sweep
  roundRect(ctx, x - 52, y - 18, 52, 13, 7, '#3b2f2f'); // seat
  line(ctx, x + 42, y - 14, x + 52, y - 42, '#5b6b7a', 6); // steering column
  line(ctx, x + 38, y - 44, x + 64, y - 46, '#22303c', 6); // handlebar
  circle(ctx, x + 34, y - 56, 8, '#cfd8dc'); // mirror
  line(ctx, x + 40, y - 45, x + 35, y - 52, '#22303c', 3);
  circle(ctx, x + 50, y - 28, 8, '#ffe9a8'); // headlamp
  roundRect(ctx, x + 30, y + 16, 34, 9, 4, '#8a5a2b'); // footboard
}

export function paintMarket(ctx, side, changed) {
  skyGradient(ctx, '#aee3f5', '#ffe9c4', 400);
  circle(ctx, 492, 62, 30, '#ffd93b');
  circle(ctx, 492, 62, 42, 'rgba(255,217,59,.30)');
  cloud(ctx, 84, 96, 0.9);
  cloud(ctx, 392, 74, 0.7);
  birdMark(ctx, 208, 52, 13);
  birdMark(ctx, 248, 78, 10);
  if (!isTwinDiff(side, 'roof-bird', changed)) birdMark(ctx, 148, 66, 14);

  // Rooftops behind the stalls.
  const roofs = [[-10, 196, '#c65d33'], [120, 182, '#a34a28'], [258, 196, '#c65d33'], [392, 180, '#8f4b2f']];
  for (const [x, y, color] of roofs) {
    fillRect(ctx, x + 14, y, 150, 66, '#f3dfba');
    triangle(ctx, x, y + 4, x + 89, y - 42, x + 178, y + 4, color);
    roundRect(ctx, x + 62, y + 22, 34, 40, 4, '#7fb3c8');
    line(ctx, x + 79, y + 22, x + 79, y + 62, '#f3dfba', 4);
  }
  paintBunting(ctx, side, changed);

  // Ground: warm paving stones.
  fillRect(ctx, 0, 398, 560, 122, '#e8c39a');
  const rand = seededRandom(42);
  for (let i = 0; i < 46; i++) {
    ellipse(ctx, rand() * 560, 408 + rand() * 104, 16 + rand() * 22, 6 + rand() * 5, 'rgba(180,130,80,.35)');
  }
  line(ctx, 0, 398, 560, 398, 'rgba(120,80,40,.5)', 4);

  // Two stalls.
  paintStall(ctx, 22, '#e4572e', '#fff3da', '#b5651d');
  paintStall(ctx, 222, '#0e7c7b', '#fff3da', '#8a5a2b');
  fruitPile(ctx, 72, 322, '#f07f13');
  fruitPile(ctx, 152, 322, '#f6c945');
  fruitPile(ctx, 272, 322, '#d63c2f', '#2e8b57');
  fruitPile(ctx, 356, 322, '#a8d94e');
  paintPriceSign(ctx, 105, 292, isTwinDiff(side, 'price-sign', changed) ? '17' : '12');
  paintPriceSign(ctx, 314, 292, '8');
  paintScale(ctx, 426, 292, !isTwinDiff(side, 'scale-pan', changed));

  // Banana hook, crates and the market cat.
  paintBananas(ctx, 464, 262, !isTwinDiff(side, 'banana-ripeness', changed));
  crate(ctx, 424, 386, 92, 46);
  crate(ctx, 436, 344, 68, 42, '#c08a4a');
  if (!isTwinDiff(side, 'market-cat', changed)) sittingCat(ctx, 468, 330, 1.25);
  else fruitPile(ctx, 470, 338, '#7fb069');

  // Foreground clutter both panels share.
  crate(ctx, 26, 446, 84, 52);
  fruitPile(ctx, 68, 440, '#e4572e');
  crate(ctx, 128, 458, 70, 42, '#c08a4a');
  ellipse(ctx, 240, 478, 40, 18, '#c65d33');
  ellipse(ctx, 240, 468, 42, 13, '#a34a28');
  fruitPile(ctx, 240, 462, '#f6c945');
  pottedPlant(ctx, 330, 462, 1.15);
  pottedPlant(ctx, 386, 474, 0.85, '#3f9e63', '#0e7c7b');
  paintScooter(ctx, 482, 446, isTwinDiff(side, 'scooter-paint', changed) ? '#e4572e' : '#0e7c7b');
}
