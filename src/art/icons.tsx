import type { ReactNode } from 'react';
import type { ClueIconId, StepId } from '../data/types';
import { c } from './palette';

const UI_ICONS = {
  back: <path d="M15 5l-7 7 7 7" />,
  next: <path d="M9 5l7 7-7 7" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 13l4.5 4.5L19 7.5" />,
  up: <path d="M5 15l7-7 7 7" />,
  down: <path d="M5 9l7 7 7-7" />,
  lock: <path d="M7 11V8a5 5 0 0110 0v3M6 11h12v9H6zM12 15v2" />,
  undo: <path d="M9 7L4 12l5 5M4.5 12H15a5 5 0 010 10h-3" transform="translate(0 -2)" />,
  settings: (
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM9 14.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5z" />
  ),
  notebook: <path d="M7 3.5h11a1 1 0 011 1v15a1 1 0 01-1 1H7a1 1 0 01-1-1v-15a1 1 0 011-1zM4 8h4M4 12h4M4 16h4M11 8.5h5M11 12.5h5" />,
  bulb: <path d="M9 17c0-2-3-3.5-3-7.5a6 6 0 0112 0c0 4-3 5.5-3 7.5zM9.5 20.5h5" />,
  eye: <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5z" />,
  print: <path d="M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z" />,
  copy: <path d="M9 9h10v11H9zM6 15H5V4h10v2" />,
  code: <path d="M4 9.5a4 4 0 108 0 4 4 0 10-8 0zM11.5 11.5L20 20M16 16l2.5-2.5M18.5 18.5l2-2" />,
  space: <path d="M4 10v5h16v-5" />,
  backspace: <path d="M9 5h11v14H9l-6-7zM12.5 9.5l5 5M17.5 9.5l-5 5" />,
  bin: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />,
} satisfies Record<string, ReactNode>;

export type UiIconId = keyof typeof UI_ICONS;

export function Icon({ id }: { id: UiIconId }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {UI_ICONS[id]}
    </svg>
  );
}

const CLUE_ICONS: Record<ClueIconId, ReactNode> = {
  flipper: (
    <g>
      <path d="M17 42 Q24 46 31 42 L40 12 Q36 5 31 10 L28 19 L25 8 Q20 4 16 10 Q11 5 8 12Z" fill="#4FA6A8" />
      <path d="M20 34 L15 16 M24 34 V20 M28 34 L33 17" stroke={c.paper} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  cloth: (
    <g>
      <path d="M7 14 Q16 6 25 12 Q35 6 42 14 L38 38 Q28 32 22 40 Q14 34 9 40Z" fill="#3E79B8" />
      <path d="M14 20 q8 -4 14 1 M16 29 q6 -3 11 0" stroke="#7FAFDF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M33 17 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5Z" fill={c.amber} />
    </g>
  ),
  towel: (
    <g>
      <path d="M8 40 Q4 22 16 17 Q12 9 20 11 Q24 5 28 11 Q37 9 32 17 Q44 22 40 40 Q24 46 8 40Z" fill="#F4CB45" />
      <path d="M15 17 Q24 22 33 17" stroke={c.amberDark} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M13 32 Q24 37 35 32" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
  list: (
    <g>
      <rect x="9" y="8" width="30" height="36" rx="3" fill={c.wood} />
      <rect x="13" y="13" width="22" height="28" fill={c.paper} />
      <rect x="18" y="4" width="12" height="9" rx="2" fill={c.silverDark} />
      <path d="M17 21 h14 M17 28 h14 M17 35 h9" stroke={c.emerald} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  footprint: (
    <g fill={c.silverDark}>
      <g transform="translate(15 28) rotate(-10)"><ellipse cx="0" cy="-6" rx="6.5" ry="9" /><ellipse cx="0" cy="10" rx="4.5" ry="5.5" /></g>
      <g transform="translate(33 18) rotate(10)"><ellipse cx="0" cy="-6" rx="6.5" ry="9" /><ellipse cx="0" cy="10" rx="4.5" ry="5.5" /></g>
      <circle cx="25" cy="38" r="2" /><circle cx="7" cy="14" r="1.5" /><circle cx="42" cy="33" r="2" />
    </g>
  ),
  mirror: (
    <g>
      <path d="M24 32 V44" stroke={c.amberDark} strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="24" cy="19" rx="15" ry="16" fill={c.amber} />
      <ellipse cx="24" cy="19" rx="11" ry="12" fill="#D6ECEC" />
      <path d="M30 14 H20 M30 19 H18 M30 24 H22" stroke={c.night} strokeWidth="2.2" strokeLinecap="round" />
    </g>
  ),
  ladybird: (
    <g>
      <path d="M18 10 q-3 -6 -8 -6 M30 10 q3 -6 8 -6" stroke={c.ink} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <circle cx="24" cy="14" r="8" fill={c.ink} />
      <circle cx="24" cy="28" r="16" fill="#C93A35" />
      <path d="M24 13 V44" stroke={c.ink} strokeWidth="2.5" />
      <circle cx="16" cy="23" r="3.2" fill={c.ink} /><circle cx="32" cy="23" r="3.2" fill={c.ink} /><circle cx="17" cy="34" r="3.2" fill={c.ink} /><circle cx="31" cy="34" r="3.2" fill={c.ink} />
    </g>
  ),
  clip: (
    <g transform="rotate(-28 24 24)">
      <path d="M8 31 H42" stroke={c.silverDark} strokeWidth="4" strokeLinecap="round" />
      <rect x="6" y="16" width="34" height="13" rx="6.5" fill="#C93A35" />
      <circle cx="15" cy="22" r="2.6" fill={c.ink} /><circle cx="24" cy="24" r="2.6" fill={c.ink} /><circle cx="32" cy="21" r="2.6" fill={c.ink} />
    </g>
  ),
  bookmark: (
    <g transform="rotate(10 24 24)">
      <path d="M14 4 H34 V44 L24 37 L14 44Z" fill={c.emerald} />
      <circle cx="24" cy="15" r="6" fill={c.leafPale} />
      <path d="M19 26 h10 M19 31 h7" stroke={c.leafPale} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  photo: (
    <g transform="rotate(-6 24 24)">
      <rect x="6" y="8" width="36" height="34" rx="2" fill={c.amber} />
      <rect x="10" y="12" width="28" height="22" fill="#D8C49B" />
      <circle cx="24" cy="21" r="5" fill="#6B573A" />
      <path d="M14 34 q2 -9 10 -9 t10 9Z" fill="#6B573A" />
    </g>
  ),
  hat: (
    <g>
      <path d="M12 32 L15 13 Q24 19 33 13 L36 32Z" fill="#5B4632" />
      <path d="M12.5 29 L13 25 H35 L35.5 29Z" fill="#B9583F" />
      <ellipse cx="24" cy="33" rx="21" ry="5.5" fill="#5B4632" />
    </g>
  ),
  key: (
    <g transform="rotate(-32 24 24)">
      <circle cx="13" cy="24" r="8" fill="none" stroke={c.amberDark} strokeWidth="5" />
      <path d="M21 24 H43 M34 24 v8 M41 24 v7" stroke={c.amberDark} strokeWidth="5" strokeLinecap="round" />
    </g>
  ),
  ribbon: (
    <g>
      <path d="M21 20 Q10 34 14 45 L21 40 L26 46 Q22 34 27 20Z M26 20 Q38 30 39 42 L32 40 L29 45 Q28 32 22 20Z" fill={c.emerald} />
      <path d="M24 18 Q8 2 6 16 Q6 28 24 18 Q42 2 42 16 Q42 28 24 18Z" fill={c.leaf} /><circle cx="24" cy="17" r="5" fill={c.emerald} />
      <path d="M41 30 q-5 7 0 10 q5 -3 0 -10Z" fill="#4FA6A8" />
    </g>
  ),
  page: (
    <g>
      <path d="M4 10 Q14 5 24 11 Q34 5 44 10 V40 Q34 35 24 41 Q14 35 4 40Z" fill={c.brick} /><path d="M7 9 Q16 5 24 11 V37 Q16 32 7 35Z M41 9 Q32 5 24 11 V37 Q32 32 41 35Z" fill={c.paper} />
      <path d="M11 15 h9 M11 21 h8 M28 15 h9" stroke={c.silverDark} strokeWidth="2.5" strokeLinecap="round" /><path d="M28 23 h10 M28 28 h7" stroke={c.emerald} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  ),
  'step-card': (
    <g transform="rotate(-5 24 24)">
      <rect x="4" y="10" width="40" height="29" rx="3" fill={c.amberPale} stroke={c.amberDark} strokeWidth="2" />
      <path d="M8 27 q3.5 -14 7 0 q3.5 -14 7 0 q3.5 -14 7 0 q3.5 -14 7 0" fill="none" stroke={c.brick} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><path d="M10 34 h22" stroke={c.amberDark} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
  scrap: (
    <g>
      <path d="M7 10 L38 6 L42 14 L37 20 L43 27 L36 33 L41 41 L10 43 L13 34 L6 27 L11 19Z" fill="#FBF3DF" stroke={c.sand} strokeWidth="2" strokeLinejoin="round" />
      <path d="M17 17 h16 M16 24 h18" stroke={c.emerald} strokeWidth="3" strokeLinecap="round" /><ellipse cx="22" cy="37" rx="4" ry="3" fill={c.emerald} /><path d="M25 37 V28 q5 2 6 6" stroke={c.emerald} strokeWidth="2.5" fill="none" />
    </g>
  ),
  'emerald-key': (
    <g transform="rotate(-32 24 24)">
      <circle cx="13" cy="24" r="10.5" fill={c.emerald} stroke={c.amberDark} strokeWidth="3" /><circle cx="13" cy="24" r="3.5" fill={c.paper} />
      <path d="M24 24 H45 M36 24 v8 M43 24 v7" stroke={c.emerald} strokeWidth="6" strokeLinecap="round" /><path d="M25 18 q-7 -6 -3 -10 q5 0 5 8 q4 -7 8 -4 q0 6 -8 7Z" fill={c.leaf} />
    </g>
  ),
  map: (
    <g>
      <path d="M5 11 L17 7 L31 11 L43 7 V37 L31 41 L17 37 L5 41Z" fill="#EBD08C" /><path d="M17 7 V37 M31 11 V41" stroke="#CDA94F" strokeWidth="2" />
      <path d="M10 32 Q14 18 23 24 T36 18" fill="none" stroke={c.brick} strokeWidth="3" strokeDasharray="4 4" strokeLinecap="round" /><path d="M33 13 l6 6 M39 13 l-6 6" stroke={c.forest} strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  'code-sign': (
    <g>
      <rect x="4" y="9" width="40" height="30" rx="4" fill={c.amberDark} /><rect x="7" y="12" width="34" height="24" rx="2" fill={c.amber} />
      <text x="24" y="31" textAnchor="middle" fontSize="18" fontWeight="700" fill="#43300D" fontFamily="'Zilla Slab', serif" style={{ fontVariantNumeric: 'lining-nums' }}>A=1</text>
    </g>
  ),
  'dance-shoes': (
    <g>
      <path d="M4 26 q-2 -18 9 -18 q4 9 14 11 q9 3 8 7Z" fill={c.leaf} /><path d="M14 42 q-2 -18 9 -18 q4 9 14 11 q9 3 8 7Z" fill={c.emerald} />
      <path d="M12 16 l5 -3 M16 21 l5 -3 M22 32 l5 -3 M26 37 l5 -3" stroke={c.paper} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  ),
};

export function ClueIcon({ id }: { id: ClueIconId }) {
  return <svg className="clue-icon" viewBox="0 0 48 48" aria-hidden="true">{CLUE_ICONS[id]}</svg>;
}

const STEP_ICONS: Record<StepId, ReactNode> = {
  left: <path d="M20 7 L8 16 L20 25 M9 16 H25" />,
  right: <path d="M12 7 L24 16 L12 25 M23 16 H7" />,
  jump: <path d="M8 14 L16 6 L24 14 M16 7 V20 M8 26 q8 -5 16 0" />,
  clap: <path d="M11 13 L16 27 L21 13 M16 27 V17 M16 4 V9 M6 6 L9 10 M26 6 L23 10" />,
};

export function StepIcon({ id }: { id: StepId }) {
  return (
    <svg className="step-icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {STEP_ICONS[id]}
    </svg>
  );
}

export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M39 39 54 54" stroke={c.amber} strokeWidth="9" strokeLinecap="round" />
      <circle cx="27" cy="27" r="20" fill={c.paper} stroke={c.amber} strokeWidth="6" />
      <path d="M21 16v20h13" fill="none" stroke={c.forest} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
