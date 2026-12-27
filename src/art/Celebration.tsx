import type { CSSProperties } from 'react';
import { c } from './palette';

const HEAD = "'Zilla Slab', Rockwell, Georgia, serif";
const STAR = 'M0 -9 L2.6 -3 9 -2.3 4.2 2 5.6 8.4 0 5 -5.6 8.4 -4.2 2 -9 -2.3 -2.6 -3Z';
const WAX_EDGE =
  'M100 10C110 10 116 16 125 14C135 12 142 20 151 22C160 25 163 35 170 42C178 49 178 58 183 67C188 76 184 85 186 95C189 105 183 114 182 124C181 134 172 140 168 149C163 158 153 161 146 168C138 175 128 174 119 179C110 184 101 180 92 183C82 186 73 179 64 178C54 177 48 168 40 162C31 157 29 147 23 139C17 131 19 121 15 112C11 102 16 93 16 83C16 73 23 66 26 57C30 47 39 43 45 35C52 27 62 27 71 21C80 15 90 10 100 10Z';

interface StampProps {
  label: string;
  agency: string;
  place: string;
}

/** Wax seal pressed onto the page when a case is solved. Decorative, the caller adds the text for screen readers. */
export function CaseSolvedStampSvg({ label, agency, place }: StampProps) {
  return (
    <svg className="wax-stamp" viewBox="0 0 200 200" aria-hidden="true" fontFamily={HEAD} textAnchor="middle">
      <defs>
        <radialGradient id="wax" cx="35%" cy="30%" r="72%">
          <stop offset="0" stopColor={c.emerald} />
          <stop offset="0.6" stopColor={c.forest} />
          <stop offset="1" stopColor={c.forestDark} />
        </radialGradient>
        <path id="wax-top" d="M40 100A60 60 0 1 1 160 100" />
        <path id="wax-bottom" d="M30 100A70 70 0 0 0 170 100" />
      </defs>
      <path d={WAX_EDGE} transform="translate(2 5)" fill={c.forestDark} opacity="0.3" />
      <path d={WAX_EDGE} fill="url(#wax)" stroke={c.forestDark} strokeWidth="2.5" />
      <circle cx="100" cy="100" r="77" fill="none" stroke={c.gold} strokeWidth="2.5" />
      <text fill={c.amberPale} fontSize="13" fontWeight="700" letterSpacing="0.8">
        <textPath href="#wax-top" startOffset="50%">{agency.toUpperCase()}</textPath>
      </text>
      <text fill={c.amberPale} fontSize="13" fontWeight="700" letterSpacing="3">
        <textPath href="#wax-bottom" startOffset="50%">{place.toUpperCase()}</textPath>
      </text>
      <path d={STAR} transform="translate(100 64) scale(1.3)" fill={c.gold} />
      <path d={STAR} transform="translate(100 137) scale(1.1)" fill={c.gold} />
      <rect x="10" y="80" width="180" height="40" rx="8" fill={c.paper} stroke={c.gold} strokeWidth="3" />
      <text x="100" y="107" fill={c.forestDark} fontSize="22" fontWeight="700" letterSpacing="0.5">{label.toUpperCase()}</text>
    </svg>
  );
}

const SHAPES = {
  star: STAR,
  sparkle: 'M0 -9 L2.2 -2.2 9 0 2.2 2.2 0 9 -2.2 2.2 -9 0 -2.2 -2.2Z',
  diamond: 'M0 -7 L7 0 0 7 -7 0Z',
  ribbon: 'M-8 -3 H8 V3 H-8Z',
} as const;

/** Shape, colour, flight in percent of the picture (x, y) and spin in degrees. */
const PIECES: readonly (readonly [keyof typeof SHAPES, string, number, number, number])[] = [
  ['star', c.gold, -40, -36, -210],
  ['sparkle', c.leaf, -29, -46, 185],
  ['star', c.leaf, -15, -52, -165],
  ['diamond', c.amber, -4, -48, 240],
  ['star', c.gold, 9, -54, 195],
  ['ribbon', c.emerald, 22, -48, -230],
  ['sparkle', c.amber, 34, -38, 205],
  ['star', c.leaf, 42, -26, -180],
  ['ribbon', c.gold, -45, -14, 260],
  ['diamond', c.emerald, -34, -22, -195],
  ['sparkle', c.gold, 45, -12, -245],
  ['star', c.emerald, 28, -25, 175],
  ['diamond', c.leaf, -21, -34, 215],
  ['star', c.amber, 17, -35, -205],
  ['ribbon', c.leaf, -43, 6, 190],
  ['sparkle', c.gold, 43, 8, -170],
  ['star', c.emerald, -25, -8, -225],
  ['diamond', c.gold, 24, -6, 235],
  ['sparkle', c.leaf, -11, -40, 150],
  ['star', c.amber, 11, -42, -160],
];

/** Green and gold confetti that flies once across the picture. Hidden for readers who prefer less motion. */
export function CelebrationBurst({ intensity }: { intensity: 'gentle' | 'festive' }) {
  const pieces = intensity === 'festive' ? PIECES : PIECES.slice(0, 10);
  return (
    <div className="burst" aria-hidden="true">
      {pieces.map(([shape, color, x, y, spin], i) => (
        <span key={i} style={{ '--x': `${x}cqw`, '--y': `${y}cqh`, '--spin': `${spin}deg`, '--delay': `${250 + i * 12}ms` } as CSSProperties}>
          <svg viewBox="-10 -10 20 20"><path d={SHAPES[shape]} fill={color} /></svg>
        </span>
      ))}
    </div>
  );
}
