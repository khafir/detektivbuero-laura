import { useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { ui } from '../i18n/ui';
import { gameReducer } from './engine';
import { GameContext, type Game } from './GameContext';
import { loadState, parseState, saveState, STORAGE_KEY } from './storage';

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, undefined, loadState);

  useEffect(() => saveState(state), [state]);

  // Keeps a second open tab from overwriting newer progress.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) dispatch({ type: 'replace', state: parseState(event.newValue) });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = state.lang;
    document.documentElement.dataset.textSize = state.textSize;
    document.title = ui[state.lang].appName;
  }, [state.lang, state.textSize]);

  const game = useMemo<Game>(
    () => ({ state, dispatch, t: ui[state.lang], tr: (text) => text[state.lang] }),
    [state],
  );

  return <GameContext value={game}>{children}</GameContext>;
}
