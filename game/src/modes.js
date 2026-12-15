// modes.js — Classic, Blitz and Zen: three ways to hunt the same twins.
// Blitz squeezes the clock and doubles the combo; Zen removes the clock,
// the penalty and the hint limit so the hunt can breathe.

export const MODES = {
  classic: {
    id: 'classic',
    label: 'Classic',
    icon: '◐',
    timeScale: 1,
    wrongPenalty: 5,
    comboCap: 5,
    hintBonus: 0,
    timed: true,
    blurb: 'The full clock, −5s per wrong click.',
  },
  blitz: {
    id: 'blitz',
    label: 'Blitz',
    icon: '⚡',
    timeScale: 0.45,
    wrongPenalty: 10,
    comboCap: 8,
    hintBonus: 0,
    timed: true,
    blurb: 'Half the clock, −10s, combos to ×8.',
  },
  zen: {
    id: 'zen',
    label: 'Zen',
    icon: '❀',
    timeScale: 0,
    wrongPenalty: 0,
    comboCap: 5,
    hintBonus: 99,
    timed: false,
    blurb: 'No clock, no penalty, endless lanterns.',
  },
};

export const MODE_ORDER = ['classic', 'blitz', 'zen'];

export function modeById(id) {
  return MODES[id] || MODES.classic;
}

/** Seconds a scene allows under a mode (Infinity in Zen). */
export function secondsFor(scene, mode) {
  if (!mode.timed) return Infinity;
  return Math.max(45, Math.round(scene.seconds * mode.timeScale));
}

/** Hints a scene grants under a mode. */
export function hintsFor(scene, mode) {
  return scene.hints + mode.hintBonus;
}
