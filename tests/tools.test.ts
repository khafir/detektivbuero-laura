import { describe, expect, it } from 'vitest';
import { decoderText } from '../src/i18n/decoder';
import { convert, translate, type CipherDirection, type CipherMode } from '../src/lib/cipher';
import { assignSealSlots } from '../src/lib/seals';

const modes: CipherMode[] = ['numbers', 'plus1', 'minus1'];

describe('secret codes', () => {
  it.each([
    ['LAURA', 'numbers', '12-1-21-18-1'],
    ['LAURA', 'plus1', 'MBVSB'],
    ['LAURA', 'minus1', 'KZTQZ'],
    ['HALLO MAMA', 'numbers', '8-1-12-12-15 / 13-1-13-1'],
    ['Zoë & Käthe', 'plus1', 'APF & LBFUIF'],
    ['Süße', 'numbers', '19-21-5-19-19-5'],
  ] as const)('writes %s with %s as %s', (message, mode, code) => {
    expect(translate(message, mode, 'encode')).toBe(code);
  });

  it.each(modes)('reads back what it wrote with %s', (mode) => {
    const message = 'THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG';
    expect(translate(translate(message, mode, 'encode'), mode, 'decode')).toBe(message);
  });

  it('marks numbers outside 1 to 26 instead of guessing', () => {
    expect(convert('3-0-27', 'numbers', 'decode').map((tile) => tile.kind)).toEqual(['letter', 'error', 'error']);
  });

  it('has examples that decode to words and mean the same in both languages', () => {
    for (const lang of ['de', 'en'] as const) {
      const { examples } = decoderText[lang];
      for (const mode of modes) {
        for (const direction of ['decode', 'encode'] satisfies CipherDirection[]) {
          for (const example of examples[mode][direction]) {
            expect(convert(example, mode, direction).every((tile) => tile.kind !== 'error'), example).toBe(true);
          }
        }
        expect(examples[mode].decode.map((example) => translate(example, mode, 'decode'))[0]).toMatch(/^(MILAN|LAURA)$/);
      }
    }
    expect(translate('IFMMP NVN', 'plus1', 'decode')).toBe('HELLO MUM');
    expect(translate('IBMMP NBNB', 'plus1', 'decode')).toBe('HALLO MAMA');
  });
});

describe('seals on the detective ID', () => {
  it('puts every solved case on its own slot', () => {
    expect(assignSealSlots(['case-04-x', 'case-01-y'], 5)).toEqual([true, false, false, true, false]);
  });

  it('copes with doubles, unknown numbers and no cases', () => {
    expect(assignSealSlots(['case-01-x', 'case-01-x', 'bonus'], 3)).toEqual([true, true, false]);
    expect(assignSealSlots(['case-99-x'], 0)).toEqual([]);
  });
});
