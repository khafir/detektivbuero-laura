import type { EmblemId } from '../data/types';
import { Bookmark, Books, DolphinCup, Duck, EmeraldKey, MusicNote, Owl, RaceCar, Slipper, Star, ToyRex } from './objects';
import { c } from './palette';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const Lens = ({ x, y, r, turn = 42 }: { x: number; y: number; r: number; turn?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0 ${r + 4} V${r + 74}`} stroke={c.woodDark} strokeWidth="19" strokeLinecap="round" transform={`rotate(${-turn})`} />
    <path d={`M0 ${r + 4} V${r + 20}`} stroke={c.amberDark} strokeWidth="13" transform={`rotate(${-turn})`} />
    <circle r={r} fill="none" stroke={c.amber} strokeWidth="13" />
    <path d={`M${-r * 0.66} ${-r * 0.34} Q${-r * 0.46} ${-r * 0.72} ${-r * 0.04} ${-r * 0.76}`} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
  </g>
);

const SwimCover = () => (
  <g>
    <rect width="400" height="260" fill="#2F7C80" />
    <g stroke="#3F9396" strokeWidth="2">
      {range(11).map((i) => <path key={i} d={`M${i * 40} 0 V150`} />)}
      {range(4).map((i) => <path key={i} d={`M0 ${i * 40 + 20} H400`} />)}
    </g>
    <path d="M0 170 q25 -16 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V260 H0Z" fill={c.waterDeep} />
    <path d="M0 200 q25 -16 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V260 H0Z" fill={c.water} />
    <circle cx="190" cy="118" r="90" fill={c.waterPale} />
    <path d="M106 150 q21 -13 42 0 t42 0 t42 0 t42 0 A90 90 0 0 1 106 150Z" fill={c.water} />
    <DolphinCup x={190} y={192} scale={0.98} />
    <Lens x={190} y={118} r={92} />
    {range(4).map((i) => (
      <g key={i} transform={`translate(${28 + i * 24} ${238 - i * 24}) rotate(${36 + i * 6}) scale(0.44)`} fill={c.forestDark} opacity="0.85">
        <path d="M-9 22 Q0 28 9 22 L22 -26 Q17 -33 11 -27 Q6 -35 0 -28 Q-6 -35 -11 -27 Q-17 -33 -22 -26Z" />
      </g>
    ))}
  </g>
);

const DanceCover = () => (
  <g>
    <rect width="400" height="260" fill="#4A2237" />
    <path d="M200 -20 L330 250 H70Z" fill={c.amberPale} opacity="0.32" />
    <ellipse cx="200" cy="222" rx="142" ry="24" fill={c.amberPale} opacity="0.5" />
    <g>
      <path d="M0 0 H92 Q88 120 44 260 H0Z M400 0 H308 Q312 120 356 260 H400Z" fill={c.velvet} />
      <path d="M22 0 Q26 130 10 260 M52 0 Q54 120 28 260 M78 0 Q76 110 42 250 M378 0 Q374 130 390 260 M348 0 Q346 120 372 260 M322 0 Q324 110 358 250" stroke={c.velvetDark} strokeWidth="6" fill="none" />
      <path d="M0 0 H400 V20 Q350 50 300 20 Q250 50 200 20 Q150 50 100 20 Q50 50 0 20Z" fill={c.velvetDark} />
    </g>
    <path d="M112 200 Q104 168 130 172 Q200 160 270 172 Q296 168 288 200 Q296 222 270 218 Q200 226 130 218 Q104 222 112 200Z" fill="#C8393F" />
    <Slipper x={200} y={172} scale={1.35} rotate={-6} />
    <Star x={122} y={78} scale={1.2} fill={c.amberPale} />
    <Star x={282} y={66} scale={1.6} fill={c.amberPale} />
    <Star x={252} y={112} scale={0.8} fill={c.paper} />
    <Star x={148} y={118} scale={0.7} fill={c.paper} />
  </g>
);

const BookCover = () => (
  <g>
    <rect width="400" height="260" fill="#24483B" />
    <rect x="0" y="62" width="400" height="9" fill={c.wood} />
    <Books x={8} y={62} widths={[19, 24, 15, 21, 28, 17, 23, 16, 26, 20, 15, 24, 19, 27, 17, 22, 15, 24, 18]} height={50} />
    <circle cx="200" cy="146" r="98" fill={c.amberPale} opacity="0.22" />
    <path d="M58 146 Q130 122 200 148 Q270 122 342 146 V238 Q270 214 200 240 Q130 214 58 238Z" fill={c.woodDark} />
    <path d="M66 138 Q132 114 200 140 V230 Q132 206 66 228Z" fill={c.paper} />
    <path d="M334 138 Q268 114 200 140 V230 Q268 206 334 228Z" fill={c.parchment} />
    <g stroke={c.sand} strokeWidth="5" strokeLinecap="round" fill="none">
      {range(4).map((i) => <path key={i} d={`M82 ${154 + i * 18} Q122 ${142 + i * 18} ${i === 3 ? 124 : 158} ${156 + i * 18} M318 ${154 + i * 18} Q290 ${144 + i * 18} 268 ${148 + i * 18}`} />)}
    </g>
    <Bookmark x={226} y={120} scale={0.78} rotate={-4} />
    <Owl x={128} y={98} scale={0.86} />
  </g>
);

const MelodyCover = () => (
  <g>
    <rect width="400" height="260" fill="#17503A" />
    <circle cx="238" cy="104" r="118" fill={c.leaf} opacity="0.16" />
    <Star x={344} y={38} scale={1.5} fill={c.amberPale} /><Star x={40} y={46} scale={0.9} fill={c.amberPale} /><Star x={128} y={30} scale={0.7} fill={c.paper} />
    <path d="M0 182 q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V260 H0Z" fill="#2F7C80" />
    <path d="M0 214 q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V260 H0Z" fill={c.waterDeep} />
    <g fill="none" strokeLinecap="round">
      <ellipse cx="300" cy="212" rx="78" ry="17" stroke={c.waterPale} strokeWidth="3" opacity="0.5" /><ellipse cx="300" cy="212" rx="44" ry="9" stroke={c.amberPale} strokeWidth="3" opacity="0.7" />
      {range(4).map((i) => <path key={i} d={`M112 ${160 - i * 11} C150 ${96 - i * 11} 214 ${92 - i * 11} 262 ${98 - i * 11} S360 ${76 - i * 11} 412 ${36 - i * 11}`} stroke={i % 2 ? c.leafPale : c.leaf} strokeWidth="2.5" opacity="0.75" />)}
    </g>
    <path d="M14 172 L112 190 L210 172 V214 L112 234 L14 214Z" fill={c.forestDark} />
    <path d="M22 162 Q66 142 112 170 V222 Q66 196 22 208Z" fill={c.paper} /><path d="M202 162 Q158 142 112 170 V222 Q158 196 202 208Z" fill={c.parchment} />
    <g stroke={c.sand} strokeWidth="4" strokeLinecap="round" fill="none">{range(3).map((i) => <path key={i} d={`M34 ${172 + i * 11} Q66 ${162 + i * 11} 98 ${180 + i * 11}`} />)}</g>
    <MusicNote x={146} y={192} scale={0.5} pair fill={c.emerald} />
    <path d="M108 218 h12 v28 l-6 -6 l-6 6Z" fill={c.amber} />
    <MusicNote x={132} y={112} scale={1.05} pair fill={c.amber} /><MusicNote x={62} y={118} fill={c.leaf} /><MusicNote x={352} y={108} scale={0.95} fill={c.amberPale} />
    <circle cx="262" cy="100" r="50" fill="#1E6A4B" /><circle cx="262" cy="100" r="50" fill={c.waterPale} opacity="0.2" />
    <MusicNote x={250} y={124} scale={1.15} fill="#A9EDB4" />
    <Lens x={262} y={100} r={52} turn={46} />
  </g>
);

const TiergartenCover = () => (
  <g>
    <rect width="400" height="260" fill="#8CC3B4" />
    <circle cx="330" cy="44" r="24" fill={c.amberPale} />
    <path d="M0 128 q20 -30 46 -6 q26 -32 56 -4 q28 -28 58 0 q30 -30 62 0 q28 -28 58 0 q28 -26 56 2 q30 -24 64 4 V170 H0Z" fill="#4F9A72" />
    <path d="M0 152 Q120 134 220 150 T400 144 V260 H0Z" fill={c.grass} />
    <path d="M198 178 Q262 156 400 168 V222 Q300 232 226 214 Q186 200 198 178Z" fill="#5DB0AE" /><path d="M262 196 q10 -5 20 0 t20 0 M340 206 q10 -5 20 0 t20 0" fill="none" stroke={c.waterPale} strokeWidth="2.5" strokeLinecap="round" />
    <Duck x={314} y={186} scale={0.8} green /><Duck x={362} y={196} scale={0.66} /><Duck x={270} y={182} scale={0.5} />
    <path d="M6 252 Q36 222 38 150 Q38 70 20 -8 H168 Q148 70 150 150 Q152 222 186 252 Q136 242 96 248 Q50 242 6 252Z" fill="#7B5434" />
    <path d="M60 230 Q64 130 52 20 M134 226 Q128 170 138 90 M96 16 q6 40 -2 70" fill="none" stroke="#5D3D24" strokeWidth="5" strokeLinecap="round" />
    <g fill={c.forest}>{[[10, 6, 48], [78, -12, 46], [146, -4, 50], [206, 14, 36]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
    <path d="M56 150 Q58 100 96 98 Q134 102 132 150 Q130 192 96 194 Q58 192 56 150Z" fill="#94683F" /><path d="M64 150 Q66 108 96 106 Q126 110 124 150 Q122 184 96 186 Q66 184 64 150Z" fill="#24160C" />
    <path d="M78 146 q4 -9 12 -6 M104 146 q4 -9 12 -6" stroke={c.leafPale} strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.8" /><Star x={96} y={166} scale={0.8} fill={c.leaf} />
    <circle cx="232" cy="104" r="62" fill={c.amberPale} opacity="0.45" />
    <EmeraldKey x={196} y={90} scale={1.05} rotate={16} />
    <ToyRex x={226} y={250} scale={1.15} /><RaceCar x={312} y={250} scale={0.9} />
  </g>
);

const COVERS: Record<EmblemId, () => React.JSX.Element> = { dolphin: SwimCover, slipper: DanceCover, owl: BookCover, melody: MelodyCover, fox: TiergartenCover };

export function CaseCover({ emblem }: { emblem: EmblemId }) {
  const Cover = COVERS[emblem];
  return (
    <svg className="cover-art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Cover />
    </svg>
  );
}
