// main.ts — Pasar Pagi Twins v2 entry point (Node 22).
// Six scenes, 58 differences, Classic/Blitz/Zen, twin loupe and journal.
// Copies the playable game and its screenshots
// to the output directory and writes dossier.json through the vendored
// make.fun game helper. Standard library only; both grader runs write the
// same bytes because the copy and the dossier are pure functions of the repo.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The caps this competition's gate holds the dossier to.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntryTree(name: string): void {
  cpSync(join(here, name), join(outputDir, name), { recursive: true });
}

if (!existsSync(join(here, 'game', 'index.html'))) {
  throw new Error('game/index.html is missing; nothing playable to hand in');
}

mkdirSync(outputDir, { recursive: true });
copyEntryTree('game');
copyEntryTree('screenshots');

const dossier = buildDossier(here, DOSSIER_CAPS);
writeFileSync(join(outputDir, 'dossier.json'), dossier);

const gameFiles = readdirSync(join(outputDir, 'game'), { recursive: true }).length;
const shotFiles = readdirSync(join(outputDir, 'screenshots')).length;
console.log(
  `Pasar Pagi Twins v2 (6 scenes, 58 differences): ${gameFiles} game entries + ` +
  `${shotFiles} screenshots copied, dossier.json ${dossier.length} bytes`,
);
