// hud.js — header counter, mode switch, timer bar, journal bar, toast,
// and the level / journal / pause / complete / game-over modals.

import { SCENES, TOTAL_DIFFERENCES } from './scenes.js';
import { remainingCount, formatClock } from './game-state.js';
import { journalChips, journalBook } from './journal.js';

const el = (id) => document.getElementById(id);

export function renderHud(hunt) {
  const left = remainingCount(hunt);
  el('scene-subtitle').textContent =
    `Scene ${hunt.sceneIndex + 1} of 6 · ${hunt.scene.name} · ${hunt.scene.difficulty} · ${TOTAL_DIFFERENCES} differences in all`;
  el('left-count').textContent = left === 1 ? '1 LEFT' : `${left} LEFT`;
  el('found-count').textContent = `${hunt.found.size} of ${hunt.scene.diffs.length} found`;
  const zen = !hunt.mode.timed;
  el('timer-label').textContent = zen ? 'Zen time' : hunt.mode.id === 'blitz' ? 'Blitz clock' : 'Time';
  el('timer').textContent = zen ? formatClock(hunt.elapsed) : formatClock(hunt.secondsLeft);
  el('score').textContent = hunt.score.toLocaleString('en-US');
  el('combo').textContent = `×${hunt.combo}`;
  el('hint-count').textContent = hunt.hintsLeft > 90 ? '∞' : hunt.hintsLeft;
  el('mode-blurb').textContent = hunt.mode.blurb;
  document.querySelectorAll('#mode-switch button').forEach((button) => {
    button.classList.toggle('active', button.dataset.mode === hunt.mode.id);
  });
  const loupeButton = el('btn-loupe');
  loupeButton.classList.toggle('active', hunt.loupe.on);
  loupeButton.setAttribute('aria-pressed', String(hunt.loupe.on));
  const bar = el('timer-bar');
  if (zen) {
    bar.style.width = '100%';
    bar.classList.remove('low');
    bar.classList.add('zen');
  } else {
    bar.classList.remove('zen');
    bar.style.width = `${Math.max(0, (hunt.secondsLeft / hunt.secondsTotal) * 100)}%`;
    bar.classList.toggle('low', hunt.secondsLeft <= 30);
  }
  el('timer').parentElement.classList.toggle('danger', !zen && hunt.secondsLeft <= 30);
  el('journal-chips').innerHTML = journalChips(hunt);
}

let toastTimer = 0;
export function showToast(html, ms = 2400) {
  const toast = el('toast');
  toast.innerHTML = html;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), ms);
}

export function hideModal() {
  el('modal').classList.add('hidden');
  el('modal-card').innerHTML = '';
}

function showModal(html) {
  el('modal-card').innerHTML = html;
  el('modal').classList.remove('hidden');
  return el('modal-card');
}

function starRow(stars) {
  return '★'.repeat(stars) + '☆'.repeat(3 - stars);
}

/** Level select: a live thumbnail of each of the six scenes. */
export function showLevels(progress, currentIndex, onPick, onClose) {
  const card = showModal(`
    <h2>Choose your hunt</h2>
    <p>Six scenes, rising difficulty — ${TOTAL_DIFFERENCES} differences in all.
       Best score so far: <b>${progress.bestScore.toLocaleString('en-US')}</b></p>
    <div class="level-grid"></div>
    <div class="modal-buttons"><button class="secondary" data-act="close">Back to the hunt</button></div>`);
  const grid = card.querySelector('.level-grid');
  SCENES.forEach((scene, index) => {
    const locked = index >= progress.unlocked;
    const button = document.createElement('button');
    button.className = `level-card${locked ? ' locked' : ''}${index === currentIndex ? ' current' : ''}`;
    button.innerHTML = `
      <canvas width="560" height="520"></canvas>
      <h3>${index + 1}. ${scene.name}</h3>
      <p>${scene.difficulty} · ${scene.diffs.length} differences</p>
      <div class="stars">${locked ? '🔒 locked' : starRow(progress.stars[scene.id] || 0)}</div>`;
    const thumb = button.querySelector('canvas').getContext('2d');
    scene.paint(thumb, 0, new Set());
    button.addEventListener('click', () => {
      if (locked) {
        showToast('Finish the scene before this one to unlock it.');
        return;
      }
      onPick(index);
    });
    grid.appendChild(button);
  });
  card.querySelector('[data-act="close"]').addEventListener('click', onClose);
}

/** The full difference journal across all six scenes. */
export function showJournal(progress, hunt, onClose) {
  const card = showModal(`${journalBook(SCENES, progress, hunt)}
    <div class="modal-buttons"><button data-act="close">Back to the hunt</button></div>`);
  card.querySelector('[data-act="close"]').addEventListener('click', onClose);
}

export function showPause(hunt, onResume, onRestart, onLevels) {
  const card = showModal(`
    <h2>Paused</h2>
    <p>${hunt.scene.name} waits. Take a breath — ${
      hunt.mode.timed ? 'the clock is stopped.' : 'Zen has no clock to stop.'}</p>
    <div class="modal-buttons">
      <button data-act="resume">Resume</button>
      <button class="secondary" data-act="restart">Restart scene</button>
      <button class="secondary" data-act="levels">6 Scenes</button>
    </div>`);
  card.querySelector('[data-act="resume"]').addEventListener('click', onResume);
  card.querySelector('[data-act="restart"]').addEventListener('click', onRestart);
  card.querySelector('[data-act="levels"]').addEventListener('click', onLevels);
}

export function showComplete(hunt, stars, hasNext, onNext, onReplay, onLevels) {
  const spare = hunt.mode.timed
    ? `with ${formatClock(hunt.secondsLeft)} to spare`
    : `in a calm ${formatClock(hunt.elapsed)} of Zen`;
  const card = showModal(`
    <h2>${hunt.scene.name} — solved!</h2>
    <div class="big-stars">${starRow(stars)}</div>
    <p>All ${hunt.scene.diffs.length} differences found ${spare}
       · ${hunt.mistakes} wrong click${hunt.mistakes === 1 ? '' : 's'} · score <b>${hunt.score.toLocaleString('en-US')}</b></p>
    <div class="modal-buttons">
      ${hasNext ? '<button data-act="next">Next scene →</button>' : '<button data-act="next">You finished all six scenes!</button>'}
      <button class="secondary" data-act="replay">Replay</button>
      <button class="secondary" data-act="levels">6 Scenes</button>
    </div>`);
  card.querySelector('[data-act="next"]').addEventListener('click', onNext);
  card.querySelector('[data-act="replay"]').addEventListener('click', onReplay);
  card.querySelector('[data-act="levels"]').addEventListener('click', onLevels);
}

export function showGameOver(hunt, onRetry, onLevels) {
  const left = remainingCount(hunt);
  const card = showModal(`
    <h2>${hunt.mode.id === 'blitz' ? 'Blitz over!' : "Time's up!"}</h2>
    <p>${left} difference${left === 1 ? '' : 's'} still hiding in ${hunt.scene.name}.
       Score <b>${hunt.score.toLocaleString('en-US')}</b> — the twins win this round.</p>
    <div class="modal-buttons">
      <button data-act="retry">Try again</button>
      <button class="secondary" data-act="levels">6 Scenes</button>
    </div>`);
  card.querySelector('[data-act="retry"]').addEventListener('click', onRetry);
  card.querySelector('[data-act="levels"]').addEventListener('click', onLevels);
}
