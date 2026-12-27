import { ClueIcon, Icon } from '../art/icons';
import type { DetectiveCase } from '../data/types';
import type { Run } from '../state/engine';
import { useGame } from '../state/GameContext';

interface Props {
  c: DetectiveCase;
  run: Run;
  onOpenDecoder: () => void;
}

/** The clue pages, shared by the desktop side panel and the mobile drawer. */
export function NotebookPages({ c, run, onOpenDecoder }: Props) {
  const { t, tr } = useGame();
  const found = run.clues.flatMap((id) => c.clues.find((clue) => clue.id === id) ?? []);
  const missing = c.clues.length - found.length;
  return (
    <div className="notebook__pages">
      <p className="notebook__case">{t.caseNumber(c.number)}: {tr(c.title)}</p>
      <p className="notebook__progress" data-testid="notebook-progress">{t.notebookProgress(found.length, c.clues.length)}</p>
      {found.length === 0 && <p className="notebook__empty">{t.notebookEmpty}</p>}
      <ul className="clues">
        {found.map((clue) => (
          <li key={clue.id} className="clue" data-testid="clue">
            <ClueIcon id={clue.icon} />
            <div>
              <h3>
                {tr(clue.title)}
                {run.freshClue === clue.id && <span className="tag tag--new">{t.isNew}</span>}
              </h3>
              <p>{tr(clue.note)}</p>
            </div>
          </li>
        ))}
        {Array.from({ length: missing }, (_, i) => (
          <li key={i} className="clue clue--missing">
            <span className="clue__blank" aria-hidden="true">?</span>
            <p>{t.clueMissing}</p>
          </li>
        ))}
      </ul>
      <button type="button" className="button button--quiet notebook__decoder" onClick={onOpenDecoder}><Icon id="code" />{t.openDecoder}</button>
    </div>
  );
}
