import { cases as allCases } from '../data/cases';
import type { Choice, DetectiveCase, EndingNode, Lang, StoryNode } from '../data/types';

export type TextSize = 'normal' | 'large';

/** One playthrough of a case. */
export interface Run {
  node: string;
  visited: string[];
  clues: string[];
  unread: number;
  /** Clue found on arriving at the current node. */
  freshClue: string | null;
  riddles: Record<string, { tries: number; solved: boolean }>;
  /** Badges and rank at the start of the run, to show what the player gained. */
  badgesBefore: string[];
  rankBefore: number;
}

/** Everything ever found in a case, across all playthroughs. */
export interface CaseRecord {
  clues: string[];
  endings: string[];
  riddles: string[];
}

export interface GameState {
  version: 1;
  lang: Lang;
  textSize: TextSize;
  sound: boolean;
  /** Case played most recently, offered first on the case board. */
  lastCase: string | null;
  runs: Record<string, Run>;
  records: Record<string, CaseRecord>;
}

/** The part of the state that a save code carries. */
export type Progress = Pick<GameState, 'lastCase' | 'runs' | 'records'>;

export type GameAction =
  | { type: 'setLang'; lang: Lang }
  | { type: 'setTextSize'; textSize: TextSize }
  | { type: 'setSound'; sound: boolean }
  | { type: 'startCase'; caseId: string }
  | { type: 'choose'; caseId: string; from: string; choiceId: string }
  | { type: 'answerRiddle'; caseId: string; nodeId: string; correct: boolean }
  | { type: 'continueRiddle'; caseId: string; nodeId: string }
  | { type: 'readNotebook'; caseId: string }
  | { type: 'resetProgress' }
  | { type: 'importProgress'; progress: Progress }
  | { type: 'replace'; state: GameState };

export const initialState: GameState = {
  version: 1,
  lang: 'de',
  textSize: 'normal',
  sound: false,
  lastCase: null,
  runs: {},
  records: {},
};

export const findCase = (caseId: string): DetectiveCase | undefined => allCases.find((c) => c.id === caseId);

export const findNode = (c: DetectiveCase, nodeId: string): StoryNode | undefined =>
  c.nodes.find((n) => n.id === nodeId);

export const endingsOf = (c: DetectiveCase): EndingNode[] => c.nodes.filter((n) => n.kind === 'ending');

export const recordOf = (state: GameState, caseId: string): CaseRecord =>
  state.records[caseId] ?? { clues: [], endings: [], riddles: [] };

export const isVisible = (choice: Choice, clues: readonly string[]): boolean =>
  !choice.hiddenWith || !clues.includes(choice.hiddenWith);

export const missingClues = (choice: Choice, clues: readonly string[]): number =>
  (choice.requires ?? []).filter((id) => !clues.includes(id)).length;

export const isUnlocked = (choice: Choice, clues: readonly string[]): boolean =>
  isVisible(choice, clues) && missingClues(choice, clues) === 0;

/** A playthrough that has begun and not reached an ending yet. */
export const isRunning = (state: Pick<GameState, 'runs'>, c: DetectiveCase): boolean => {
  const node = findNode(c, state.runs[c.id]?.node ?? '');
  return node !== undefined && node.kind !== 'ending';
};

/** A case counts as solved once its master ending is found. */
export const isSolved = (state: GameState, c: DetectiveCase): boolean =>
  endingsOf(c).some((e) => e.rank === 'master' && recordOf(state, c.id).endings.includes(e.id));

export const RANK_THRESHOLDS = [0, 3, 10, 22, 36] as const;

export function totals(state: GameState, cases = allCases) {
  let clues = 0;
  let endings = 0;
  let solved = 0;
  for (const c of cases) {
    const record = recordOf(state, c.id);
    clues += record.clues.length;
    endings += record.endings.length;
    if (isSolved(state, c)) solved += 1;
  }
  return {
    clues,
    endings,
    solved,
    /** One point per clue and per ending, two extra for each master ending. */
    points: clues + endings + solved * 2,
    clueCount: cases.reduce((sum, c) => sum + c.clues.length, 0),
    endingCount: cases.reduce((sum, c) => sum + endingsOf(c).length, 0),
  };
}

export function rankOf(state: GameState) {
  const { points } = totals(state);
  const index = RANK_THRESHOLDS.findLastIndex((threshold) => points >= threshold);
  const next = RANK_THRESHOLDS[index + 1];
  const base = RANK_THRESHOLDS[index] ?? 0;
  return {
    index,
    points,
    pointsToNext: next === undefined ? 0 : next - points,
    progress: next === undefined ? 1 : (points - base) / (next - base),
  };
}

export const GENERAL_BADGES = ['first-clue', 'riddle', 'first-case', 'eagle-eye', 'all-paths'] as const;
export type GeneralBadgeId = (typeof GENERAL_BADGES)[number];

/** Ids of all earned badges. A case's own badge uses the case id. */
export function earnedBadges(state: GameState, cases = allCases): string[] {
  const earned: string[] = [];
  const records = cases.map((c) => ({ c, record: recordOf(state, c.id) }));
  if (records.some(({ record }) => record.clues.length > 0)) earned.push('first-clue');
  if (records.some(({ record }) => record.riddles.length > 0)) earned.push('riddle');
  if (records.some(({ record }) => record.endings.length > 0)) earned.push('first-case');
  if (records.some(({ c, record }) => record.clues.length === c.clues.length)) earned.push('eagle-eye');
  if (records.some(({ c, record }) => record.endings.length === endingsOf(c).length)) earned.push('all-paths');
  return [...earned, ...cases.filter((c) => isSolved(state, c)).map((c) => c.id)];
}

const add = (list: string[], item: string): string[] => (list.includes(item) ? list : [...list, item]);

const union = (first: string[], second: string[]): string[] => second.reduce(add, first);

/** Adds loaded progress to what is already there, so that a save code can never take anything away. */
function mergeProgress(state: GameState, progress: Progress): GameState {
  const merged: GameState = { ...state, lastCase: progress.lastCase ?? state.lastCase, runs: { ...state.runs }, records: { ...state.records } };
  for (const c of allCases) {
    const loaded = progress.records[c.id];
    if (!loaded) continue;
    const own = recordOf(state, c.id);
    merged.records[c.id] = {
      clues: union(own.clues, loaded.clues),
      endings: union(own.endings, loaded.endings),
      riddles: union(own.riddles, loaded.riddles),
    };
  }
  const baseline = { badgesBefore: earnedBadges(merged), rankBefore: rankOf(merged).index };
  for (const c of allCases) {
    const loaded = progress.runs[c.id];
    const own = state.runs[c.id];
    // Of two unfinished playthroughs, the one that got further wins.
    if (loaded && !(own && isRunning(state, c) && own.visited.length > loaded.visited.length)) {
      merged.runs[c.id] = { ...loaded, ...baseline };
    }
  }
  return merged;
}

function enterNode(state: GameState, c: DetectiveCase, run: Run, nodeId: string): GameState {
  const node = findNode(c, nodeId);
  if (!node) return state;
  const record = recordOf(state, c.id);
  const freshClue = node.clue && !run.clues.includes(node.clue) ? node.clue : null;
  return {
    ...state,
    lastCase: c.id,
    runs: {
      ...state.runs,
      [c.id]: {
        ...run,
        node: nodeId,
        visited: add(run.visited, nodeId),
        clues: freshClue ? [...run.clues, freshClue] : run.clues,
        unread: run.unread + (freshClue ? 1 : 0),
        freshClue,
      },
    },
    records: {
      ...state.records,
      [c.id]: {
        ...record,
        clues: freshClue ? add(record.clues, freshClue) : record.clues,
        endings: node.kind === 'ending' ? add(record.endings, node.id) : record.endings,
      },
    },
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'setLang':
      return { ...state, lang: action.lang };
    case 'setTextSize':
      return { ...state, textSize: action.textSize };
    case 'setSound':
      return { ...state, sound: action.sound };
    case 'replace':
      return action.state;
    case 'resetProgress':
      return { ...state, lastCase: null, runs: {}, records: {} };
    case 'importProgress':
      return mergeProgress(state, action.progress);
    case 'startCase': {
      const c = findCase(action.caseId);
      if (!c) return state;
      const run: Run = {
        node: c.start,
        visited: [],
        clues: [],
        unread: 0,
        freshClue: null,
        riddles: {},
        badgesBefore: earnedBadges(state),
        rankBefore: rankOf(state).index,
      };
      return enterNode(state, c, run, c.start);
    }
  }

  const c = findCase(action.caseId);
  const run = state.runs[action.caseId];
  if (!c || !run) return state;
  const node = findNode(c, run.node);

  switch (action.type) {
    case 'choose': {
      if (run.node !== action.from || !node || node.kind === 'ending') return state;
      const choice = node.choices.find((x) => x.id === action.choiceId);
      return choice && isUnlocked(choice, run.clues) ? enterNode(state, c, run, choice.to) : state;
    }
    case 'answerRiddle': {
      if (run.node !== action.nodeId || node?.kind !== 'riddle') return state;
      const before = run.riddles[node.id] ?? { tries: 0, solved: false };
      if (before.solved) return state;
      const after = action.correct ? { ...before, solved: true } : { ...before, tries: before.tries + 1 };
      const record = recordOf(state, c.id);
      return {
        ...state,
        runs: { ...state.runs, [c.id]: { ...run, riddles: { ...run.riddles, [node.id]: after } } },
        records: action.correct
          ? { ...state.records, [c.id]: { ...record, riddles: add(record.riddles, node.id) } }
          : state.records,
      };
    }
    case 'continueRiddle':
      return run.node === action.nodeId && node?.kind === 'riddle' && run.riddles[node.id]?.solved
        ? enterNode(state, c, run, node.onSolved.to)
        : state;
    case 'readNotebook':
      return run.unread === 0 ? state : { ...state, runs: { ...state.runs, [c.id]: { ...run, unread: 0 } } };
  }
}
