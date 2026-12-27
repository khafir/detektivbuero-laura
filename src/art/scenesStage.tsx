import { Slipper, Star, Suitcase } from './objects';
import { c } from './palette';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Curtain({ x, w, h = 276 }: { x: number; w: number; h?: number }) {
  const folds = Math.round(w / 26);
  return (
    <g>
      <rect x={x} y="0" width={w} height={h} fill={c.velvet} />
      {range(folds).map((i) => <rect key={i} x={x + (i * w) / folds} y="0" width={w / folds / 2.4} height={h} fill={c.velvetDark} opacity="0.55" />)}
      <rect x={x} y={h - 10} width={w} height="10" fill={c.amber} />
    </g>
  );
}

const Boards = ({ y = 266, fill = '#6E4630' }: { y?: number; fill?: string }) => (
  <g>
    <rect x="0" y={y} width="800" height={340 - y} fill={fill} />
    <g stroke={c.ink} strokeWidth="2" opacity="0.28">
      {range(13).map((i) => <path key={i} d={`M${400 + (i - 6) * 58} ${y} L${400 + (i - 6) * 92} 340`} />)}
    </g>
  </g>
);

const Spot = ({ x, w = 150 }: { x: number; w?: number }) => (
  <g>
    <path d={`M${x - 16} 0 H${x + 16} L${x + w} 318 H${x - w}Z`} fill={c.amberPale} opacity="0.2" />
    <ellipse cx={x} cy="316" rx={w} ry="19" fill={c.amberPale} opacity="0.3" />
  </g>
);

const Cushion = ({ filled = false }: { filled?: boolean }) => (
  <g>
    <rect width="800" height="340" fill="#3B2230" />
    <rect x="150" y="0" width="500" height="270" fill="#4A2C3D" />
    <Boards />
    <Curtain x={0} w={156} />
    <Curtain x={644} w={156} />
    <path d="M0 0 H800 V36 Q750 66 700 36 Q650 66 600 36 Q550 66 500 36 Q450 66 400 36 Q350 66 300 36 Q250 66 200 36 Q150 66 100 36 Q50 66 0 36Z" fill={c.velvetDark} />
    <Spot x={246} w={106} />
    <g transform="translate(246 0)">
      <rect x="-44" y="228" width="88" height="88" fill={c.amberDark} />
      <rect x="-52" y="218" width="104" height="13" rx="3" fill={c.amber} />
      <rect x="-32" y="242" width="64" height="62" fill="none" stroke={c.amberPale} strokeWidth="3" />
      <path d="M-56 206 Q-64 176 -44 180 Q0 170 44 180 Q64 176 56 206 Q64 224 44 220 Q0 226 -44 220 Q-64 224 -56 206Z" fill="#C8393F" />
      <path d="M-26 196 Q0 208 28 195" stroke={c.velvetDark} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="-54" cy="219" r="5" fill={c.amber} />
      <circle cx="54" cy="219" r="5" fill={c.amber} />
      {filled ? <Slipper x={0} y={180} scale={0.76} /> : <path d="M-42 160 C-44 144 -36 140 -26 142 C-20 156 0 154 16 154 C30 154 44 158 44 164 C44 168 38 168 30 168 L-30 168 C-38 168 -42 166 -42 160Z" fill="none" stroke={c.silver} strokeWidth="3" strokeDasharray="6 6" />}
    </g>
  </g>
);

export const StageCushion = () => <Cushion />;
export const StageSlipper = () => <Cushion filled />;

export const StageDust = () => (
  <g>
    <rect width="800" height="340" fill="#33222F" />
    <Curtain x={0} w={210} h={190} />
    <rect x="612" y="24" width="124" height="172" fill="#1C1219" />
    <path d="M606 18 H742 V196" fill="none" stroke={c.amberDark} strokeWidth="9" />
    <path d="M606 18 V196" stroke={c.amberDark} strokeWidth="9" />
    <Star x={674} y={62} scale={1.9} fill={c.amberPale} />
    <Boards y={190} fill="#4F3225" />
    <Spot x={400} w={250} />
    <g transform="translate(84 262)">
      <path d="M-46 -16 H46 L40 24 H-40Z" fill={c.wood} />
      <ellipse cx="0" cy="-16" rx="46" ry="12" fill={c.paper} />
      <path d="M-18 -20 q8 -12 20 -4 q12 -6 18 5" fill="#fff" />
    </g>
    {[[164, 286], [226, 262], [318, 288], [376, 262], [468, 270], [520, 244], [592, 242], [634, 218]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${78 - i * 3}) scale(${1.1 - i * 0.05})`} fill={c.paper} opacity="0.92">
        <ellipse cx="0" cy="-7" rx="8" ry="11" />
        <ellipse cx="0" cy="12" rx="5.5" ry="7" />
        <circle cx="14" cy="4" r="2" />
        <circle cx="-15" cy="-6" r="2.5" />
      </g>
    ))}
  </g>
);

export const DressingRoom = () => (
  <g>
    <rect width="800" height="340" fill="#F0D9CF" />
    <g fill="#E6C6BA">{range(14).map((i) => <rect key={i} x={i * 60} y="0" width="28" height="272" />)}</g>
    <rect x="0" y="268" width="800" height="72" fill="#A06B4C" />
    <path d="M40 58 H232" stroke={c.woodDark} strokeWidth="8" strokeLinecap="round" />
    {[[62, c.coral], [108, c.leaf], [154, '#B79AD0'], [200, c.amberPale]].map(([x, fill]) => (
      <g key={x} transform={`translate(${x} 58)`}>
        <path d="M0 0 v12" stroke={c.ink} strokeWidth="3" />
        <path d="M-12 12 H12 L10 58 H-10Z" fill={String(fill)} />
        <path d="M-10 56 H10 L30 126 Q22 136 14 128 Q0 138 -14 128 Q-22 136 -30 126Z" fill={String(fill)} opacity="0.8" />
      </g>
    ))}
    <rect x="288" y="20" width="224" height="204" rx="14" fill={c.woodDark} />
    <rect x="306" y="38" width="188" height="168" rx="6" fill="#D6ECEC" />
    <path d="M330 176 L402 58 M362 186 L426 82" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity="0.8" />
    {[...range(6).map((i) => [312 + i * 35, 29]), ...range(4).flatMap((i) => [[297, 64 + i * 38], [503, 64 + i * 38]])].map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <circle cx={x} cy={y} r="13" fill={c.amberPale} opacity="0.5" />
        <circle cx={x} cy={y} r="7" fill="#FFF3C4" />
      </g>
    ))}
    <g transform="translate(424 88) rotate(5)">
      <rect width="56" height="66" fill={c.paper} stroke={c.sand} strokeWidth="2" />
      <path d="M46 15 H14 M46 27 H20 M46 39 H11" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
      <circle cx="15" cy="54" r="5" fill="#C93A35" />
      <rect x="20" y="-6" width="18" height="10" fill={c.amber} opacity="0.8" />
    </g>
    <rect x="262" y="224" width="276" height="15" rx="3" fill={c.wood} />
    <path d="M282 239 V318 M518 239 V318" stroke={c.woodDark} strokeWidth="12" strokeLinecap="round" />
    <g>
      <rect x="306" y="196" width="19" height="28" rx="3" fill={c.emerald} />
      <rect x="331" y="206" width="26" height="18" rx="4" fill={c.coral} />
      <path d="M366 224 l4 -30 h6 l4 30Z" fill="#B79AD0" />
    </g>
    <g transform="translate(640 0)">
      <path d="M0 96 V300 M-32 316 L0 296 L32 316" stroke={c.woodDark} strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M-28 96 Q0 80 28 96 Q22 132 26 168 L52 250 Q0 270 -52 250 L-26 168 Q-22 132 -28 96Z" fill={c.silver} />
      <Star x={0} y={130} scale={1.3} />
      <Star x={-20} y={214} fill={c.silverDark} />
      <Star x={22} y={226} fill={c.silverDark} />
    </g>
  </g>
);

export const PropRoom = () => (
  <g>
    <rect width="800" height="340" fill="#3E3A4C" />
    <rect x="236" y="0" width="330" height="274" fill="#4B465C" />
    <path d="M236 0 V274 M566 0 V274" stroke="#2C2937" strokeWidth="5" />
    <rect x="0" y="270" width="800" height="70" fill="#64503F" />
    <g transform="translate(94 88)">
      <path d="M0 -60 V-88" stroke={c.silverDark} strokeWidth="3" />
      <path d="M22 -56 A60 60 0 1 0 22 56 A46 46 0 1 1 22 -56Z" fill={c.amberPale} />
      <circle cx="-26" cy="-8" r="4" fill={c.amberDark} />
      <path d="M-22 14 q9 7 16 1" fill="none" stroke={c.amberDark} strokeWidth="4" strokeLinecap="round" />
    </g>
    {[[622, 0.9], [690, 1.15], [760, 0.95]].map(([x, s]) => (
      <g key={x} transform={`translate(${x} 292) scale(${s})`}>
        <rect x="-7" y="-52" width="14" height="52" fill={c.wood} />
        <path d="M0 -196 L38 -128 H22 L48 -84 H28 L56 -40 H-56 L-28 -84 H-48 L-22 -128 H-38Z" fill={c.emerald} />
        <path d="M0 -196 L38 -128 H22 L48 -84 H28 L56 -40 H8Z" fill={c.forest} />
      </g>
    ))}
    <g transform="translate(34 226)">
      <path d="M0 78 C-10 40 34 22 70 34 C108 44 120 76 168 78 L122 94 H12Z" fill={c.leaf} />
      <path d="M18 40 l10 -20 l10 16 l12 -18 l9 20 l14 -12 l6 20" fill={c.emerald} />
      <path d="M-10 36 Q-14 4 22 6 Q52 10 48 40 Q30 56 4 52 Q-8 48 -10 36Z" fill={c.leaf} />
      <circle cx="18" cy="24" r="8" fill={c.paper} />
      <circle cx="16" cy="25" r="4" fill={c.ink} />
      <path d="M-4 40 Q10 47 24 41" stroke={c.forestDark} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
    <path d="M326 0 H476 L548 274 H254Z" fill={c.amberPale} opacity="0.14" />
    <rect x="330" y="58" width="142" height="212" fill="none" stroke={c.amberPale} strokeWidth="3" strokeDasharray="10 8" />
    <g transform="translate(364 80)">
      <rect width="74" height="60" fill={c.paper} />
      <path d="M8 16 H66 M8 26 H66 M8 36 H66" stroke={c.silverDark} strokeWidth="2" />
      {[14, 28, 44, 58].map((x, i) => <g key={x}><circle cx={x} cy={[34, 28, 22, 32][i]} r="4" fill={c.ink} /><path d={`M${x + 3.5} ${[34, 28, 22, 32][i]} v-15`} stroke={c.ink} strokeWidth="2" /></g>)}
    </g>
    {[c.leaf, c.amber, c.coral, '#7FB3D5'].map((fill, i) => (
      <g key={fill}>
        <ellipse cx={298 + i * 68} cy="294" rx="29" ry="10" fill={c.ink} opacity="0.4" />
        <ellipse cx={298 + i * 68} cy="289" rx="29" ry="10" fill={fill} />
      </g>
    ))}
  </g>
);

export const UnderStage = () => (
  <g>
    <rect width="800" height="340" fill="#2A2430" />
    <g fill="#463229">
      <rect x="0" y="0" width="800" height="26" />
      {[70, 300, 530, 730].map((x) => <rect key={x} x={x} y="0" width="20" height="282" />)}
    </g>
    <rect x="0" y="276" width="800" height="64" fill="#4A372E" />
    <circle cx="428" cy="226" r="190" fill={c.amberPale} opacity="0.13" />
    <circle cx="428" cy="226" r="116" fill={c.amberPale} opacity="0.2" />
    <g>
      {range(5).map((i) => <path key={i} d={`M0 ${116 + i * 40} H${64 + i * 34} v40 H0Z`} fill={i % 2 ? '#6A4A38' : '#7A5743'} />)}
    </g>
    <Suitcase x={560} y={306} w={132} h={74} fill={c.emerald} />
    <Suitcase x={584} y={230} w={96} h={50} fill={c.brick} />
    <Suitcase x={336} y={314} w={118} h={58} fill={c.wood} />
    <Slipper x={394} y={254} scale={0.72} />
    <g transform="translate(494 312)">
      <path d="M-14 -52 A14 14 0 0 1 14 -52" fill="none" stroke={c.amberDark} strokeWidth="4" />
      <rect x="-17" y="-46" width="34" height="40" rx="4" fill="#FFF0B8" />
      <path d="M0 -12 q-9 -10 0 -24 q9 14 0 24Z" fill={c.amber} />
      <path d="M-20 -48 H20 M-20 -4 H20" stroke={c.amberDark} strokeWidth="6" strokeLinecap="round" />
    </g>
  </g>
);

export const StageShow = () => (
  <g>
    <rect width="800" height="340" fill="#1F4A3D" />
    <circle cx="400" cy="150" r="190" fill={c.emerald} />
    <circle cx="400" cy="150" r="130" fill={c.leaf} opacity="0.5" />
    {[[250, 90], [320, 50], [400, 34], [480, 50], [550, 90], [214, 150], [586, 150]].map(([x, y]) => <Star key={x} x={x ?? 0} y={y ?? 0} scale={1.7} fill={c.amberPale} />)}
    <Boards y={272} fill="#8A5B3E" />
    <Spot x={300} w={130} />
    <Spot x={500} w={130} />
    <Curtain x={0} w={118} h={284} />
    <Curtain x={682} w={118} h={284} />
    <path d="M0 0 H800 V26 Q740 54 680 26 Q620 54 560 26 Q500 54 440 26 Q400 44 360 26 Q300 54 240 26 Q180 54 120 26 Q60 54 0 26Z" fill={c.velvetDark} />
    {range(9).map((i) => <path key={i} d={`M${54 + i * 86} 340 a18 14 0 0 1 36 0Z`} fill={c.amber} />)}
  </g>
);
