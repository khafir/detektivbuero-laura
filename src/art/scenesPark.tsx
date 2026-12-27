import { Duck, EmeraldKey, FoxFace, MusicNote, RaceCar, Star, ToyRex } from './objects';
import { c } from './palette';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const Tree = ({ x, y, r = 58, fill = c.emerald }: { x: number; y: number; r?: number; fill?: string }) => (
  <g>
    <path d={`M${x - r * 0.16} ${y} L${x - r * 0.1} ${y - r * 1.7} H${x + r * 0.1} L${x + r * 0.16} ${y}Z`} fill={c.woodDark} />
    <g fill={fill}><circle cx={x} cy={y - r * 2} r={r} /><circle cx={x - r * 0.66} cy={y - r * 1.5} r={r * 0.62} /><circle cx={x + r * 0.66} cy={y - r * 1.5} r={r * 0.62} /></g>
    <circle cx={x - r * 0.24} cy={y - r * 2.3} r={r * 0.4} fill={c.leaf} opacity="0.35" />
  </g>
);

/** Sky, a row of trees and the lawn, shared by the outdoor scenes. */
const Park = ({ horizon = 210 }: { horizon?: number }) => (
  <g>
    <rect width="800" height="340" fill={c.sky} />
    <circle cx="640" cy="50" r="26" fill={c.amberPale} />
    <path d="M150 62 q6 -22 30 -17 q15 -18 36 -2 q24 -3 25 19Z M470 40 q5 -17 24 -13 q12 -15 29 -2 q19 -2 20 15Z" fill={c.paper} opacity="0.8" />
    <path d={`M0 ${horizon} V${horizon - 52} q30 -34 62 -6 q30 -40 74 -6 q36 -32 74 0 q40 -36 82 -2 q36 -34 74 0 q42 -38 84 0 q34 -30 72 0 q40 -36 82 -2 q38 -30 74 2 q30 -26 64 0 q26 -20 58 6 V${horizon}Z`} fill="#6FA97C" />
    <path d={`M0 ${horizon} Q200 ${horizon - 18} 400 ${horizon - 4} T800 ${horizon - 8} V340 H0Z`} fill={c.grass} />
    <g fill={c.paper}>{[[44, 60], [118, 96], [362, 44], [706, 74], [764, 112], [590, 36]].map(([x, y]) => <circle key={x} cx={x} cy={horizon + (y ?? 0)} r="3.5" />)}</g>
  </g>
);

const Path = () => <path d="M0 296 Q220 268 420 288 T800 280 V340 H0Z" fill="#E0CFA6" />;

const Bench = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-92 0 L-84 -92 M92 0 L84 -92 M-92 0 V-42 M92 0 V-42" stroke={c.ink} strokeWidth="8" strokeLinecap="round" />
    <path d="M-104 -46 H104 V-36 H-104Z M-100 -92 H100 V-80 H-100Z M-102 -72 H102 V-60 H-102Z" fill={c.wood} />
  </g>
);

export const ParkBench = () => (
  <g>
    <Park />
    <Tree x={84} y={262} r={66} /><Tree x={736} y={258} r={62} />
    <Path />
    <Bench x={474} y={300} />
    <g transform="translate(500 264) scale(0.24) rotate(80)"><EmeraldKey x={0} y={0} /></g>
    <path d="M524 262 l3 -10 3 10 10 3 -10 3 -3 10 -3 -10 -10 -3Z" fill={c.paper} />
    <path d="M356 296 h34 M344 306 h36" stroke={c.paper} strokeWidth="3" strokeLinecap="round" />
    <RaceCar x={440} y={312} scale={0.8} />
  </g>
);

export const ParkKey = () => (
  <g>
    <rect width="800" height="340" fill="#3F7C52" />
    <g fill="#4F9162">{range(44).map((i) => <path key={i} d={`M${(i * 97) % 800} ${(i * 61) % 340 + 18} q3 -20 12 -26 q-2 14 -2 26Z`} />)}</g>
    <circle cx="308" cy="166" r="140" fill={c.amberPale} opacity="0.25" />
    <EmeraldKey x={300} y={160} scale={2.3} rotate={7} />
    <circle cx="300" cy="162" r="116" fill={c.waterPale} opacity="0.16" />
    <circle cx="300" cy="162" r="118" fill="none" stroke={c.amber} strokeWidth="15" />
    <path d="M210 250 L150 316" stroke={c.woodDark} strokeWidth="24" strokeLinecap="round" />
    <path d="M222 112 Q240 80 276 70" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.8" />
    <ToyRex x={636} y={326} scale={1.5} />
  </g>
);

const LittleTree = ({ x, y }: { x: number; y: number }) => (
  <g><path d={`M${x - 6} ${y} V${y - 28} h12 V${y}Z`} fill={c.woodDark} /><circle cx={x} cy={y - 50} r="32" fill={c.emerald} /></g>
);

export const ParkMap = () => (
  <g>
    <rect width="800" height="340" fill={c.wood} />
    {range(5).map((i) => <path key={i} d={`M0 ${i * 74 + 14} H800`} stroke={c.woodDark} strokeWidth="6" />)}
    <g transform="translate(400 170) rotate(-1.5)">
      <path d="M-272 -146 L-150 -152 L0 -146 L148 -154 L270 -144 L276 0 L268 144 L140 152 L0 146 L-146 154 L-274 142 L-268 0Z" fill="#EBD08C" />
      <path d="M-136 -152 V152 M4 -146 V146 M140 -153 V151" stroke="#D3B468" strokeWidth="4" /><path d="M-268 0 H274" stroke="#D3B468" strokeWidth="4" />
      <path d="M-204 80 Q-190 -44 -100 -36 T20 30 T126 -10 T214 -44" fill="none" stroke={c.brick} strokeWidth="6" strokeDasharray="14 12" strokeLinecap="round" />
      <g transform="translate(-206 114) scale(0.42)"><Bench x={0} y={0} /></g>
      <Duck x={-98} y={-52} green scale={1.1} />
      <g transform="translate(24 76)"><path d="M-46 0 Q0 -58 46 0 H26 Q0 -30 -26 0Z" fill="#9BA39B" stroke={c.ink} strokeWidth="2.5" /></g>
      <g transform="translate(120 38)" fill={c.emerald} stroke={c.ink} strokeWidth="2"><path d="M-26 8 q-2 -20 10 -20 q4 10 16 12 q10 3 8 8Z M8 24 q-2 -20 10 -20 q4 10 16 12 q10 3 8 8Z" /></g>
      <LittleTree x={222} y={-26} />
      <text x="222" y="-62" textAnchor="middle" fontSize="50" fontWeight="700" fill={c.paper} fontFamily="'Zilla Slab', serif">?</text>
      <circle cx="0" cy="-104" r="32" fill="none" stroke={c.brick} strokeWidth="4" /><FoxFace x={0} y={-103} scale={0.56} line={c.brick} />
      <path d="M-86 118 q12 -10 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 M-66 134 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke={c.ink} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  </g>
);

const Water = ({ d }: { d: string }) => <path d={d} fill="#74BEB6" />;

export const ParkPond = () => (
  <g>
    <Park horizon={176} />
    <Water d="M40 214 Q180 172 420 184 Q700 176 768 222 Q740 272 420 268 Q90 276 40 214Z" />
    <path d="M150 226 q14 -7 28 0 t28 0 M520 244 q14 -7 28 0 t28 0 M640 212 q12 -6 24 0 t24 0" fill="none" stroke={c.waterPale} strokeWidth="3" strokeLinecap="round" />
    {[[150, 212, 0.8], [330, 208, 0.7], [392, 236, 0.95], [452, 206, 0.7], [690, 236, 0.9], [96, 238, 0.85], [606, 210, 0.7]].map(([x = 0, y = 0, scale], i) => <Duck key={x} x={x} y={y} scale={scale} green={i % 2 === 0} />)}
    <g>
      <path d="M690 190 Q700 110 686 40 H712 Q716 120 722 190Z" fill={c.woodDark} />
      {range(13).map((i) => <path key={i} d={`M700 34 Q${584 + i * 18} ${10 + Math.abs(6 - i) * 6} ${574 + i * 20} ${120 + ((i * 23) % 44)}`} fill="none" stroke={i % 2 ? c.leaf : c.emerald} strokeWidth="11" strokeLinecap="round" />)}
    </g>
    <path d="M0 276 Q200 256 420 274 T800 268 V340 H0Z" fill={c.grass} />
    <g transform="translate(596 0)"><rect x="-13" y="178" width="26" height="142" rx="4" fill={c.wood} /><path d="M-13 178 q13 -16 26 0Z" fill={c.woodDark} /><rect x="-10" y="294" width="20" height="16" rx="2" fill={c.amber} /></g>
    <g stroke={c.emerald} strokeWidth="5" strokeLinecap="round">{[60, 74, 90, 384, 398].map((x, i) => <path key={x} d={`M${x} 286 q-4 -30 ${i % 2 ? 8 : -6} -50`} fill="none" />)}</g>
  </g>
);

export const ParkSign = () => (
  <g>
    <rect width="800" height="340" fill="#A9CF8B" />
    <path d="M0 140 Q200 110 400 132 T800 120 V340 H0Z" fill={c.grass} />
    <rect x="262" y="-10" width="270" height="330" fill={c.wood} /><path d="M300 -10 V320 M372 -10 V130 M456 -10 V320 M502 -10 V320" stroke={c.woodDark} strokeWidth="5" opacity="0.6" />
    <g transform="translate(397 176)">
      <rect x="-122" y="-112" width="244" height="224" rx="12" fill={c.amberDark} /><rect x="-114" y="-104" width="228" height="208" rx="8" fill={c.amber} />
      <path d="M-102 -70 Q-96 -92 -70 -94" stroke={c.amberPale} strokeWidth="7" strokeLinecap="round" fill="none" />
      {[[-100, -90], [100, -90], [-100, 90], [100, 90]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill={c.amberDark} />)}
      <FoxFace x={0} y={-54} scale={0.98} line="#5B3E10" />
      <text textAnchor="middle" fontSize="38" fontWeight="700" fill="#43300D" fontFamily="'Zilla Slab', serif" style={{ fontVariantNumeric: 'lining-nums' }}><tspan x="0" y="28">A = 1</tspan><tspan x="0" y="62">B = 2</tspan><tspan x="0" y="96">C = 3 …</tspan></text>
    </g>
    <ToyRex x={634} y={318} scale={2.7} />
    <g fill={c.grassDark}>{range(34).map((i) => <path key={i} d={`M${i * 25 - 8} 344 q-3 -34 ${i % 3 ? 14 : -4} -${46 + ((i * 17) % 28)} q-2 34 10 ${46 + ((i * 17) % 28)}Z`} />)}</g>
  </g>
);

export const ParkBridge = () => (
  <g>
    <Park horizon={196} />
    <Tree x={70} y={236} r={62} /><Tree x={740} y={232} r={58} />
    <Water d="M0 306 Q200 288 400 300 T800 296 V340 H0Z" />
    <path d="M40 300 Q180 220 400 214 Q620 220 760 300 L760 340 H560 Q540 262 400 260 Q260 262 240 340 H40Z" fill="#9FA79B" />
    <path d="M40 300 Q180 220 400 214 Q620 220 760 300" fill="none" stroke="#C6CBBE" strokeWidth="12" strokeLinecap="round" />
    <g stroke="#838C80" strokeWidth="3" fill="none"><path d="M120 284 v40 M176 264 v60 M232 248 v30 M568 248 v30 M624 264 v60 M680 284 v40 M90 312 h140 M570 312 h140" /></g>
    <path d="M250 330 q14 -7 28 0 t28 0 M470 322 q14 -7 28 0 t28 0" fill="none" stroke={c.waterPale} strokeWidth="3" strokeLinecap="round" />
    <FoxFace x={400} y={238} scale={0.36} line={c.ink} />
    <RaceCar x={588} y={236} rotate={15} scale={0.72} />
    <path d="M516 212 l-26 -5 M520 226 l-22 -4" stroke={c.paper} strokeWidth="3" strokeLinecap="round" />
    <MusicNote x={640} y={118} scale={0.6} pair fill={c.emerald} /><MusicNote x={590} y={92} scale={0.5} fill={c.emerald} />
  </g>
);

export const ParkMeadow = () => (
  <g>
    <Park />
    <Tree x={70} y={252} r={64} /><Tree x={738} y={250} r={60} />
    <path d="M0 292 Q240 272 460 290 T800 284 V340 H0Z" fill="#9CC87A" />
    <g transform="translate(420 236)">
      <rect x="-32" y="-50" width="64" height="62" rx="8" fill={c.night} /><circle cx="-13" cy="-18" r="12" fill={c.silverDark} /><circle cx="13" cy="-18" r="12" fill={c.silverDark} /><path d="M-22 -50 q22 -18 44 0" fill="none" stroke={c.night} strokeWidth="6" /><circle cy="-40" r="3.5" fill={c.amber} />
    </g>
    <g transform="translate(636 262)">
      <path d="M-22 0 L-14 -62 M22 0 L14 -62" stroke={c.woodDark} strokeWidth="6" /><rect x="-38" y="-78" width="76" height="52" rx="4" fill={c.paper} stroke={c.wood} strokeWidth="4" />
      <path d="M-22 -42 q-2 -18 9 -18 q3 9 14 11 q9 2 7 7Z" fill={c.emerald} /><MusicNote x={18} y={-42} scale={0.4} fill={c.coral} />
    </g>
    <MusicNote x={384} y={146} scale={0.7} pair fill={c.emerald} /><MusicNote x={462} y={132} scale={0.6} fill={c.coral} />
  </g>
);

const Leaf = ({ x, y, turn }: { x: number; y: number; turn: number }) => <path transform={`translate(${x} ${y}) rotate(${turn})`} d="M0 10 Q-13 4 -10 -6 Q-4 -5 0 -13 Q4 -5 10 -6 Q13 4 0 10Z" fill={turn % 2 ? c.emerald : '#3E8E62'} />;

export const ParkStone = () => (
  <g>
    <Park horizon={190} />
    <Tree x={96} y={240} r={62} /><Tree x={706} y={238} r={66} />
    <path d="M0 270 Q240 252 460 268 T800 262 V340 H0Z" fill="#9CC87A" />
    <ellipse cx="412" cy="304" rx="104" ry="24" fill={c.grassDark} /><path d="M316 294 Q330 250 412 250 Q494 250 508 294 Q500 314 412 316 Q324 314 316 294Z" fill="#9FA79B" /><path d="M334 284 Q346 258 412 258 Q478 258 490 284 Q470 298 412 298 Q354 298 334 284Z" fill="#C6CBBE" />
    <FoxFace x={412} y={278} scale={0.34} line="#5E685E" />
    <path d="M356 276 h18 M450 276 h18 M364 286 h14 M448 286 h12" stroke="#5E685E" strokeWidth="4" strokeLinecap="round" />
    {[[326, 270, 21], [340, 254, 50], [320, 292, 3], [356, 246, 90], [492, 262, 33], [504, 282, 71], [478, 250, 11], [346, 304, 120], [486, 302, 45]].map(([x = 0, y = 0, turn = 0]) => <Leaf key={`${x}${y}`} x={x} y={y} turn={turn} />)}
  </g>
);

export const ParkTree = () => (
  <g>
    <Park />
    <path d="M520 316 Q548 240 536 90 H596 Q588 240 618 316Z" fill="#8E8A7C" />
    <path d="M566 176 Q500 160 440 128" stroke="#8E8A7C" strokeWidth="20" fill="none" strokeLinecap="round" />
    <g fill={c.emerald}>{[[560, 46, 78], [470, 58, 52], [660, 60, 56], [520, 12, 60], [622, 10, 60]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
    <g fill={c.leaf} opacity="0.55">{[[540, 30, 24], [612, 52, 22], [470, 44, 18]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
    <g transform="translate(470 124)">
      <path d="M-20 4 Q-52 6 -50 -26 Q-46 -50 -24 -44 Q-10 -36 -24 -24 Q-32 -14 -18 -8Z" fill="#B4582A" />
      <path d="M-20 8 Q-24 -24 0 -26 Q18 -20 14 8Z" fill={c.fox} /><circle cx="8" cy="-32" r="13" fill={c.fox} /><path d="M0 -42 l1 -13 l9 9Z M12 -44 l7 -11 l3 13Z" fill={c.fox} /><circle cx="12" cy="-34" r="2.6" fill={c.ink} /><path d="M4 2 Q14 -10 10 -18 Q0 -14 2 2Z" fill={c.paper} /><circle cx="20" cy="-14" r="6" fill={c.woodDark} />
    </g>
    <g fill={c.grassDark}>{range(12).map((i) => <path key={i} d={`M${500 + i * 13} 322 q0 -16 6 -22 q0 10 4 22Z`} />)}</g>
  </g>
);

export const ParkOak = () => (
  <g>
    <Park />
    <path d="M262 334 Q306 300 312 200 Q312 90 280 -6 H520 Q486 90 488 200 Q494 300 540 334 Q460 322 400 330 Q340 322 262 334Z" fill="#7B5434" />
    <path d="M338 306 Q346 200 330 30 M372 60 Q364 110 370 140 M448 40 Q438 100 444 130 M462 306 Q454 240 466 180 M412 20 q6 40 0 80" fill="none" stroke="#5D3D24" strokeWidth="6" strokeLinecap="round" />
    <g fill={c.emerald}>{[[250, 10, 72], [340, -14, 64], [440, -8, 66], [548, 14, 74], [170, 34, 44], [630, 40, 46]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
    <path d="M350 226 Q352 160 402 158 Q452 162 450 226 Q448 282 402 284 Q352 282 350 226Z" fill="#8F6440" /><path d="M360 226 Q362 172 402 170 Q442 174 440 226 Q438 272 402 274 Q362 272 360 226Z" fill="#24160C" />
    <ellipse cx="402" cy="250" rx="42" ry="26" fill={c.leaf} opacity="0.28" />
    <g transform="translate(402 254)"><rect x="-27" y="-18" width="54" height="32" rx="4" fill={c.emerald} /><path d="M-27 -6 H27" stroke={c.forestDark} strokeWidth="3" /><rect x="-6" y="-10" width="12" height="12" rx="2" fill={c.amber} /></g>
    <path d="M370 266 q14 -10 24 2 q14 -12 24 0 q12 -6 18 2 q-14 8 -34 8 q-22 0 -32 -12Z" fill={c.woodPale} />
    <Star x={432} y={226} scale={0.8} fill={c.leafPale} /><Star x={376} y={222} scale={0.6} fill={c.leafPale} />
  </g>
);

const PhotoKid = ({ x, h, fill, ribbon = false }: { x: number; h: number; fill: string; ribbon?: boolean }) => (
  <g transform={`translate(${x} 44)`}>
    <path d={`M-10 0 V${-h * 0.4} Q-10 ${-h * 0.72} 0 ${-h * 0.72} Q10 ${-h * 0.72} 10 ${-h * 0.4} V0Z`} fill={fill} /><circle cy={-h * 0.86} r="9" fill="#EBC8A0" /><path d={`M-9 ${-h * 0.88} a9 9 0 0 1 18 0 q-9 -5 -18 0Z`} fill="#4E3F2A" />
    {ribbon && <><path d="M9 -20 L20 -28" stroke={fill} strokeWidth="6" strokeLinecap="round" /><path d="M15 -27 l5 6" stroke={c.leaf} strokeWidth="5" /><ToyRex x={28} y={-22} scale={0.34} /></>}
  </g>
);

export const ParkCapsule = () => (
  <g>
    <rect width="800" height="340" fill={c.grassDark} />
    <g fill={c.grass}>{range(48).map((i) => <path key={i} d={`M${(i * 89) % 800} ${(i * 53) % 340 + 16} q2 -20 10 -24 q-1 12 -1 24Z`} />)}</g>
    <g transform="translate(400 0)">
      <path d="M-196 78 L-176 18 H176 L196 78Z" fill={c.forest} /><path d="M-180 70 L-164 28 H164 L180 70Z" fill="#3E8E62" /><FoxFace x={0} y={50} scale={0.52} line={c.amberPale} />
      <rect x="-212" y="78" width="424" height="236" rx="12" fill={c.forest} /><rect x="-198" y="92" width="396" height="196" rx="6" fill="#143A29" />
      <g transform="translate(-112 190) rotate(-6)">
        <rect x="-72" y="-82" width="144" height="164" rx="3" fill="#FBF3DF" />
        <g stroke="#8C7A55" strokeWidth="4" strokeLinecap="round">{range(7).map((i) => <path key={i} d={`M-54 ${-56 + i * 17} h${i === 6 ? 52 : 92 + ((i * 13) % 18)}`} />)}</g>
        <FoxFace x={38} y={58} scale={0.36} line={c.emerald} />
      </g>
      <g transform="translate(38 150) rotate(4)">
        <rect x="-76" y="-58" width="152" height="112" rx="3" fill={c.paper} /><rect x="-68" y="-50" width="136" height="94" fill="#CFE0B8" />
        <path d="M-26 44 V-50 H26 V44Z" fill="#8F6440" /><path d="M-68 -50 H68 V-26 Q40 -10 20 -28 Q0 -12 -20 -28 Q-44 -10 -68 -26Z" fill={c.emerald} />
        <PhotoKid x={-48} h={62} fill="#3E79B8" /><PhotoKid x={-17} h={70} fill={c.amberDark} /><PhotoKid x={14} h={58} fill="#7B4C8A" /><PhotoKid x={41} h={42} fill={c.coral} ribbon />
      </g>
      <g transform="translate(148 214) rotate(-8)">
        <rect x="-38" y="-54" width="76" height="108" rx="6" fill="#DDF0EC" /><rect x="-32" y="-48" width="64" height="96" rx="4" fill="#5FAE52" /><rect x="-25" y="-36" width="50" height="42" fill="#DCEFC9" />
        <path d="M-13 -2 Q-15 -20 0 -20 Q15 -20 13 -2Z" fill="#4FA6A8" /><path d="M0 -18 Q-13 -26 0 -34 Q13 -26 0 -18Z" fill={c.emerald} /><path d="M-22 18 h44 M-22 28 h30" stroke="#DCEFC9" strokeWidth="5" strokeLinecap="round" />
      </g>
      {[[-6, 244], [38, 256], [78, 240]].map(([x = 0, y = 0]) => <g key={x}><circle cx={x} cy={y} r="22" fill={c.amber} /><circle cx={x} cy={y} r="18" fill={c.emerald} /><FoxFace x={x} y={y + 1} scale={0.32} line={c.paper} /></g>)}
      <rect x="-16" y="292" width="32" height="26" rx="4" fill={c.amber} />
    </g>
  </g>
);

export const ParkIce = () => (
  <g>
    <Park />
    <Tree x={74} y={250} r={60} /><Tree x={734} y={250} r={64} />
    <Path />
    <g transform="translate(462 0)">
      <path d="M-84 90 V214 M84 90 V214" stroke={c.silverDark} strokeWidth="7" />
      {range(7).map((i) => <path key={i} d={`M${-108 + i * 31} 96 L${-84 + i * 24} 52 h24 l${7 + i} 44 a15.5 12 0 0 1 -31 0Z`} fill={i % 2 ? c.paper : c.emerald} />)}
      <rect x="-104" y="200" width="208" height="84" rx="10" fill={c.paper} /><path d="M-104 224 H104 V244 H-104Z" fill={c.leaf} /><rect x="-112" y="192" width="224" height="14" rx="6" fill={c.silver} />
      {[[-62, '#7CC66B'], [-22, '#6B4028'], [18, '#F6C5B3'], [58, c.amberPale]].map(([x, fill]) => <g key={x} transform={`translate(${x} 192)`}><path d="M-15 0 h30 v-10 h-30Z" fill={c.silverDark} /><path d="M-15 -8 a15 14 0 0 1 30 0Z" fill={String(fill)} /></g>)}
      <circle cx="-62" cy="292" r="26" fill={c.ink} /><circle cx="-62" cy="292" r="17" fill={c.silver} /><circle cx="62" cy="292" r="26" fill={c.ink} /><circle cx="62" cy="292" r="17" fill={c.silver} />
      <g transform="translate(0 140)"><path d="M-15 0 L0 40 L15 0Z" fill={c.woodPale} /><circle cy="-8" r="17" fill="#7CC66B" /><circle cx="-7" cy="-14" r="4" fill={c.leafPale} /></g>
    </g>
  </g>
);
