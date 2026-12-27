import { useState } from 'react';
import { Icon, Logo } from '../art/icons';
import type { Lang } from '../data/types';
import { useGame } from '../state/GameContext';
import { SettingsDialog } from './SettingsDialog';

const LANGUAGES: { id: Lang; short: string; name: string }[] = [
  { id: 'de', short: 'DE', name: 'Deutsch' },
  { id: 'en', short: 'EN', name: 'English' },
];

export function Header() {
  const { state, dispatch, t } = useGame();
  const [settingsOpen, setSettingsOpen] = useState(false);
  return (
    <header className="header">
      <div className="header__inner">
        <a className="header__brand" href="#/" aria-label={`${t.appName}: ${t.home}`}>
          <Logo />
          <span>{t.appName}</span>
        </a>
        <div className="language" role="group" aria-label={t.language}>
          {LANGUAGES.map(({ id, short, name }) => (
            <button
              key={id}
              type="button"
              lang={id}
              aria-label={`${short}, ${name}`}
              aria-pressed={state.lang === id}
              onClick={() => dispatch({ type: 'setLang', lang: id })}
            >
              {short}
            </button>
          ))}
        </div>
        <button type="button" className="icon-button icon-button--light" aria-label={t.settings} onClick={() => setSettingsOpen(true)}>
          <Icon id="settings" />
        </button>
      </div>
      <SettingsDialog open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </header>
  );
}
