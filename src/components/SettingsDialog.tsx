import { useState } from 'react';
import { chimes } from '../lib/sound';
import { openHeadquarters } from '../lib/router';
import type { TextSize } from '../state/engine';
import { useGame } from '../state/GameContext';
import { Dialog } from './Dialog';
import { SaveCode } from './SaveCode';

function SettingsForm({ onClose }: { onClose: () => void }) {
  const { state, dispatch, t } = useGame();
  const [confirming, setConfirming] = useState(false);
  const sizes: { id: TextSize; label: string }[] = [
    { id: 'normal', label: t.textNormal },
    { id: 'large', label: t.textLarge },
  ];

  if (confirming) {
    return (
      <div className="settings" role="group" aria-label={t.resetConfirmTitle}>
        <p className="settings__warning"><strong>{t.resetConfirmTitle}</strong></p>
        <p>{t.resetConfirmText}</p>
        <div className="dialog__actions">
          <button type="button" className="button button--quiet" autoFocus onClick={() => setConfirming(false)}>{t.cancel}</button>
          <button
            type="button"
            className="button button--danger"
            onClick={() => {
              openHeadquarters();
              dispatch({ type: 'resetProgress' });
              onClose();
            }}
          >
            {t.resetConfirm}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="settings">
      <fieldset className="settings__row">
        <legend>{t.textSize}</legend>
        <div className="segmented">
          {sizes.map(({ id, label }) => (
            <label key={id} className={`segmented__option segmented__option--${id}`}>
              <input
                type="radio"
                name="text-size"
                checked={state.textSize === id}
                onChange={() => dispatch({ type: 'setTextSize', textSize: id })}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="settings__row switch">
        <span>
          <span className="settings__label">{t.sound}</span>
          <span className="settings__help">{t.soundHelp}</span>
        </span>
        <input
          type="checkbox"
          role="switch"
          checked={state.sound}
          onChange={(event) => {
            dispatch({ type: 'setSound', sound: event.target.checked });
            if (event.target.checked) chimes.clue();
          }}
        />
      </label>
      <SaveCode />
      <div className="settings__row settings__row--reset">
        <p className="settings__help">{t.resetHelp}</p>
        <button type="button" className="button button--danger-quiet" onClick={() => setConfirming(true)}>{t.reset}</button>
      </div>
    </div>
  );
}

export function SettingsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useGame();
  return (
    <Dialog open={open} onClose={onClose} title={t.settings}>
      <SettingsForm onClose={onClose} />
    </Dialog>
  );
}
