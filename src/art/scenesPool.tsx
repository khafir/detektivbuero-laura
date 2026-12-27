import { Bookmark, DolphinCup } from './objects';
import { c } from './palette';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Tiles({ y, h, fill = c.waterPale }: { y: number; h: number; fill?: string }) {
  return (
    <g>
      <rect x="0" y={y} width="800" height={h} fill={fill} />
      <g stroke="#fff" strokeWidth="2" opacity="0.55">
        {range(20).map((i) => <path key={i} d={`M${i * 42 + 10} ${y} v${h}`} />)}
        {range(Math.floor(h / 34)).map((i) => <path key={i} d={`M0 ${y + (i + 1) * 34} H800`} />)}
      </g>
    </g>
  );
}

function Bunting({ y = 26 }: { y?: number }) {
  const colours = [c.emerald, c.amber, c.coral, c.leaf];
  return (
    <g>
      <path d={`M0 ${y} Q200 ${y + 38} 400 ${y} T800 ${y}`} fill="none" stroke={c.ink} strokeWidth="2" />
      {range(19).map((i) => {
        const x = 20 + i * 42;
        const dip = Math.sin(((x % 400) / 400) * Math.PI) * 19 * (x < 400 ? 1 : -1);
        return <path key={i} d={`M${x - 11} ${y + dip} h22 l-11 24Z`} fill={colours[i % 4]} />;
      })}
    </g>
  );
}

function Water({ y, h }: { y: number; h: number }) {
  return (
    <g>
      <rect x="0" y={y} width="800" height={h} fill={c.waterDeep} />
      <g stroke={c.waterPale} strokeWidth="4" strokeLinecap="round" opacity="0.65">
        {range(12).map((i) => <path key={i} d={`M${(i * 71) % 780} ${y + 12 + ((i * 23) % Math.max(h - 18, 8))} q10 -7 20 0 t20 0`} fill="none" />)}
      </g>
    </g>
  );
}

function Lanes({ y, h }: { y: number; h: number }) {
  return (
    <g>
      <Water y={y} h={h} />
      {[0.3, 0.68].map((at) => (
        <g key={at}>
          {range(34).map((i) => <circle key={i} cx={i * 24 + 6} cy={y + h * at} r="6" fill={i % 2 ? c.paper : c.coral} />)}
        </g>
      ))}
    </g>
  );
}

const Floor = ({ y = 272 }: { y?: number }) => (
  <g>
    <rect x="0" y={y} width="800" height={340 - y} fill={c.parchment} />
    <rect x="0" y={y} width="800" height="6" fill={c.sand} />
  </g>
);

export const PoolVitrine = () => (
  <g>
    <Tiles y={0} h={190} />
    <Bunting />
    <Lanes y={176} h={98} />
    <Floor />
    <g transform="translate(96 0)">
      <rect x="0" y="262" width="150" height="58" rx="4" fill={c.forest} />
      <rect x="12" y="274" width="126" height="34" rx="3" fill={c.emerald} />
      <rect x="6" y="100" width="138" height="162" fill="#EAF7F4" opacity="0.88" />
      <path d="M6 262 V100 H144 V262" fill="none" stroke={c.amberDark} strokeWidth="7" />
      <path d="M144 104 L186 122 V276 L144 262Z" fill="#fff" fillOpacity="0.45" stroke={c.amberDark} strokeWidth="5" />
      <path d="M14 262 Q75 226 136 262Z" fill="#2F5FA0" />
      <ellipse cx="75" cy="250" rx="28" ry="6" fill="#1E4377" />
      <path d="M24 122 L56 116 M24 144 L42 141" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <text x="75" y="184" textAnchor="middle" fontSize="54" fontWeight="700" fill={c.amberDark} fontFamily="'Zilla Slab', serif">?</text>
    </g>
  </g>
);

export const PoolPrints = () => (
  <g>
    <rect width="800" height="340" fill="#B9DEDA" />
    <Tiles y={0} h={340} fill="#BFE0DB" />
    <path d="M598 0 H740 V196 H598Z" fill={c.night} />
    <path d="M590 0 V200 M748 0 V200" stroke={c.wood} strokeWidth="14" />
    <rect x="0" y="194" width="800" height="7" fill={c.waterDeep} opacity="0.5" />
    {[
      [96, 286, 72], [178, 250, 70], [262, 272, 74], [346, 236, 68], [430, 252, 66], [510, 218, 58], [584, 222, 52], [640, 196, 40],
    ].map(([x, y, turn], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${turn}) scale(${1 - i * 0.055})`} fill={c.waterDeep}>
        <path d={i % 2
          ? 'M-9 22 Q0 28 9 22 L22 -26 Q17 -33 11 -27 Q6 -35 0 -28 Q-6 -35 -11 -27 Q-17 -33 -22 -26Z'
          : 'M-9 22 Q0 28 9 22 L22 -26 Q17 -33 11 -27 L7 -14 L2 -28 Q-6 -35 -11 -27 Q-17 -33 -22 -26Z'} />
        <path d="M-6 14 L-13 -18 M0 16 V-18 M6 14 L13 -14" stroke={c.waterPale} strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="30" cy="12" r="4" opacity="0.6" />
      </g>
    ))}
  </g>
);

export const PoolLanes = () => (
  <g>
    <Tiles y={0} h={132} />
    <g>
      {range(5).map((i) => (
        <g key={i}>
          <rect x={56 + i * 146} y="50" width="104" height="62" rx="4" fill="#EAF7F4" stroke="#fff" strokeWidth="6" />
          <path d={`M${70 + i * 146} 100 l24 -38 M${100 + i * 146} 100 l24 -38`} stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
    </g>
    <Bunting y={14} />
    <Lanes y={130} h={146} />
    <Floor y={270} />
    {[90, 660].map((x) => (
      <g key={x}>
        <path d={`M${x} 292 L${x + 8} 238 H${x + 62} L${x + 70} 292Z`} fill={c.emerald} />
        <rect x={x + 2} y="230" width="66" height="11" rx="4" fill={c.forestDark} />
        <circle cx={x + 35} cy="266" r="13" fill={c.paper} />
        <text x={x + 35} y="272" textAnchor="middle" fontSize="18" fontWeight="700" fill={c.forest} fontFamily="'Zilla Slab', serif">{x < 400 ? 3 : 4}</text>
      </g>
    ))}
  </g>
);

export const PoolLockers = () => (
  <g>
    <Tiles y={0} h={272} fill="#D5E7DC" />
    {range(8).map((i) => (
      <g key={i} transform={`translate(${40 + i * 66} 40)`}>
        <rect width="60" height="196" rx="4" fill={i % 3 === 1 ? c.amber : i % 3 === 2 ? c.waterDeep : c.emerald} />
        <path d="M14 18 h32 M14 28 h32 M14 38 h32" stroke={c.ink} strokeWidth="4" strokeLinecap="round" opacity="0.35" />
        <circle cx="48" cy="104" r="5" fill={c.paper} />
      </g>
    ))}
    <rect x="610" y="34" width="124" height="238" fill={c.woodDark} />
    <rect x="620" y="44" width="104" height="228" fill={c.woodPale} />
    <rect x="636" y="62" width="72" height="76" rx="4" fill="#DDF1EE" stroke={c.woodDark} strokeWidth="4" />
    <circle cx="636" cy="170" r="6" fill={c.amber} />
    <Floor y={266} />
    <ellipse cx="236" cy="322" rx="92" ry="11" fill={c.waterDeep} opacity="0.6" />
    {[430, 500, 570, 640].map((x, i) => <ellipse key={x} cx={x} cy={308 - i * 8} rx="18" ry="6" fill={c.waterDeep} opacity="0.55" />)}
    <path d="M196 312 q-8 -26 18 -20 q24 -14 40 6 q22 2 12 16Z" fill="#3E79B8" />
    <path d="M214 304 l6 -4 M236 300 l7 -3 M250 308 l5 -3" stroke={c.amberPale} strokeWidth="4" strokeLinecap="round" />
    <rect x="80" y="258" width="330" height="15" rx="4" fill={c.wood} />
    <path d="M108 273 V318 M382 273 V318" stroke={c.woodDark} strokeWidth="11" strokeLinecap="round" />
  </g>
);

export const PoolShedDoor = () => (
  <g>
    <rect width="800" height="340" fill="#BFE2E6" />
    <path d="M0 210 Q90 120 180 200 T380 190 T600 180 T800 200 V280 H0Z" fill={c.leaf} />
    <path d="M0 236 Q120 176 240 232 T520 220 T800 230 V290 H0Z" fill={c.emerald} opacity="0.7" />
    <rect x="0" y="272" width="800" height="68" fill={c.sand} />
    <path d="M196 78 L400 14 L604 78Z" fill={c.forestDark} />
    <rect x="216" y="76" width="368" height="218" fill={c.wood} />
    <g stroke={c.woodDark} strokeWidth="3" opacity="0.6">
      {range(9).map((i) => <path key={i} d={`M${256 + i * 36} 76 V294`} />)}
    </g>
    <rect x="310" y="108" width="180" height="186" fill={c.woodDark} />
    <rect x="319" y="117" width="162" height="177" fill={c.woodPale} />
    <path d="M324 288 L476 122" stroke={c.woodDark} strokeWidth="13" />
    <g transform="translate(400 206)">
      <path d="M-15 -18 V-32 A15 15 0 0 1 15 -32 V-18" fill="none" stroke={c.silverDark} strokeWidth="8" />
      <rect x="-32" y="-20" width="64" height="46" rx="7" fill={c.amber} />
      {[-19, 0, 19].map((x) => <rect key={x} x={x - 8} y="-9" width="16" height="24" rx="3" fill={c.paper} />)}
      <path d="M-22 3 h6 M-3 3 h6 M16 3 h6" stroke={c.ink} strokeWidth="3.5" />
    </g>
    <g transform="translate(232 106)">
      <rect width="66" height="88" rx="3" fill={c.paper} />
      {range(5).map((i) => <path key={i} d={`M9 ${15 + i * 14} h12 M27 ${15 + i * 14} h30`} stroke={i % 2 ? c.emerald : c.waterDeep} strokeWidth="5" strokeLinecap="round" />)}
      <circle cx="33" cy="1" r="4" fill={c.coral} />
    </g>
    <g transform="translate(508 116) rotate(4)">
      <rect width="60" height="62" fill={c.amberPale} />
      <path d="M9 16 h42 M9 29 h34 M9 42 h40" stroke={c.amberDark} strokeWidth="4" strokeLinecap="round" />
    </g>
    <ellipse cx="400" cy="316" rx="80" ry="10" fill={c.waterDeep} opacity="0.65" />
  </g>
);

export const PoolShed = () => (
  <g>
    <rect width="800" height="340" fill="#6B4A31" />
    <g stroke="#53371F" strokeWidth="4">
      {range(14).map((i) => <path key={i} d={`M${i * 60 + 22} 0 V280`} />)}
    </g>
    <rect x="0" y="272" width="800" height="68" fill="#8A6442" />
    <path d="M360 0 H470 L640 340 H190Z" fill={c.amberPale} opacity="0.17" />
    <rect x="362" y="22" width="106" height="66" rx="4" fill="#D9F0EC" stroke="#53371F" strokeWidth="8" />
    <path d="M415 22 V88 M362 55 H468" stroke="#53371F" strokeWidth="5" />
    <g transform="translate(74 0)">
      {[c.coral, c.leaf, '#4E8FC0', c.amber, c.velvet].map((fill, i) => (
        <path key={fill} d={`M${18 + i * 17} 262 C${8 + i * 17} 170 ${20 + i * 22} 130 ${-6 + i * 28} ${64 + (i % 2) * 24}`} stroke={fill} strokeWidth="15" strokeLinecap="round" fill="none" />
      ))}
      <path d="M0 216 H104 L96 312 H8Z" fill={c.waterDeep} />
      <path d="M2 236 H102 M6 288 H98" stroke={c.night} strokeWidth="5" />
    </g>
    <g>
      {[c.emerald, c.amber, c.coral, '#4E8FC0', c.leaf].map((fill, i) => (
        <path key={fill} d={`M${596 + i * 26} 314 V${184 - (i % 2) * 14} q0 -34 25 -34 q25 0 25 34 V314Z`} fill={fill} stroke="#53371F" strokeWidth="3" />
      ))}
    </g>
    <g>
      <rect x="350" y="240" width="130" height="78" fill={c.woodPale} />
      <path d="M350 264 H480 M350 290 H480" stroke={c.woodDark} strokeWidth="4" />
      <path d="M340 246 Q352 226 376 238 L462 236 Q486 232 490 250 L484 282 Q470 270 458 280 Q440 270 424 280 Q404 268 390 280 Q366 268 346 280Z" fill="#F4CB45" />
      <DolphinCup x={412} y={240} scale={0.82} broken />
      <path d="M452 238 q14 -16 28 -12 q-2 14 -28 12Z" fill={c.amberDark} />
    </g>
  </g>
);

export const PoolPodium = () => (
  <g>
    <Tiles y={0} h={190} />
    <Bunting />
    <Lanes y={150} h={124} />
    <Floor y={268} />
    <circle cx="400" cy="140" r="122" fill={c.amberPale} opacity="0.55" />
    <circle cx="400" cy="140" r="88" fill={c.paper} opacity="0.6" />
    <rect x="334" y="222" width="132" height="104" fill={c.forest} />
    <rect x="334" y="222" width="132" height="10" fill={c.leaf} />
    <text x="400" y="292" textAnchor="middle" fontSize="50" fontWeight="700" fill={c.amberPale} fontFamily="'Zilla Slab', serif">1</text>
    <DolphinCup x={400} y={222} scale={1.02} />
  </g>
);

export const BookmarkDesk = () => (
  <g>
    <rect width="800" height="340" fill={c.woodDark} />
    <g stroke="#5F3A20" strokeWidth="3">
      <path d="M0 84 H800 M0 170 H800 M0 256 H800" />
    </g>
    <ellipse cx="410" cy="160" rx="350" ry="160" fill={c.amberPale} opacity="0.3" />
    <g transform="translate(150 44) rotate(-4)">
      <path d="M0 8 Q110 -16 218 12 Q326 -16 436 8 V262 Q326 240 218 266 Q110 240 0 262Z" fill={c.forestDark} />
      <path d="M8 6 Q112 -18 218 10 V254 Q112 228 8 250Z" fill={c.paper} />
      <path d="M428 6 Q324 -18 218 10 V254 Q324 228 428 250Z" fill={c.parchment} />
      <path d="M218 10 V254" stroke={c.sand} strokeWidth="5" />
      <g stroke={c.sand} strokeWidth="5" strokeLinecap="round">
        {range(8).map((i) => <path key={i} d={`M32 ${42 + i * 24} Q108 ${26 + i * 24} ${i % 3 === 2 ? 150 : 190} ${44 + i * 24} M246 ${44 + i * 24} Q324 ${26 + i * 24} ${i % 4 === 1 ? 350 : 402} ${40 + i * 24}`} fill="none" />)}
      </g>
    </g>
    <Bookmark x={398} y={62} scale={1.36} rotate={7} />
    <g transform="translate(640 210) rotate(-38)">
      <path d="M0 58 V150" stroke={c.wood} strokeWidth="20" strokeLinecap="round" />
      <circle r="58" fill={c.waterPale} fillOpacity="0.35" stroke={c.amber} strokeWidth="13" />
      <path d="M-32 -16 Q-22 -38 4 -40" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
    </g>
    <g transform="translate(76 250)">
      <ellipse cx="0" cy="34" rx="54" ry="10" fill={c.ink} opacity="0.3" />
      <path d="M-34 -26 H34 V14 Q34 34 0 34 Q-34 34 -34 14Z" fill={c.coral} />
      <path d="M34 -14 q24 0 20 18 q-4 14 -22 12" fill="none" stroke={c.coral} strokeWidth="8" />
      <ellipse cx="0" cy="-26" rx="34" ry="8" fill="#6B3E26" />
    </g>
  </g>
);
