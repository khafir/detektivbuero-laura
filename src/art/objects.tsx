import { c } from './palette';

interface At {
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
}

const at = ({ x, y, scale = 1, rotate = 0 }: At) => `translate(${x} ${y}) rotate(${rotate}) scale(${scale})`;

/** Stands on (x, y). About 90 wide and 150 tall. */
export function DolphinCup({ broken = false, ...pos }: At & { broken?: boolean }) {
  return (
    <g transform={at(pos)}>
      <rect x="-34" y="-20" width="68" height="20" rx="3" fill={c.forestDark} />
      <rect x="-16" y="-15" width="32" height="10" rx="2" fill={c.amberPale} />
      <path d="M-20 -20 Q-6 -30 -6 -42 H6 Q6 -30 20 -20Z" fill={c.amberDark} />
      <path d="M-34 -82 H34 Q32 -42 0 -40 Q-32 -42 -34 -82Z" fill={c.amber} />
      <path d="M-34 -76 Q-56 -76 -50 -60 Q-46 -50 -28 -54 M34 -76 Q56 -76 50 -60 Q46 -50 28 -54" fill="none" stroke={c.amberDark} strokeWidth="5" />
      <path d="M-26 -76 Q-24 -52 -8 -46" fill="none" stroke={c.amberPale} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="0" cy="-82" rx="34" ry="6" fill={c.amberDark} />
      <path d="M-34 -86 C-36 -112 -14 -138 14 -134 C25 -133 31 -125 42 -121 C46 -119 44 -115 40 -115 C32 -114 27 -113 21 -109 C5 -115 -12 -106 -20 -84Z" fill={c.amber} />
      <path d="M-2 -132 Q-6 -148 -20 -150 Q-14 -140 -17 -126Z" fill={c.amberDark} />
      <path d="M12 -112 Q8 -98 -4 -92 Q-2 -104 0 -112Z" fill={c.amberDark} />
      <path d="M-28 -96 C-28 -112 -10 -124 8 -120" fill="none" stroke={c.amberPale} strokeWidth="4" strokeLinecap="round" />
      <circle cx="21" cy="-124" r="2.6" fill={c.ink} />
      {!broken && <path d="M-27 -90 Q-46 -92 -52 -106 Q-38 -108 -29 -99 Q-24 -110 -12 -110 Q-14 -96 -27 -90Z" fill={c.amberDark} />}
    </g>
  );
}

/** Rests on (x, y). About 140 wide, ribbons reach 90 up. */
export function Slipper(pos: At) {
  return (
    <g transform={at(pos)}>
      <g fill="none" strokeLinecap="round" strokeWidth="6">
        <path d="M-50 -32 C-30 -48 -2 -52 -8 -74 C-12 -90 -34 -84 -28 -70 C-20 -52 14 -66 30 -84" stroke={c.silverDark} />
        <path d="M-22 -18 C-30 -44 -58 -46 -66 -66 C-70 -78 -84 -78 -90 -68" stroke={c.silver} />
      </g>
      <path d="M-56 -38 C-40 -42 0 -36 22 -24 C4 -14 -40 -12 -52 -24Z" fill={c.silverDark} />
      <path d="M-66 -6 C-72 -22 -66 -38 -56 -38 C-46 -38 -46 -22 -30 -16 C-12 -10 4 -20 22 -24 C44 -28 76 -16 80 -6 C82 1 70 3 54 3 L-50 3 C-60 3 -65 0 -66 -6Z" fill={c.silver} />
      <path d="M-58 -2 C-30 2 40 3 74 -3" fill="none" stroke={c.silverDark} strokeWidth="4" strokeLinecap="round" />
      <path d="M34 -18 C50 -18 60 -14 66 -10" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M16 -20 C4 -34 0 -22 14 -18 C2 -10 10 -6 18 -16 C28 -8 34 -14 20 -19 C32 -28 24 -34 16 -20Z" fill={c.amber} />
    </g>
  );
}

/** Centred on (x, y). About 90 wide and 120 tall. */
export function Owl({ clock = false, look = 'ahead', ...pos }: At & { clock?: boolean; look?: 'ahead' | 'down' }) {
  const pupil = look === 'down' ? 5 : 0;
  return (
    <g transform={at(pos)}>
      <path d="M-34 -46 L-40 -66 L-18 -56 Q0 -62 18 -56 L40 -66 L34 -46 C48 -10 42 54 0 58 C-42 54 -48 -10 -34 -46Z" fill={c.wood} />
      <path d="M-36 -14 C-52 14 -40 40 -24 46 C-32 26 -32 4 -36 -14Z M36 -14 C52 14 40 40 24 46 C32 26 32 4 36 -14Z" fill={c.woodDark} />
      <circle cx="-16" cy="-30" r="16" fill={c.paper} />
      <circle cx="16" cy="-30" r="16" fill={c.paper} />
      <circle cx="-15" cy={-30 + pupil} r="7.5" fill={c.ink} />
      <circle cx="15" cy={-30 + pupil} r="7.5" fill={c.ink} />
      <circle cx="-12" cy={-33 + pupil} r="2.5" fill={c.paper} />
      <circle cx="18" cy={-33 + pupil} r="2.5" fill={c.paper} />
      <path d="M-6 -20 H6 L0 -9Z" fill={c.amber} />
      {clock ? (
        <g>
          <circle cx="0" cy="20" r="25" fill={c.amber} />
          <circle cx="0" cy="20" r="21" fill={c.paper} />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x="-1" y="2" width="2" height={i % 3 === 0 ? 5 : 3} fill={c.ink} transform={`rotate(${i * 30} 0 20)`} />
          ))}
          <path d="M0 20 V34" stroke={c.ink} strokeWidth="3" strokeLinecap="round" />
          <path d="M0 20 L6 28" stroke={c.forest} strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : (
        <path d="M-16 6 q5 6 10 0 q6 6 12 0 q5 6 10 0 M-14 20 q5 6 9 0 q5 6 10 0 q5 6 9 0 M-9 34 q5 6 9 0 q5 6 9 0" fill="none" stroke={c.woodPale} strokeWidth="4" strokeLinecap="round" />
      )}
      <path d="M-14 58 v7 M-7 58 v7 M7 58 v7 M14 58 v7" stroke={c.amberDark} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** Hangs down from (x, y). 56 wide, 150 tall. */
export function Bookmark(pos: At) {
  return (
    <g transform={at(pos)}>
      <path d="M-28 0 H28 V150 L0 132 L-28 150Z" fill={c.emerald} />
      <path d="M-21 8 H21 V136 L0 122 L-21 136Z" fill="none" stroke={c.leaf} strokeWidth="2" strokeDasharray="4 4" />
      <Owl x={0} y={38} scale={0.36} />
      <path d="M-13 76 H13 M-13 88 H9 M-13 100 H12" stroke={c.leafPale} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export function Star({ fill = c.amber, ...pos }: At & { fill?: string }) {
  return <path transform={at(pos)} d="M0 -10 L2.9 -3.5 L10 -3 L4.7 1.7 L6.4 8.6 L0 5 L-6.4 8.6 L-4.7 1.7 L-10 -3 L-2.9 -3.5Z" fill={fill} />;
}

export function Books({ x, y, widths, height = 46 }: { x: number; y: number; widths: readonly number[]; height?: number }) {
  const colours = [c.emerald, c.brick, c.amber, '#3E6A85', c.velvet, c.leaf, c.woodPale, c.forestDark, c.coral];
  return (
    <g>
      {widths.map((w, i) => {
        const offset = widths.slice(0, i).reduce((sum, value) => sum + value, 0);
        const h = height - ((i * 7 + Math.round(x)) % 4) * 4;
        return (
          <g key={i}>
            <rect x={x + offset} y={y - h} width={w - 1.5} height={h} rx="1.5" fill={colours[(i + Math.round(x / 9) + Math.round(y / 7)) % colours.length]} />
            <rect x={x + offset + 2} y={y - h + 8} width={w - 5.5} height="3" fill={c.paper} opacity="0.65" />
          </g>
        );
      })}
    </g>
  );
}

export function Suitcase({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) {
  return (
    <g>
      <path d={`M${x + w / 2 - 14} ${y - h} v-8 h28 v8`} fill="none" stroke={c.ink} strokeWidth="5" />
      <rect x={x} y={y - h} width={w} height={h} rx="6" fill={fill} />
      <path d={`M${x + 18} ${y - h} v${h} M${x + w - 18} ${y - h} v${h}`} stroke={c.ink} strokeWidth="6" opacity="0.35" />
    </g>
  );
}

/** Milan's toy dinosaur Rexi. Stands on (x, y). About 60 wide and 46 tall. */
export function ToyRex(pos: At) {
  return (
    <g transform={at(pos)}>
      <path transform="translate(-32 -46)" d="M2 21c8 9 15 9 23 3 5-4 8-6 8-12 0-6 4-10 11-10h9c6 0 9 3 9 8v4c0 2-1 3-3 3H48v3h8c1 2 0 4-3 4h-6v4h5v4h-3v-2h-3c0 5-2 8-5 10v5h4v3h-9v-9h-7l-3 6h4v3h-10l4-12C15 36 6 31 2 21z" fill={c.emerald} stroke={c.forestDark} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M-9 -20 Q-2 -14 -4 -4" stroke={c.leaf} strokeWidth="5" fill="none" strokeLinecap="round" transform="translate(10 -4)" />
      <circle cx="17" cy="-37" r="2.6" fill={c.paper} />
      <circle cx="17.6" cy="-37" r="1.3" fill={c.ink} />
    </g>
  );
}

/** Milan's race car. Stands on (x, y), driving right. 84 wide. */
export function RaceCar(pos: At) {
  return (
    <g transform={at(pos)}>
      <path d="M-42 -8 L-40 -20 L-32 -26 H-26 L-22 -18 H-8 Q-2 -28 10 -26 L18 -16 L38 -12 Q43 -10 42 -5 H-42Z" fill="#D0332B" />
      <path d="M-6 -18 Q-1 -25 8 -23 L13 -17Z" fill={c.waterPale} />
      <path d="M-42 -9 H42" stroke={c.paper} strokeWidth="3" />
      <circle cx="-24" cy="-7" r="9" fill={c.ink} /><circle cx="24" cy="-7" r="9" fill={c.ink} />
      <circle cx="-24" cy="-7" r="3.5" fill={c.silver} /><circle cx="24" cy="-7" r="3.5" fill={c.silver} />
    </g>
  );
}

/** The sign of the Emerald Foxes, centred on (x, y). About 80 wide and 70 tall. */
export function FoxFace({ line, ...pos }: At & { line?: string }) {
  if (line) {
    return (
      <g transform={at(pos)} fill="none" stroke={line} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-38 -32 L-24 -26 Q0 -34 24 -26 L38 -32 L36 -4 L0 34 L-36 -4Z" />
        <path d="M-36 -4 Q-14 0 0 22 Q14 0 36 -4" />
        <path d="M-15 -10 v1 M15 -10 v1" strokeWidth="6" />
      </g>
    );
  }
  return (
    <g transform={at(pos)}>
      <path d="M-40 -36 L-22 -26 Q0 -34 22 -26 L40 -36 L37 -4 Q24 24 0 34 Q-24 24 -37 -4Z" fill={c.fox} />
      <path d="M-35 -27 L-24 -21 L-32 -10Z M35 -27 L24 -21 L32 -10Z" fill="#5B2E1A" />
      <path d="M-37 -4 Q-14 -4 0 20 Q14 -4 37 -4 Q24 24 0 34 Q-24 24 -37 -4Z" fill={c.paper} />
      <circle cx="-14" cy="-7" r="4" fill={c.ink} /><circle cx="14" cy="-7" r="4" fill={c.ink} />
      <ellipse cx="0" cy="30" rx="6" ry="5" fill={c.ink} />
    </g>
  );
}

/** The emerald key, bow at (x, y), pointing right. About 190 long. */
export function EmeraldKey({ ribbon = true, ...pos }: At & { ribbon?: boolean }) {
  return (
    <g transform={at(pos)}>
      <path d="M30 -7 H146 V7 H30Z" fill={c.amberDark} />
      <path d="M36 -7 H140 V2 H36Z" fill={c.emerald} />
      <path d="M112 7 H142 V34 H132 V22 H124 V30 H112Z" fill={c.emerald} />
      <circle r="38" fill={c.amberDark} />
      <circle r="34" fill={c.emerald} />
      <path d="M-24 -18 Q-14 -30 2 -30" fill="none" stroke={c.leaf} strokeWidth="5" strokeLinecap="round" />
      <FoxFace x={0} y={3} scale={0.5} line={c.amberPale} />
      <Star x={0} y={-22} scale={0.55} fill={c.amberPale} />
      {ribbon && (
        <g transform="translate(48 0)" fill={c.leaf}>
          <path d="M-3 4 Q-16 30 -12 58 L-3 50 L4 60 Q2 30 5 4Z M4 4 Q22 28 24 50 L15 46 L10 54 Q8 26 -1 4Z" fill="#5FAE52" />
          {[0, 72, 144, 216, 288].map((angle) => <ellipse key={angle} cx="0" cy="-10" rx="7" ry="10" transform={`rotate(${angle})`} />)}
          <circle r="6" fill={c.amber} />
        </g>
      )}
    </g>
  );
}

/** A pair of eighth notes, or a single one. Heads rest near (x, y). */
export function MusicNote({ pair = false, fill = c.leaf, ...pos }: At & { pair?: boolean; fill?: string }) {
  return (
    <g transform={at(pos)} fill={fill}>
      <ellipse cx="0" cy="0" rx="10" ry="7.5" transform="rotate(-18)" />
      {pair ? (
        <>
          <ellipse cx="36" cy="-8" rx="10" ry="7.5" transform="rotate(-18 36 -8)" />
          <path d="M5 -2 V-50 L45 -59 V-10 H40 V-44 L10 -37 V-2Z" />
        </>
      ) : (
        <path d="M5 -2 V-50 H10 Q12 -38 22 -32 Q30 -26 24 -12 Q24 -26 10 -30 V-2Z" />
      )}
    </g>
  );
}

/** Swims with its waterline on (x, y), facing right. */
export function Duck({ green = false, ...pos }: At & { green?: boolean }) {
  return (
    <g transform={at(pos)}>
      <path d="M-30 -14 Q-22 -10 -14 -14 Q4 -24 18 -12 Q24 0 8 2 H-14 Q-28 0 -30 -14Z" fill={green ? '#C9C2B2' : '#A9835A'} />
      <path d="M-12 -10 Q0 -16 10 -8 Q0 0 -10 -4Z" fill={green ? '#A9A08C' : '#84613E'} />
      <circle cx="18" cy="-24" r="10" fill={green ? c.emerald : '#A9835A'} />
      {green && <path d="M10 -16 Q17 -11 25 -16" stroke={c.paper} strokeWidth="3" fill="none" />}
      <path d="M26 -26 L38 -22 L27 -19Z" fill={c.amber} />
      <circle cx="21" cy="-27" r="1.8" fill={c.ink} />
      <path d="M-34 4 H26" stroke={c.waterPale} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** A sheet of music with green notes, centred on (x, y). 84 wide and 104 tall. */
export function MusicSheet({ ribbon = false, ...pos }: At & { ribbon?: boolean }) {
  return (
    <g transform={at(pos)}>
      <rect x="-42" y="-52" width="84" height="104" rx="3" fill={c.paper} stroke={c.sand} strokeWidth="2" />
      {[-34, -6, 22].map((y) => (
        <g key={y}>
          <path d={`M-34 ${y} H34 M-34 ${y + 6} H34 M-34 ${y + 12} H34`} stroke="#A99E86" strokeWidth="1.2" />
          <MusicNote x={-22} y={y + 10} scale={0.4} fill={c.emerald} />
          <MusicNote x={2} y={y + 6} scale={0.4} pair fill={c.emerald} />
        </g>
      ))}
      {ribbon && <path d="M-42 -2 H42 V6 H-42Z M0 2 Q-24 -18 -22 2 Q-20 16 0 2 Q24 -18 22 2 Q20 16 0 2Z" fill={c.leaf} />}
    </g>
  );
}
