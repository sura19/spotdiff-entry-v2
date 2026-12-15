// journal.js — the difference journal: a checklist naming every find.
// Found differences are written in; the rest stay as numbered blanks,
// so the journal itself never gives a hiding place away.

/** Short display name for a difference, from its id or explicit name. */
export function diffName(diff) {
  if (diff.name) return diff.name;
  return diff.id
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/** One journal chip per difference of the current hunt. */
export function journalChips(hunt) {
  return hunt.scene.diffs.map((diff, index) => {
    const found = hunt.found.has(diff.id);
    return `<span class="chip${found ? ' found' : ''}">${
      found ? `✓ ${diffName(diff)}` : `${index + 1} · · ·`
    }</span>`;
  }).join('');
}

/** Full journal modal body: every scene, its finds and its stars. */
export function journalBook(scenes, progress, hunt) {
  const rows = scenes.map((scene, index) => {
    const isCurrent = index === hunt.sceneIndex;
    const foundHere = isCurrent ? hunt.found.size : 0;
    const stars = progress.stars[scene.id] || 0;
    const names = scene.diffs.map((diff) => {
      const known = isCurrent && hunt.found.has(diff.id);
      return `<span class="chip small${known ? ' found' : ''}">${known ? `✓ ${diffName(diff)}` : '· · ·'}</span>`;
    }).join('');
    return `<div class="journal-row${isCurrent ? ' current' : ''}">
      <h3>${index + 1}. ${scene.name} <small>${scene.difficulty} · ${scene.diffs.length} differences${
        isCurrent ? ` · ${foundHere} found now` : ''} · ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</small></h3>
      <div class="journal-chips">${names}</div>
    </div>`;
  }).join('');
  const total = scenes.reduce((n, s) => n + s.diffs.length, 0);
  return `<h2>Difference journal</h2>
    <p>Six scenes, ${total} differences. Every find is written in by name;
       the blanks keep their secrets.</p>
    <div class="journal-book">${rows}</div>`;
}
