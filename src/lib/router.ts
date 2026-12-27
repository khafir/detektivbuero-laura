import { useSyncExternalStore } from 'react';
import { findCase } from '../state/engine';

const PREFIX = '#/fall/';

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

const readCaseId = (): string | null => {
  const { hash } = window.location;
  const id = hash.startsWith(PREFIX) ? hash.slice(PREFIX.length) : '';
  return findCase(id) ? id : null;
};

/** Id of the case in the address bar, or null on the case board. */
export const useCaseRoute = (): string | null => useSyncExternalStore(subscribe, readCaseId);

export const openCase = (caseId: string): void => {
  window.location.hash = `${PREFIX}${caseId}`;
};

export const openHeadquarters = (): void => {
  window.location.hash = '#/';
};
