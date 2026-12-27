import { useEffect, useRef, type RefObject } from 'react';

const FOCUSABLE = 'button:not(:disabled), input:not(:disabled)';

/**
 * Turns a panel into a modal dialog while `onClose` is set: Esc closes it, Tab stays inside,
 * the page behind stops scrolling, and focus returns to where it was.
 */
export function useDialog(ref: RefObject<HTMLElement | null>, onClose: (() => void) | undefined): void {
  const isDialog = onClose !== undefined;
  const latestOnClose = useRef(onClose);
  useEffect(() => {
    latestOnClose.current = onClose;
  });

  useEffect(() => {
    const panel = ref.current;
    if (!isDialog || !panel) return;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        latestOnClose.current?.();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)];
      const first = focusable[0];
      const last = focusable.at(-1);
      const active = document.activeElement;
      const leavesAtStart = event.shiftKey && (active === first || active === panel);
      const leavesAtEnd = !event.shiftKey && active === last;
      if (panel.contains(active) && !leavesAtStart && !leavesAtEnd) return;
      event.preventDefault();
      (leavesAtStart ? last : first)?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [isDialog, ref]);
}
