// shots.js — deterministic screenshot states (?shot=cover and friends).
// Every state here is reachable in normal play; the shot only freezes the
// clock and pre-marks finds so the four screenshots are reproducible.

export const SHOTS = {
  // Cover: Scene 1 in Blitz, twin loupe open on the bananas, three rings
  // on both panels, four still hiding, journal naming the finds.
  cover: {
    sceneIndex: 0,
    mode: 'blitz',
    foundIds: ['price-sign', 'bunting-flag', 'banana-ripeness'],
    secondsLeft: 47,
    score: 900,
    combo: 4,
    hintsLeft: 2,
    loupe: { x: 464, y: 262, panel: 1 },
  },
  // Scene 5, the warung: Zen mode, lantern hint pulsing, journal filling.
  warung: {
    sceneIndex: 4,
    mode: 'zen',
    foundIds: ['menu-price', 'warung-clock', 'cup-count', 'cookie-jar', 'lamp-shade-warung'],
    secondsLeft: Infinity,
    elapsed: 214,
    score: 1400,
    combo: 3,
    hintsLeft: 97,
    hintId: 'kettle-steam',
  },
  // Scene 6, the dusk train: Master difficulty, six found, six to go.
  kereta: {
    sceneIndex: 5,
    mode: 'classic',
    foundIds: ['station-sign', 'lit-window', 'carriage-number', 'platform-lamp', 'suitcase', 'wire-bird'],
    secondsLeft: 188,
    score: 2100,
    combo: 5,
    hintsLeft: 1,
  },
  // Level select: all six scenes with thumbnails, stars and progress.
  levels: {
    sceneIndex: 4,
    mode: 'classic',
    foundIds: ['menu-price', 'cup-count', 'warung-cat'],
    secondsLeft: 231,
    score: 1000,
    combo: 2,
    hintsLeft: 2,
    modal: 'levels',
    progress: {
      unlocked: 6,
      stars: { market: 3, glasshouse: 3, harbour: 2, library: 2, warung: 1 },
      bestScore: 9800,
      mode: 'classic',
    },
  },
};

export function shotFromQuery() {
  const name = new URLSearchParams(location.search).get('shot');
  return name && SHOTS[name] ? { name, ...SHOTS[name] } : null;
}
