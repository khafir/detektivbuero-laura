import type { FC } from 'react';
import type { CharacterId, Mood, SceneId } from '../data/types';
import { c } from './palette';
import { Person } from './Person';
import { FestBooks, FestLockerOpen, FestLockers, FestMeadow, FestNotebook, FestPage, FestPool, FestSquare, FestStage, FestStageSheet } from './scenesFest';
import { ParkBench, ParkBridge, ParkCapsule, ParkIce, ParkKey, ParkMap, ParkMeadow, ParkOak, ParkPond, ParkSign, ParkStone, ParkTree } from './scenesPark';
import { BookmarkDesk, PoolLanes, PoolLockers, PoolPodium, PoolPrints, PoolShed, PoolShedDoor, PoolVitrine } from './scenesPool';
import { Courtyard, Manuscript, Nook, Photo, Reading, Shop } from './scenesShop';
import { DressingRoom, PropRoom, StageCushion, StageDust, StageShow, StageSlipper, UnderStage } from './scenesStage';

/** An x position on the ground, or x and y for a raised place. */
type Slot = number | readonly [x: number, y: number];

/** Backdrop plus the places where characters may stand, in the order of the cast. */
const SCENES: Record<SceneId, { Backdrop: FC; slots: readonly Slot[]; dance?: boolean }> = {
  'pool-vitrine': { Backdrop: PoolVitrine, slots: [352, 446, 576] },
  'pool-prints': { Backdrop: PoolPrints, slots: [166, 258] },
  'pool-lanes': { Backdrop: PoolLanes, slots: [272, 372, 528] },
  'pool-lockers': { Backdrop: PoolLockers, slots: [420, 524] },
  'pool-shed-door': { Backdrop: PoolShedDoor, slots: [174, 634] },
  'pool-shed': { Backdrop: PoolShed, slots: [232, 306, 548] },
  'pool-podium': { Backdrop: PoolPodium, slots: [210, 296, 516, 616] },
  'stage-cushion': { Backdrop: StageCushion, slots: [380, 478, 590], dance: true },
  'stage-slipper': { Backdrop: StageSlipper, slots: [380, 478, 590], dance: true },
  'stage-dust': { Backdrop: StageDust, slots: [250, 356, 506], dance: true },
  'dressing-room': { Backdrop: DressingRoom, slots: [226, 566, 356], dance: true },
  'prop-room': { Backdrop: PropRoom, slots: [238, 580], dance: true },
  'under-stage': { Backdrop: UnderStage, slots: [214, 298, 544], dance: true },
  'stage-show': { Backdrop: StageShow, slots: [190, 330, 440, 584], dance: true },
  shop: { Backdrop: Shop, slots: [272, 372, 510] },
  bookmark: { Backdrop: BookmarkDesk, slots: [] },
  photo: { Backdrop: Photo, slots: [] },
  nook: { Backdrop: Nook, slots: [476, 566] },
  courtyard: { Backdrop: Courtyard, slots: [206, 590] },
  manuscript: { Backdrop: Manuscript, slots: [] },
  reading: { Backdrop: Reading, slots: [238, 350, 474, 592] },
  'fest-square': { Backdrop: FestSquare, slots: [350, 480] },
  'fest-stage': { Backdrop: FestStage, slots: [270, 560] },
  'fest-stage-sheet': { Backdrop: FestStageSheet, slots: [270, 530, 626] },
  'fest-pool': { Backdrop: FestPool, slots: [510, 352] },
  'fest-lockers': { Backdrop: FestLockers, slots: [430, [600, 250]] },
  'fest-locker-open': { Backdrop: FestLockerOpen, slots: [440, 566] },
  'fest-books': { Backdrop: FestBooks, slots: [250, 596] },
  'fest-page': { Backdrop: FestPage, slots: [] },
  'fest-meadow': { Backdrop: FestMeadow, slots: [200, 590] },
  'fest-notebook': { Backdrop: FestNotebook, slots: [] },
  'park-bench': { Backdrop: ParkBench, slots: [220, 312, 632] },
  'park-key': { Backdrop: ParkKey, slots: [] },
  'park-map': { Backdrop: ParkMap, slots: [] },
  'park-pond': { Backdrop: ParkPond, slots: [240, 520] },
  'park-sign': { Backdrop: ParkSign, slots: [] },
  'park-bridge': { Backdrop: ParkBridge, slots: [[324, 222], [446, 220]] },
  'park-meadow': { Backdrop: ParkMeadow, slots: [224, 316, 536] },
  'park-stone': { Backdrop: ParkStone, slots: [256, 560] },
  'park-tree': { Backdrop: ParkTree, slots: [240, 340] },
  'park-oak': { Backdrop: ParkOak, slots: [200, 282, 600] },
  'park-capsule': { Backdrop: ParkCapsule, slots: [] },
  'park-ice': { Backdrop: ParkIce, slots: [214, 302, 626] },
};

const CONFETTI = [c.leaf, c.amber, c.coral, c.paper, c.water];

function MoodLayer({ mood }: { mood: Mood }) {
  switch (mood) {
    case 'mystery':
      return <rect width="800" height="340" fill="#17323A" opacity="0.26" />;
    case 'warm':
      return <rect width="800" height="340" fill={c.amber} opacity="0.1" />;
    case 'party':
      return (
        <g>
          {Array.from({ length: 46 }, (_, i) => {
            const x = (i * 173) % 800;
            const y = (i * 67) % 236;
            return <rect key={i} x={x} y={y} width="10" height="6" rx="1.5" fill={CONFETTI[i % CONFETTI.length]} transform={`rotate(${(i * 47) % 180} ${x} ${y})`} />;
          })}
        </g>
      );
    default:
      return null;
  }
}

interface Props {
  scene: SceneId;
  mood?: Mood;
  cast?: readonly CharacterId[];
  label: string;
}

export function SceneArt({ scene, mood = 'clear', cast = [], label }: Props) {
  const { Backdrop, slots, dance } = SCENES[scene];
  return (
    <svg className="scene-art" viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice" role="img" aria-label={label}>
      <Backdrop />
      <MoodLayer mood={mood} />
      {cast.map((id, i) => {
        const slot = slots[i];
        if (slot === undefined) return null;
        const [x, y] = typeof slot === 'number' ? [slot, undefined] : slot;
        return <Person key={id} id={id} x={x} y={y} dance={dance} cheer={mood === 'party'} />;
      })}
    </svg>
  );
}
