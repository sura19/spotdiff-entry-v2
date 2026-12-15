// scene-kereta.js — Scene 6: Kereta Senja, a dusk train at a small station.
// Twelve changes hide in the windows, signs and platform clutter.

import {
  skyGradient, circle, ellipse, triangle, line, curve, label, fillRect,
  roundRect, strokeRoundRect, isTwinDiff, cloud, birdMark, seededRandom,
} from './draw-helpers.js';

export const keretaDiffs = [
  { id: 'station-sign', x: 280, y: 70, r: 40, name: 'Station sign', hint: 'Read the station name again.' },
  { id: 'platform-clock', x: 92, y: 122, r: 32, name: 'Platform clock', hint: 'The train is later than you think.' },
  { id: 'wire-bird', x: 386, y: 96, r: 28, name: 'Wire bird', hint: 'One bird left the wire.' },
  { id: 'lit-window', x: 178, y: 250, r: 34, name: 'Lit window', hint: 'A carriage window went dark.' },
  { id: 'carriage-number', x: 330, y: 302, r: 30, name: 'Carriage number', hint: 'Which carriage is this, really?' },
  { id: 'train-door', x: 432, y: 290, r: 36, name: 'Train door', hint: 'A door closed by itself.' },
  { id: 'platform-lamp', x: 502, y: 176, r: 32, name: 'Platform lamp', hint: 'A platform lamp went out.' },
  { id: 'signal-light', x: 522, y: 302, r: 28, name: 'Signal light', hint: 'The signal changed its mind.' },
  { id: 'poster-sun', x: 62, y: 302, r: 32, name: 'Poster sun', hint: 'The travel poster lost its sun.' },
  { id: 'wheel-hub', x: 212, y: 386, r: 32, name: 'Wheel hub', hint: 'A wheel was repainted.' },
  { id: 'suitcase', x: 122, y: 438, r: 36, name: 'Suitcase', hint: 'Whose suitcase is that now?' },
  { id: 'passenger-hat', x: 248, y: 414, r: 32, name: 'Passenger hat', hint: 'A passenger lost his hat.' },
];

function paintMountains(ctx) {
  triangle(ctx, -20, 250, 110, 130, 250, 250, '#5b5f97');
  triangle(ctx, 150, 250, 300, 110, 450, 250, '#6d72a8');
  triangle(ctx, 360, 250, 480, 150, 590, 250, '#5b5f97');
  triangle(ctx, 282, 128, 300, 110, 318, 128, '#f4f1de');
  triangle(ctx, 96, 146, 110, 130, 124, 146, '#f4f1de');
}

function paintSign(ctx, side, changed) {
  fillRect(ctx, 196, 88, 10, 66, '#3d4a52');
  fillRect(ctx, 354, 88, 10, 66, '#3d4a52');
  roundRect(ctx, 158, 44, 244, 52, 10, '#123a4a');
  strokeRoundRect(ctx, 158, 44, 244, 52, 10, '#ffd93b', 4);
  const name = isTwinDiff(side, 'station-sign', changed) ? 'STASIUN SENJO' : 'STASIUN SENJA';
  label(ctx, name, 280, 71, 27, '#fff8ec', 'center', 900);
}

function paintPlatformClock(ctx, side, changed) {
  fillRect(ctx, 88, 150, 8, 92, '#3d4a52');
  circle(ctx, 92, 122, 34, '#fff8ec');
  ctx.beginPath(); ctx.arc(92, 122, 34, 0, Math.PI * 2);
  ctx.strokeStyle = '#123a4a'; ctx.lineWidth = 6; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 92 + Math.sin(a) * 26, 122 - Math.cos(a) * 26, 2.2, '#22303c');
  }
  const twin = isTwinDiff(side, 'platform-clock', changed);
  line(ctx, 92, 122, 92 + (twin ? -16 : 14), 122 - 12, '#22303c', 5);
  line(ctx, 92, 122, 92 + (twin ? 4 : -6), 122 - 23, '#e4572e', 4);
  circle(ctx, 92, 122, 4, '#22303c');
}

function paintTrain(ctx, side, changed) {
  // Carriage body.
  roundRect(ctx, 70, 196, 420, 168, 18, '#0e7c7b');
  fillRect(ctx, 70, 196, 420, 26, '#0a5e5d');
  fillRect(ctx, 70, 322, 420, 14, '#ffd93b');
  roundRect(ctx, 70, 336, 420, 28, 8, '#123a4a');
  label(ctx, 'KERETA SENJA', 150, 210, 15, '#cfe8dd', 'left', 900);
  // Windows: four lit, one is the difference.
  for (let i = 0; i < 4; i++) {
    const x = 104 + i * 74;
    const dark = i === 1 && isTwinDiff(side, 'lit-window', changed);
    roundRect(ctx, x, 228, 56, 48, 8, dark ? '#274b5c' : '#ffe9a8');
    strokeRoundRect(ctx, x, 228, 56, 48, 8, '#123a4a', 4);
    if (!dark) {
      circle(ctx, x + 20, 252, 9, '#8a5a3b'); // passenger head
      ellipse(ctx, x + 20, 272, 13, 9, ['#e4572e', '#5b8e7d', '#c0392b', '#7fb069'][i]);
      line(ctx, x + 38, 232, x + 38, 272, 'rgba(18,58,74,.35)', 3);
    }
  }
  // Carriage number roundel.
  circle(ctx, 330, 302, 21, '#fff8ec');
  ctx.beginPath(); ctx.arc(330, 302, 21, 0, Math.PI * 2);
  ctx.strokeStyle = '#123a4a'; ctx.lineWidth = 4; ctx.stroke();
  label(ctx, isTwinDiff(side, 'carriage-number', changed) ? '1' : '7', 330, 303, 26, '#c0392b', 'center', 900);
  // Door: open with steps, or closed in the twin.
  const closed = isTwinDiff(side, 'train-door', changed);
  roundRect(ctx, 404, 226, 58, 124, 8, closed ? '#0a5e5d' : '#1d2b33');
  strokeRoundRect(ctx, 404, 226, 58, 124, 8, '#123a4a', 4);
  if (closed) {
    roundRect(ctx, 414, 238, 38, 42, 6, '#ffe9a8');
    line(ctx, 433, 226, 433, 350, '#123a4a', 4);
    circle(ctx, 424, 298, 4, '#ffd93b');
  } else {
    fillRect(ctx, 404, 226, 12, 124, '#0a5e5d');
    fillRect(ctx, 396, 352, 74, 10, '#5b6b73');
    fillRect(ctx, 388, 366, 90, 10, '#46555e');
    circle(ctx, 438, 252, 9, '#8a5a3b');
    ellipse(ctx, 438, 276, 13, 12, '#f2b134');
  }
  // Wheels.
  for (const x of [128, 212, 356, 440]) {
    circle(ctx, x, 386, 27, '#22303c');
    circle(ctx, x, 386, 18, '#46555e');
    const hub = x === 212 && isTwinDiff(side, 'wheel-hub', changed) ? '#e4572e' : '#ffd93b';
    circle(ctx, x, 386, 8, hub);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      line(ctx, x, 386, x + Math.cos(a) * 17, 386 + Math.sin(a) * 17, '#22303c', 4);
    }
  }
}

function paintSignal(ctx, side, changed) {
  fillRect(ctx, 518, 322, 8, 92, '#3d4a52');
  roundRect(ctx, 504, 272, 36, 58, 8, '#22303c');
  const green = !isTwinDiff(side, 'signal-light', changed);
  circle(ctx, 522, 288, 9, green ? '#3d4a52' : '#e4572e');
  circle(ctx, 522, 312, 9, green ? '#35b558' : '#3d4a52');
  if (green) circle(ctx, 522, 312, 16, 'rgba(53,181,88,.3)');
  else circle(ctx, 522, 288, 16, 'rgba(228,87,46,.3)');
}

function paintPoster(ctx, side, changed) {
  roundRect(ctx, 26, 262, 74, 84, 5, '#fff8ec');
  strokeRoundRect(ctx, 26, 262, 74, 84, 5, '#123a4a', 3);
  fillRect(ctx, 32, 268, 62, 48, '#bfe3ea');
  if (!isTwinDiff(side, 'poster-sun', changed)) circle(ctx, 78, 284, 10, '#f2b134');
  triangle(ctx, 32, 316, 58, 288, 82, 316, '#5b8e7d');
  triangle(ctx, 56, 316, 76, 296, 94, 316, '#47705f');
  label(ctx, 'WISATA', 63, 330, 13, '#c0392b', 'center', 900);
}

function paintPassenger(ctx, side, changed) {
  const x = 248;
  if (!isTwinDiff(side, 'passenger-hat', changed)) {
    ellipse(ctx, x, 404, 24, 7, '#7a4a21');
    roundRect(ctx, x - 14, 384, 28, 20, 6, '#a06a35');
    fillRect(ctx, x - 14, 398, 28, 6, '#c0392b');
  }
  circle(ctx, x, 418, 14, '#8a5a3b');
  roundRect(ctx, x - 17, 432, 34, 44, 10, '#5b5f97');
  line(ctx, x - 16, 442, x - 34, 468, '#5b5f97', 9);
  line(ctx, x + 16, 442, x + 32, 464, '#5b5f97', 9);
  line(ctx, x - 8, 474, x - 10, 506, '#22303c', 10);
  line(ctx, x + 8, 474, x + 12, 506, '#22303c', 10);
}

export function paintKereta(ctx, side, changed) {
  skyGradient(ctx, '#f7a56b', '#f9d976', 300);
  circle(ctx, 470, 120, 44, 'rgba(255,217,59,.45)');
  circle(ctx, 470, 120, 30, '#ffd93b');
  cloud(ctx, 150, 70, 0.9, 'rgba(255,248,236,.9)');
  cloud(ctx, 420, 52, 0.7, 'rgba(255,248,236,.8)');
  paintMountains(ctx);
  // Overhead wire with birds.
  curve(ctx, -6, 84, 280, 122, 566, 76, '#3d4a52', 3);
  birdMark(ctx, 330, 92, 11);
  if (!isTwinDiff(side, 'wire-bird', changed)) birdMark(ctx, 386, 96, 12);
  birdMark(ctx, 438, 88, 10);
  paintSign(ctx, side, changed);
  paintPlatformClock(ctx, side, changed);
  // Platform lamp.
  fillRect(ctx, 498, 196, 8, 150, '#3d4a52');
  curve(ctx, 502, 198, 502, 172, 486, 168, '#3d4a52', 5);
  const lampOn = !isTwinDiff(side, 'platform-lamp', changed);
  if (lampOn) circle(ctx, 502, 176, 30, 'rgba(255,217,59,.4)');
  circle(ctx, 502, 176, 13, lampOn ? '#ffd93b' : '#5b6b73');
  strokeRoundRect(ctx, 488, 160, 28, 32, 8, '#22303c', 3);
  paintTrain(ctx, side, changed);
  paintPoster(ctx, side, changed);
  paintSignal(ctx, side, changed);
  // Rails and platform.
  fillRect(ctx, 0, 410, 560, 110, '#8a7a68');
  fillRect(ctx, 0, 410, 560, 12, '#a8947c');
  for (let i = 0; i < 9; i++) fillRect(ctx, 16 + i * 64, 414, 40, 7, '#6e5a44');
  line(ctx, 0, 416, 560, 416, '#c9ced4', 4);
  const rand = seededRandom(31);
  for (let i = 0; i < 26; i++) {
    ellipse(ctx, rand() * 560, 436 + rand() * 76, 16 + rand() * 22, 5, 'rgba(60,45,30,.16)');
  }
  // Bench, suitcase, passenger, crate stack.
  roundRect(ctx, 316, 462, 128, 12, 5, '#8a5a2b');
  roundRect(ctx, 316, 436, 128, 10, 5, '#a06a35');
  fillRect(ctx, 326, 474, 10, 32, '#6e4520');
  fillRect(ctx, 424, 474, 10, 32, '#6e4520');
  const caseColor = isTwinDiff(side, 'suitcase', changed) ? '#0e7c7b' : '#c0392b';
  roundRect(ctx, 84, 414, 76, 52, 9, caseColor);
  strokeRoundRect(ctx, 84, 414, 76, 52, 9, 'rgba(34,48,60,.55)', 3);
  line(ctx, 104, 414, 104, 466, 'rgba(255,248,236,.75)', 6);
  line(ctx, 140, 414, 140, 466, 'rgba(255,248,236,.75)', 6);
  curve(ctx, 104, 414, 122, 396, 140, 414, '#22303c', 5);
  label(ctx, 'JOGJA', 122, 442, 13, '#fff8ec', 'center', 900);
  paintPassenger(ctx, side, changed);
  roundRect(ctx, 472, 452, 62, 48, 5, '#b07a3f');
  line(ctx, 472, 468, 534, 468, 'rgba(90,55,20,.55)', 3);
  line(ctx, 472, 484, 534, 484, 'rgba(90,55,20,.55)', 3);
  circle(ctx, 503, 440, 16, '#e8a13a');
  ellipse(ctx, 512, 426, 8, 4, '#2e8b57', -0.5);
}
