# Pasar Pagi Twins — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sura19/spotdiff-entry-v2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sura19/spotdiff-entry-v2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game that runs offline in a desktop
browser from its own files. Two near-identical pictures sit side by side;
click either one to ring a difference. Every scene is drawn procedurally on
canvas by the game's own code — no image assets, no fonts, no network.

## The six hunts — 58 differences

| Scene | Difficulty | Differences | Classic clock |
| --- | --- | --- | --- |
| 1. Pasar Pagi (morning market) | Easy | 7 | 3:00 |
| 2. The Glasshouse | Medium | 8 | 3:30 |
| 3. Harbour at Dusk | Hard | 9 | 4:00 |
| 4. The Night Library | Expert | 10 | 4:30 |
| 5. Warung Kopi (late-night coffee stall) | Expert+ | 12 | 5:00 |
| 6. Kereta Senja (the dusk train) | Master | 12 | 5:30 |

58 differences in all, hidden by design: a price sign that changed overnight,
a cat that left its crate, a menu that got pricier, a station sign with one
wrong letter. Finishing a scene unlocks the next and earns up to three stars
for speed and accuracy; progress is kept in `localStorage`.

## Three modes

- **◐ Classic** — the full clock, −5s per wrong click, combos to ×5.
- **⚡ Blitz** — 45% of the clock, −10s per wrong click, combos to ×8.
- **❀ Zen** — no clock, no penalty, endless lantern hints; just hunt.

## How to play

- **Mouse:** click either picture to mark a difference. A correct find rings
  both panels with a chime and is written into the **difference journal** by
  name; the journal bar under the panels names every find and keeps the rest
  as numbered blanks. Press **J** for the full journal across all six scenes.
- **🔍 Twin loupe (L):** a 2.2× magnifier mirrored on both panels at the same
  spot, so a small difference can be studied side by side.
- **🏮 Lantern hints:** limited per scene in Classic/Blitz (H or the button) —
  a dashed lantern pulse shows the neighbourhood, never the exact spot.
- **Keyboard:** arrows move the crosshair (and the loupe), Enter/Space marks,
  Tab switches panel, L loupe, H hint, J journal, P pause, R restart, M mute,
  1–6 jump to an unlocked scene.
- The big counter always shows how many differences are **LEFT**; the timer
  bar shrinks and turns red under 30 seconds (in Zen it rests, teal).

## Run it

Open `game/index.html` in a desktop browser — that's it. Or run the entry
program with Node 22, which copies `game/` and `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json`:

```sh
node main.ts
```

## Source layout

One clear job per file under `game/src/`:

- `main.js` — boot, render loop, marking, loupe, modes, modals
- `modes.js` — Classic / Blitz / Zen rules (clock, penalty, combo cap)
- `magnifier.js` — the twin loupe, mirrored on both panels
- `journal.js` — the difference journal checklist, bar and book
- `game-state.js` — hunt state, scoring, combo, hints, saved progress
- `hud.js` — counter, mode switch, timer bar, journal bar, modals
- `input.js` — mouse clicks on either panel, keyboard crosshair
- `audio.js` — WebAudio synth chimes, thuds and fanfares (no audio files)
- `scenes.js` — the six hunts in rising difficulty (58 differences)
- `scene-market.js`, `scene-glasshouse.js`, `scene-harbour.js`,
  `scene-library.js`, `scene-warung.js`, `scene-kereta.js` — one procedural
  painter per scene, each with its explicit list of differences
- `draw-helpers.js` — shared canvas primitives
- `shots.js` — deterministic screenshot states (`?shot=cover` etc.), each
  reachable in normal play

`vendor/makefun-game.ts` is the competition kit's dossier helper, copied
unchanged. Screenshots in `screenshots/` are real renders of this code.

MIT licensed — see `LICENSE`.
