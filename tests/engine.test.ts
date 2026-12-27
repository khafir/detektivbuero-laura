import { describe, expect, it } from 'vitest';
import pkg from '../package.json';
import { cases } from '../src/data/cases';
import { ui } from '../src/i18n/ui';
import { earnedBadges, endingsOf, gameReducer, initialState, RANK_THRESHOLDS, rankOf, totals, type GameAction, type GameState } from '../src/state/engine';
import { parseState } from '../src/state/storage';
import { APP_VERSION, LAST_UPDATED } from '../src/version';

const caseId = 'case-01-schwimmbad';
const play = (actions: GameAction[], from: GameState = initialState) => actions.reduce(gameReducer, from);
const choose = (from: string, choiceId: string): GameAction => ({ type: 'choose', caseId, from, choiceId });
const solve = (correct: boolean): GameAction => ({ type: 'answerRiddle', caseId, nodeId: 'bahnenplan', correct });

const toRiddle: GameAction[] = [
  { type: 'startCase', caseId },
  choose('start', 'boden'),
  choose('spuren', 'umkleide'),
  choose('umkleide', 'bank'),
  choose('bank', 'pawlak'),
  choose('pawlak', 'schuppen'),
];
const toMaster: GameAction[] = [
  ...toRiddle,
  solve(false),
  solve(true),
  { type: 'continueRiddle', caseId, nodeId: 'bahnenplan' },
  choose('schuppen', 'nachdenken'),
  choose('ueberlegen', 'timo'),
  choose('timo', 'zusammen'),
];

const complete: GameState = {
  ...initialState,
  records: Object.fromEntries(
    cases.map((c) => [c.id, { clues: c.clues.map((x) => x.id), endings: endingsOf(c).map((e) => e.id), riddles: ['x'] }]),
  ),
};

describe('playing a case', () => {
  it('collects clues, counts unread ones and clears them when the notebook opens', () => {
    const state = play(toRiddle);
    expect(state.runs[caseId]).toMatchObject({ node: 'bahnenplan', clues: ['flossenspur', 'poliertuch', 'ausleihliste'], unread: 3 });
    expect(play([{ type: 'readNotebook', caseId }], state).runs[caseId]?.unread).toBe(0);
  });

  it('reaches the master ending and awards rank and badges', () => {
    const state = play(toMaster);
    expect(state.runs[caseId]?.node).toBe('ende-meister');
    expect(state.runs[caseId]?.riddles.bahnenplan).toEqual({ tries: 1, solved: true });
    expect(totals(state)).toMatchObject({ clues: 3, endings: 1, solved: 1, points: 6 });
    expect(rankOf(state).index).toBe(1);
    expect(earnedBadges(state)).toEqual(['first-clue', 'riddle', 'first-case', caseId]);
  });

  it('ignores stale, unknown and locked choices', () => {
    const state = play([{ type: 'startCase', caseId }]);
    expect(play([choose('spuren', 'umkleide')], state)).toBe(state);
    expect(play([choose('start', 'nope')], state)).toBe(state);
    const early = play([
      choose('start', 'leute'), choose('nele', 'fragen'), choose('nele-tipp', 'schuppen'), solve(true),
      { type: 'continueRiddle', caseId, nodeId: 'bahnenplan' }, choose('schuppen', 'nachdenken'),
    ], state);
    expect(early.runs[caseId]?.node).toBe('ueberlegen');
    expect(play([choose('ueberlegen', 'timo')], early)).toBe(early);
  });

  it('does not continue past an unsolved riddle', () => {
    const state = play(toRiddle);
    expect(play([{ type: 'continueRiddle', caseId, nodeId: 'bahnenplan' }], state)).toBe(state);
  });

  it('switches language without touching the run', () => {
    const state = play(toRiddle);
    const english = play([{ type: 'setLang', lang: 'en' }], state);
    expect(english.runs).toBe(state.runs);
    expect(english.records).toBe(state.records);
  });

  it('keeps discoveries when a case is replayed', () => {
    const state = play([...toMaster, { type: 'startCase', caseId }]);
    expect(state.runs[caseId]).toMatchObject({ node: 'start', clues: [] });
    expect(state.records[caseId]).toMatchObject({ endings: ['ende-meister'], riddles: ['bahnenplan'] });
  });

  it('resets progress but keeps preferences', () => {
    const state = play([{ type: 'setLang', lang: 'en' }, { type: 'setTextSize', textSize: 'large' }, ...toMaster, { type: 'resetProgress' }]);
    expect(state).toMatchObject({ lang: 'en', textSize: 'large', runs: {}, records: {} });
  });
});

describe('ranks and badges', () => {
  it('names every rank in both languages', () => {
    expect(ui.de.ranks.length).toBe(RANK_THRESHOLDS.length);
    expect(ui.en.ranks.length).toBe(RANK_THRESHOLDS.length);
  });

  it('gives the top rank and every badge for finding everything', () => {
    expect(rankOf(complete).index).toBe(RANK_THRESHOLDS.length - 1);
    expect(earnedBadges(complete)).toHaveLength(5 + cases.length);
  });
});

describe('saved games', () => {
  it('survives a round trip', () => {
    const state = play([{ type: 'setLang', lang: 'en' }, ...toMaster]);
    const restored = parseState(JSON.stringify(state));
    expect(restored.runs[caseId]?.node).toBe('ende-meister');
    expect(restored.records).toEqual(state.records);
    expect(parseState(JSON.stringify(restored))).toEqual(restored);
  });

  it.each([null, '', 'not json', '[]', '42', 'null', '{"runs":[],"records":7}'])('falls back safely for %j', (text) => {
    expect(parseState(text)).toEqual(initialState);
  });

  it('drops unknown nodes, clues and endings but keeps the rest', () => {
    const state = parseState(JSON.stringify({
      lang: 'en',
      runs: { [caseId]: { node: 'gone' }, 'case-02-tanzschuh': { node: 'carla', clues: ['puderspur', 'fake', 3], unread: 99 } },
      records: { [caseId]: { clues: ['flossenspur', 'fake'], endings: ['start', 'ende-otter'] }, 'case-99': { clues: ['x'] } },
    }));
    expect(state.lang).toBe('en');
    expect(Object.keys(state.runs)).toEqual(['case-02-tanzschuh']);
    expect(state.runs['case-02-tanzschuh']).toMatchObject({ node: 'carla', clues: ['puderspur'], unread: 1 });
    expect(state.records).toEqual({ [caseId]: { clues: ['flossenspur'], endings: ['ende-otter'], riddles: [] } });
  });
});

describe('interface texts', () => {
  it('has a matching, non-empty English text for every German one', () => {
    const shape = (value: unknown): unknown =>
      typeof value === 'object' && value !== null ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)])) : typeof value;
    expect(shape(ui.en)).toEqual(shape(ui.de));
    expect(JSON.stringify(ui)).not.toMatch(/""/);
  });
});

describe('version', () => {
  it('matches the package and has a calendar date', () => {
    expect(APP_VERSION).toBe(pkg.version);
    expect(LAST_UPDATED).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
