# Detektivbüro Laura

An interactive choose-your-own-adventure detective game for young readers, in German (default) and English.
It runs entirely in the browser: no backend, no accounts, no external requests. Fonts and artwork ship with the app, and progress is kept in `localStorage`.

Five cases, each with one master ending and two alternate endings, a printable detective ID, a secret code decoder, and a save code that moves progress to another device.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 22.13 or newer) |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Check types |
| `npm run lint` | Lint |
| `npm test` | Unit and story-integrity tests |
| `npm run test:e2e` | Playwright tests on four screen sizes in Chromium and WebKit. Builds the app first. Run `npx playwright install chromium webkit` once |
| `npm run build` | Production build in `dist/` |

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/types.ts` | The case schema |
| `src/data/cases/` | One self-contained file per case, plus the registry `index.ts` |
| `src/state/engine.ts` | Game rules: reducer, ranks, badges, locked choices |
| `src/state/storage.ts` | Loading and saving. Damaged or outdated saves are repaired, not fatal |
| `src/state/saveCode.ts` | Writing and reading save codes |
| `src/lib/` | Small helpers without game rules: ciphers, clipboard, sounds, modal behaviour |
| `src/i18n/` | Interface texts in both languages |
| `src/art/` | All illustrations as inline SVG |
| `src/components/` | Case board, story reader, notebook, riddles, detective ID, decoder, settings |
| `public/` | App icons and the manifest for the home screen |

## Adding a case

1. Create `src/data/cases/case-06-your-title.ts` and export a `DetectiveCase`:

```ts
import type { DetectiveCase } from '../types';

export const case06: DetectiveCase = {
  id: 'case-06-your-title', // used in the URL and in saved games, never change it later
  number: 6,
  emblem: 'owl', // cover art and badge emblem
  title: { de: '…', en: '…' },
  tagline: { de: '…', en: '…' },
  place: { de: '…', en: '…' },
  start: 'start', // id of the first node
  badge: { title: { de: '…', en: '…' }, description: { de: '…', en: '…' } },
  clues: [{ id: 'key', icon: 'key', title: { de: '…', en: '…' }, note: { de: '…', en: '…' } }],
  nodes: [/* see below */],
};
```

2. Register it in `src/data/cases/index.ts` by adding it at the end of the `cases` array.
3. Run `npm test`. The integrity tests pick up the new case automatically.

The case board, badge wall, totals and saved games need no further changes. Only the totals expected in `e2e/game.spec.ts` (`0 / 20` clues, `1 / 15` endings, five case files) must be updated.

### Changing a published case

Save codes store clues, endings and nodes by their position. Add new ones at the end of their list and never reorder or remove any, otherwise codes that players wrote down would point to the wrong thing. A test pins one code to catch this.

### Nodes

Every node has an `id`, a `scene` (the illustration), an optional `mood` (`clear`, `mystery`, `warm` or `party`), an optional `cast` (characters drawn left to right), a `title`, and a `text` with one string per paragraph. A `clue` enters the notebook when the player arrives. An optional `funFact` appears in a small box below the text.

| `kind` | Extra fields |
| --- | --- |
| `scene` | `choices` |
| `riddle` | `riddle`, `onSolved` (where the story continues) and `choices` (ways to leave it unsolved) |
| `ending` | `rank` (`master` or `alternate`) and `teaser` (a nudge shown while the ending is undiscovered), optionally `bonusCode` (a secret message with every letter shifted one step forward) |

A choice has an `id`, a `label` and a target `to`. Two optional fields react to the clues held in the current playthrough:

- `requires: ['clue-id']` shows the choice as locked, without giving away its text, until the player holds those clues.
- `hiddenWith: 'clue-id'` removes the choice once the player holds that clue.

### Riddles

| `type` | Player input | `solution` |
| --- | --- | --- |
| `code` | Number wheels, with a table and a note as evidence | A string of digits |
| `steps` | Dance-step plates, with bars that follow a rule | A list of `left`, `right`, `jump`, `clap` |
| `word` | Letter tiles, with a list of lines as evidence | One word per language |
| `cipher` | Letter tiles, with a row of numbers where A = 1 and B = 2. Links to the decoder | One word per language |

Give each riddle at least three `hints`, from gentle to very clear. Each wrong try shows the next one.

### What the tests require

- 12 to 16 nodes, 3 or 4 clues, at least one riddle, one master ending and two alternate endings
- Every link and clue id exists, and every node, clue and ending can be reached in real play
- The player can never get stuck: the master ending stays reachable until an ending is chosen
- German and English text everywhere, with the correct quotation marks („…“ and “…”)

### New artwork

To use a new scene, add its name to `SceneId` in `types.ts`, draw the backdrop in `src/art/`, and list it in `SCENES` in `SceneArt.tsx` with the places where characters may stand. On phones the sides are cropped, so keep characters between x = 150 and x = 650. New characters, clue icons and cover emblems work the same way: extend the type, and the compiler points to the places that need a drawing.

## Releasing

Update `version` in `package.json` and `LAST_UPDATED` (Berlin date) in `src/version.ts`. Both appear in the footer.
