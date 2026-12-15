// draw-helpers.js — small canvas primitives every scene painter shares.
// Scene coordinates are always 560 x 520, whatever the display size is.

export const SCENE_W = 560;
export const SCENE_H = 520;

/** True when painting the twin panel and this difference applies there. */
export function isTwinDiff(side, id, changed) {
  return side === 1 && changed.has(id);
}

export function fillRect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function strokeRoundRect(ctx, x, y, w, h, r, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.stroke();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rotation = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function curve(ctx, x1, y1, cx, cy, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(cx, cy, x2, y2);
  ctx.stroke();
}

export function label(ctx, text, x, y, size, color, align = 'center', weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function skyGradient(ctx, top, bottom, height = SCENE_H) {
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, SCENE_W, height);
}

/** A puffy three-lobed cloud. */
export function cloud(ctx, x, y, scale, color = '#ffffff') {
  ellipse(ctx, x, y, 34 * scale, 17 * scale, color);
  ellipse(ctx, x - 24 * scale, y + 5 * scale, 24 * scale, 13 * scale, color);
  ellipse(ctx, x + 26 * scale, y + 5 * scale, 26 * scale, 14 * scale, color);
}

/** A simple flying bird: two arcs. */
export function birdMark(ctx, x, y, size, color = '#22303c') {
  curve(ctx, x - size, y, x - size / 2, y - size * 0.8, x, y, color, 3);
  curve(ctx, x, y, x + size / 2, y - size * 0.8, x + size, y, color, 3);
}

/** Striped market awning with a scalloped front edge. */
export function stripedAwning(ctx, x, y, w, h, colorA, colorB, stripes = 7) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    fillRect(ctx, x + i * sw, y, sw + 1, h, i % 2 ? colorB : colorA);
    circle(ctx, x + i * sw + sw / 2, y + h, sw / 2, i % 2 ? colorB : colorA);
  }
  line(ctx, x, y, x + w, y, 'rgba(34,48,60,.35)', 3);
}

/** A pyramid pile of round fruit in a shallow tray. */
export function fruitPile(ctx, x, y, color, leafColor = '#2e8b57') {
  const rows = [5, 4, 3];
  rows.forEach((count, row) => {
    for (let i = 0; i < count; i++) {
      const fx = x + (i - (count - 1) / 2) * 17;
      const fy = y - row * 13;
      circle(ctx, fx, fy, 9.5, color);
      circle(ctx, fx - 3, fy - 3, 3, 'rgba(255,255,255,.45)');
    }
  });
  ellipse(ctx, x + 6, y - 34, 8, 4, leafColor, -0.5);
  fillRect(ctx, x - 46, y + 8, 92, 7, '#8a5a2b');
}

/** A wooden crate with slats. */
export function crate(ctx, x, y, w, h, color = '#b07a3f') {
  roundRect(ctx, x, y, w, h, 4, color);
  line(ctx, x + 3, y + h / 3, x + w - 3, y + h / 3, 'rgba(90,55,20,.55)', 3);
  line(ctx, x + 3, y + (2 * h) / 3, x + w - 3, y + (2 * h) / 3, 'rgba(90,55,20,.55)', 3);
  strokeRoundRect(ctx, x, y, w, h, 4, 'rgba(90,55,20,.7)', 3);
}

/** A terracotta pot with a leafy plant. */
export function pottedPlant(ctx, x, y, scale = 1, leaf = '#2e8b57', pot = '#c65d33') {
  const s = scale;
  triangle(ctx, x - 16 * s, y, x + 16 * s, y, x + 11 * s, y + 26 * s, pot);
  triangle(ctx, x - 16 * s, y, x - 11 * s, y + 26 * s, x + 11 * s, y + 26 * s, pot);
  fillRect(ctx, x - 18 * s, y - 6 * s, 36 * s, 8 * s, pot);
  for (const [dx, dy, rot] of [[-14, -22, -0.7], [0, -30, 0], [14, -22, 0.7], [-7, -16, -0.35], [8, -15, 0.4]]) {
    ellipse(ctx, x + dx * s, y + dy * s, 7 * s, 15 * s, leaf, rot);
  }
}

/** A sitting cat, side view, tail curled. */
export function sittingCat(ctx, x, y, scale = 1, fur = '#e8873a') {
  const s = scale;
  ellipse(ctx, x, y, 17 * s, 14 * s, fur); // body
  circle(ctx, x + 13 * s, y - 15 * s, 11 * s, fur); // head
  triangle(ctx, x + 5 * s, y - 23 * s, x + 8 * s, y - 33 * s, x + 13 * s, y - 24 * s, fur);
  triangle(ctx, x + 15 * s, y - 24 * s, x + 20 * s, y - 33 * s, x + 22 * s, y - 22 * s, fur);
  curve(ctx, x - 15 * s, y + 8 * s, x - 30 * s, y + 4 * s, x - 27 * s, y - 12 * s, fur, 6 * s); // tail
  circle(ctx, x + 17 * s, y - 16 * s, 1.8 * s, '#22303c'); // eye
  line(ctx, x - 4 * s, y - 12 * s, x - 2 * s, y + 2 * s, 'rgba(120,60,20,.5)', 3 * s);
  line(ctx, x + 4 * s, y - 13 * s, x + 6 * s, y + 2 * s, 'rgba(120,60,20,.5)', 3 * s);
}

/** Deterministic pseudo-random from a seed, for stable decoration. */
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
