import { createContext, use, type Dispatch } from 'react';
import type { Localized } from '../data/types';
import type { UiText } from '../i18n/ui';
import type { GameAction, GameState } from './engine';

export interface Game {
  state: GameState;
  dispatch: Dispatch<GameAction>;
  /** Interface texts in the current language. */
  t: UiText;
  /** Picks the current language from story content. */
  tr: <T>(text: Localized<T>) => T;
}

export const GameContext = createContext<Game | null>(null);

export function useGame(): Game {
  const game = use(GameContext);
  if (!game) throw new Error('useGame needs a GameProvider');
  return game;
}
