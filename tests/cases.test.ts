import { describe, expect, it } from 'vitest';
import { cases } from '../src/data/cases';
import type { DetectiveCase, Localized, StoryNode } from '../src/data/types';
import { translate } from '../src/lib/cipher';
import { endingsOf, findNode, isUnlocked } from '../src/state/engine';

const exitsOf = (node: StoryNode) => (node.kind === 'ending' ? [] : node.choices);

/** Walks every (node, clues) situation a player can get into. */
function explore(c: DetectiveCase) {
  const states = new Map<string, { node: StoryNode; clues: string[]; next: string[] }>();
  const visit = (nodeId: string, held: string[]): string => {
    const node = findNode(c, nodeId);
    if (!node) throw new Error(`${c.id}: missing node ${nodeId}`);
    const clues = node.clue && !held.includes(node.clue) ? [...held, node.clue].sort() : held;
    const key = `${nodeId}|${clues.join(',')}`;
    if (states.has(key)) return key;
    const state = { node, clues, next: [] as string[] };
    states.set(key, state);
    const targets = exitsOf(node).filter((choice) => isUnlocked(choice, clues)).map((choice) => choice.to);
    if (node.kind === 'riddle') targets.push(node.onSolved.to);
    state.next = targets.map((target) => visit(target, clues));
    return key;
  };
  visit(c.start, []);
  return states;
}

function collectTexts(value: unknown, path: string, found: [string, Localized<unknown>][] = []) {
  if (typeof value !== 'object' || value === null) return found;
  if ('de' in value || 'en' in value) {
    found.push([path, value as Localized<unknown>]);
    return found;
  }
  for (const [key, child] of Object.entries(value)) collectTexts(child, `${path}.${key}`, found);
  return found;
}

describe('case registry', () => {
  it('holds five cases with 15 endings, unique ids and consecutive numbers', () => {
    expect(cases).toHaveLength(5);
    expect(cases.flatMap(endingsOf)).toHaveLength(15);
    expect(new Set(cases.map((c) => c.id)).size).toBe(cases.length);
    expect(cases.map((c) => c.number)).toEqual(cases.map((_, i) => i + 1));
  });
});

describe.each(cases.map((c) => [c.id, c] as const))('%s', (_, c) => {
  const clueIds = c.clues.map((clue) => clue.id);
  const states = explore(c);

  it('has 12 to 16 nodes, 3 to 4 clues and at least one riddle', () => {
    expect(c.nodes.length).toBeGreaterThanOrEqual(12);
    expect(c.nodes.length).toBeLessThanOrEqual(16);
    expect(c.clues.length).toBeGreaterThanOrEqual(3);
    expect(c.clues.length).toBeLessThanOrEqual(4);
    expect(c.nodes.filter((n) => n.kind === 'riddle').length).toBeGreaterThanOrEqual(1);
  });

  it('uses unique ids', () => {
    expect(new Set(c.nodes.map((n) => n.id)).size).toBe(c.nodes.length);
    expect(new Set(clueIds).size).toBe(clueIds.length);
    for (const node of c.nodes) {
      const ids = exitsOf(node).map((choice) => choice.id);
      expect(new Set(ids).size, node.id).toBe(ids.length);
    }
  });

  it('only links to nodes that exist', () => {
    expect(findNode(c, c.start)).toBeDefined();
    for (const node of c.nodes) {
      for (const choice of exitsOf(node)) expect(findNode(c, choice.to), `${node.id} -> ${choice.to}`).toBeDefined();
      if (node.kind === 'riddle') expect(findNode(c, node.onSolved.to), node.id).toBeDefined();
    }
  });

  it('only refers to clues that exist, and every clue can be found', () => {
    for (const node of c.nodes) {
      if (node.clue) expect(clueIds, node.id).toContain(node.clue);
      for (const choice of exitsOf(node)) {
        for (const id of choice.requires ?? []) expect(clueIds, `${node.id}/${choice.id}`).toContain(id);
        if (choice.hiddenWith) expect(clueIds, `${node.id}/${choice.id}`).toContain(choice.hiddenWith);
      }
    }
    const reachable = new Set([...states.values()].flatMap((s) => s.clues));
    expect([...reachable].sort()).toEqual([...clueIds].sort());
  });

  it('reaches every node in real play', () => {
    const reached = new Set([...states.values()].map((s) => s.node.id));
    expect(c.nodes.map((n) => n.id).filter((id) => !reached.has(id))).toEqual([]);
  });

  it('has one master ending and two alternate endings, all reachable', () => {
    const endings = endingsOf(c);
    expect(endings.map((e) => e.rank).sort()).toEqual(['alternate', 'alternate', 'master']);
    const reached = new Set([...states.values()].map((s) => s.node.id));
    for (const ending of endings) expect(reached, ending.id).toContain(ending.id);
  });

  it('never traps the player: the master ending stays reachable until an ending is chosen', () => {
    const master = endingsOf(c).find((e) => e.rank === 'master')?.id;
    const winning = new Set([...states].filter(([, s]) => s.node.id === master).map(([key]) => key));
    for (let size = -1; size !== winning.size; ) {
      size = winning.size;
      for (const [key, s] of states) if (s.next.some((next) => winning.has(next))) winning.add(key);
    }
    const stuck = [...states].filter(([key, s]) => s.node.kind !== 'ending' && !winning.has(key)).map(([key]) => key);
    expect(stuck).toEqual([]);
  });

  it('lets the player collect all clues in a single run that ends in the master ending', () => {
    const master = [...states.values()].filter((s) => s.node.kind === 'ending' && s.node.rank === 'master');
    expect(master.some((s) => s.clues.length === clueIds.length)).toBe(true);
  });

  it('offers a real choice on every scene', () => {
    for (const { node, clues } of states.values()) {
      if (node.kind !== 'scene') continue;
      expect(node.choices.filter((choice) => isUnlocked(choice, clues)).length, node.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('has complete German and English text everywhere', () => {
    const texts = collectTexts(c, c.id);
    expect(texts.length).toBeGreaterThanOrEqual((c.nodes.length + c.clues.length) * 2);
    for (const [path, text] of texts) {
      for (const lang of ['de', 'en'] as const) {
        const value = text[lang];
        const parts = Array.isArray(value) ? value : [value];
        expect(parts.length, `${path}.${lang}`).toBeGreaterThan(0);
        for (const part of parts) {
          expect(typeof part, `${path}.${lang}`).toBe('string');
          expect(part.trim(), `${path}.${lang}`).not.toBe('');
          expect(part, `${path}.${lang}`).toBe(part.trim());
        }
      }
    }
    for (const node of c.nodes) expect(node.text.de.length, node.id).toBe(node.text.en.length);
  });

  it('uses the right quotation marks for each language', () => {
    for (const [path, text] of collectTexts(c, c.id)) {
      const de = JSON.stringify(text.de).slice(1, -1).replaceAll('","', '');
      const en = JSON.stringify(text.en).slice(1, -1);
      expect((de.match(/„/g) ?? []).length, path).toBe((de.match(/“/g) ?? []).length);
      expect(de, path).not.toMatch(/”/);
      expect((en.match(/“/g) ?? []).length, path).toBe((en.match(/”/g) ?? []).length);
      expect(en, path).not.toMatch(/„/);
    }
  });

  it('has bonus codes that decode to their solution', () => {
    for (const { bonusCode } of endingsOf(c)) {
      if (bonusCode) expect(translate(bonusCode.cipher, 'plus1', 'decode')).toBe(bonusCode.solution);
    }
  });

  it('has solvable riddles with hints in both languages', () => {
    for (const node of c.nodes) {
      if (node.kind !== 'riddle') continue;
      const { riddle } = node;
      expect(riddle.hints.de.length).toBeGreaterThanOrEqual(3);
      expect(riddle.hints.en.length).toBe(riddle.hints.de.length);
      if (riddle.type === 'code') expect(riddle.solution).toMatch(/^\d{1,4}$/);
      if (riddle.type === 'steps') {
        const last = riddle.exhibit.bars.at(-1) ?? [];
        const mirror = { left: 'right', right: 'left', jump: 'jump', clap: 'clap' };
        expect(riddle.solution).toEqual(last.map((step) => mirror[step]));
      }
      if (riddle.type === 'cipher') {
        for (const lang of ['de', 'en'] as const) {
          expect(translate(riddle.cipher[lang], 'numbers', 'decode')).toBe(riddle.solution[lang]);
          expect(node.text[lang].join(' ')).toContain(riddle.cipher[lang]);
          for (const letter of riddle.solution[lang]) expect(riddle.tiles[lang]).toContain(letter);
          expect(new Set(riddle.tiles[lang]).size).toBe(riddle.tiles[lang].length);
        }
      }
      if (riddle.type === 'word') {
        for (const lang of ['de', 'en'] as const) {
          for (const letter of riddle.solution[lang]) expect(riddle.tiles[lang]).toContain(letter);
          expect(new Set(riddle.tiles[lang]).size).toBe(riddle.tiles[lang].length);
          expect(riddle.exhibit.lines[lang].map((line) => line[0]).join('')).toBe(riddle.solution[lang]);
        }
      }
    }
  });
});
