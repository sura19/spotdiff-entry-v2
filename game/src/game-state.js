// game-state.js — one hunt's state: mode, timer, score, combo, hints,
// journal finds and saved progress across all six scenes.

import { modeById, secondsFor, hintsFor } from './modes.js';

const STORAGE_KEY = 'pasar-pagi-twins-v2';
const COMBO_WINDOW_MS = 12000;

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('pasar-pagi-twins-v1');
    if (raw) return { unlocked: 1, stars: {}, bestScore: 0, mode: 'classic', ...JSON.parse(raw) };
  } catch { /* private mode: play without saving */ }
  return { unlocked: 1, stars: {}, bestScore: 0, mode: 'classic' };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch { /* saving is a bonus, never a blocker */ }
}

/** Fresh state for one scene hunt under a mode (classic | blitz | zen). */
export function newHunt(scene, sceneIndex, modeId = 'classic') {
  const mode = modeById(modeId);
  const seconds = secondsFor(scene, mode);
  return {
    scene,
    sceneIndex,
    mode,
    found: new Set(),
    secondsLeft: seconds,
    secondsTotal: seconds,
    elapsed: 0,
    score: 0,
    combo: 1,
    lastFindAt: 0,
    mistakes: 0,
    hintsLeft: hintsFor(scene, mode),
    hintTarget: null,
    hintUntil: 0,
    status: 'playing', // playing | paused | complete | gameover
    crosshair: { x: 280, y: 260, panel: 0, visible: false },
    loupe: { on: false, x: 280, y: 260, panel: 0, visible: false },
    effects: [], // {kind: 'ring'|'wrong'|'float', x, y, born, text}
  };
}

export function remainingCount(hunt) {
  return hunt.scene.diffs.length - hunt.found.size;
}

/** The unfound difference nearest a point, if the click is close enough. */
export function differenceAt(hunt, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const diff of hunt.scene.diffs) {
    if (hunt.found.has(diff.id)) continue;
    const distance = Math.hypot(diff.x - x, diff.y - y);
    if (distance <= diff.r + 12 && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  return best;
}

/** Register a correct find; returns the points earned. */
export function registerFind(hunt, diff, now) {
  hunt.found.add(diff.id);
  hunt.combo = now - hunt.lastFindAt <= COMBO_WINDOW_MS && hunt.lastFindAt > 0
    ? Math.min(hunt.combo + 1, hunt.mode.comboCap)
    : 1;
  hunt.lastFindAt = now;
  const points = 100 * hunt.combo;
  hunt.score += points;
  if (hunt.hintTarget === diff.id) hunt.hintTarget = null;
  return points;
}

/** Register a wrong click: the mode decides the penalty; combo breaks. */
export function registerMistake(hunt) {
  hunt.mistakes += 1;
  hunt.combo = 1;
  hunt.lastFindAt = 0;
  if (hunt.mode.timed) {
    hunt.secondsLeft = Math.max(0, hunt.secondsLeft - hunt.mode.wrongPenalty);
  }
  return hunt.mode.wrongPenalty;
}

/** Spend a lantern hint on a random unfound difference; returns it or null. */
export function spendHint(hunt, now) {
  if (hunt.hintsLeft <= 0 || hunt.status !== 'playing') return null;
  const open = hunt.scene.diffs.filter((diff) => !hunt.found.has(diff.id));
  if (!open.length) return null;
  const diff = open[Math.floor(Math.random() * open.length)];
  hunt.hintsLeft -= 1;
  hunt.hintTarget = diff.id;
  hunt.hintUntil = now + 3400;
  return diff;
}

/** Stars for a finished hunt: speed and accuracy both count (Zen: accuracy). */
export function starsFor(hunt) {
  if (!hunt.mode.timed) return hunt.mistakes <= 2 ? 3 : hunt.mistakes <= 6 ? 2 : 1;
  const timeRatio = hunt.secondsLeft / hunt.secondsTotal;
  if (timeRatio > 0.35 && hunt.mistakes <= 2) return 3;
  if (timeRatio > 0.15 && hunt.mistakes <= 5) return 2;
  return 1;
}

export function formatClock(seconds) {
  if (!Number.isFinite(seconds)) return '∞';
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
