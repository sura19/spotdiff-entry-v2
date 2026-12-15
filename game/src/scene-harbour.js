// scene-harbour.js — Scene 3: Harbour at Dusk, boats coming home.
// Nine differences: sails, gulls, barrels, flags and one dark lighthouse.

import {
  skyGradient, circle, ellipse, triangle, line, curve, label, birdMark,
  fillRect, roundRect, strokeRoundRect, crate, isTwinDiff, seededRandom,
} from './draw-helpers.js';

export const harbourDiffs = [
  { id: 'sail-stripe', x: 190, y: 214, r: 38, hint: 'That sail lost its stripe.' },
  { id: 'missing-gull', x: 318, y: 84, r: 30, hint: 'One gull flew home early.' },
  { id: 'buoy-colour', x: 486, y: 392, r: 34, hint: 'The buoy was repainted.' },
  { id: 'boat-number', x: 358, y: 330, r: 34, hint: 'A hull number changed.' },
  { id: 'barrel-count', x: 84, y: 436, r: 38, hint: 'Count the barrels again.' },
  { id: 'mast-flag', x: 182, y: 142, r: 30, hint: 'The mast flag changed colour.' },
  { id: 'lighthouse-lamp', x: 500, y: 150, r: 36, hint: 'The lighthouse went dark.' },
  { id: 'fish-crate', x: 252, y: 448, r: 38, hint: 'The catch is gone.' },
  { id: 'cabin-window', x: 96, y: 318, r: 32, hint: 'A cabin light went out.' },
];

function paintBoat(ctx, x, y, hull, sail, stripe) {
  line(ctx, x, y - 178, x, y - 18, '#5b4636', 6); // mast
  triangle(ctx, x + 6, y - 172, x + 6, y - 34, x + 78, y - 34, sail); // main sail
  if (stripe) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x + 6, y - 172);
    ctx.lineTo(x + 6, y - 34);
    ctx.lineTo(x + 78, y - 34);
    ctx.closePath();
    ctx.clip();
    fillRect(ctx, x, y - 108, 90, 22, '#e4572e');
    ctx.restore();
  }
  triangle(ctx, x - 6, y - 158, x - 6, y - 34, x - 58, y - 34, '#fff3da'); // jib
  line(ctx, x, y - 178, x + 78, y - 30, 'rgba(91,70,54,.7)', 2.5);
  line(ctx, x, y - 178, x - 58, y - 30, 'rgba(91,70,54,.7)', 2.5);
  // Hull with a curved bow.
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(x - 84, y - 26);
  ctx.lineTo(x + 88, y - 26);
  ctx.quadraticCurveTo(x + 66, y + 18, x + 30, y + 22);
  ctx.lineTo(x - 44, y + 22);
  ctx.quadraticCurveTo(x - 76, y + 10, x - 84, y - 26);
  ctx.closePath();
  ctx.fill();
  fillRect(ctx, x - 84, y - 34, 172, 10, '#8a5a2b');
  ellipse(ctx, x, y + 30, 78, 9, 'rgba(20,80,100,.35)');
}

function paintBarrel(ctx, x, y, color = '#a97a45') {
  roundRect(ctx, x - 24, y - 34, 48, 68, 14, color);
  ellipse(ctx, x, y - 34, 24, 8, '#c09a63');
  for (const dy of [-16, 4, 24]) line(ctx, x - 24, y + dy, x + 24, y + dy, '#5b6b7a', 5);
}

function paintFish(ctx, x, y, color) {
  ellipse(ctx, x, y, 20, 9, color);
  triangle(ctx, x + 16, y, x + 30, y - 10, x + 30, y + 10, color);
  circle(ctx, x - 12, y - 2, 3, '#22303c');
}

function paintLighthouse(ctx, x, y, lit) {
  triangle(ctx, x - 34, y + 150, x + 34, y + 150, x + 20, y, '#f3f0e6');
  triangle(ctx, x - 34, y + 150, x - 20, y, x + 20, y, '#f3f0e6');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - 34, y + 150);
  ctx.lineTo(x - 20, y);
  ctx.lineTo(x + 20, y);
  ctx.lineTo(x + 34, y + 150);
  ctx.closePath();
  ctx.clip();
  fillRect(ctx, x - 40, y + 34, 80, 30, '#d63c2f');
  fillRect(ctx, x - 40, y + 96, 80, 30, '#d63c2f');
  ctx.restore();
  roundRect(ctx, x - 20, y - 34, 40, 36, 5, lit ? '#ffe9a8' : '#5b6b7a');
  strokeRoundRect(ctx, x - 20, y - 34, 40, 36, 5, '#22303c', 3);
  triangle(ctx, x - 28, y - 34, x + 28, y - 34, x, y - 62, '#22303c');
  if (lit) {
    triangle(ctx, x - 16, y - 20, x - 190, y - 58, x - 190, y + 26, 'rgba(255,233,168,.35)');
    circle(ctx, x, y - 16, 10, '#ffd93b');
  }
  roundRect(ctx, x - 9, y + 108, 18, 42, 8, '#5b4636');
}

export function paintHarbour(ctx, side, changed) {
  skyGradient(ctx, '#7fb3d9', '#ffb37a', 330);
  circle(ctx, 96, 84, 34, '#ffdf8e');
  circle(ctx, 96, 84, 50, 'rgba(255,223,142,.35)');
  ellipse(ctx, 250, 70, 52, 15, 'rgba(255,240,220,.9)');
  ellipse(ctx, 430, 104, 44, 13, 'rgba(255,240,220,.85)');
  birdMark(ctx, 238, 112, 13, '#33566b');
  birdMark(ctx, 392, 62, 11, '#33566b');
  if (!isTwinDiff(side, 'missing-gull', changed)) birdMark(ctx, 318, 84, 14, '#33566b');

  // Far headland and sea.
  ellipse(ctx, 40, 330, 190, 44, '#5d8a72');
  ellipse(ctx, 540, 336, 150, 40, '#4f7a63');
  ctx.fillStyle = '#2e86ab';
  ctx.fillRect(0, 322, 560, 198);
  const rand = seededRandom(11);
  for (let i = 0; i < 34; i++) {
    const x = rand() * 540 + 10;
    const y = 336 + rand() * 96;
    curve(ctx, x - 16, y, x, y - 6, x + 16, y, 'rgba(255,255,255,.5)', 3);
  }

  paintLighthouse(ctx, 500, 168, !isTwinDiff(side, 'lighthouse-lamp', changed));

  // Two boats: the striped sailboat and a fishing boat with a number.
  paintBoat(ctx, 168, 318, '#0e7c7b', '#ffffff', !isTwinDiff(side, 'sail-stripe', changed));
  const flag = isTwinDiff(side, 'mast-flag', changed) ? '#0e7c7b' : '#e4572e';
  triangle(ctx, 168, 132, 168, 152, 202, 142, flag);
  // Cabin window on the sailboat hull.
  roundRect(ctx, 84, 306, 26, 24, 5, isTwinDiff(side, 'cabin-window', changed) ? '#33566b' : '#ffe9a8');
  strokeRoundRect(ctx, 84, 306, 26, 24, 5, '#22303c', 3);

  paintBoat(ctx, 358, 356, '#c65d33', '#ffe9c4', false);
  label(ctx, isTwinDiff(side, 'boat-number', changed) ? '19' : '16', 358, 338, 30, '#ffffff');

  // Buoy bobbing at the right.
  const buoy = isTwinDiff(side, 'buoy-colour', changed) ? '#f2b134' : '#d63c2f';
  triangle(ctx, 486, 356, 462, 410, 510, 410, buoy);
  fillRect(ctx, 470, 388, 32, 10, '#ffffff');
  circle(ctx, 486, 350, 8, buoy);
  ellipse(ctx, 486, 416, 34, 8, 'rgba(255,255,255,.45)');

  // Dock planks in the foreground.
  fillRect(ctx, 0, 452, 560, 68, '#8a5a2b');
  for (let x = 0; x <= 560; x += 56) line(ctx, x, 452, x, 520, 'rgba(60,35,10,.55)', 4);
  line(ctx, 0, 452, 560, 452, '#6f4520', 6);
  for (const x of [40, 300, 520]) fillRect(ctx, x, 430, 14, 34, '#6f4520');

  // Barrels, crates of fish, rope coil and a lantern post.
  paintBarrel(ctx, 52, 470);
  paintBarrel(ctx, 108, 476, '#b98a52');
  if (!isTwinDiff(side, 'barrel-count', changed)) paintBarrel(ctx, 80, 428, '#c09a63');
  crate(ctx, 206, 452, 96, 48);
  if (!isTwinDiff(side, 'fish-crate', changed)) {
    paintFish(ctx, 238, 448, '#9fc6d8');
    paintFish(ctx, 268, 440, '#7fb3c8');
  } else {
    ellipse(ctx, 254, 446, 34, 10, 'rgba(90,55,20,.45)');
  }
  crate(ctx, 322, 462, 76, 42, '#c08a4a');
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#d9b380';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(448, 488 - i * 3, 34 - i * 7, 12 - i * 2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  line(ctx, 536, 452, 536, 372, '#5b4636', 7);
  roundRect(ctx, 520, 340, 32, 38, 6, '#ffe9a8');
  strokeRoundRect(ctx, 520, 340, 32, 38, 6, '#22303c', 3);
  circle(ctx, 536, 359, 8, '#ffd93b');
}
