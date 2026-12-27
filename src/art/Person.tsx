import type { CharacterId } from '../data/types';
import { ToyRex } from './objects';
import { c } from './palette';

type Hair = 'ponytail' | 'short' | 'curls' | 'bun' | 'bob' | 'plaits' | 'tuft' | 'tidy';

interface Look {
  adult?: boolean;
  scale?: number;
  skin: string;
  hair: string;
  style: Hair;
  top: string;
  /** Skirt or trouser colour. */
  bottom: string;
  shoes: string;
  skirt?: boolean;
  tutu?: boolean;
  moustache?: boolean;
  glasses?: boolean;
  hat?: 'beret' | 'fedora' | 'cap' | 'antennae';
  scarf?: string;
  apron?: string;
  whistle?: boolean;
  tape?: boolean;
  spots?: boolean;
  flippers?: boolean;
  /** Hair ties, amber unless set. */
  tie?: string;
  /** Ribbon around the wrist. */
  wrist?: string;
  holds?: 'rex';
}

const LOOKS: Record<CharacterId, Look> = {
  laura: { skin: '#F6CFAE', hair: c.gold, style: 'ponytail', tie: c.emerald, top: c.emerald, bottom: c.forestDark, shoes: '#5A3A22', skirt: true, hat: 'beret', scarf: c.amber },
  juri: { skin: '#EDBE97', hair: '#2F2320', style: 'tuft', top: '#D9772F', bottom: '#3E5C76', shoes: c.paper },
  kemal: { adult: true, skin: '#C98F63', hair: '#241B18', style: 'short', top: '#2C6E8E', bottom: '#22343D', shoes: c.paper, whistle: true, moustache: true },
  nele: { skin: '#F8D7BD', hair: '#B9703A', style: 'plaits', tie: c.paper, top: '#C44E43', bottom: '#7C2E31', shoes: '#F8D7BD' },
  pawlak: { adult: true, skin: '#F1C6A2', hair: '#B9B6AE', style: 'short', top: '#5C7F9C', bottom: '#38536B', shoes: '#3B2A20', hat: 'cap', moustache: true },
  timo: { skin: '#A9714B', hair: '#1E1715', style: 'curls', top: c.amberPale, bottom: '#2C6E8E', shoes: '#E57F62', flippers: true },
  valentina: { adult: true, skin: '#E8B98F', hair: '#CFCBC6', style: 'bun', top: '#6C4675', bottom: '#4C2F55', shoes: '#2A1B30', skirt: true, scarf: c.silver },
  froehlich: { adult: true, skin: '#F4CDAE', hair: '#B4562A', style: 'tidy', top: c.amberPale, bottom: '#6B4A35', shoes: '#35241A', glasses: true, tape: true, moustache: true },
  carla: { scale: 1.12, skin: '#8C5A3C', hair: '#1C1412', style: 'bun', top: '#D98AA0', bottom: '#F2C5CF', shoes: '#F2C5CF', tutu: true },
  lotte: { scale: 0.78, skin: '#F8D7BD', hair: '#C9803B', style: 'bob', top: '#C93A35', bottom: '#C93A35', shoes: c.ink, tutu: true, hat: 'antennae', spots: true },
  abendroth: { adult: true, skin: '#F3CDB0', hair: '#D9D5CE', style: 'bun', top: '#3E6B5A', bottom: '#5B3E2B', shoes: '#35241A', skirt: true, glasses: true, apron: c.parchment },
  specht: { adult: true, skin: '#EFC3A0', hair: '#8A8178', style: 'tidy', top: '#8A6A4A', bottom: '#4B3B2E', shoes: '#2C211A', hat: 'fedora', scarf: '#B9583F' },
  mira: { skin: '#D9A47C', hair: '#3A2620', style: 'plaits', tie: c.leaf, top: '#2C7F92', bottom: c.coral, shoes: c.amberPale, tutu: true },
  sommer: { adult: true, skin: '#F1C8A6', hair: '#9A4A2A', style: 'bob', top: c.amber, bottom: '#24646A', shoes: '#4A2237', skirt: true },
  beck: { adult: true, skin: '#E4AE84', hair: '#5B3B26', style: 'short', top: '#C93A35', bottom: '#2B4C63', shoes: c.paper, hat: 'cap', whistle: true },
  lindner: { adult: true, skin: '#F3CDB0', hair: '#4A3428', style: 'bun', top: '#5A4478', bottom: '#3C2E54', shoes: '#2A2138', skirt: true, glasses: true, scarf: c.leaf },
  milan: { scale: 0.76, skin: '#F6CFAE', hair: '#DDA443', style: 'tuft', top: '#D0432F', bottom: '#3E5C76', shoes: c.paper, holds: 'rex' },
  mama: { adult: true, skin: '#F3CBA9', hair: '#C9923A', style: 'bun', top: '#5E93B8', bottom: '#33485A', shoes: '#5A3A22', scarf: c.amberPale },
  jale: { adult: true, scale: 0.92, skin: '#C98F63', hair: '#231815', style: 'curls', top: c.amberPale, bottom: '#5A4478', shoes: c.emerald, wrist: c.emerald },
};

const DANCE_LAURA: Look = { ...LOOKS.laura, top: '#4CA064', bottom: c.leaf, shoes: c.amberPale, skirt: false, tutu: true, hat: undefined, scarf: undefined };

function HairBack({ look, hy, r }: { look: Look; hy: number; r: number }) {
  const { hair, style } = look;
  switch (style) {
    case 'ponytail':
      return (
        <g fill={hair}>
          <path d={`M${-r + 4} ${hy - 10} C${-r - 24} ${hy - 14} ${-r - 26} ${hy + 22} ${-r - 10} ${hy + 40} C${-r - 8} ${hy + 22} ${-r + 2} ${hy + 14} ${-r + 8} ${hy + 6} Z`} />
          <circle cx={-r + 1} cy={hy - 5} r="5.5" fill={look.tie ?? c.amber} />
        </g>
      );
    case 'plaits':
      return (
        <g fill={hair}>
          {[-1, 1].map((side) => (
            <g key={side}>
              <ellipse cx={side * (r + 2)} cy={hy + 14} rx="7" ry="9" />
              <ellipse cx={side * (r + 3)} cy={hy + 28} rx="6" ry="9" />
              <circle cx={side * (r + 3)} cy={hy + 38} r="4" fill={look.tie ?? c.amber} />
            </g>
          ))}
        </g>
      );
    case 'bun':
      return <circle cx="0" cy={hy - r - 5} r={r * 0.48} fill={hair} />;
    case 'bob':
      return <path d={`M${-r - 4} ${hy + 18} Q${-r - 8} ${hy - r - 4} 0 ${hy - r - 3} Q${r + 8} ${hy - r - 4} ${r + 4} ${hy + 18} Q0 ${hy + 24} ${-r - 4} ${hy + 18}Z`} fill={hair} />;
    case 'curls':
      return (
        <g fill={hair}>
          {[-160, -130, -100, -70, -40, -15, -185].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            return <circle key={angle} cx={Math.cos(rad) * (r - 1)} cy={hy + Math.sin(rad) * (r - 1)} r="11" />;
          })}
        </g>
      );
    default:
      return null;
  }
}

function HairFront({ look, hy, r }: { look: Look; hy: number; r: number }) {
  const { hair, style } = look;
  const top = `M${-r - 1} ${hy - 1} A${r + 1} ${r + 1} 0 0 1 ${r + 1} ${hy - 1}`;
  if (style === 'tuft') {
    return <path d={`${top} L${r - 6} ${hy - 11} L${r * 0.4} ${hy - 9} L${r * 0.1} ${hy - 14} L${-r * 0.4} ${hy - 8} L${-r + 5} ${hy - 12} Z M-6 ${hy - r + 2} Q2 ${hy - r - 14} 12 ${hy - r - 9} Q6 ${hy - r - 4} 10 ${hy - r + 3}Z`} fill={hair} />;
  }
  if (style === 'short' || style === 'tidy') {
    return <path d={`${top} Q${r - 4} ${hy - 12} ${r * 0.5} ${hy - 13} Q${-r * 0.2} ${hy - 10} ${-r * 0.5} ${hy - 14} Q${-r + 4} ${hy - 12} ${-r - 1} ${hy - 1}Z`} fill={hair} />;
  }
  return <path d={`${top} Q${r - 2} ${hy - 14} ${-r * 0.15} ${hy - r * 0.62} Q${-r + 4} ${hy - 13} ${-r - 1} ${hy - 1}Z`} fill={hair} />;
}

function Hat({ look, hy, r }: { look: Look; hy: number; r: number }) {
  switch (look.hat) {
    case 'beret':
      return (
        <g>
          <path d={`M${-r - 5} ${hy - 13} C${-r - 12} ${hy - r - 15} ${r - 2} ${hy - r - 24} ${r + 8} ${hy - 19} C${r + 7} ${hy - 13} ${r - 2} ${hy - 13} 0 ${hy - 16} C${-r * 0.5} ${hy - 16} ${-r} ${hy - 9} ${-r - 5} ${hy - 13}Z`} fill={c.forest} />
          <path d={`M3 ${hy - r - 12} q2 -7 7 -8`} stroke={c.forest} strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'fedora':
      return (
        <g>
          <path d={`M${-r + 3} ${hy - 13} L${-r + 7} ${hy - r - 15} Q0 ${hy - r - 9} ${r - 7} ${hy - r - 15} L${r - 3} ${hy - 13}Z`} fill="#5B4632" />
          <path d={`M${-r + 3} ${hy - 13} L${-r + 4} ${hy - 20} L${r - 4} ${hy - 20} L${r - 3} ${hy - 13}Z`} fill="#33261B" />
          <ellipse cx="0" cy={hy - 12} rx={r + 13} ry="5" fill="#5B4632" />
        </g>
      );
    case 'cap':
      return (
        <g fill="#38536B">
          <path d={`M${-r - 1} ${hy - 10} A${r + 1} ${r + 1} 0 0 1 ${r + 1} ${hy - 10}Z`} />
          <path d={`M0 ${hy - 14} H${r + 14} Q${r + 14} ${hy - 7} ${r} ${hy - 8} H0Z`} />
        </g>
      );
    case 'antennae':
      return (
        <g stroke={c.ink} strokeWidth="3" fill="none" strokeLinecap="round">
          <path d={`M-9 ${hy - r + 1} q-4 -14 -12 -16 M9 ${hy - r + 1} q4 -14 12 -16`} />
          <circle cx="-22" cy={hy - r - 15} r="4" fill="#C93A35" stroke="none" />
          <circle cx="22" cy={hy - r - 15} r="4" fill="#C93A35" stroke="none" />
        </g>
      );
    default:
      return null;
  }
}

interface PersonProps {
  id: CharacterId;
  x: number;
  y?: number;
  dance?: boolean;
  flip?: boolean;
  cheer?: boolean;
}

export function Person({ id, x, y = 320, dance = false, flip = false, cheer = false }: PersonProps) {
  const look = id === 'laura' && dance ? DANCE_LAURA : LOOKS[id];
  const adult = look.adult === true;
  const r = adult ? 24 : 27;
  const hy = adult ? -190 : -130;
  const shoulder = adult ? -164 : -103;
  const hip = adult ? -88 : -52;
  const w = adult ? 22 : 17;
  const holdsLens = id === 'laura' && !cheer;
  const scale = look.scale ?? 1;

  const leftArm = cheer
    ? `M${-w} ${shoulder + 9} Q${-w - 20} ${shoulder - 4} ${-w - 22} ${shoulder - 32}`
    : `M${-w} ${shoulder + 9} Q${-w - 12} ${shoulder + 28} ${-w - 9} ${shoulder + 48}`;
  const leftHand = cheer ? [-w - 22, shoulder - 34] : [-w - 9, shoulder + 51];
  const rightArm = cheer
    ? `M${w} ${shoulder + 9} Q${w + 20} ${shoulder - 4} ${w + 22} ${shoulder - 32}`
    : holdsLens
      ? `M${w} ${shoulder + 9} Q${w + 14} ${shoulder + 30} ${w + 23} ${shoulder + 8}`
      : `M${w} ${shoulder + 9} Q${w + 12} ${shoulder + 28} ${w + 9} ${shoulder + 48}`;
  const rightHand = cheer
    ? [w + 22, shoulder - 34]
    : holdsLens
      ? [w + 24, shoulder + 5]
      : [w + 9, shoulder + 51];

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="1" rx={w + 15} ry="5" fill={c.ink} opacity="0.18" />
      <HairBack look={look} hy={hy} r={r} />

      <g stroke={look.skirt || look.tutu ? look.skin : look.bottom} strokeWidth={adult ? 13 : 11} strokeLinecap="round">
        <path d={`M-9 ${hip - 4} V-8 M9 ${hip - 4} V-8`} />
      </g>
      {look.flippers ? (
        <g fill={look.shoes}>
          <path d="M-14 -9 L-4 -9 L-4 2 L-34 2 Q-32 -4 -14 -9Z" />
          <path d="M14 -9 L4 -9 L4 2 L28 2 L25 -2 L32 -2 Q26 -7 14 -9Z" />
        </g>
      ) : (
        <g fill={look.shoes}>
          <path d="M-16 1 Q-17 -9 -8 -9 Q-2 -9 -3 1Z" />
          <path d="M16 1 Q17 -9 8 -9 Q2 -9 3 1Z" />
        </g>
      )}

      <g stroke={look.top} strokeWidth={adult ? 13 : 11} strokeLinecap="round" fill="none">
        <path d={leftArm} />
        <path d={rightArm} />
      </g>
      <circle cx={leftHand[0]} cy={leftHand[1]} r={adult ? 6.5 : 6} fill={look.skin} />
      <circle cx={rightHand[0]} cy={rightHand[1]} r={adult ? 6.5 : 6} fill={look.skin} />

      <path d={`M${-w} ${shoulder} Q0 ${shoulder - 7} ${w} ${shoulder} L${w + 4} ${hip + 3} Q0 ${hip + 9} ${-w - 4} ${hip + 3}Z`} fill={look.top} />
      {look.skirt && (
        <path d={`M${-w - 3} ${hip - 6} H${w + 3} L${w + 12} ${adult ? -34 : -30} Q0 ${adult ? -26 : -23} ${-w - 12} ${adult ? -34 : -30}Z`} fill={look.bottom} />
      )}
      {look.tutu && (
        <g>
          <path d={`M${-w - 2} ${hip - 10} H${w + 2} L${w + 25} ${hip + 13} Q${w + 14} ${hip + 22} ${w + 4} ${hip + 15} Q0 ${hip + 24} ${-w - 4} ${hip + 15} Q${-w - 14} ${hip + 22} ${-w - 25} ${hip + 13}Z`} fill={look.bottom} />
          {look.spots && (
            <g fill={c.ink}>
              <circle cx="-22" cy={hip + 9} r="4.5" />
              <circle cx="0" cy={hip + 5} r="4.5" />
              <circle cx="22" cy={hip + 9} r="4.5" />
              <circle cx="-7" cy={hip - 20} r="4" />
              <circle cx="8" cy={hip - 32} r="4" />
            </g>
          )}
        </g>
      )}
      {look.apron && <path d={`M${-w + 7} ${shoulder + 16} H${w - 7} L${w + 1} ${-44} Q0 -38 ${-w - 1} ${-44}Z`} fill={look.apron} />}

      <rect x="-6" y={hy + r - 5} width="12" height="10" fill={look.skin} />
      <circle cx={-r} cy={hy + 2} r="5" fill={look.skin} />
      <circle cx={r} cy={hy + 2} r="5" fill={look.skin} />
      <circle cx="0" cy={hy} r={r} fill={look.skin} />
      <circle cx={-r * 0.58} cy={hy + 9} r="4.5" fill={c.coral} opacity="0.4" />
      <circle cx={r * 0.58} cy={hy + 9} r="4.5" fill={c.coral} opacity="0.4" />
      <circle cx={-r * 0.34} cy={hy + 1} r="2.9" fill={c.ink} />
      <circle cx={r * 0.34} cy={hy + 1} r="2.9" fill={c.ink} />
      {look.glasses && (
        <g fill="none" stroke={c.ink} strokeWidth="2">
          <circle cx={-r * 0.36} cy={hy + 1} r="7" />
          <circle cx={r * 0.36} cy={hy + 1} r="7" />
          <path d={`M-2 ${hy + 1} h4`} />
        </g>
      )}
      <path d={cheer ? `M-7 ${hy + 10} Q0 ${hy + 21} 7 ${hy + 10}Z` : `M-6 ${hy + 11} Q0 ${hy + 16} 6 ${hy + 11}`} fill={cheer ? '#8C3230' : 'none'} stroke={cheer ? 'none' : '#6E3A2C'} strokeWidth="2.2" strokeLinecap="round" />
      {look.moustache && <path d={`M0 ${hy + 7} Q-6 ${hy + 4} -11 ${hy + 10} Q-4 ${hy + 12} 0 ${hy + 9} Q4 ${hy + 12} 11 ${hy + 10} Q6 ${hy + 4} 0 ${hy + 7}Z`} fill={look.hair} />}
      <HairFront look={look} hy={hy} r={r} />
      <Hat look={look} hy={hy} r={r} />

      {look.scarf && (
        <g fill={look.scarf}>
          <path d={`M${-w + 2} ${shoulder - 3} Q0 ${shoulder + 8} ${w - 2} ${shoulder - 3} L${w - 1} ${shoulder + 5} Q0 ${shoulder + 16} ${-w + 1} ${shoulder + 5}Z`} />
          <path d={`M4 ${shoulder + 7} l10 0 l2 22 l-9 2Z`} />
        </g>
      )}
      {look.whistle && (
        <g>
          <path d={`M-9 ${shoulder} L0 ${shoulder + 26} L9 ${shoulder}`} fill="none" stroke={c.paper} strokeWidth="2" />
          <rect x="-5" y={shoulder + 24} width="11" height="8" rx="3" fill={c.amber} />
        </g>
      )}
      {look.tape && <path d={`M-13 ${shoulder - 2} V${shoulder + 40} M13 ${shoulder - 2} V${shoulder + 32}`} stroke={c.emerald} strokeWidth="5" strokeDasharray="5 2" />}
      {look.wrist && (
        <g fill={look.wrist} transform={`translate(${rightHand[0]} ${(rightHand[1] ?? 0) + (cheer ? 10 : -9)})`}>
          <rect x="-8" y="-3" width="16" height="6" rx="3" />
          <path d="M4 1 l9 5 -2 7 -9 -10Z" />
        </g>
      )}
      {look.holds === 'rex' && <ToyRex x={(rightHand[0] ?? 0) + 6} y={(rightHand[1] ?? 0) + 10} scale={0.95} />}
      {holdsLens && (
        <g transform={`translate(${w + 25} ${shoulder + 2})`}>
          <path d="M0 4 L5 -10" stroke={c.woodDark} strokeWidth="5" strokeLinecap="round" />
          <circle cx="9" cy="-22" r="13" fill={c.waterPale} fillOpacity="0.75" stroke={c.amber} strokeWidth="4" />
          <path d="M3 -26 q3 -5 8 -5" stroke={c.paper} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}
