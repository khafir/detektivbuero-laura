import { cases } from '../data/cases';
import type { DetectiveCase } from '../data/types';
import { endingsOf, findNode, initialState, type CaseRecord, type GameState, type Run } from './engine';

export const STORAGE_KEY = 'detektivbuero-laura:v1';

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const known = (value: unknown, valid: readonly string[]): string[] =>
  Array.isArray(value) ? valid.filter((id) => value.includes(id)) : [];

const count = (value: unknown): number =>
  typeof value === 'number' && Number.isInteger(value) && value > 0 ? value : 0;

function parseRun(value: unknown, c: DetectiveCase): Run | null {
  if (!isObject(value) || typeof value.node !== 'string' || !findNode(c, value.node)) return null;
  const clueIds = c.clues.map((clue) => clue.id);
  // Keeps the order in which the clues were found.
  const clues = Array.isArray(value.clues)
    ? [...new Set(value.clues.filter((id): id is string => typeof id === 'string' && clueIds.includes(id)))]
    : [];
  const riddles: Run['riddles'] = {};
  for (const node of c.nodes) {
    const saved = isObject(value.riddles) ? value.riddles[node.id] : undefined;
    if (node.kind === 'riddle' && isObject(saved)) {
      riddles[node.id] = { tries: count(saved.tries), solved: saved.solved === true };
    }
  }
  return {
    node: value.node,
    visited: known(value.visited, c.nodes.map((n) => n.id)),
    clues,
    unread: Math.min(count(value.unread), clues.length),
    freshClue: typeof value.freshClue === 'string' && clues.includes(value.freshClue) ? value.freshClue : null,
    riddles,
    badgesBefore: Array.isArray(value.badgesBefore)
      ? value.badgesBefore.filter((id): id is string => typeof id === 'string')
      : [],
    rankBefore: count(value.rankBefore),
  };
}

function parseRecord(value: unknown, c: DetectiveCase): CaseRecord {
  const saved = isObject(value) ? value : {};
  return {
    clues: known(saved.clues, c.clues.map((clue) => clue.id)),
    endings: known(saved.endings, endingsOf(c).map((e) => e.id)),
    riddles: known(saved.riddles, c.nodes.filter((n) => n.kind === 'riddle').map((n) => n.id)),
  };
}

/** Rebuilds a valid state from saved text. Unknown or damaged parts are dropped, the rest survives. */
export function parseState(text: string | null): GameState {
  if (!text) return initialState;
  let saved: unknown;
  try {
    saved = JSON.parse(text);
  } catch {
    return initialState;
  }
  if (!isObject(saved)) return initialState;
  const state: GameState = {
    version: 1,
    lang: saved.lang === 'en' ? 'en' : 'de',
    textSize: saved.textSize === 'large' ? 'large' : 'normal',
    sound: saved.sound === true,
    lastCase: cases.find((c) => c.id === saved.lastCase)?.id ?? null,
    runs: {},
    records: {},
  };
  for (const c of cases) {
    const run = isObject(saved.runs) ? parseRun(saved.runs[c.id], c) : null;
    if (run) state.runs[c.id] = run;
    if (isObject(saved.records) && saved.records[c.id]) {
      state.records[c.id] = parseRecord(saved.records[c.id], c);
    }
  }
  return state;
}

/** Storage can be blocked (private mode, full disk). The game then simply runs without saving. */
export function loadState(): GameState {
  try {
    return parseState(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return initialState;
  }
}

export function saveState(state: GameState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    return;
  }
}
