// magnifier.js — the twin loupe: one lens, mirrored on both panels.
// Hover either picture and both panels zoom the same spot at 2.2x,
// so a fair-but-small difference can be studied side by side.

export const LOUPE_RADIUS = 86;
export const LOUPE_ZOOM = 2.2;

/**
 * Draw the loupe for one panel onto its overlay context.
 * sourceCanvas is that panel's painted scene; (x, y) is scene space.
 */
export function drawLoupe(ctx, sourceCanvas, x, y, labelText) {
  const r = LOUPE_RADIUS;
  const srcR = r / LOUPE_ZOOM;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#fff8ec';
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.drawImage(
    sourceCanvas,
    x - srcR, y - srcR, srcR * 2, srcR * 2,
    x - r, y - r, r * 2, r * 2,
  );
  // Crosshair at the exact centre of the lens.
  ctx.strokeStyle = 'rgba(228,87,46,.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 14, y); ctx.lineTo(x - 4, y);
  ctx.moveTo(x + 4, y); ctx.lineTo(x + 14, y);
  ctx.moveTo(x, y - 14); ctx.lineTo(x, y - 4);
  ctx.moveTo(x, y + 4); ctx.lineTo(x, y + 14);
  ctx.stroke();
  ctx.restore();

  // Brass rim, handle nub and a small label tab.
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#b07a3f';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r - 5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(34,48,60,.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.save();
  ctx.translate(x + r * 0.72, y + r * 0.72);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#8a5a2b';
  ctx.beginPath();
  ctx.roundRect(-9, 0, 18, 44, 8);
  ctx.fill();
  ctx.strokeStyle = '#5b3a17';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
  if (labelText) {
    ctx.font = '900 14px "Trebuchet MS", Verdana, sans-serif';
    const w = ctx.measureText(labelText).width + 22;
    ctx.fillStyle = '#22303c';
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - r - 34, w, 26, 13);
    ctx.fill();
    ctx.fillStyle = '#ffd93b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labelText, x, y - r - 20);
  }
}
