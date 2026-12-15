// scene-warung.js — Scene 5: Warung Kopi, a late-night coffee stall.
// Twelve quiet changes hide among the lamps, jars and steam.

import {
  skyGradient, circle, ellipse, triangle, line, curve, label, fillRect,
  roundRect, strokeRoundRect, isTwinDiff, seededRandom, sittingCat, pottedPlant,
} from './draw-helpers.js';

export const warungDiffs = [
  { id: 'string-bulb', x: 280, y: 62, r: 30, name: 'String bulb', hint: 'One bulb on the string went out.' },
  { id: 'lamp-shade-warung', x: 118, y: 132, r: 34, name: 'Lamp shade', hint: 'A lamp got a new shade.' },
  { id: 'menu-price', x: 452, y: 160, r: 36, name: 'Menu price', hint: 'Kopi got more expensive overnight.' },
  { id: 'warung-clock', x: 284, y: 160, r: 34, name: 'Wall clock', hint: 'What time does the warung think it is?' },
  { id: 'shelf-jar', x: 96, y: 242, r: 32, name: 'Bean jar', hint: 'A jar of beans was emptied.' },
  { id: 'radio-dial', x: 404, y: 254, r: 32, name: 'Radio dial', hint: 'Someone retuned the radio.' },
  { id: 'kettle-steam', x: 332, y: 314, r: 34, name: 'Kettle steam', hint: 'The kettle stopped singing.' },
  { id: 'cup-count', x: 176, y: 374, r: 36, name: 'Cup count', hint: 'Count the cups on the counter.' },
  { id: 'cookie-jar', x: 84, y: 374, r: 34, name: 'Cookie jar', hint: 'Someone raided the cookies.' },
  { id: 'stool-seat', x: 252, y: 456, r: 34, name: 'Stool seat', hint: 'A stool was repainted.' },
  { id: 'warung-cat', x: 468, y: 440, r: 38, name: 'Warung cat', hint: 'The regular left his bench.' },
  { id: 'plant-flower', x: 508, y: 322, r: 30, name: 'Plant flower', hint: 'The plant lost its flower.' },
];

function paintStringLights(ctx, side, changed) {
  curve(ctx, -6, 26, 280, 96, 566, 22, '#1d2b33', 3);
  const colors = ['#ffd93b', '#ff8fa3', '#7fd8c9', '#ffb35c'];
  for (let i = 0; i < 11; i++) {
    const t = (i + 0.5) / 11;
    const x = -6 + 572 * t;
    const y = 26 + 70 * 2 * t * (1 - t) + (22 - 26) * t * t + 18 * t * (1 - t);
    line(ctx, x, y, x, y + 10, '#1d2b33', 3);
    if (i === 5 && isTwinDiff(side, 'string-bulb', changed)) {
      circle(ctx, x, y + 17, 7, '#3d4a52');
      continue;
    }
    circle(ctx, x, y + 17, 13, 'rgba(255,217,59,.28)');
    circle(ctx, x, y + 17, 7.5, colors[i % colors.length]);
    circle(ctx, x - 2, y + 14, 2.4, 'rgba(255,255,255,.8)');
  }
}

function paintHangingLamp(ctx, x, shadeColor) {
  line(ctx, x, 0, x, 104, '#1d2b33', 4);
  triangle(ctx, x - 34, 140, x + 34, 140, x, 100, shadeColor);
  fillRect(ctx, x - 34, 136, 68, 8, shadeColor);
  circle(ctx, x, 150, 26, 'rgba(255,217,59,.30)');
  circle(ctx, x, 148, 10, '#ffd93b');
  circle(ctx, x - 3, 144, 3, '#fff6d8');
}

function paintMenuBoard(ctx, side, changed) {
  roundRect(ctx, 396, 104, 116, 118, 8, '#243b3a');
  strokeRoundRect(ctx, 396, 104, 116, 118, 8, '#b07a3f', 5);
  label(ctx, 'MENU', 454, 126, 19, '#ffd93b');
  line(ctx, 412, 140, 496, 140, 'rgba(255,248,236,.5)', 2);
  const price = isTwinDiff(side, 'menu-price', changed) ? '8' : '5';
  label(ctx, `Kopi  ${price}k`, 454, 162, 20, '#fff8ec');
  label(ctx, 'Teh   4k', 454, 188, 18, '#cfe8dd');
  label(ctx, 'Roti  6k', 454, 212, 18, '#cfe8dd');
}

function paintWallClock(ctx, side, changed) {
  circle(ctx, 284, 160, 36, '#fff8ec');
  ctx.beginPath(); ctx.arc(284, 160, 36, 0, Math.PI * 2);
  ctx.strokeStyle = '#b07a3f'; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 284 + Math.sin(a) * 28, 160 - Math.cos(a) * 28, 2.4, '#22303c');
  }
  const twin = isTwinDiff(side, 'warung-clock', changed);
  line(ctx, 284, 160, 284 + (twin ? 18 : -14), 160 - 14, '#22303c', 5);
  line(ctx, 284, 160, 284 + (twin ? -6 : 8), 160 - 25, '#e4572e', 4);
  circle(ctx, 284, 160, 4, '#22303c');
}

function paintShelf(ctx, side, changed) {
  fillRect(ctx, 36, 268, 176, 10, '#8a5a2b');
  fillRect(ctx, 36, 196, 176, 10, '#8a5a2b');
  const jarColors = ['#c0392b', '#e8a13a', '#7fb069', '#5b8e7d'];
  for (let i = 0; i < 4; i++) {
    const x = 58 + i * 42;
    roundRect(ctx, x - 15, 158, 30, 38, 6, 'rgba(255,248,236,.85)');
    const beans = i === 1 && isTwinDiff(side, 'shelf-jar', changed) ? '#e9e2d0' : jarColors[i];
    roundRect(ctx, x - 12, 172, 24, 21, 5, beans);
    fillRect(ctx, x - 16, 152, 32, 8, '#8a5a2b');
  }
  for (let i = 0; i < 5; i++) {
    const x = 52 + i * 36;
    roundRect(ctx, x - 11, 232, 22, 36, 4, ['#0e7c7b', '#e4572e', '#f2b134', '#7fb069', '#c65d33'][i]);
    fillRect(ctx, x - 11, 232, 22, 8, 'rgba(255,255,255,.35)');
  }
}

function paintRadio(ctx, side, changed) {
  roundRect(ctx, 360, 226, 92, 56, 9, '#c65d33');
  strokeRoundRect(ctx, 360, 226, 92, 56, 9, '#7a3b1e', 3);
  for (let i = 0; i < 4; i++) line(ctx, 372, 238 + i * 10, 404, 238 + i * 10, '#7a3b1e', 3);
  roundRect(ctx, 412, 234, 32, 16, 3, '#fff8ec');
  const needleX = isTwinDiff(side, 'radio-dial', changed) ? 438 : 419;
  line(ctx, needleX, 235, needleX, 249, '#c81e1e', 3);
  circle(ctx, 420, 266, 7, '#ffd93b');
  circle(ctx, 440, 266, 7, '#ffd93b');
  line(ctx, 446, 226, 492, 176, '#22303c', 3);
  circle(ctx, 492, 176, 4, '#22303c');
}

function paintKettle(ctx, side, changed) {
  if (!isTwinDiff(side, 'kettle-steam', changed)) {
    for (const dx of [-12, 4, 18]) {
      curve(ctx, 332 + dx, 318, 324 + dx, 296, 338 + dx, 276, 'rgba(255,255,255,.85)', 5);
    }
  }
  ellipse(ctx, 332, 356, 38, 30, '#5b8e7d');
  ellipse(ctx, 332, 330, 20, 10, '#47705f');
  circle(ctx, 332, 322, 7, '#22303c');
  triangle(ctx, 296, 348, 268, 330, 300, 366, '#47705f');
  curve(ctx, 366, 338, 392, 330, 388, 362, '#22303c', 6);
  ellipse(ctx, 318, 346, 12, 7, 'rgba(255,255,255,.35)', -0.5);
}

function paintCup(ctx, x, y, color) {
  roundRect(ctx, x - 15, y - 14, 30, 24, 5, color);
  ellipse(ctx, x, y - 14, 15, 5, '#4a2c17');
  curve(ctx, x + 15, y - 8, x + 26, y - 4, x + 15, y + 4, color, 4);
  ellipse(ctx, x, y + 13, 20, 5, 'rgba(255,248,236,.9)');
}

function paintCookieJar(ctx, side, changed) {
  roundRect(ctx, 52, 330, 64, 62, 10, 'rgba(255,248,236,.88)');
  const level = isTwinDiff(side, 'cookie-jar', changed) ? 366 : 342;
  roundRect(ctx, 57, level, 54, 392 - level, 8, '#d9a05b');
  const rand = seededRandom(77);
  for (let i = 0; i < 9; i++) {
    const cx = 64 + rand() * 42;
    const cy = level + 8 + rand() * Math.max(8, 384 - level);
    if (cy < 388) circle(ctx, cx, cy, 3.4, '#7a4a21');
  }
  fillRect(ctx, 48, 322, 72, 11, '#c0392b');
  circle(ctx, 84, 318, 7, '#c0392b');
}

export function paintWarung(ctx, side, changed) {
  skyGradient(ctx, '#14424a', '#1d5c57');
  // Brick hints on the back wall.
  ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 2;
  for (let y = 60; y < 400; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(560, y); ctx.stroke(); }
  label(ctx, 'WARUNG KOPI', 196, 96, 30, '#ffd93b', 'center', 900);
  label(ctx, 'buka sampai larut', 196, 122, 15, '#cfe8dd');
  paintStringLights(ctx, side, changed);
  paintHangingLamp(ctx, 118, isTwinDiff(side, 'lamp-shade-warung', changed) ? '#e4572e' : '#0e7c7b');
  paintHangingLamp(ctx, 448, '#f2b134');
  paintMenuBoard(ctx, side, changed);
  paintWallClock(ctx, side, changed);
  paintShelf(ctx, side, changed);
  paintRadio(ctx, side, changed);
  // Poster of a coffee cup.
  roundRect(ctx, 238, 226, 84, 62, 6, '#fff8ec');
  paintCup(ctx, 280, 262, '#e4572e');
  label(ctx, 'NGOPI DULU', 280, 282, 12, '#22303c');
  // Counter.
  fillRect(ctx, 0, 392, 560, 128, '#6e4520');
  fillRect(ctx, 0, 384, 560, 16, '#a06a35');
  for (let i = 0; i < 8; i++) line(ctx, 30 + i * 70, 404, 30 + i * 70, 512, 'rgba(60,35,10,.45)', 4);
  paintCookieJar(ctx, side, changed);
  const cupColors = ['#e4572e', '#0e7c7b', '#f2b134', '#7fb069'];
  cupColors.forEach((color, i) => {
    if (i === 2 && isTwinDiff(side, 'cup-count', changed)) return;
    paintCup(ctx, 140 + i * 38, 372, color);
  });
  paintKettle(ctx, side, changed);
  // Potted plant with one flower, right end of the counter.
  pottedPlant(ctx, 508, 352, 1.05, '#35b558', '#c65d33');
  if (!isTwinDiff(side, 'plant-flower', changed)) {
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circle(ctx, 508 + Math.cos(a) * 9, 316 + Math.sin(a) * 9, 7, '#ff8fa3');
    }
    circle(ctx, 508, 316, 6, '#ffd93b');
  }
  // Stools in front of the counter.
  [120, 252, 384].forEach((x, i) => {
    const seat = i === 1 && isTwinDiff(side, 'stool-seat', changed) ? '#0e7c7b' : '#c0392b';
    ellipse(ctx, x, 452, 34, 12, seat);
    line(ctx, x - 20, 460, x - 26, 506, '#4a2c17', 6);
    line(ctx, x + 20, 460, x + 26, 506, '#4a2c17', 6);
    line(ctx, x - 24, 488, x + 24, 488, '#4a2c17', 4);
  });
  // Bench with the regular cat.
  roundRect(ctx, 424, 462, 118, 14, 5, '#8a5a2b');
  fillRect(ctx, 434, 476, 10, 34, '#6e4520');
  fillRect(ctx, 522, 476, 10, 34, '#6e4520');
  if (!isTwinDiff(side, 'warung-cat', changed)) sittingCat(ctx, 468, 440, 1.05, '#e8b04b');
  // Floor glow.
  ellipse(ctx, 280, 512, 270, 16, 'rgba(255,217,59,.14)');
}
