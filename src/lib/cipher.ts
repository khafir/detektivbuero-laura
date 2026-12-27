/** `numbers` writes A as 1, `plus1` writes A as B, `minus1` writes B as A. */
export type CipherMode = 'numbers' | 'plus1' | 'minus1';
export type CipherDirection = 'decode' | 'encode';

export interface CipherTile {
  kind: 'letter' | 'space' | 'other' | 'error';
  source: string;
  result: string;
}

export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const SHIFTS: Record<CipherMode, number> = { numbers: 0, plus1: 1, minus1: -1 };

/** How many letters the code moves forwards. */
export const shiftOf = (mode: CipherMode): number => SHIFTS[mode];

const shiftLetter = (letter: string, by: number): string => ALPHABET.charAt((ALPHABET.indexOf(letter) + by + 26) % 26);

const toPlainLetters = (text: string): string =>
  text
    .toUpperCase()
    .replace(/Ä/g, 'AE')
    .replace(/Ö/g, 'OE')
    .replace(/Ü/g, 'UE')
    .replace(/ẞ/g, 'SS')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export const codeFor = (plain: string, mode: CipherMode): string =>
  mode === 'numbers' ? String(ALPHABET.indexOf(plain) + 1) : shiftLetter(plain, shiftOf(mode));

export function convert(input: string, mode: CipherMode, direction: CipherDirection): CipherTile[] {
  if (mode === 'numbers' && direction === 'decode') {
    const tokens = input.match(/\d+|\/|\p{L}+/gu) ?? [];
    return tokens.map((source): CipherTile => {
      if (source === '/') return { kind: 'space', source, result: ' ' };
      const position = Number(source);
      return position >= 1 && position <= 26
        ? { kind: 'letter', source, result: ALPHABET.charAt(position - 1) }
        : { kind: 'error', source, result: '?' };
    });
  }

  const tiles: CipherTile[] = [];
  for (const source of toPlainLetters(input).replace(/\s+/g, ' ').trimStart()) {
    if (source === ' ') {
      tiles.push({ kind: 'space', source, result: mode === 'numbers' ? '/' : ' ' });
    } else if (ALPHABET.includes(source)) {
      const result = direction === 'encode' ? codeFor(source, mode) : shiftLetter(source, -shiftOf(mode));
      tiles.push({ kind: 'letter', source, result });
    } else if (mode !== 'numbers') {
      tiles.push({ kind: 'other', source, result: source });
    } else if (/\d/.test(source)) {
      tiles.push({ kind: 'error', source, result: '?' });
    }
  }
  return tiles;
}

export function tilesToText(tiles: readonly CipherTile[], mode: CipherMode, direction: CipherDirection): string {
  if (mode !== 'numbers' || direction === 'decode') {
    return tiles.map((tile) => tile.result).join('').trim();
  }
  let text = '';
  let afterLetter = false;
  for (const tile of tiles) {
    if (tile.kind === 'space') {
      text += ' / ';
      afterLetter = false;
    } else {
      text += (afterLetter ? '-' : '') + tile.result;
      afterLetter = true;
    }
  }
  return text.replace(/ \/ $/, '');
}

export const translate = (input: string, mode: CipherMode, direction: CipherDirection): string =>
  tilesToText(convert(input, mode, direction), mode, direction);
