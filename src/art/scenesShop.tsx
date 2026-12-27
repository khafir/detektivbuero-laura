import { Books, Owl } from './objects';
import { c } from './palette';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const ROW = [13, 17, 11, 15, 20, 12, 16, 13, 18, 11, 15];

function Shelf({ x, rows = 4 }: { x: number; rows?: number }) {
  return (
    <g>
      <rect x={x - 8} y="12" width="184" height={rows * 62 + 16} fill={c.woodDark} />
      <rect x={x} y="20" width="168" height={rows * 62} fill="#4E2F1B" />
      {range(rows).map((i) => (
        <g key={i}>
          <Books x={x + 4} y={76 + i * 62} widths={i % 2 ? ROW : [...ROW].reverse()} />
          <rect x={x - 4} y={76 + i * 62} width="176" height="8" fill={c.wood} />
        </g>
      ))}
    </g>
  );
}

const Rug = ({ fill = c.brick }: { fill?: string }) => (
  <g>
    <rect x="0" y="272" width="800" height="68" fill="#9A6A42" />
    <ellipse cx="400" cy="314" rx="320" ry="24" fill={fill} />
    <ellipse cx="400" cy="314" rx="290" ry="18" fill="none" stroke={c.amberPale} strokeWidth="3" />
  </g>
);

function Cat({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-34 0 Q-42 -30 -8 -32 Q34 -34 36 -10 Q38 2 20 2 H-26Z" fill="#3B3A40" />
      <path d="M34 -10 Q52 0 30 9 Q6 14 -8 6" fill="none" stroke="#3B3A40" strokeWidth="9" strokeLinecap="round" />
      <circle cx="-22" cy="-12" r="15" fill="#4A4950" />
      <path d="M-35 -18 L-34 -34 L-23 -26Z M-10 -18 L-10 -34 L-21 -26Z" fill="#4A4950" />
      <path d="M-30 -11 q3 3 6 0 M-20 -11 q3 3 6 0" stroke={c.paper} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M-24 -6 h4 l-2 3Z" fill={c.coral} />
    </g>
  );
}

export const Shop = () => (
  <g>
    <rect width="800" height="340" fill="#E9D3A8" />
    <Rug fill={c.emerald} />
    <Shelf x={22} />
    <Shelf x={604} />
    <g transform="translate(300 24)">
      <rect width="200" height="150" rx="6" fill={c.forest} />
      <rect x="11" y="11" width="178" height="128" fill={c.night} />
      <path d="M11 110 V72 h26 V52 h28 v34 h22 V60 l18 -14 l18 14 v28 h22 V66 h22 v44Z" fill="#39606B" />
      {[[26, 82], [48, 64], [104, 68], [152, 78]].map(([x, y]) => <rect key={x} x={x} y={y} width="8" height="10" fill={c.amberPale} />)}
      <g stroke="#A9CFD6" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        {range(13).map((i) => <path key={i} d={`M${22 + ((i * 47) % 164)} ${20 + ((i * 31) % 84)} l-4 13`} />)}
      </g>
      <path d="M100 11 V139 M11 76 H189" stroke={c.forest} strokeWidth="6" />
    </g>
    <path d="M400 0 V8" stroke={c.ink} strokeWidth="3" />
    <g transform="translate(248 0)">
      <path d="M0 0 V46" stroke={c.ink} strokeWidth="3" />
      <path d="M-26 66 Q-22 44 0 44 Q22 44 26 66Z" fill={c.emerald} />
      <circle cx="0" cy="69" r="8" fill="#FFF0B8" />
      <circle cx="0" cy="74" r="52" fill={c.amberPale} opacity="0.35" />
    </g>
    <g transform="translate(552 0)">
      <path d="M0 0 V46" stroke={c.ink} strokeWidth="3" />
      <path d="M-26 66 Q-22 44 0 44 Q22 44 26 66Z" fill={c.emerald} />
      <circle cx="0" cy="69" r="8" fill="#FFF0B8" />
      <circle cx="0" cy="74" r="52" fill={c.amberPale} opacity="0.35" />
    </g>
  </g>
);

export const Photo = () => (
  <g>
    <rect width="800" height="340" fill="#C9DCC3" />
    <g fill="#B6CEB0">{range(12).map((i) => <path key={i} d={`M${34 + i * 68} 0 v340 h14 v-340Z`} />)}</g>
    <g transform="translate(400 172) rotate(-2)">
      <rect x="-212" y="-140" width="424" height="284" rx="6" fill={c.ink} opacity="0.2" />
      <rect x="-216" y="-148" width="432" height="286" rx="6" fill={c.amberDark} />
      <rect x="-204" y="-136" width="408" height="262" fill={c.amber} />
      <rect x="-186" y="-118" width="372" height="226" fill={c.paper} />
      <g transform="translate(-172 -104)">
        <rect width="344" height="176" fill="#DDC9A2" />
        <rect width="344" height="176" fill="#C3A877" opacity="0.4" />
        <path d="M0 0 H92 V126 H0Z M262 0 H344 V126 H262Z" fill="#A98C5E" />
        <path d="M20 22 h22 v28 h-22Z M54 22 h22 v28 h-22Z M20 68 h22 v28 h-22Z M54 68 h22 v28 h-22Z M286 22 h22 v28 h-22Z M286 68 h22 v28 h-22Z" fill="#E9D9B5" />
        <rect y="126" width="344" height="50" fill="#8F754D" />
        <ellipse cx="206" cy="146" rx="76" ry="16" fill="#75603F" />
        <path d="M130 128 H282 L272 156 H140Z" fill="#B79C6D" />
        <path d="M206 128 V84 M206 88 q-26 -10 -32 24 M206 88 q26 -10 32 24" stroke="#EFE3C6" strokeWidth="6" fill="none" strokeLinecap="round" />
        <g>
          <path d="M112 162 V124 H142 V162" fill="none" stroke="#4E3F2A" strokeWidth="13" strokeLinejoin="round" />
          <path d="M100 74 Q124 62 148 74 L152 132 H96Z" fill="#6B573A" />
          <path d="M106 82 Q88 104 108 116" stroke="#6B573A" strokeWidth="12" fill="none" strokeLinecap="round" />
          <path d="M142 82 Q168 92 168 66" stroke="#6B573A" strokeWidth="12" fill="none" strokeLinecap="round" />
          <circle cx="168" cy="62" r="7" fill="#E8D2A8" />
          <path d="M164 66 L184 38" stroke={c.emerald} strokeWidth="7" strokeLinecap="round" />
          <circle cx="124" cy="44" r="24" fill="#E8D2A8" />
          <path d="M100 42 A24 24 0 0 1 148 42 Q130 28 100 42Z" fill="#4E3F2A" />
          <circle cx="116" cy="45" r="3" fill="#3A2E1E" />
          <path d="M129 45 q4 -4 8 0" stroke="#3A2E1E" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M124 53 Q114 48 107 56 Q118 60 124 56 Q130 60 141 56 Q134 48 124 53Z" fill="#4E3F2A" />
        </g>
      </g>
      <text x="0" y="98" textAnchor="middle" fontSize="21" fill={c.forest} fontFamily="'Patrick Hand', cursive">Konrad Abendroth, 1986</text>
    </g>
  </g>
);

export const Nook = () => (
  <g>
    <rect width="800" height="340" fill="#C7D9B9" />
    <g fill="#B8CEAA">{range(10).map((i) => <circle key={i} cx={40 + i * 82} cy={40 + (i % 2) * 90} r="15" />)}</g>
    <Rug />
    <Shelf x={618} />
    <Owl x={400} y={102} scale={1.36} clock look="down" />
    <g transform="translate(152 0)">
      <circle cx="-96" cy="122" r="92" fill={c.amberPale} opacity="0.45" />
      <path d="M-96 126 V306" stroke={c.amberDark} strokeWidth="7" />
      <ellipse cx="-96" cy="308" rx="28" ry="7" fill={c.amberDark} />
      <path d="M-126 130 L-112 82 H-80 L-66 130Z" fill={c.emerald} />
      <path d="M-56 176 Q-60 92 12 92 Q84 92 80 176 L88 296 H-64Z" fill={c.brick} />
      <path d="M-38 176 Q-40 112 12 112 Q64 112 62 176 V236 H-38Z" fill={c.coral} />
      <rect x="-48" y="230" width="120" height="38" rx="14" fill="#D06B52" />
      <path d="M-78 210 Q-78 186 -58 186 Q-40 186 -40 210 V298 H-78Z M102 210 Q102 186 82 186 Q64 186 64 210 V298 H102Z" fill="#A34A34" />
      <path d="M-62 298 v14 M86 298 v14" stroke={c.woodDark} strokeWidth="10" strokeLinecap="round" />
      <Cat x={14} y={230} />
    </g>
  </g>
);

export const Courtyard = () => (
  <g>
    <rect width="800" height="340" fill="#BFDDE3" />
    <path d="M0 0 H200 V260 H0Z M600 0 H800 V260 H600Z" fill="#D9A46C" />
    <path d="M200 40 H600 V260 H200Z" fill="#E6C592" />
    <path d="M190 40 H610 L586 18 H214Z" fill={c.brick} />
    {[[24, 30], [112, 30], [24, 130], [112, 130], [626, 30], [712, 30], [626, 130], [712, 130], [236, 66], [508, 66]].map(([x, y]) => (
      <g key={`${x}-${y}`}>
        <rect x={x} y={y} width="56" height="70" fill={c.paper} />
        <rect x={(x ?? 0) + 6} y={(y ?? 0) + 6} width="44" height="58" fill="#7FA9B5" />
        <path d={`M${(x ?? 0) + 28} ${y} v70 M${x} ${(y ?? 0) + 30} h56`} stroke={c.paper} strokeWidth="4" />
        <rect x={(x ?? 0) - 4} y={(y ?? 0) + 70} width="64" height="8" fill={c.emerald} />
        <circle cx={(x ?? 0) + 14} cy={(y ?? 0) + 68} r="6" fill={c.coral} />
        <circle cx={(x ?? 0) + 38} cy={(y ?? 0) + 68} r="6" fill={c.amber} />
      </g>
    ))}
    <rect y="252" width="800" height="88" fill="#9BA39B" />
    <g fill="#8A938B">{range(26).map((i) => <ellipse key={i} cx={20 + ((i * 97) % 780)} cy={264 + ((i * 29) % 70)} rx="20" ry="6" />)}</g>
    <g opacity="0.7" fill={c.waterPale}>
      <ellipse cx="640" cy="318" rx="62" ry="9" />
      <ellipse cx="130" cy="300" rx="44" ry="7" />
    </g>
    <g transform="translate(400 0)">
      <ellipse cx="0" cy="306" rx="134" ry="16" fill={c.ink} opacity="0.2" />
      <path d="M-122 236 H122 L106 302 Q0 320 -106 302Z" fill="#7D8880" />
      <ellipse cx="0" cy="236" rx="126" ry="21" fill="#A9B3AB" />
      <ellipse cx="0" cy="236" rx="106" ry="14" fill={c.waterDeep} />
      <path d="M-13 236 L-9 150 H9 L13 236Z" fill="#8F9A92" />
      <ellipse cx="0" cy="150" rx="46" ry="10" fill="#A9B3AB" />
      <ellipse cx="0" cy="148" rx="36" ry="6" fill={c.waterDeep} />
      <path d="M0 146 V112 M0 114 q-30 -10 -38 36 M0 114 q30 -10 38 36 M-40 152 q-14 14 -14 78 M40 152 q14 14 14 78" stroke={c.waterPale} strokeWidth="6" fill="none" strokeLinecap="round" />
      <g transform="translate(-92 226)">
        <path d="M-24 8 Q-30 -14 -12 -20 Q-14 -34 -4 -32 Q0 -36 4 -32 Q14 -34 12 -20 Q30 -14 24 8Z" fill="#6E8F6A" />
        <circle cx="-7" cy="-28" r="4" fill={c.ink} />
        <circle cx="7" cy="-28" r="4" fill={c.ink} />
        <path d="M-8 -17 q8 6 16 0" fill="none" stroke={c.ink} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="0" cy="-3" r="9" fill="#89AA84" />
        <path d="M-5 -8 l-1 -4 l4 2 h4 l4 -2 l-1 4 q2 10 -5 11 q-7 -1 -5 -11Z" fill={c.forestDark} />
      </g>
    </g>
  </g>
);

export const Manuscript = () => (
  <g>
    <rect width="800" height="340" fill="#6B4630" />
    <g stroke="#583722" strokeWidth="3"><path d="M0 74 H800 M0 164 H800 M0 254 H800" /></g>
    <circle cx="400" cy="140" r="260" fill={c.amberPale} opacity="0.24" />
    <g transform="translate(150 118) rotate(-7)">
      <rect x="-90" y="-52" width="176" height="122" rx="8" fill={c.forestDark} />
      <rect x="-82" y="-44" width="160" height="106" rx="5" fill={c.emerald} />
      <Owl x={-2} y={8} scale={0.62} />
      <g transform="translate(96 74) rotate(28)">
        <circle cx="0" cy="0" r="13" fill="none" stroke={c.amber} strokeWidth="7" />
        <path d="M13 0 H56 M42 0 v13 M54 0 v11" stroke={c.amber} strokeWidth="7" strokeLinecap="round" />
        <path d="M-12 4 q-22 6 -26 26 M-12 4 q-10 14 -4 32" stroke={c.leaf} strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
    </g>
    <g transform="translate(424 34) rotate(3)">
      <path d="M-128 6 Q0 -14 0 10 Q0 -14 136 6 V250 Q0 230 0 254 Q0 230 -128 250Z" fill={c.ink} opacity="0.2" transform="translate(6 8)" />
      <path d="M-132 6 Q-60 -14 0 10 V254 Q-60 230 -132 250Z" fill={c.paper} />
      <path d="M132 6 Q60 -14 0 10 V254 Q60 230 132 250Z" fill="#FFFDF7" />
      <path d="M0 10 V254" stroke={c.sand} strokeWidth="4" />
      <g stroke={c.emerald} strokeWidth="4" strokeLinecap="round" fill="none">
        {range(8).map((i) => <path key={i} d={`M-112 ${44 + i * 24} q14 -8 28 -2 t28 0 t${i % 3 === 2 ? 14 : 30} 0`} />)}
        <path d="M22 44 q14 -8 28 -2 t28 0 t28 0" />
      </g>
      <g stroke={c.sand} strokeWidth="2" strokeDasharray="3 6">
        {range(6).map((i) => <path key={i} d={`M22 ${80 + i * 26} H112`} />)}
      </g>
    </g>
    <g transform="translate(626 250) rotate(-44)">
      <rect x="-62" y="-9" width="96" height="18" rx="8" fill={c.forest} />
      <rect x="-16" y="-10" width="8" height="20" fill={c.amber} />
      <path d="M-62 -7 L-92 0 L-62 7Z" fill={c.amber} />
      <path d="M-92 0 H-72" stroke={c.ink} strokeWidth="2" />
    </g>
    <g transform="translate(664 92)">
      <path d="M-28 34 V-2 Q-28 -10 -18 -10 V-22 H18 V-10 Q28 -10 28 -2 V34Z" fill="#CBE5DF" />
      <path d="M-24 30 V8 H24 V30Z" fill={c.emerald} />
      <rect x="-20" y="-30" width="40" height="12" rx="3" fill={c.ink} />
    </g>
  </g>
);

export const Reading = () => (
  <g>
    <Shop />
    <path d="M120 0 Q260 54 400 22 T680 0" fill="none" stroke={c.ink} strokeWidth="2" />
    {range(9).map((i) => <circle key={i} cx={156 + i * 61} cy={[14, 27, 32, 30, 23, 18, 20, 17, 9][i]} r="7" fill={[c.amber, c.leaf, c.coral][i % 3]} />)}
    {[90, 170, 250, 330, 410, 490, 570, 650, 730].map((x, i) => (
      <g key={x} fill={['#5B3A29', '#E1B255', '#2F2320', '#8A8178', '#B4562A'][i % 5]}>
        <circle cx={x} cy="338" r="15" />
      </g>
    ))}
  </g>
);
