import { useEffect, useRef, useState } from 'react';
import { CaseSolvedStampSvg, CelebrationBurst } from '../art/Celebration';
import { ClueIcon, Icon } from '../art/icons';
import { SceneArt } from '../art/SceneArt';
import type { DetectiveCase } from '../data/types';
import type { CipherMode } from '../lib/cipher';
import { chimes } from '../lib/sound';
import { findNode, type Run } from '../state/engine';
import { useGame } from '../state/GameContext';
import { BonusCode } from './BonusCode';
import { ChoiceList } from './ChoiceList';
import { Dialog } from './Dialog';
import { EndingSummary } from './EndingSummary';
import { NotebookPages } from './Notebook';
import { RiddleWidget } from './RiddleWidget';
import { SecretDecoderTool } from './SecretDecoderTool';

/** Long enough to swallow the second tap of a double tap, too short to notice. */
const PAGE_TURN_MS = 300;

/** True for a moment after `page` changes, while taps meant for the old page may still arrive. */
function useIsTurning(page: string): boolean {
  const [settled, setSettled] = useState('');
  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(page), PAGE_TURN_MS);
    return () => window.clearTimeout(timer);
  }, [page]);
  return settled !== page;
}

interface StoryPageProps {
  c: DetectiveCase;
  run: Run;
  onOpenDecoder: (mode: CipherMode) => void;
}

function StoryPage({ c, run, onOpenDecoder }: StoryPageProps) {
  const { state, dispatch, t, tr } = useGame();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const node = findNode(c, run.node);
  const riddleRun = run.riddles[run.node] ?? { tries: 0, solved: false };
  const isTurning = useIsTurning(`${run.node} ${riddleRun.solved}`);

  useEffect(() => {
    window.scrollTo(0, 0);
    headingRef.current?.focus({ preventScroll: true });
  }, [run.node, c.id]);

  useEffect(() => {
    if (state.sound && run.freshClue) chimes.clue();
    // Only a page turn may ring the chime, not switching the sound on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run.node]);

  if (!node) return null;
  const freshClue = c.clues.find((clue) => clue.id === run.freshClue);
  const choose = (choiceId: string) => dispatch({ type: 'choose', caseId: c.id, from: node.id, choiceId });

  return (
    <article className={isTurning ? 'story story--turning' : 'story'} key={node.id} data-testid="story" data-node={node.id}>
      <div className="story__art">
        <SceneArt scene={node.scene} mood={node.mood} cast={node.cast} label={t.illustration(tr(node.title))} />
        {node.kind === 'ending' && (
          <>
            {node.rank === 'master' ? (
              <p className="solved-seal" data-testid="solved-seal">
                <span className="visually-hidden">{t.caseClosed}</span>
                <CaseSolvedStampSvg label={t.caseClosed} agency={t.appName} place={t.idCity} />
              </p>
            ) : (
              <p className="stamp stamp--ending">{t.endingStamp}</p>
            )}
            <CelebrationBurst intensity={node.rank === 'master' ? 'festive' : 'gentle'} />
          </>
        )}
      </div>
      <div className="story__body">
        {node.kind === 'ending' && <p className="story__kind">{node.rank === 'master' ? t.masterEnding : t.alternateEnding}</p>}
        <h1 ref={headingRef} tabIndex={-1}>{tr(node.title)}</h1>
        <div className="prose">{tr(node.text).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        {node.funFact && (
          <aside className="fun-fact" aria-label={t.funFact}>
            <Icon id="bulb" />
            <p><strong>{t.funFact}</strong> {tr(node.funFact)}</p>
          </aside>
        )}

        <div role="status">
          {freshClue && (
            <div className="found" data-testid="clue-banner">
              <ClueIcon id={freshClue.icon} />
              <p><span>{t.newClue}</span> <strong>{tr(freshClue.title)}</strong></p>
            </div>
          )}
        </div>

        {node.kind === 'scene' && (
          <section aria-labelledby="choices-title">
            <h2 id="choices-title" className="story__question">{t.whatNow}</h2>
            <ChoiceList choices={node.choices} run={run} onChoose={(choice) => choose(choice.id)} />
          </section>
        )}
        {node.kind === 'riddle' && (
          <>
            <RiddleWidget
              riddle={node.riddle}
              tries={riddleRun.tries}
              solved={riddleRun.solved}
              onAnswer={(correct) => dispatch({ type: 'answerRiddle', caseId: c.id, nodeId: node.id, correct })}
              onOpenDecoder={() => onOpenDecoder('numbers')}
            />
            {riddleRun.solved ? (
              <button
                type="button"
                className="button button--primary button--wide"
                autoFocus
                onClick={() => dispatch({ type: 'continueRiddle', caseId: c.id, nodeId: node.id })}
              >
                <span>{tr(node.onSolved.label)}</span>
                <Icon id="next" />
              </button>
            ) : (
              <section aria-labelledby="leave-title">
                <h2 id="leave-title" className="story__question story__question--small">{t.leaveRiddle}</h2>
                <ChoiceList choices={node.choices} run={run} onChoose={(choice) => choose(choice.id)} />
              </section>
            )}
          </>
        )}
        {node.kind === 'ending' && node.bonusCode && <BonusCode code={node.bonusCode} onOpenDecoder={() => onOpenDecoder('plus1')} />}
        {node.kind === 'ending' && <EndingSummary c={c} run={run} node={node} />}
      </div>
    </article>
  );
}

export function StoryReader({ c }: { c: DetectiveCase }) {
  const { state, dispatch, t, tr } = useGame();
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [decoderMode, setDecoderMode] = useState<CipherMode | null>(null);
  const run = state.runs[c.id];

  // Covers a direct link to a case that has not been started yet.
  useEffect(() => {
    if (!run) dispatch({ type: 'startCase', caseId: c.id });
  }, [run, c.id, dispatch]);

  if (!run) return <main id="main" className="reader" />;

  const closeNotebook = () => setNotebookOpen(false);
  const openDecoderFromNotebook = () => {
    closeNotebook();
    setDecoderMode('numbers');
  };
  return (
    <main id="main" className="reader" tabIndex={-1}>
      <div className="toolbar">
        <a className="toolbar__home" href="#/"><Icon id="back" /><span>{t.home}</span></a>
        <p className="toolbar__case">{t.caseNumber(c.number)}: {tr(c.title)}</p>
        <button
          type="button"
          className="toolbar__notebook"
          onClick={() => {
            setNotebookOpen(true);
            dispatch({ type: 'readNotebook', caseId: c.id });
          }}
        >
          <Icon id="notebook" />
          <span>{t.notebookShort}</span>
          {run.unread > 0 && (
            <>
              <span className="toolbar__count" data-testid="unread">{run.unread}</span>
              <span className="visually-hidden">{t.newClues(run.unread)}</span>
            </>
          )}
        </button>
      </div>
      <div className="reader__columns">
        <StoryPage c={c} run={run} onOpenDecoder={setDecoderMode} />
        {/* Focusable so that a long notebook can be scrolled with the keyboard. */}
        <aside className="notebook" aria-labelledby="notebook-title" tabIndex={0}>
          <h2 id="notebook-title">{t.notebook}</h2>
          <NotebookPages c={c} run={run} onOpenDecoder={openDecoderFromNotebook} />
        </aside>
      </div>
      <Dialog open={notebookOpen} onClose={closeNotebook} title={t.notebook} variant="drawer">
        <NotebookPages c={c} run={run} onOpenDecoder={openDecoderFromNotebook} />
      </Dialog>
      {/* After the notebook drawer, so that the drawer has given its focus back before this opens. */}
      {decoderMode && <SecretDecoderTool lang={state.lang} initialMode={decoderMode} onClose={() => setDecoderMode(null)} />}
    </main>
  );
}
