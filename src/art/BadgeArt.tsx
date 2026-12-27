import type { ReactNode } from 'react';
import type { EmblemId } from '../data/types';
import type { GeneralBadgeId } from '../state/engine';
import { DolphinCup, FoxFace, MusicNote, Owl, Slipper, Star } from './objects';
import { c } from './palette';

export type BadgeArtId = GeneralBadgeId | EmblemId;

const EMBLEMS: Record<BadgeArtId, { ring: string; field: string; art: ReactNode }> = {
  'first-clue': {
    ring: c.amber,
    field: c.emerald,
    art: (
      <g>
        <path d="M14 14 L27 27" stroke={c.amber} strokeWidth="8" strokeLinecap="round" />
        <circle cx="-2" cy="-2" r="19" fill={c.waterPale} stroke={c.paper} strokeWidth="6" />
        <g fill={c.forest} transform="translate(-2 -1) rotate(14)"><ellipse cy="-5" rx="6" ry="8" /><ellipse cy="9" rx="4" ry="5" /></g>
      </g>
    ),
  },
  riddle: {
    ring: c.leaf,
    field: '#2F6F86',
    art: (
      <g>
        <path d="M-12 -8 V-16 A12 12 0 0 1 12 -16 V-14" fill="none" stroke={c.silver} strokeWidth="7" strokeLinecap="round" />
        <rect x="-21" y="-8" width="42" height="32" rx="6" fill={c.amber} />
        <text y="18" textAnchor="middle" fontSize="28" fontWeight="700" fill={c.ink} fontFamily="'Zilla Slab', serif">?</text>
      </g>
    ),
  },
  'first-case': {
    ring: c.amber,
    field: c.brick,
    art: (
      <g>
        <path d="M-27 -18 H-7 L-1 -11 H27 V22 H-27Z" fill={c.amberDark} />
        <path d="M-27 -6 H27 V22 H-27Z" fill={c.amberPale} />
        <path d="M-10 8 l7 7 L12 0" fill="none" stroke={c.forest} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ),
  },
  'eagle-eye': {
    ring: c.leaf,
    field: c.forest,
    art: (
      <g>
        <path d="M-31 0 Q0 -31 31 0 Q0 31 -31 0Z" fill={c.paper} />
        <circle r="13" fill={c.leaf} />
        <circle r="6.5" fill={c.ink} />
        <circle cx="4" cy="-4" r="2.5" fill={c.paper} />
      </g>
    ),
  },
  'all-paths': {
    ring: c.amber,
    field: '#5A4478',
    art: (
      <g>
        <path d="M0 29 V6 M0 8 Q-2 -6 -20 -14 M0 8 Q2 -6 20 -14 M0 8 V-20" fill="none" stroke={c.paper} strokeWidth="6" strokeLinecap="round" />
        <Star x={-22} y={-16} scale={0.9} />
        <Star x={22} y={-16} scale={0.9} />
        <Star x={0} y={-24} scale={1.1} />
      </g>
    ),
  },
  dolphin: { ring: c.amber, field: c.waterDeep, art: <DolphinCup x={0} y={31} scale={0.44} /> },
  slipper: { ring: c.silver, field: c.velvet, art: <Slipper x={0} y={20} scale={0.46} /> },
  owl: { ring: c.leaf, field: c.forestDark, art: <Owl x={0} y={0} scale={0.47} /> },
  melody: {
    ring: c.leaf,
    field: '#1E6A4B',
    art: (
      <g>
        <path d="M-32 22 q8 -7 16 0 t16 0 t16 0 t16 0" fill="none" stroke={c.water} strokeWidth="5" strokeLinecap="round" />
        <MusicNote x={-17} y={10} scale={0.82} pair fill={c.amberPale} />
      </g>
    ),
  },
  fox: { ring: c.amber, field: c.emerald, art: <g><FoxFace x={0} y={6} scale={0.62} /><Star x={0} y={-26} scale={0.8} fill={c.amberPale} /></g> },
};

const EDGE = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * Math.PI * 2;
  return [Math.cos(angle) * 44, Math.sin(angle) * 44] as const;
});

export function BadgeArt({ id, earned }: { id: BadgeArtId; earned: boolean }) {
  const { ring, field, art } = EMBLEMS[id];
  if (!earned) {
    return (
      <svg className="badge-art" viewBox="-54 -54 108 108" aria-hidden="true">
        <circle r="46" fill={c.parchment} stroke="#A79B80" strokeWidth="3" strokeDasharray="7 6" />
        <path d="M-9 -3 V-9 A9 9 0 0 1 9 -9 V-3 M-14 -3 H14 V16 H-14Z M0 4 V9" fill="none" stroke="#8A7F66" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className="badge-art" viewBox="-54 -54 108 108" aria-hidden="true">
      <g fill={ring}>
        {EDGE.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" />)}
        <circle r="46" />
      </g>
      <circle r="39" fill={field} />
      <circle r="39" fill="none" stroke={c.paper} strokeWidth="2" opacity="0.6" />
      {art}
    </svg>
  );
}
