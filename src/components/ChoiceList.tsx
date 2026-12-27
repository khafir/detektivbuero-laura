import { Icon } from '../art/icons';
import type { Choice } from '../data/types';
import { isVisible, missingClues, type Run } from '../state/engine';
import { useGame } from '../state/GameContext';

interface Props {
  choices: readonly Choice[];
  run: Run;
  onChoose: (choice: Choice) => void;
}

export function ChoiceList({ choices, run, onChoose }: Props) {
  const { t, tr } = useGame();
  return (
    <ul className="choices">
      {choices.filter((choice) => isVisible(choice, run.clues)).map((choice) => {
        const missing = missingClues(choice, run.clues);
        return (
          <li key={choice.id}>
            {missing > 0 ? (
              <p className="choice choice--locked">
                <Icon id="lock" />
                <span className="choice__label">{t.lockedChoice(missing)}</span>
              </p>
            ) : (
              <button
                type="button"
                className="choice"
                data-choice={choice.id}
                onClick={(event) => {
                  // The second click of a double-click would land on the next page's choice.
                  if (event.detail <= 1) onChoose(choice);
                }}
              >
                <span className="choice__label">
                  <span>{tr(choice.label)}</span>
                  {run.visited.includes(choice.to) && <span className="tag">{t.visited}</span>}
                </span>
                <Icon id="next" />
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
