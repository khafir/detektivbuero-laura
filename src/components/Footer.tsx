import { useGame } from '../state/GameContext';
import { APP_VERSION, LAST_UPDATED } from '../version';

export function Footer() {
  const { t } = useGame();
  return (
    <footer className="footer">
      <span>v{APP_VERSION}</span>
      <span>
        {t.updated} <time dateTime={LAST_UPDATED}>{LAST_UPDATED}</time> ({t.berlinTime})
      </span>
    </footer>
  );
}
