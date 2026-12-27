import { useState, type ReactNode } from 'react';
import { Icon, StepIcon } from '../art/icons';
import type { CipherRiddle, CodeRiddle, Riddle, StepId, StepsRiddle, WordRiddle } from '../data/types';
import { chimes } from '../lib/sound';
import { useGame } from '../state/GameContext';

const STEPS: readonly StepId[] = ['left', 'right', 'jump', 'clap'];

interface InputProps<R extends Riddle> {
  riddle: R;
  onAnswer: (correct: boolean) => void;
}

function CodeLock({ riddle, onAnswer }: InputProps<CodeRiddle>) {
  const { t, tr } = useGame();
  const [digits, setDigits] = useState<number[]>(() => Array.from(riddle.solution, () => 0));
  const setDigit = (index: number, value: number) =>
    setDigits((current) => current.map((digit, i) => (i === index ? (value + 10) % 10 : digit)));
  return (
    <>
      <div className="exhibits">
        <table className="exhibit plan">
          <caption>{tr(riddle.exhibit.title)}</caption>
          <tbody>
            {riddle.exhibit.rows.map((row) => (
              <tr key={row.label.de}><th scope="row">{tr(row.label)}</th><td>{tr(row.value)}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="exhibit note">
          <h3>{tr(riddle.exhibit.noteTitle)}</h3>
          <ol>{tr(riddle.exhibit.notes).map((note) => <li key={note}>{note}</li>)}</ol>
        </div>
      </div>
      <p className="riddle__prompt">{tr(riddle.prompt)}</p>
      <form
        className="riddle__form"
        onSubmit={(event) => {
          event.preventDefault();
          onAnswer(digits.join('') === riddle.solution);
        }}
      >
        <div className="lock">
          {digits.map((digit, i) => (
            <div key={i} className="lock__wheel">
              <button type="button" aria-label={t.digitUp(i + 1)} onClick={() => setDigit(i, digit + 1)}><Icon id="up" /></button>
              <input
                inputMode="numeric"
                autoComplete="off"
                aria-label={t.digit(i + 1)}
                value={digit}
                onFocus={(event) => event.target.select()}
                onChange={(event) => {
                  const typed = event.target.value.replace(/\D/g, '').slice(-1);
                  if (typed) setDigit(i, Number(typed));
                }}
                onKeyDown={(event) => {
                  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
                  event.preventDefault();
                  setDigit(i, digit + (event.key === 'ArrowUp' ? 1 : -1));
                }}
              />
              <button type="button" aria-label={t.digitDown(i + 1)} onClick={() => setDigit(i, digit - 1)}><Icon id="down" /></button>
            </div>
          ))}
        </div>
        <button type="submit" className="button button--primary">{t.check}</button>
      </form>
    </>
  );
}

/** Collects tapped items. After a wrong answer, the next tap starts afresh. */
function useTaps<T>(length: number) {
  const [taps, setTaps] = useState<readonly T[]>([]);
  const [stale, setStale] = useState(false);
  return {
    taps,
    isFull: taps.length === length,
    markWrong: () => setStale(true),
    tap: (item: T) => {
      setTaps((current) => (stale ? [item] : current.length < length ? [...current, item] : current));
      setStale(false);
    },
    undo: () => {
      setTaps((current) => current.slice(0, -1));
      setStale(false);
    },
  };
}

function AnswerControls({ canUndo, canCheck, onUndo, onCheck }: { canUndo: boolean; canCheck: boolean; onUndo: () => void; onCheck: () => void }) {
  const { t } = useGame();
  return (
    <div className="riddle__controls">
      <button type="button" className="button button--quiet" disabled={!canUndo} onClick={onUndo}><Icon id="undo" />{t.undo}</button>
      <button type="button" className="button button--primary" disabled={!canCheck} onClick={onCheck}>{t.check}</button>
    </div>
  );
}

function StepPlates({ riddle, onAnswer }: InputProps<StepsRiddle>) {
  const { state, t, tr } = useGame();
  const { solution, exhibit } = riddle;
  const { taps, isFull, tap, undo, markWrong } = useTaps<StepId>(solution.length);
  const spoken = taps.length === 0 ? t.answerEmpty : taps.map((id) => t.steps[id]).join(', ');
  return (
    <>
      <div className="exhibit sheet">
        <h3>{tr(exhibit.title)}</h3>
        <ol className="bars">
          {exhibit.bars.map((bar, i) => (
            <li key={i}>
              <span className="bars__label">{t.bar(i + 1)}</span>
              {bar.map((id, j) => <span key={j} className={`step step--${id}`}><StepIcon id={id} /><span>{t.steps[id]}</span></span>)}
            </li>
          ))}
          <li className="bars__answer">
            <span className="bars__label">{t.bar(exhibit.bars.length + 1)}</span>
            <span className="visually-hidden" aria-live="polite">{t.yourAnswer}: {spoken}</span>
            {solution.map((_, j) => {
              const id = taps[j];
              return id
                ? <span key={j} className={`step step--${id}`} aria-hidden="true"><StepIcon id={id} /><span>{t.steps[id]}</span></span>
                : <span key={j} className="step step--blank" aria-hidden="true">?</span>;
            })}
          </li>
        </ol>
        <p className="exhibit__rule">{tr(exhibit.rule)}</p>
      </div>
      <p className="riddle__prompt">{tr(riddle.prompt)}</p>
      <div className="plates">
        {STEPS.map((id) => (
          <button
            key={id}
            type="button"
            className={`plate step--${id}`}
            data-step={id}
            onClick={() => {
              if (state.sound) chimes.step(id);
              tap(id);
            }}
          >
            <StepIcon id={id} />
            <span>{t.steps[id]}</span>
          </button>
        ))}
      </div>
      <AnswerControls
        canUndo={taps.length > 0}
        canCheck={isFull}
        onUndo={undo}
        onCheck={() => {
          const correct = taps.every((id, i) => id === solution[i]);
          if (!correct) markWrong();
          onAnswer(correct);
        }}
      />
    </>
  );
}

function LetterTiles({ riddle, onAnswer, children }: InputProps<WordRiddle | CipherRiddle> & { children: ReactNode }) {
  const { t, tr } = useGame();
  const solution = tr(riddle.solution);
  const { taps, isFull, tap, undo, markWrong } = useTaps<string>(solution.length);
  return (
    <>
      {children}
      <p className="riddle__prompt">{tr(riddle.prompt)}</p>
      <p className="visually-hidden" aria-live="polite">{t.yourAnswer}: {taps.length === 0 ? t.answerEmpty : taps.join(' ')}</p>
      <div className="word" aria-hidden="true">
        {Array.from(solution, (_, i) => <span key={i} className={taps[i] ? 'word__slot word__slot--filled' : 'word__slot'}>{taps[i]}</span>)}
      </div>
      <div className="tiles">
        {Array.from(tr(riddle.tiles), (letter) => (
          <button key={letter} type="button" className="tile" data-letter={letter} onClick={() => tap(letter)}>{letter}</button>
        ))}
      </div>
      <AnswerControls
        canUndo={taps.length > 0}
        canCheck={isFull}
        onUndo={undo}
        onCheck={() => {
          const correct = taps.join('') === solution;
          if (!correct) markWrong();
          onAnswer(correct);
        }}
      />
    </>
  );
}

function BookList({ riddle }: { riddle: WordRiddle }) {
  const { tr } = useGame();
  return (
    <div className="exhibit booklist">
      <h3>{tr(riddle.exhibit.title)}</h3>
      <ul>{tr(riddle.exhibit.lines).map((line) => <li key={line}>{line}</li>)}</ul>
      <p className="exhibit__rule">{tr(riddle.exhibit.rule)}</p>
    </div>
  );
}

function NumberStone({ riddle, onOpenDecoder }: { riddle: CipherRiddle; onOpenDecoder: () => void }) {
  const { t, tr } = useGame();
  return (
    <div className="stone">
      <h3>{tr(riddle.exhibit.title)}</h3>
      <p className="stone__cipher">{tr(riddle.cipher)}</p>
      <p className="stone__rule">{tr(riddle.exhibit.rule)}</p>
      <button type="button" className="button button--quiet" onClick={onOpenDecoder}><Icon id="code" />{t.openDecoder}</button>
    </div>
  );
}

interface Props {
  riddle: Riddle;
  tries: number;
  solved: boolean;
  onAnswer: (correct: boolean) => void;
  onOpenDecoder: () => void;
}

export function RiddleWidget({ riddle, tries, solved, onAnswer, onOpenDecoder }: Props) {
  const { state, t, tr } = useGame();
  const hints = tr(riddle.hints);
  const answer = (correct: boolean) => {
    if (state.sound) (correct ? chimes.solved : chimes.retry)();
    onAnswer(correct);
  };
  return (
    <section className="riddle" aria-label={t.riddle}>
      <h2 className="riddle__title">{t.riddle}</h2>
      {!solved && riddle.type === 'code' && <CodeLock riddle={riddle} onAnswer={answer} />}
      {!solved && riddle.type === 'steps' && <StepPlates riddle={riddle} onAnswer={answer} />}
      {/* The word differs per language, so a half-typed answer cannot carry over. */}
      {!solved && (riddle.type === 'word' || riddle.type === 'cipher') && (
        <LetterTiles key={state.lang} riddle={riddle} onAnswer={answer}>
          {riddle.type === 'word' ? <BookList riddle={riddle} /> : <NumberStone riddle={riddle} onOpenDecoder={onOpenDecoder} />}
        </LetterTiles>
      )}
      <div role="status">
        {solved ? (
          <p className="riddle__feedback riddle__feedback--solved"><Icon id="check" /><span><strong>{t.solved}</strong> {tr(riddle.success)}</span></p>
        ) : tries > 0 ? (
          <p key={tries} className="riddle__feedback"><Icon id="bulb" /><span><strong>{t.hint}:</strong> {hints[Math.min(tries, hints.length) - 1]}</span></p>
        ) : null}
      </div>
    </section>
  );
}
