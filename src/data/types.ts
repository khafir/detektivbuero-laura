export type Lang = 'de' | 'en';

export type Localized<T = string> = Readonly<Record<Lang, T>>;

export type SceneId =
  | 'pool-vitrine'
  | 'pool-prints'
  | 'pool-lanes'
  | 'pool-lockers'
  | 'pool-shed-door'
  | 'pool-shed'
  | 'pool-podium'
  | 'stage-cushion'
  | 'stage-slipper'
  | 'stage-dust'
  | 'dressing-room'
  | 'prop-room'
  | 'under-stage'
  | 'stage-show'
  | 'shop'
  | 'bookmark'
  | 'photo'
  | 'nook'
  | 'courtyard'
  | 'manuscript'
  | 'reading'
  | 'fest-square'
  | 'fest-stage'
  | 'fest-stage-sheet'
  | 'fest-pool'
  | 'fest-lockers'
  | 'fest-locker-open'
  | 'fest-books'
  | 'fest-page'
  | 'fest-meadow'
  | 'fest-notebook'
  | 'park-bench'
  | 'park-key'
  | 'park-map'
  | 'park-pond'
  | 'park-sign'
  | 'park-bridge'
  | 'park-meadow'
  | 'park-stone'
  | 'park-tree'
  | 'park-oak'
  | 'park-capsule'
  | 'park-ice';

/** Tints the illustration: `mystery` is dusky, `warm` is golden, `party` adds confetti. */
export type Mood = 'clear' | 'mystery' | 'warm' | 'party';

export type CharacterId =
  | 'laura'
  | 'juri'
  | 'kemal'
  | 'nele'
  | 'pawlak'
  | 'timo'
  | 'valentina'
  | 'froehlich'
  | 'carla'
  | 'lotte'
  | 'abendroth'
  | 'specht'
  | 'mira'
  | 'sommer'
  | 'beck'
  | 'lindner'
  | 'milan'
  | 'mama'
  | 'jale';

export type ClueIconId =
  | 'flipper'
  | 'cloth'
  | 'towel'
  | 'list'
  | 'footprint'
  | 'mirror'
  | 'ladybird'
  | 'clip'
  | 'bookmark'
  | 'photo'
  | 'hat'
  | 'key'
  | 'ribbon'
  | 'page'
  | 'step-card'
  | 'scrap'
  | 'emerald-key'
  | 'map'
  | 'code-sign'
  | 'dance-shoes';

export type EmblemId = 'dolphin' | 'slipper' | 'owl' | 'melody' | 'fox';

export interface Clue {
  id: string;
  icon: ClueIconId;
  title: Localized;
  /** Laura's own short note, written in the first person. */
  note: Localized;
}

export interface Choice {
  id: string;
  label: Localized;
  to: string;
  /** Clue ids needed in the current playthrough. Until then the choice is shown locked, without its label. */
  requires?: readonly string[];
  /** The choice disappears once the player holds this clue. */
  hiddenWith?: string;
}

interface NodeBase {
  id: string;
  scene: SceneId;
  mood?: Mood;
  /** Characters drawn into the scene, left to right. */
  cast?: readonly CharacterId[];
  title: Localized;
  /** One string per paragraph. */
  text: Localized<readonly string[]>;
  /** Clue that enters the notebook when the player arrives here. */
  clue?: string;
  /** Something true and surprising, shown in a small box below the text. */
  funFact?: Localized;
}

export interface SceneNode extends NodeBase {
  kind: 'scene';
  choices: readonly Choice[];
}

export type StepId = 'left' | 'right' | 'jump' | 'clap';

interface RiddleBase {
  prompt: Localized;
  /** Shown one after another on wrong tries, from gentle to very clear. */
  hints: Localized<readonly string[]>;
  success: Localized;
}

export interface CodeRiddle extends RiddleBase {
  type: 'code';
  solution: string;
  exhibit: {
    title: Localized;
    rows: readonly { label: Localized; value: Localized }[];
    noteTitle: Localized;
    notes: Localized<readonly string[]>;
  };
}

export interface StepsRiddle extends RiddleBase {
  type: 'steps';
  solution: readonly StepId[];
  exhibit: {
    title: Localized;
    bars: readonly (readonly StepId[])[];
    rule: Localized;
  };
}

export interface WordRiddle extends RiddleBase {
  type: 'word';
  solution: Localized;
  /** Letter tiles on offer. Tiles can be tapped more than once. */
  tiles: Localized;
  exhibit: {
    title: Localized;
    lines: Localized<readonly string[]>;
    rule: Localized;
  };
}

/** A word in the A = 1, B = 2, C = 3 code. Can be worked out with the secret code decoder. */
export interface CipherRiddle extends RiddleBase {
  type: 'cipher';
  /** Numbers joined with dashes. */
  cipher: Localized;
  solution: Localized;
  /** Letter tiles on offer. Tiles can be tapped more than once. */
  tiles: Localized;
  exhibit: { title: Localized; rule: Localized };
}

export type Riddle = CodeRiddle | StepsRiddle | WordRiddle | CipherRiddle;

export interface RiddleNode extends NodeBase {
  kind: 'riddle';
  riddle: Riddle;
  /** Where the story continues once the riddle is solved. */
  onSolved: { label: Localized; to: string };
  /** Ways to leave the riddle unsolved and investigate elsewhere. */
  choices: readonly Choice[];
}

export interface EndingNode extends NodeBase {
  kind: 'ending';
  rank: 'master' | 'alternate';
  /** Nudge towards this ending, shown while it is still undiscovered. */
  teaser: Localized;
  /** Optional secret message to finish with. Every letter is shifted one step forward, so A is written as B. */
  bonusCode?: { prompt: Localized; cipher: string; solution: string };
}

export type StoryNode = SceneNode | RiddleNode | EndingNode;

export interface DetectiveCase {
  id: string;
  number: number;
  emblem: EmblemId;
  title: Localized;
  tagline: Localized;
  place: Localized;
  start: string;
  clues: readonly Clue[];
  nodes: readonly StoryNode[];
  /** Badge awarded for the master ending. */
  badge: { title: Localized; description: Localized };
}
