// input.js — mouse and keyboard: clicks on either panel, crosshair keys.

import { SCENE_W, SCENE_H } from './draw-helpers.js';

/** Convert a pointer event on an overlay canvas to scene coordinates. */
export function pointerToScene(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_W,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_H,
  };
}

/**
 * Wire both overlay canvases and the keyboard.
 * handlers: onMark(x, y, panel), onHover(x, y, panel), onKey(event)
 */
export function attachInput(handlers) {
  const overlays = [
    document.getElementById('overlay-left'),
    document.getElementById('overlay-right'),
  ];
  overlays.forEach((canvas, panel) => {
    canvas.addEventListener('pointerdown', (event) => {
      const point = pointerToScene(event, canvas);
      handlers.onMark(point.x, point.y, panel);
    });
    canvas.addEventListener('pointermove', (event) => {
      const point = pointerToScene(event, canvas);
      handlers.onHover(point.x, point.y, panel);
    });
    canvas.addEventListener('pointerleave', () => handlers.onHover(null, null, panel));
  });
  window.addEventListener('keydown', (event) => handlers.onKey(event));
}
