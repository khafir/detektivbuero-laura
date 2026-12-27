import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon } from '../art/icons';
import { useGame } from '../state/GameContext';

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  variant?: 'modal' | 'drawer';
  children: ReactNode;
}

export function Dialog({ open, onClose, title, variant = 'modal', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { t } = useGame();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`dialog dialog--${variant}`}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {open && (
        <div className="dialog__body">
          <div className="dialog__head">
            <h2 id={titleId}>{title}</h2>
            <button type="button" className="icon-button" aria-label={t.close} onClick={onClose}>
              <Icon id="close" />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}

interface ConfirmProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  text: string;
  confirmLabel: string;
}

export function ConfirmDialog({ open, onClose, onConfirm, title, text, confirmLabel }: ConfirmProps) {
  const { t } = useGame();
  return (
    <Dialog open={open} onClose={onClose} title={title}>
      <p>{text}</p>
      <div className="dialog__actions">
        <button type="button" className="button button--quiet" onClick={onClose}>{t.cancel}</button>
        <button type="button" className="button button--primary" onClick={onConfirm}>{confirmLabel}</button>
      </div>
    </Dialog>
  );
}
