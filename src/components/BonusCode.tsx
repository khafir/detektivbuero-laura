import { useState } from 'react';
import { Icon } from '../art/icons';
import type { EndingNode } from '../data/types';
import { useGame } from '../state/GameContext';

interface Props {
  code: NonNullable<EndingNode['bonusCode']>;
  onOpenDecoder: () => void;
}

/** A last secret message to decode after the case is solved. */
export function BonusCode({ code, onOpenDecoder }: Props) {
  const { t, tr } = useGame();
  const [shown, setShown] = useState(false);
  return (
    <section className="bonus" aria-labelledby="bonus-title">
      <h2 id="bonus-title">{t.bonusCode}</h2>
      <p>{tr(code.prompt)}</p>
      <p className="bonus__cipher">{code.cipher}</p>
      <div className="bonus__actions">
        <button type="button" className="button button--primary" onClick={onOpenDecoder}><Icon id="code" />{t.openDecoder}</button>
        {!shown && <button type="button" className="button button--quiet" onClick={() => setShown(true)}>{t.showSolution}</button>}
      </div>
      <p role="status" className="bonus__solution">{shown && <>{t.solution}: <strong>{code.solution}</strong></>}</p>
    </section>
  );
}
