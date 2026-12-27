import { cases as allCases } from '../data/cases';
import type { DetectiveCase } from '../data/types';
import { endingsOf, isRunning, recordOf, type GameState, type Progress } from './engine';

/*
 * A save code looks like LAURA1-7K2M-… and holds the progress of every case, but no settings.
 *
 * Clues, endings and nodes are stored by their position in the case file. New ones must therefore be
 * added at the end of their list, otherwise older codes would point to the wrong thing.
 */
const PREFIX = 'LAURA';
const VERSION = '1';
/** Crockford's base 32: no I, L, O or U, so nothing looks alike when a code is copied by hand. */
const SYMBOLS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const CHUNK = 4;
const CHECKSUM_BITS = 16;

export type SaveCodeResult = { ok: true; progress: Progress } | { ok: false; reason: 'empty' | 'invalid' | 'newer' };

class DamagedCode extends Error {}

const riddleIds = (c: DetectiveCase): string[] => c.nodes.filter((n) => n.kind === 'riddle').map((n) => n.id);
const nodeIds = (c: DetectiveCase): string[] => c.nodes.map((n) => n.id);
const clueIds = (c: DetectiveCase): string[] => c.clues.map((clue) => clue.id);
const endingIds = (c: DetectiveCase): string[] => endingsOf(c).map((e) => e.id);

/** CRC-16. Notices every single wrong, missing or swapped symbol. */
function checksum(bits: readonly number[]): number {
  let crc = 0xffff;
  for (const bit of bits) {
    const carry = ((crc >> 15) & 1) ^ bit;
    crc = ((crc << 1) & 0xffff) ^ (carry ? 0x1021 : 0);
  }
  return crc;
}

const toBits = (value: number, size: number): number[] => Array.from({ length: size }, (_, i) => (value >> (size - 1 - i)) & 1);
const toNumber = (bits: readonly number[]): number => bits.reduce((sum, bit) => sum * 2 + bit, 0);

class BitWriter {
  readonly bits: number[] = [];

  flag(value: boolean): void {
    this.bits.push(value ? 1 : 0);
  }

  /** Marks which entries of `all` are chosen, in groups of four that each say whether another follows. */
  mask(all: readonly string[], chosen: readonly string[]): void {
    const marks = all.map((id) => (chosen.includes(id) ? 1 : 0));
    const used = Math.max(1, Math.ceil((marks.lastIndexOf(1) + 1) / CHUNK));
    for (let group = 0; group < used; group += 1) {
      for (let i = 0; i < CHUNK; i += 1) this.bits.push(marks[group * CHUNK + i] ?? 0);
      this.flag(group < used - 1);
    }
  }

  number(value: number): void {
    this.bits.push(...toBits(value, 8));
  }
}

class BitReader {
  private position = 0;

  constructor(private readonly bits: readonly number[]) {}

  private take(size: number): number[] {
    const taken = this.bits.slice(this.position, this.position + size);
    if (taken.length < size) throw new DamagedCode();
    this.position += size;
    return taken;
  }

  flag(): boolean {
    return this.take(1)[0] === 1;
  }

  mask(all: readonly string[]): string[] {
    const marks: number[] = [];
    do marks.push(...this.take(CHUNK));
    while (this.flag());
    return all.filter((_, i) => marks[i] === 1);
  }

  number(): number {
    return toNumber(this.take(8));
  }

  /** What is left may only be the zeros that fill up the last symbol. */
  finish(): void {
    const rest = this.bits.slice(this.position);
    if (rest.length >= 5 || rest.includes(1)) throw new DamagedCode();
  }
}

export function encodeSaveCode(state: GameState, cases = allCases): string {
  const writer = new BitWriter();
  writer.number(cases.length);
  writer.number(cases.findIndex((c) => c.id === state.lastCase) + 1);
  for (const c of cases) {
    const record = recordOf(state, c.id);
    const run = isRunning(state, c) ? state.runs[c.id] : undefined;
    const hasProgress = run !== undefined || state.records[c.id] !== undefined;
    writer.flag(hasProgress);
    if (!hasProgress) continue;
    writer.mask(clueIds(c), record.clues);
    writer.mask(endingIds(c), record.endings);
    writer.mask(riddleIds(c), record.riddles);
    writer.flag(run !== undefined);
    if (!run) continue;
    writer.number(nodeIds(c).indexOf(run.node));
    writer.mask(nodeIds(c), run.visited);
    writer.mask(clueIds(c), run.clues);
    writer.mask(riddleIds(c), riddleIds(c).filter((id) => run.riddles[id]?.solved));
  }

  while ((CHECKSUM_BITS + writer.bits.length) % 5 !== 0) writer.flag(false);
  const bits = [...toBits(checksum(writer.bits), CHECKSUM_BITS), ...writer.bits];
  let symbols = '';
  for (let i = 0; i < bits.length; i += 5) symbols += SYMBOLS.charAt(toNumber(bits.slice(i, i + 5)));
  return [`${PREFIX}${VERSION}`, ...(symbols.match(/.{1,4}/g) ?? [])].join('-');
}

function readProgress(reader: BitReader, cases: readonly DetectiveCase[]): Progress {
  const caseCount = reader.number();
  const last = reader.number();
  if (caseCount > cases.length || last > caseCount) throw new DamagedCode();
  const progress: Progress = { lastCase: cases[last - 1]?.id ?? null, runs: {}, records: {} };
  for (const c of cases.slice(0, caseCount)) {
    if (!reader.flag()) continue;
    progress.records[c.id] = {
      clues: reader.mask(clueIds(c)),
      endings: reader.mask(endingIds(c)),
      riddles: reader.mask(riddleIds(c)),
    };
    if (!reader.flag()) continue;
    const node = nodeIds(c)[reader.number()];
    const visited = reader.mask(nodeIds(c));
    const clues = reader.mask(clueIds(c));
    const solved = reader.mask(riddleIds(c));
    if (node === undefined) throw new DamagedCode();
    progress.runs[c.id] = {
      node,
      visited,
      clues,
      unread: 0,
      freshClue: null,
      riddles: Object.fromEntries(solved.map((id) => [id, { tries: 0, solved: true }])),
      badgesBefore: [],
      rankBefore: 0,
    };
  }
  reader.finish();
  return progress;
}

/** Forgives small and capital letters, missing or odd dashes, spaces, and O for 0 or I and L for 1. */
export function decodeSaveCode(text: string, cases = allCases): SaveCodeResult {
  const plain = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (plain === '') return { ok: false, reason: 'empty' };
  if (!plain.startsWith(PREFIX)) return { ok: false, reason: 'invalid' };
  const symbols = plain.slice(PREFIX.length).replace(/O/g, '0').replace(/[IL]/g, '1');
  if (/^[2-9]/.test(symbols)) return { ok: false, reason: 'newer' };
  if (!symbols.startsWith(VERSION)) return { ok: false, reason: 'invalid' };

  const values = Array.from(symbols.slice(VERSION.length), (symbol) => SYMBOLS.indexOf(symbol));
  if (values.includes(-1)) return { ok: false, reason: 'invalid' };
  const bits = values.flatMap((value) => toBits(value, 5));
  const content = bits.slice(CHECKSUM_BITS);
  if (content.length === 0 || toNumber(bits.slice(0, CHECKSUM_BITS)) !== checksum(content)) return { ok: false, reason: 'invalid' };
  try {
    return { ok: true, progress: readProgress(new BitReader(content), cases) };
  } catch (error) {
    if (error instanceof DamagedCode) return { ok: false, reason: 'invalid' };
    throw error;
  }
}
