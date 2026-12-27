import { describe, expect, it } from 'vitest';
import { cases } from '../src/data/cases';
import { endingsOf, gameReducer, initialState, totals, type GameState, type Run } from '../src/state/engine';
import { decodeSaveCode, encodeSaveCode } from '../src/state/saveCode';
import { parseState } from '../src/state/storage';

const case1 = 'case-01-schwimmbad';
const case5 = 'case-05-tiergarten-code';

const run = (values: Partial<Run>): Run => ({
  node: '', visited: [], clues: [], unread: 0, freshClue: null, riddles: {}, badgesBefore: [], rankBefore: 0, ...values,
});

const halfway: GameState = {
  ...initialState,
  lang: 'en',
  lastCase: case5,
  runs: {
    [case1]: run({ node: 'bahnenplan', visited: ['start', 'spuren', 'bahnenplan'], clues: ['flossenspur'], riddles: { bahnenplan: { tries: 2, solved: true } } }),
  },
  records: {
    [case1]: { clues: ['flossenspur', 'poliertuch'], endings: ['ende-otter'], riddles: ['bahnenplan'] },
    [case5]: { clues: [], endings: ['ending-master'], riddles: ['number-stone'] },
  },
};
/** Issued by v1.1.0. It must keep working for as long as codes start with LAURA1. */
const GOLDEN = 'LAURA1-4P1G-A1F0-J21Y-8M40-G880';

const everything: GameState = {
  ...initialState,
  lastCase: case1,
  runs: Object.fromEntries(cases.map((c) => [c.id, run({ node: c.start, visited: c.nodes.map((n) => n.id), clues: c.clues.map((x) => x.id) })])),
  records: Object.fromEntries(cases.map((c) => [c.id, {
    clues: c.clues.map((x) => x.id),
    endings: endingsOf(c).map((e) => e.id),
    riddles: c.nodes.filter((n) => n.kind === 'riddle').map((n) => n.id),
  }])),
};

const load = (code: string, into: GameState = initialState): GameState => {
  const result = decodeSaveCode(code);
  if (!result.ok) throw new Error(result.reason);
  return gameReducer(into, { type: 'importProgress', progress: result.progress });
};

describe('save code', () => {
  it('carries records, unfinished cases and the last case to a fresh device', () => {
    const restored = load(encodeSaveCode(halfway));
    expect(restored.records).toEqual(halfway.records);
    expect(restored.lastCase).toBe(case5);
    expect(restored.runs[case1]).toMatchObject({
      node: 'bahnenplan', visited: ['start', 'spuren', 'bahnenplan'], clues: ['flossenspur'], riddles: { bahnenplan: { solved: true } },
    });
    expect(restored.lang).toBe('de');
  });

  it('restores a finished game completely and survives being saved again', () => {
    const restored = load(encodeSaveCode(everything));
    expect(restored.records).toEqual(everything.records);
    expect(totals(restored)).toEqual(totals(everything));
    expect(parseState(JSON.stringify(restored))).toEqual(restored);
    expect(encodeSaveCode(restored)).toBe(encodeSaveCode(everything));
  });

  it('stays short enough to copy by hand', () => {
    expect(encodeSaveCode(initialState).length).toBeLessThanOrEqual(20);
    expect(encodeSaveCode(halfway).length).toBeLessThanOrEqual(45);
    expect(encodeSaveCode(everything).length).toBeLessThanOrEqual(100);
    expect(encodeSaveCode(everything)).toMatch(/^LAURA1(-[0-9A-HJKMNP-TV-Z]{1,4})+$/);
  });

  it('keeps reading and writing codes in the published format', () => {
    expect(encodeSaveCode(halfway)).toBe(GOLDEN);
    expect(load(GOLDEN).records).toEqual(halfway.records);
  });

  it('forgives small letters, other separators and look-alike characters', () => {
    const messy = ` ${GOLDEN.toLowerCase().replaceAll('-', ' – ').replaceAll('0', 'o').replaceAll('1', 'l')}\n`;
    expect(decodeSaveCode(messy)).toEqual(decodeSaveCode(GOLDEN));
  });

  it.each([
    ['', 'empty'],
    [' - ', 'empty'],
    ['hello', 'invalid'],
    ['LAURA', 'invalid'],
    ['LAURA1', 'invalid'],
    ['LAURA1-0000', 'invalid'],
    ['LAURA1-0000-0000-0000', 'invalid'],
    ['LAURA1-UUUU-UUUU', 'invalid'],
    ['{"version":1}', 'invalid'],
    ['LAURA2-ABCD', 'newer'],
    ['9'.repeat(5000), 'invalid'],
  ])('rejects %j as %s', (text, reason) => {
    expect(decodeSaveCode(text)).toEqual({ ok: false, reason });
  });

  it('notices every wrong, missing, added or swapped character', () => {
    const symbols = GOLDEN.slice('LAURA1-'.length).replaceAll('-', '');
    const rejects = (changed: string) => expect(decodeSaveCode(`LAURA1${changed}`).ok, changed).toBe(false);
    for (let i = 0; i < symbols.length; i += 1) {
      for (const symbol of '0123456789ABCDEFGHJKMNPQRSTVWXYZ') {
        if (symbol !== symbols[i]) rejects(symbols.slice(0, i) + symbol + symbols.slice(i + 1));
      }
      rejects(symbols.slice(0, i) + symbols.slice(i + 1));
      const swapped = symbols.slice(0, i) + (symbols[i + 1] ?? '') + (symbols[i] ?? '') + symbols.slice(i + 2);
      if (swapped !== symbols) rejects(swapped);
    }
    rejects(`${symbols}0`);
    rejects(symbols + symbols);
  });

  it('adds to the progress on the device and never takes anything away', () => {
    const merged = load(encodeSaveCode(halfway), { ...everything, textSize: 'large' });
    expect(merged.records).toEqual(everything.records);
    expect(merged.runs).toEqual(everything.runs);
    expect(merged.textSize).toBe('large');
    expect(load(encodeSaveCode(initialState), halfway)).toEqual(halfway);
  });

  it('replaces a playthrough that got less far', () => {
    const early = { ...initialState, runs: { [case1]: run({ node: 'start', visited: ['start'] }) } };
    expect(load(encodeSaveCode(halfway), early).runs[case1]?.node).toBe('bahnenplan');
  });

  it('leaves the language, text size and sound out of the code', () => {
    expect(encodeSaveCode({ ...halfway, lang: 'de', textSize: 'large', sound: true })).toBe(encodeSaveCode(halfway));
  });
});
