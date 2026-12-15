// scene-library.js — Scene 4: The Night Library, hardest of the four.
// Ten small changes hide in the shelves, the clock and the moonlight.

import {
  circle, ellipse, triangle, line, curve, label, fillRect, roundRect,
  strokeRoundRect, pottedPlant, sittingCat, isTwinDiff, seededRandom,
} from './draw-helpers.js';

export const libraryDiffs = [
  { id: 'clock-hands', x: 280, y: 84, r: 36, hint: 'What time is it, really?' },
  { id: 'red-book', x: 147, y: 284, r: 30, hint: 'One spine changed colour.' },
  { id: 'globe-land', x: 452, y: 330, r: 38, hint: 'A continent drifted.' },
  { id: 'lamp-shade', x: 392, y: 382, r: 36, hint: 'The lamp got a new shade.' },
  { id: 'moon-phase', x: 92, y: 92, r: 36, hint: 'The moon is waning.' },
  { id: 'sleeping-cat', x: 168, y: 448, r: 38, hint: 'The armchair is empty.' },
  { id: 'leaning-book', x: 345, y: 332, r: 32, hint: 'A book stopped leaning.' },
  { id: 'teapot-steam', x: 338, y: 400, r: 32, hint: 'The tea went cold.' },
  { id: 'bright-star', x: 150, y: 140, r: 28, hint: 'One star went out.' },
  { id: 'rug-diamond', x: 280, y: 492, r: 32, hint: 'The rug pattern broke.' },
];

const BOOK_COLORS = ['#c0392b', '#0e7c7b', '#f2b134', '#7a4a8c', '#2e6da4', '#7fb069', '#e4572e', '#33566b'];

function paintShelfRow(ctx, x, y, w, seed, special) {
  fillRect(ctx, x - 6, y + 52, w + 12, 9, '#6f4520');
  const rand = seededRandom(seed);
  let bx = x;
  let index = 0;
  while (bx < x + w - 16) {
    const bw = 13 + rand() * 9;
    const bh = 40 + rand() * 12;
    let color = BOOK_COLORS[Math.floor(rand() * BOOK_COLORS.length)];
    if (special && index === special.index) color = special.color;
    const lean = special && index === special.leanIndex ? special.lean : 0;
    ctx.save();
    ctx.translate(bx + bw / 2, y + 52);
    ctx.rotate(lean);
    roundRect(ctx, -bw / 2, -bh, bw, bh, 2, color);
    fillRect(ctx, -bw / 2 + 2, -bh + 7, bw - 4, 3, 'rgba(255,255,255,.55)');
    fillRect(ctx, -bw / 2 + 2, -12, bw - 4, 3, 'rgba(255,255,255,.4)');
    ctx.restore();
    bx += bw + 2.5 + (lean ? 10 : 0);
    index++;
  }
}

function paintWindow(ctx, side, changed) {
  roundRect(ctx, 36, 36, 150, 190, 70, '#1d3557');
  strokeRoundRect(ctx, 36, 36, 150, 190, 70, '#6f4520', 9);
  line(ctx, 111, 40, 111, 222, '#6f4520', 6);
  line(ctx, 40, 132, 182, 132, '#6f4520', 6);
  const rand = seededRandom(99);
  for (let i = 0; i < 26; i++) {
    const x = 48 + rand() * 126;
    const y = 48 + rand() * 166;
    circle(ctx, x, y, 1.8, '#ffe9a8');
  }
  if (!isTwinDiff(side, 'bright-star', changed)) {
    const x = 150;
    const y = 140;
    line(ctx, x - 10, y, x + 10, y, '#ffe9a8', 3.5);
    line(ctx, x, y - 10, x, y + 10, '#ffe9a8', 3.5);
    circle(ctx, x, y, 4, '#fff3da');
  }
  // Moon: full in the original, crescent in the twin.
  circle(ctx, 92, 92, 27, '#f7e8b0');
  circle(ctx, 82, 84, 6, 'rgba(200,170,90,.5)');
  circle(ctx, 100, 102, 5, 'rgba(200,170,90,.5)');
  if (isTwinDiff(side, 'moon-phase', changed)) circle(ctx, 108, 84, 24, '#1d3557');
  ellipse(ctx, 70, 206, 52, 16, '#2c4a73');
  ellipse(ctx, 150, 212, 46, 14, '#2c4a73');
}

function paintClock(ctx, side, changed) {
  circle(ctx, 280, 84, 40, '#fff8ec');
  ctx.strokeStyle = '#6f4520';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(280, 84, 40, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 280 + Math.sin(a) * 31, 84 - Math.cos(a) * 31, i % 3 ? 2 : 3.5, '#22303c');
  }
  const twin = isTwinDiff(side, 'clock-hands', changed);
  const hourAngle = ((twin ? 4 : 9) / 12) * Math.PI * 2;
  const minuteAngle = ((twin ? 35 : 5) / 60) * Math.PI * 2;
  line(ctx, 280, 84, 280 + Math.sin(hourAngle) * 20, 84 - Math.cos(hourAngle) * 20, '#22303c', 6);
  line(ctx, 280, 84, 280 + Math.sin(minuteAngle) * 29, 84 - Math.cos(minuteAngle) * 29, '#c0392b', 4);
  circle(ctx, 280, 84, 4.5, '#22303c');
}

function paintGlobe(ctx, x, y, drifted) {
  circle(ctx, x, y, 42, '#7fb3c8');
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 42, 0, Math.PI * 2);
  ctx.clip();
  const shift = drifted ? 34 : 0;
  ellipse(ctx, x - 16 + shift, y - 14, 20, 13, '#7fb069', -0.4);
  ellipse(ctx, x + 14 + shift, y + 12, 16, 20, '#5d9c59', 0.3);
  ellipse(ctx, x - 26 + shift, y + 20, 12, 8, '#a8d94e', 0.2);
  for (const dx of [-24, 0, 24]) {
    ctx.strokeStyle = 'rgba(255,255,255,.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(dx) + 8, 42, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#6f4520';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, 47, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  line(ctx, x, y + 47, x, y + 60, '#6f4520', 6);
  ellipse(ctx, x, y + 64, 30, 8, '#6f4520');
}

function paintArmchair(ctx, x, y) {
  roundRect(ctx, x - 58, y - 78, 116, 96, 26, '#7a3b4f');
  roundRect(ctx, x - 44, y - 64, 88, 70, 20, '#8f4760');
  roundRect(ctx, x - 70, y - 34, 30, 62, 14, '#7a3b4f');
  roundRect(ctx, x + 40, y - 34, 30, 62, 14, '#7a3b4f');
  roundRect(ctx, x - 46, y + 8, 92, 26, 12, '#a85670');
  fillRect(ctx, x - 52, y + 34, 12, 22, '#5b4636');
  fillRect(ctx, x + 40, y + 34, 12, 22, '#5b4636');
  circle(ctx, x - 22, y - 40, 5, 'rgba(0,0,0,.25)');
  circle(ctx, x + 22, y - 40, 5, 'rgba(0,0,0,.25)');
}

function paintLamp(ctx, x, y, shade) {
  line(ctx, x, y, x, y - 92, '#5b4636', 7);
  ellipse(ctx, x, y + 4, 30, 9, '#5b4636');
  triangle(ctx, x - 38, y - 88, x + 38, y - 88, x + 22, y - 138, shade);
  triangle(ctx, x - 38, y - 88, x - 22, y - 138, x + 22, y - 138, shade);
  ellipse(ctx, x, y - 84, 52, 14, 'rgba(255,233,168,.4)');
  circle(ctx, x, y - 92, 9, '#ffe9a8');
}

function paintTeapot(ctx, x, y, steaming) {
  ellipse(ctx, x, y, 30, 22, '#0e7c7b');
  circle(ctx, x, y - 22, 8, '#0a5e5d');
  curve(ctx, x + 26, y - 8, x + 48, y - 16, x + 52, y - 30, '#0e7c7b', 9);
  curve(ctx, x - 28, y - 10, x - 48, y - 2, x - 30, y + 12, '#0a5e5d', 7);
  circle(ctx, x - 8, y - 4, 5, 'rgba(255,255,255,.5)');
  if (steaming) {
    curve(ctx, x + 48, y - 38, x + 40, y - 56, x + 50, y - 72, 'rgba(255,255,255,.85)', 4);
    curve(ctx, x + 60, y - 36, x + 54, y - 52, x + 62, y - 66, 'rgba(255,255,255,.6)', 3.5);
  }
  roundRect(ctx, x - 62, y + 14, 124, 9, 4, '#8a5a2b');
  roundRect(ctx, x + 66, y - 6, 26, 20, 5, '#e4572e');
  curve(ctx, x + 92, y - 2, x + 104, y + 2, x + 92, y + 10, '#e4572e', 4);
}

export function paintLibrary(ctx, side, changed) {
  fillRect(ctx, 0, 0, 560, 520, '#3b3355');
  fillRect(ctx, 0, 0, 560, 430, '#463d63');
  // Wallpaper diamonds.
  ctx.fillStyle = 'rgba(255,233,168,.10)';
  for (let x = 24; x < 560; x += 48) {
    for (let y = 24; y < 420; y += 48) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-5, -5, 10, 10);
      ctx.restore();
    }
  }
  fillRect(ctx, 0, 430, 560, 90, '#5b4636');
  for (let x = 0; x <= 560; x += 70) line(ctx, x, 430, x - 18, 520, 'rgba(30,20,10,.5)', 4);

  paintWindow(ctx, side, changed);
  paintClock(ctx, side, changed);

  // Bookshelves: two tall cases with three rows each.
  for (const caseX of [214, 396]) {
    roundRect(ctx, caseX - 10, 140, 156, 238, 8, '#54381f');
    fillRect(ctx, caseX - 2, 148, 140, 222, '#6f4520');
  }
  paintShelfRow(ctx, 218, 156, 132, 21, null);
  paintShelfRow(ctx, 218, 232, 132, 22, null);
  paintShelfRow(ctx, 218, 308, 132, 23, {
    leanIndex: 6,
    lean: isTwinDiff(side, 'leaning-book', changed) ? 0 : 0.32,
  });
  paintShelfRow(ctx, 400, 156, 132, 31, null);
  paintShelfRow(ctx, 400, 232, 132, 32, null);
  paintShelfRow(ctx, 400, 308, 132, 33, null);
  // The book whose spine changes colour lives on a low shelf at the left.
  roundRect(ctx, 28, 248, 168, 128, 8, '#54381f');
  fillRect(ctx, 36, 256, 152, 112, '#6f4520');
  paintShelfRow(ctx, 42, 258, 140, 41, {
    index: 5,
    color: isTwinDiff(side, 'red-book', changed) ? '#2e6da4' : '#e4572e',
  });
  paintShelfRow(ctx, 42, 316, 140, 42, null);
  label(ctx, 'RARE BOOKS', 112, 240, 15, '#f2b134');

  // Ladder leaning on the right case.
  line(ctx, 372, 428, 404, 170, '#8a5a2b', 8);
  line(ctx, 404, 428, 436, 170, '#8a5a2b', 8);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    line(ctx, 376 + 28 * t, 402 - 208 * t, 408 + 28 * t, 402 - 208 * t, '#a97a45', 6);
  }

  // Rug with a diamond pattern; one diamond is missing in the twin.
  ellipse(ctx, 280, 492, 196, 30, '#7a3b4f');
  ellipse(ctx, 280, 492, 168, 22, '#8f4760');
  for (let i = -3; i <= 3; i++) {
    if (i === 0 && isTwinDiff(side, 'rug-diamond', changed)) continue;
    ctx.save();
    ctx.translate(280 + i * 44, 492);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#f2b134';
    ctx.fillRect(-8, -8, 16, 16);
    ctx.restore();
  }

  paintArmchair(ctx, 168, 448);
  if (!isTwinDiff(side, 'sleeping-cat', changed)) sittingCat(ctx, 168, 442, 1.3, '#e8dcc3');
  paintTeapot(ctx, 288, 452, !isTwinDiff(side, 'teapot-steam', changed));
  paintLamp(ctx, 392, 492, isTwinDiff(side, 'lamp-shade', changed) ? '#0e7c7b' : '#f2b134');
  paintGlobe(ctx, 452, 330, isTwinDiff(side, 'globe-land', changed));
  pottedPlant(ctx, 516, 452, 1.05, '#2e8b57', '#c65d33');
  // Stack of books on the floor.
  roundRect(ctx, 52, 486, 74, 16, 3, '#2e6da4');
  roundRect(ctx, 60, 470, 60, 16, 3, '#c0392b');
  roundRect(ctx, 68, 454, 46, 16, 3, '#0e7c7b');
}
