// main.js — Pasar Pagi Twins: boot, render loop, marking, twin loupe,
// Classic / Blitz / Zen modes, journal and modals. Six scenes, 58 finds.

import { SCENES, TOTAL_DIFFERENCES } from './scenes.js';
import {
  newHunt, remainingCount, differenceAt, registerFind, registerMistake,
  spendHint, starsFor, loadProgress, saveProgress,
} from './game-state.js';
import {
  renderHud, showToast, hideModal, showLevels, showJournal,
  showPause, showComplete, showGameOver,
} from './hud.js';
import { attachInput } from './input.js';
import { drawLoupe } from './magnifier.js';
import { diffName } from './journal.js';
import {
  playFound, playWrong, playHint, playComplete, playGameOver, playTick,
  setMuted, isMuted,
} from './audio.js';
import { shotFromQuery } from './shots.js';

const panelCanvas = [
  document.getElementById('panel-left'),
  document.getElementById('panel-right'),
];
const panelCtx = panelCanvas.map((canvas) => canvas.getContext('2d'));
const overlayCtx = [
  document.getElementById('overlay-left').getContext('2d'),
  document.getElementById('overlay-right').getContext('2d'),
];
const wraps = [document.getElementById('wrap-left'), document.getElementById('wrap-right')];

let progress = loadProgress();
let hunt = null;
let modalOpen = false;
let frozen = false; // screenshot mode: the clock holds still
let lastTickSecond = -1;

function paintPanels() {
  const changed = new Set(hunt.scene.diffs.map((diff) => diff.id));
  hunt.scene.paint(panelCtx[0], 0, changed);
  hunt.scene.paint(panelCtx[1], 1, changed);
}

function startScene(index, modeId = progress.mode || 'classic') {
  const loupeWasOn = hunt ? hunt.loupe.on : false;
  hunt = newHunt(SCENES[index], index, modeId);
  hunt.loupe.on = loupeWasOn;
  progress.mode = modeId;
  modalOpen = false;
  hideModal();
  paintPanels();
  renderHud(hunt);
}

function setMode(modeId) {
  if (hunt.mode.id === modeId) return;
  saveProgress({ ...progress, mode: modeId });
  startScene(hunt.sceneIndex, modeId);
  showToast(`<b>${hunt.mode.icon} ${hunt.mode.label}</b> — ${hunt.mode.blurb}`);
}

function drawFoundRing(ctx, diff, scale) {
  const radius = (diff.r + 7) * scale;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#e4572e';
  ctx.lineWidth = 5;
  ctx.stroke();
  const badgeX = diff.x + radius * 0.72;
  const badgeY = diff.y - radius * 0.72;
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#35b558';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 16px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('✓', badgeX, badgeY + 1);
}

function drawHintLantern(ctx, diff, now) {
  const pulse = frozen ? 84 : 82 + Math.sin(now / 180) * 10;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, pulse, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(242,177,52,.16)';
  ctx.fill();
  ctx.setLineDash([12, 9]);
  ctx.strokeStyle = '#f2b134';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = '900 15px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  const label = '🏮 LANTERN HINT';
  const w = ctx.measureText(label).width + 24;
  ctx.fillStyle = '#22303c';
  ctx.beginPath();
  ctx.roundRect(diff.x - w / 2, diff.y - pulse - 38, w, 27, 13);
  ctx.fill();
  ctx.fillStyle = '#ffd93b';
  ctx.fillText(label, diff.x, diff.y - pulse - 24);
}

function drawOverlay(panel, now) {
  const ctx = overlayCtx[panel];
  ctx.clearRect(0, 0, 560, 520);

  if (hunt.hintTarget && (frozen || now < hunt.hintUntil)) {
    const diff = hunt.scene.diffs.find((d) => d.id === hunt.hintTarget);
    if (diff && !hunt.found.has(diff.id)) drawHintLantern(ctx, diff, now);
  }

  for (const diff of hunt.scene.diffs) {
    if (!hunt.found.has(diff.id)) continue;
    const effect = hunt.effects.find((e) => e.kind === 'ring' && e.id === diff.id);
    let scale = 1;
    if (effect) {
      const age = Math.min(1, (now - effect.born) / 320);
      scale = 1.45 - 0.45 * age + Math.sin(age * Math.PI) * 0.08;
    }
    drawFoundRing(ctx, diff, scale);
  }

  for (const effect of hunt.effects) {
    const age = now - effect.born;
    if (effect.kind === 'wrong' && effect.panel === panel && age < 650) {
      const s = 17;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(effect.x - s, effect.y - s);
      ctx.lineTo(effect.x + s, effect.y + s);
      ctx.moveTo(effect.x + s, effect.y - s);
      ctx.lineTo(effect.x - s, effect.y + s);
      ctx.stroke();
      ctx.strokeStyle = '#c81e1e';
      ctx.lineWidth = 7;
      ctx.stroke();
    }
    if (effect.kind === 'float' && age < 1100) {
      const rise = (age / 1100) * 46;
      ctx.globalAlpha = 1 - age / 1100;
      ctx.font = '900 27px "Trebuchet MS", Verdana, sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#22303c';
      ctx.lineWidth = 5;
      ctx.strokeText(effect.text, effect.x, effect.y - 34 - rise);
      ctx.fillStyle = '#ffd93b';
      ctx.fillText(effect.text, effect.x, effect.y - 34 - rise);
      ctx.globalAlpha = 1;
    }
  }

  // The twin loupe mirrors onto both panels at the same scene spot.
  if (hunt.loupe.on && hunt.loupe.visible && hunt.status === 'playing' && !modalOpen) {
    drawLoupe(ctx, panelCanvas[panel], hunt.loupe.x, hunt.loupe.y,
      panel === hunt.loupe.panel ? '🔍 TWIN LOUPE 2.2×' : null);
  }

  const cross = hunt.crosshair;
  if (cross.visible && cross.panel === panel && hunt.status === 'playing' && !hunt.loupe.on) {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cross.x, cross.y, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#0e7c7b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cross.x, cross.y, 17, 0, Math.PI * 2);
    ctx.stroke();
    for (const [dx, dy] of [[0, -26], [0, 26], [-26, 0], [26, 0]]) {
      ctx.beginPath();
      ctx.moveTo(cross.x + dx * 0.72, cross.y + dy * 0.72);
      ctx.lineTo(cross.x + dx, cross.y + dy);
      ctx.stroke();
    }
    ctx.fillStyle = '#e4572e';
    ctx.beginPath();
    ctx.arc(cross.x, cross.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function finishScene() {
  hunt.status = 'complete';
  const timeBonus = hunt.mode.timed ? Math.round(hunt.secondsLeft) * 5 : 250;
  hunt.score += timeBonus;
  const stars = starsFor(hunt);
  progress.stars[hunt.scene.id] = Math.max(progress.stars[hunt.scene.id] || 0, stars);
  progress.unlocked = Math.max(progress.unlocked, Math.min(SCENES.length, hunt.sceneIndex + 2));
  progress.bestScore = Math.max(progress.bestScore, hunt.score);
  saveProgress(progress);
  playComplete();
  renderHud(hunt);
  const hasNext = hunt.sceneIndex + 1 < SCENES.length;
  setTimeout(() => {
    modalOpen = true;
    showComplete(hunt, stars, hasNext,
      () => startScene(hasNext ? hunt.sceneIndex + 1 : 0),
      () => startScene(hunt.sceneIndex),
      openLevels);
  }, frozen ? 0 : 750);
}

function gameOver() {
  hunt.status = 'gameover';
  playGameOver();
  renderHud(hunt);
  modalOpen = true;
  showGameOver(hunt, () => startScene(hunt.sceneIndex), openLevels);
}

/** Mark a point on either panel: the heart of the game. */
function markAt(x, y, panel) {
  if (!hunt || hunt.status !== 'playing' || modalOpen) return;
  const now = performance.now();
  const diff = differenceAt(hunt, x, y);
  if (diff) {
    const points = registerFind(hunt, diff, now);
    hunt.effects.push({ kind: 'ring', id: diff.id, x: diff.x, y: diff.y, born: now });
    hunt.effects.push({ kind: 'float', x: diff.x, y: diff.y, born: now, text: `+${points}` });
    playFound(hunt.combo);
    const left = remainingCount(hunt);
    showToast(left
      ? `<b>+${points}</b> Journal: ✓ ${diffName(diff)} — ${left} to go!`
      : `<b>+${points}</b> ✓ ${diffName(diff)} — that was the last one!`);
    renderHud(hunt);
    if (left === 0) finishScene();
  } else {
    const penalty = registerMistake(hunt);
    hunt.effects.push({ kind: 'wrong', x, y, panel, born: now });
    wraps[panel].classList.remove('shake');
    void wraps[panel].offsetWidth;
    wraps[panel].classList.add('shake');
    playWrong();
    showToast(penalty
      ? `Not a difference — <b>−${penalty}s</b> and the combo breaks.`
      : 'Not a difference — Zen forgives; the combo breaks.');
    renderHud(hunt);
    if (hunt.mode.timed && hunt.secondsLeft <= 0) gameOver();
  }
}

function useHint() {
  if (!hunt || hunt.status !== 'playing' || modalOpen) return;
  const diff = spendHint(hunt, performance.now());
  if (diff) {
    playHint();
    showToast(`🏮 Lantern hint: ${diff.hint}`);
  } else {
    showToast('No lanterns left — trust your eyes, or try Zen!');
  }
  renderHud(hunt);
}

function toggleLoupe() {
  hunt.loupe.on = !hunt.loupe.on;
  if (hunt.loupe.on && !hunt.loupe.visible) {
    hunt.loupe.x = hunt.crosshair.x;
    hunt.loupe.y = hunt.crosshair.y;
    hunt.loupe.visible = true;
  }
  showToast(hunt.loupe.on
    ? '🔍 <b>Twin loupe on</b> — hover either picture, both zoom 2.2×.'
    : 'Twin loupe off.');
  renderHud(hunt);
}

function togglePause() {
  if (!hunt) return;
  if (hunt.status === 'playing' && !modalOpen) {
    hunt.status = 'paused';
    modalOpen = true;
    showPause(hunt, resume, () => startScene(hunt.sceneIndex), openLevels);
  } else if (hunt.status === 'paused') {
    resume();
  }
}

function resume() {
  if (hunt.status === 'paused') hunt.status = 'playing';
  modalOpen = false;
  hideModal();
}

function openLevels() {
  const wasPlaying = hunt.status === 'playing';
  if (wasPlaying) hunt.status = 'paused';
  modalOpen = true;
  showLevels(progress, hunt.sceneIndex,
    (index) => startScene(index),
    () => { modalOpen = false; hideModal(); if (wasPlaying) hunt.status = 'playing'; });
}

function openJournal() {
  const wasPlaying = hunt.status === 'playing';
  if (wasPlaying) hunt.status = 'paused';
  modalOpen = true;
  showJournal(progress, hunt,
    () => { modalOpen = false; hideModal(); if (wasPlaying) hunt.status = 'playing'; });
}

function toggleMute() {
  setMuted(!isMuted());
  document.getElementById('btn-mute').textContent = isMuted() ? 'Sound off' : 'Sound on';
}

function onKey(event) {
  const key = event.key;
  const cross = hunt.crosshair;
  const step = event.shiftKey ? 4 : 16;
  if (key.startsWith('Arrow')) {
    event.preventDefault();
    cross.visible = true;
    if (key === 'ArrowLeft') cross.x = Math.max(8, cross.x - step);
    if (key === 'ArrowRight') cross.x = Math.min(552, cross.x + step);
    if (key === 'ArrowUp') cross.y = Math.max(8, cross.y - step);
    if (key === 'ArrowDown') cross.y = Math.min(512, cross.y + step);
    hunt.loupe.x = cross.x;
    hunt.loupe.y = cross.y;
    hunt.loupe.panel = cross.panel;
    hunt.loupe.visible = true;
  } else if (key === 'Enter' || key === ' ') {
    event.preventDefault();
    cross.visible = true;
    markAt(cross.x, cross.y, cross.panel);
  } else if (key === 'Tab') {
    event.preventDefault();
    cross.panel = 1 - cross.panel;
    cross.visible = true;
    hunt.loupe.panel = cross.panel;
  } else if (key === 'h' || key === 'H') useHint();
  else if (key === 'l' || key === 'L') toggleLoupe();
  else if (key === 'j' || key === 'J') openJournal();
  else if (key === 'p' || key === 'P' || key === 'Escape') togglePause();
  else if (key === 'm' || key === 'M') toggleMute();
  else if (key === 'r' || key === 'R') startScene(hunt.sceneIndex);
  else if (['1', '2', '3', '4', '5', '6'].includes(key)) {
    const index = Number(key) - 1;
    if (index < progress.unlocked) startScene(index);
    else showToast('That scene is still locked.');
  }
}

attachInput({
  onMark: markAt,
  onHover: (x, y, panel) => {
    if (x === null) {
      hunt.crosshair.visible = false;
      hunt.loupe.visible = false;
      return;
    }
    hunt.crosshair = { x, y, panel, visible: true };
    hunt.loupe.x = x;
    hunt.loupe.y = y;
    hunt.loupe.panel = panel;
    hunt.loupe.visible = true;
  },
  onKey,
});

document.getElementById('btn-hint').addEventListener('click', useHint);
document.getElementById('btn-loupe').addEventListener('click', toggleLoupe);
document.getElementById('btn-journal').addEventListener('click', openJournal);
document.getElementById('btn-pause').addEventListener('click', togglePause);
document.getElementById('btn-restart').addEventListener('click', () => startScene(hunt.sceneIndex));
document.getElementById('btn-levels').addEventListener('click', openLevels);
document.getElementById('btn-mute').addEventListener('click', toggleMute);
document.querySelectorAll('#mode-switch button').forEach((button) => {
  button.addEventListener('click', () => setMode(button.dataset.mode));
});

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (hunt.status === 'playing' && !modalOpen && !frozen) {
    hunt.elapsed += dt;
    if (hunt.mode.timed) {
      hunt.secondsLeft -= dt;
      const whole = Math.ceil(hunt.secondsLeft);
      if (whole <= 10 && whole > 0 && whole !== lastTickSecond) {
        lastTickSecond = whole;
        playTick();
      }
      if (hunt.secondsLeft <= 0) {
        hunt.secondsLeft = 0;
        gameOver();
      }
    }
    renderHud(hunt);
  }
  hunt.effects = hunt.effects.filter((e) => now - e.born < 1400);
  drawOverlay(0, now);
  drawOverlay(1, now);
  requestAnimationFrame(frame);
}

// Boot: a screenshot state if asked, otherwise scene 1 ready to play.
const shot = shotFromQuery();
if (shot) {
  frozen = true;
  if (shot.progress) progress = shot.progress;
  startScene(shot.sceneIndex, shot.mode || 'classic');
  hunt.found = new Set(shot.foundIds);
  hunt.secondsLeft = shot.secondsLeft;
  hunt.elapsed = shot.elapsed || 0;
  hunt.score = shot.score;
  hunt.combo = shot.combo;
  hunt.hintsLeft = shot.hintsLeft;
  if (shot.hintId) {
    hunt.hintTarget = shot.hintId;
    hunt.hintUntil = Infinity;
  }
  if (shot.loupe) {
    hunt.loupe = { on: true, visible: true, ...shot.loupe };
  }
  renderHud(hunt);
  if (shot.modal === 'levels') openLevels();
} else {
  startScene(0);
  showToast(`Find <b>7 differences</b> between the twins — ${TOTAL_DIFFERENCES} across 6 scenes!`);
}
requestAnimationFrame(frame);

// A small honest handle for automated play-testing.
window.__spotdiff = {
  scenes: SCENES,
  totalDifferences: TOTAL_DIFFERENCES,
  get hunt() { return hunt; },
  markAt,
  startScene,
  setMode,
  useHint,
  toggleLoupe,
  openJournal,
  openLevels,
};
