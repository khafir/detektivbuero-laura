import { Books, MusicNote, MusicSheet } from './objects';
import { c } from './palette';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const FLAGS = [c.emerald, c.amber, c.coral, c.leaf, '#3E79B8'];

function Bunting({ y, sag = 40, from = 0, to = 800, count = 16 }: { y: number; sag?: number; from?: number; to?: number; count?: number }) {
  const step = (to - from) / count;
  const at = (i: number) => y + sag * 4 * (i / count) * (1 - i / count);
  return (
    <g>
      <path d={`M${from} ${y} Q${(from + to) / 2} ${y + sag * 2} ${to} ${y}`} fill="none" stroke={c.ink} strokeWidth="2" />
      {range(count).map((i) => (
        <path key={i} d={`M${from + i * step + 6} ${at(i + 0.2)} L${from + (i + 1) * step - 6} ${at(i + 0.8)} L${from + (i + 0.5) * step} ${at(i + 0.5) + 28}Z`} fill={FLAGS[i % FLAGS.length]} />
      ))}
    </g>
  );
}

function Houses({ base = 230 }: { base?: number }) {
  const fronts = ['#E6C592', '#D9A46C', '#EAD7B0', '#C9826A', '#DDB97E', '#E9CFA0', '#CF9A6B'];
  return (
    <g>
      {fronts.map((fill, i) => {
        const x = i * 116 - 6;
        const top = 52 + ((i * 37) % 44);
        return (
          <g key={i}>
            <path d={`M${x - 4} ${top} L${x + 12} ${top - 24} H${x + 104} L${x + 120} ${top}Z`} fill={i % 2 ? '#8C4A38' : c.brick} />
            <rect x={x} y={top} width="116" height={base - top} fill={fill} />
            {range(6).map((j) => {
              const wx = x + 14 + (j % 3) * 33;
              const wy = top + 16 + Math.floor(j / 3) * 62;
              return (
                <g key={j}>
                  <rect x={wx} y={wy} width="22" height="36" fill={c.paper} />
                  <rect x={wx + 3} y={wy + 3} width="16" height="30" fill="#7FA9B5" />
                  <path d={`M${wx + 11} ${wy} v36`} stroke={c.paper} strokeWidth="2" />
                  {i % 3 === 0 && <rect x={wx - 2} y={wy + 36} width="26" height="6" fill={c.emerald} />}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

const Cloud = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x} ${y} q4 -20 26 -16 q14 -18 34 -4 q24 -4 24 20Z`} fill={c.paper} opacity="0.8" />
);

const Tree = ({ x, y, r = 46 }: { x: number; y: number; r?: number }) => (
  <g>
    <path d={`M${x - 7} ${y} L${x - 4} ${y - r * 1.6} h8 L${x + 7} ${y}Z`} fill={c.woodDark} />
    <circle cx={x} cy={y - r * 1.9} r={r} fill={c.emerald} />
    <circle cx={x - r * 0.6} cy={y - r * 1.5} r={r * 0.62} fill={c.emerald} />
    <circle cx={x + r * 0.6} cy={y - r * 1.5} r={r * 0.62} fill="#3E8E62" />
  </g>
);

const Parasol = ({ x, y }: { x: number; y: number }) => (
  <g>
    <path d={`M${x} ${y} V${y - 180}`} stroke={c.woodPale} strokeWidth="7" />
    <path d={`M${x - 84} ${y - 146} Q${x - 70} ${y - 206} ${x} ${y - 208} Q${x + 70} ${y - 206} ${x + 84} ${y - 146} Q${x + 63} ${y - 156} ${x + 42} ${y - 146} Q${x + 21} ${y - 156} ${x} ${y - 146} Q${x - 21} ${y - 156} ${x - 42} ${y - 146} Q${x - 63} ${y - 156} ${x - 84} ${y - 146}Z`} fill={c.amber} />
    <path d={`M${x - 42} ${y - 146} Q${x - 36} ${y - 200} ${x} ${y - 208} Q${x + 36} ${y - 200} ${x + 42} ${y - 146} Q${x + 21} ${y - 156} ${x} ${y - 146} Q${x - 21} ${y - 156} ${x - 42} ${y - 146}Z`} fill={c.paper} />
  </g>
);

const DanceShoes = ({ x, y, fill }: { x: number; y: number; fill: string }) => (
  <g fill={fill}>
    <path d={`M${x} ${y} q-2 -12 8 -12 q4 6 12 7 q8 2 6 5Z M${x + 12} ${y - 7} q0 -11 9 -10 q4 6 11 7 q7 2 5 5 h-12Z`} />
  </g>
);

export const FestSquare = () => (
  <g>
    <rect width="800" height="340" fill={c.sky} />
    <circle cx="668" cy="46" r="30" fill={c.amberPale} />
    <Cloud x={120} y={48} /><Cloud x={450} y={34} />
    <Houses base={236} />
    <rect y="228" width="800" height="112" fill="#D8C9A8" />
    <path d="M0 252 H800 M0 284 H800 M0 318 H800" stroke="#C4B28C" strokeWidth="2" />
    <Bunting y={18} sag={44} />
    <g transform="translate(112 148)">
      <path d="M0 40 V138 M168 40 V138" stroke={c.woodDark} strokeWidth="8" />
      <rect x="-4" y="84" width="176" height="60" rx="4" fill={c.wood} />
      <rect x="-10" y="78" width="188" height="12" rx="4" fill={c.woodPale} />
      {range(6).map((i) => <path key={i} d={`M${-12 + i * 32} 44 L${-2 + i * 29} 6 h29 l${i * 0.6} 38 a16 12 0 0 1 -${31 + i * 0.1} 0Z`} fill={i % 2 ? c.paper : c.coral} />)}
      {range(4).map((i) => (
        <g key={i} transform={`translate(${26 + i * 40} 70)`}>
          <circle r="13" fill="#E3A84C" /><path d="M-9 -4 H9 M-9 4 H9 M-4 -9 V9 M4 -9 V9" stroke="#A8701F" strokeWidth="2" />
        </g>
      ))}
    </g>
    <g transform="translate(560 178)">
      <rect x="0" y="66" width="250" height="40" fill={c.wood} />
      <rect x="-8" y="58" width="266" height="12" fill={c.woodPale} />
      <path d="M16 -40 V60 M234 -40 V60" stroke={c.woodDark} strokeWidth="8" />
      <path d="M8 -44 H242 V-20 Q184 4 125 -20 Q66 4 8 -20Z" fill={c.forest} />
      <MusicNote x={100} y={24} pair fill={c.leaf} />
    </g>
  </g>
);

const Stage = ({ sheet = false }: { sheet?: boolean }) => (
  <g>
    <rect width="800" height="340" fill={c.sky} />
    <Tree x={36} y={262} r={64} /><Tree x={766} y={262} r={64} />
    <rect y="250" width="800" height="90" fill={c.grass} />
    <g>
      <path d="M116 40 V250 M684 40 V250" stroke={c.woodDark} strokeWidth="14" />
      <rect x="120" y="52" width="560" height="180" fill="#1F6B4A" />
      {range(12).map((i) => <path key={i} d={`M${142 + i * 47} 52 V232`} stroke={c.forest} strokeWidth="9" />)}
      <path d="M104 30 H696 V56 Q622 92 548 56 Q474 92 400 56 Q326 92 252 56 Q178 92 104 56Z" fill={c.forestDark} />
      <path d="M96 24 H704 V38 H96Z" fill={c.wood} />
      <rect x="96" y="226" width="608" height="20" fill={c.woodPale} />
      <rect x="104" y="246" width="592" height="44" fill={c.wood} />
      <path d="M104 268 H696" stroke={c.woodDark} strokeWidth="3" />
    </g>
    <Bunting y={8} sag={12} from={60} to={740} count={18} />
    <g transform="translate(400 226)">
      <path d="M0 0 V-86 M-24 2 L0 -18 L24 2" stroke={c.ink} strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M-46 -132 H46 L40 -80 H-40Z" fill="#35443B" />
      {sheet ? <MusicSheet x={0} y={-114} scale={0.78} /> : (
        <g transform="translate(0 -134)"><rect x="-5" y="-14" width="10" height="28" rx="2" fill={c.woodPale} stroke={c.woodDark} strokeWidth="2" /><path d="M-6 0 h12" stroke={c.silverDark} strokeWidth="3" /></g>
      )}
    </g>
    <g transform="translate(156 154)">
      <rect width="50" height="72" rx="5" fill={c.ink} /><circle cx="25" cy="48" r="17" fill="#4B564F" /><circle cx="25" cy="48" r="7" fill={c.ink} /><circle cx="25" cy="17" r="9" fill="#4B564F" />
    </g>
    {[c.coral, c.amber, '#3E79B8', c.leaf].map((fill, i) => <DanceShoes key={fill} x={450 + i * 50} y={224} fill={fill} />)}
  </g>
);

export const FestStage = () => <Stage />;
export const FestStageSheet = () => (
  <g>
    <Stage sheet />
    <MusicNote x={296} y={128} scale={0.8} fill={c.leaf} />
    <MusicNote x={470} y={112} scale={0.8} pair fill={c.amberPale} />
  </g>
);

export const FestPool = () => (
  <g>
    <rect width="800" height="340" fill={c.sky} />
    <Cloud x={300} y={50} />
    <path d="M0 110 q24 -26 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V150 H0Z" fill={c.emerald} />
    <Bunting y={22} sag={30} />
    <Parasol x={706} y={270} />
    <path d="M70 132 H730 L800 262 H0Z" fill="#5DB8A4" />
    {range(9).map((i) => <path key={i} d={`M${130 + ((i * 193) % 540)} ${152 + ((i * 29) % 92)} q14 -9 28 0 t28 0`} fill="none" stroke={c.waterPale} strokeWidth="3" strokeLinecap="round" />)}
    {[[235, 200], [400, 400], [565, 600]].map(([top = 0, bottom = 0]) => (
      <path key={top} d={`M${top} 132 L${bottom} 262`} stroke={c.coral} strokeWidth="6" strokeDasharray="13 9" strokeLinecap="round" />
    ))}
    <path d="M66 126 H734 V136 H66Z" fill={c.paper} />
    <rect y="260" width="800" height="80" fill="#E3D8BE" />
    <path d="M0 260 H800 V272 H0Z" fill={c.paper} />
    <path d="M0 304 H800 M100 272 V340 M260 272 V340 M420 272 V340 M580 272 V340 M740 272 V340" stroke="#CDBF9F" strokeWidth="2" />
    {range(4).map((i) => (
      <g key={i} transform={`translate(${116 + i * 158} 0)`}>
        <path d="M-32 238 H32 L36 282 H-36Z" fill={c.forest} /><rect x="-36" y="230" width="72" height="12" rx="3" fill={c.leaf} />
        <text x="0" y="273" textAnchor="middle" fontSize="28" fontWeight="700" fill={c.paper} fontFamily="'Zilla Slab', serif" style={{ fontVariantNumeric: 'lining-nums' }}>{i + 1}</text>
      </g>
    ))}
    <path d="M604 232 q18 6 14 28 q-3 16 7 30 l-13 -4 l-7 10 q-9 -20 -5 -36 q3 -14 -6 -24Z" fill={c.leaf} stroke={c.emerald} strokeWidth="2" />
    <path d="M600 304 q-6 9 0 13 q6 -4 0 -13Z M622 298 q-5 8 0 11 q5 -3 0 -11Z" fill={c.waterDeep} />
  </g>
);

/** Eight cubbies, counted from the bottom, so number 8 is at the top. */
function Cubbies({ open = false }: { open?: boolean }) {
  return (
    <g>
      <rect x="-10" y="-10" width="196" height="276" rx="6" fill={c.woodDark} />
      {range(8).map((i) => {
        const x = (i % 2) * 90;
        const y = (3 - Math.floor(i / 2)) * 65;
        const isOpen = open && i === 7;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect width="86" height="61" rx="3" fill={isOpen ? '#2B1B10' : c.emerald} />
            {isOpen ? (
              <>
                <path d="M86 0 L132 -12 V73 L86 61Z" fill="#3E8E62" stroke={c.forestDark} strokeWidth="2" />
                <text x="109" y="41" textAnchor="middle" fontSize="28" fontWeight="700" fill={c.paper} fontFamily="'Zilla Slab', serif">8</text>
                <path d="M10 54 Q8 30 24 28 H66 Q80 32 76 54Z" fill={c.amberPale} /><path d="M14 44 H76" stroke={c.amber} strokeWidth="4" />
                <g transform="translate(43 28) rotate(-6)"><rect x="-26" y="-18" width="52" height="28" fill={c.paper} /><MusicNote x={-12} y={2} scale={0.34} fill={c.emerald} /><MusicNote x={4} y={2} scale={0.34} pair fill={c.emerald} /><path d="M-26 -6 H26" stroke={c.leaf} strokeWidth="5" /></g>
              </>
            ) : (
              <>
                <rect x="4" y="4" width="78" height="53" rx="2" fill="none" stroke={c.leaf} strokeWidth="2" opacity="0.6" />
                <text x="43" y="41" textAnchor="middle" fontSize="30" fontWeight="700" fill={c.paper} fontFamily="'Zilla Slab', serif" style={{ fontVariantNumeric: 'lining-nums' }}>{i + 1}</text>
                <circle cx="73" cy="31" r="4" fill={c.amber} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
}

const PoolYard = () => (
  <g>
    <rect width="800" height="340" fill="#DCEBD8" />
    {range(17).map((i) => <path key={i} d={`M${i * 50} 0 h40 v262 h-40Z`} fill="#CFE0C6" />)}
    <Bunting y={6} sag={14} />
    <rect y="262" width="800" height="78" fill="#E3D8BE" />
    <path d="M0 262 H800" stroke={c.paper} strokeWidth="8" /><path d="M0 302 H800" stroke="#CDBF9F" strokeWidth="2" />
  </g>
);

export const FestLockers = () => (
  <g>
    <PoolYard />
    <Parasol x={410} y={280} />
    <g transform="translate(150 40)"><Cubbies /></g>
    <g transform="translate(600 0)">
      <path d="M-46 258 L-60 324 M46 258 L60 324 M-52 288 H52" stroke={c.woodPale} strokeWidth="9" strokeLinecap="round" />
      <path d="M-38 150 V252 M38 150 V252 M-38 176 H38" stroke={c.woodPale} strokeWidth="8" strokeLinecap="round" />
      <rect x="-56" y="248" width="112" height="13" rx="3" fill={c.wood} />
    </g>
  </g>
);

export const FestLockerOpen = () => (
  <g>
    <PoolYard />
    <Parasol x={656} y={284} />
    <g transform="translate(150 40)"><Cubbies open /></g>
  </g>
);

export const FestBooks = () => (
  <g>
    <rect width="800" height="340" fill={c.sky} />
    <Houses base={236} />
    <rect y="232" width="800" height="108" fill={c.grass} />
    <path d="M118 300 L132 90 H176 L190 300Z" fill={c.woodDark} />
    <g fill={c.emerald}>
      {[[60, 60, 74], [160, 40, 86], [270, 46, 74], [360, 24, 62], [10, 20, 60]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}
    </g>
    <g fill="#3E8E62">{[[100, 80, 30], [220, 78, 34], [300, 66, 26], [40, 96, 24]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}</g>
    <g fill={c.paper}>{[[80, 50], [180, 84], [262, 40], [330, 62], [130, 26]].map(([x, y]) => <path key={x} d={`M${x} ${y} l8 22 h-16Z`} />)}</g>
    <g transform="translate(300 0)">
      <path d="M0 252 V318 M224 252 V318" stroke={c.woodDark} strokeWidth="10" />
      <path d="M-18 226 H242 V262 Q210 276 178 262 Q145 276 112 262 Q80 276 47 262 Q14 276 -18 262Z" fill={c.forest} />
      <rect x="-24" y="218" width="272" height="12" rx="4" fill={c.woodPale} />
      <Books x={0} y={218} widths={[16, 21, 14, 18, 23]} height={56} />
      <g transform="translate(118 218)">
        <rect x="-6" y="-14" width="66" height="14" rx="2" fill={c.brick} /><rect x="0" y="-27" width="58" height="13" rx="2" fill="#3E6A85" /><rect x="-3" y="-40" width="60" height="13" rx="2" fill={c.amber} />
        <path d="M44 -40 v-14 l6 5 l6 -5 v14Z" fill={c.emerald} transform="rotate(8 50 -40)" />
      </g>
      <Books x={190} y={218} widths={[14, 18, 13]} height={50} />
    </g>
  </g>
);

const TextLines = ({ x, y, widths }: { x: number; y: number; widths: readonly number[] }) => (
  <g stroke="#A99E86" strokeWidth="6" strokeLinecap="round">{widths.map((w, i) => <path key={i} d={`M${x} ${y + i * 18} h${w}`} />)}</g>
);

export const FestPage = () => (
  <g>
    <rect width="800" height="340" fill={c.grassDark} />
    <g fill={c.grass}>{range(40).map((i) => <path key={i} d={`M${(i * 83) % 800} ${(i * 57) % 340 + 14} l5 -22 l5 22Z`} />)}</g>
    <g transform="translate(400 176) rotate(-1.5)">
      <path d="M-268 -142 Q-130 -172 0 -140 Q130 -172 268 -142 V152 Q130 126 0 158 Q-130 126 -268 152Z" fill={c.brick} />
      <path d="M-256 -146 Q-128 -174 0 -142 V146 Q-128 116 -256 140Z" fill={c.paper} />
      <path d="M256 -146 Q128 -174 0 -142 V146 Q128 116 256 140Z" fill="#F6EFDC" />
      <path d="M0 -142 V146" stroke={c.sand} strokeWidth="5" />
      <g transform="translate(-130 -46)">
        <path d="M-44 60 Q-40 4 0 -4 Q40 4 44 60Z" fill="#5A4478" /><circle cy="-14" r="20" fill="#F1C8A6" />
        <path d="M-22 -22 L4 -82 L24 -22 Q0 -14 -22 -22Z" fill="#3C2E54" /><path d="M-15 -8 Q0 44 15 -8 Q0 2 -15 -8Z" fill={c.silver} />
        <circle cx="-7" cy="-17" r="2.5" fill={c.ink} /><circle cx="7" cy="-17" r="2.5" fill={c.ink} />
        <path d="M44 34 L70 -18" stroke={c.woodDark} strokeWidth="5" strokeLinecap="round" /><path d="M70 -34 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4Z" fill={c.amber} />
      </g>
      <TextLines x={-230} y={48} widths={[196, 180, 200, 120]} />
      <TextLines x={34} y={-112} widths={[186, 198, 170, 194, 110]} />
      <g stroke={c.ink} strokeWidth="7" strokeLinecap="round"><path d="M34 12 h192 M34 40 h170" /></g>
      <path d="M30 24 q50 6 100 0 t98 1 M30 52 q46 6 90 0 t86 1" fill="none" stroke={c.emerald} strokeWidth="6" strokeLinecap="round" />
      <text x="196" y="102" fontSize="42" fill="#CDBF9F" fontFamily="'Patrick Hand', cursive" transform="rotate(-8 196 102)">4</text>
      <text x="228" y="124" textAnchor="end" fontSize="24" fontWeight="700" fill={c.ink} fontFamily="'Zilla Slab', serif">8</text>
      <path d="M150 -166 L176 -166 L180 -96 L166 -110 L152 -96Z" fill={c.emerald} />
    </g>
  </g>
);

const DancingKid = ({ x, y, top, hair, flip = false }: { x: number; y: number; top: string; hair: string; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <path d="M-5 -34 L-12 -2 M5 -34 L20 -16" stroke="#E8B98F" strokeWidth="7" strokeLinecap="round" />
    <path d="M-10 -62 L-32 -82 M10 -62 L30 -78" stroke={top} strokeWidth="7" strokeLinecap="round" />
    <path d="M-11 -66 H11 L22 -32 Q0 -24 -22 -32Z" fill={top} />
    <circle cy="-82" r="16" fill="#F1C8A6" /><path d="M-17 -80 A17 17 0 0 1 17 -80 Q4 -92 -17 -80Z" fill={hair} /><circle cx="-14" cy="-94" r="6" fill={hair} />
    <circle cx="-5" cy="-80" r="2" fill={c.ink} /><circle cx="6" cy="-80" r="2" fill={c.ink} />
  </g>
);

export const FestMeadow = () => (
  <g>
    <rect width="800" height="340" fill={c.sky} />
    <Cloud x={200} y={56} /><Cloud x={520} y={42} />
    {[40, 150, 640, 750].map((x) => <Tree key={x} x={x} y={218} r={48} />)}
    <Bunting y={14} sag={26} />
    <path d="M0 214 Q200 196 400 210 T800 206 V340 H0Z" fill={c.grass} />
    <path d="M0 290 Q240 270 460 288 T800 282 V340 H0Z" fill="#9CC87A" />
    <DancingKid x={300} y={262} top={c.coral} hair="#4A3428" /><DancingKid x={392} y={254} top={c.amber} hair="#1E1715" flip /><DancingKid x={484} y={262} top="#3E79B8" hair="#B9703A" />
    <MusicNote x={340} y={128} scale={0.7} fill={c.emerald} /><MusicNote x={428} y={140} scale={0.6} pair fill={c.emerald} />
    <path d="M400 322 q20 -14 40 -2 t38 -4 l-4 10 q-18 8 -36 0 t-34 4Z" fill={c.emerald} />
    <g fill={c.paper}>{[[120, 250], [190, 300], [330, 306], [690, 262], [730, 306], [548, 246]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" />)}</g>
  </g>
);

export const FestNotebook = () => (
  <g>
    <rect width="800" height="340" fill={c.wood} />
    {range(5).map((i) => <path key={i} d={`M0 ${i * 72 + 8} H800`} stroke={c.woodDark} strokeWidth="7" />)}
    <path d="M60 40 q80 10 160 0 M520 116 q90 12 200 0 M40 262 q70 -8 150 0" stroke="#965F33" strokeWidth="3" fill="none" />
    <g transform="translate(386 172) rotate(-2)">
      <rect x="-262" y="-146" width="524" height="296" rx="12" fill={c.forest} />
      <path d="M-248 -134 H-4 V136 H-248Z" fill={c.paper} /><path d="M4 -134 H248 V136 H4Z" fill="#F6EFDC" />
      <path d="M0 -140 V144" stroke={c.forestDark} strokeWidth="8" />
      <g stroke="#C9D8D0" strokeWidth="2">{range(7).map((i) => <path key={i} d={`M-236 ${-96 + i * 34} H-16 M16 ${-96 + i * 34} H236`} />)}</g>
      <g transform="translate(-178 -66) rotate(-10)"><path d="M-34 -34 q28 -14 34 8 q6 20 32 10 l-4 16 q-34 12 -46 -10 q-6 -10 -18 -8Z" fill={c.leaf} stroke={c.emerald} strokeWidth="2" /></g>
      <text x="-92" y="-44" fontSize="54" fill={c.forest} fontFamily="'Patrick Hand', cursive">4</text>
      <g transform="translate(-172 62) rotate(5)">
        <rect x="-52" y="-36" width="104" height="72" rx="3" fill={c.amberPale} stroke={c.amberDark} strokeWidth="2" />
        {range(4).map((i) => <path key={i} d={`M${-42 + i * 22} 14 q9 -30 18 0`} fill="none" stroke={c.brick} strokeWidth="5" strokeLinecap="round" />)}
      </g>
      <text x="-92" y="84" fontSize="54" fill={c.forest} fontFamily="'Patrick Hand', cursive">4</text>
      <g transform="translate(124 -44) rotate(4)">
        <rect x="-86" y="-66" width="172" height="112" fill="#fff" stroke={c.sand} strokeWidth="2" /><TextLines x={-70} y={-44} widths={[136, 120, 140]} /><path d="M-72 22 q36 6 72 0 t70 1" stroke={c.emerald} strokeWidth="6" fill="none" strokeLinecap="round" />
        <rect x="-22" y="-78" width="44" height="18" fill={c.leafPale} opacity="0.9" />
      </g>
      <path d="M40 96 q60 26 130 -14" fill="none" stroke={c.brick} strokeWidth="4" strokeDasharray="9 8" strokeLinecap="round" />
      <text x="188" y="104" fontSize="58" fill={c.brick} fontFamily="'Patrick Hand', cursive">?</text>
    </g>
    <g transform="translate(640 268) rotate(9)">
      <path d="M-66 -34 L56 -38 L66 -22 L58 -6 L70 12 L60 34 L-60 36 L-52 18 L-64 2Z" fill="#FBF3DF" stroke={c.sand} strokeWidth="2" />
      <TextLines x={-44} y={-14} widths={[88, 72]} /><path d="M-44 -14 h88 M-44 4 h72" stroke={c.emerald} strokeWidth="6" strokeLinecap="round" /><MusicNote x={34} y={26} scale={0.42} fill={c.emerald} />
    </g>
    <path d="M96 300 L188 246" stroke={c.amber} strokeWidth="13" strokeLinecap="round" /><path d="M186 247 L202 238" stroke={c.woodPale} strokeWidth="10" strokeLinecap="round" />
  </g>
);
