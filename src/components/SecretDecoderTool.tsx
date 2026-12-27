import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Icon } from '../art/icons';
import type { Lang } from '../data/types';
import { decoderText } from '../i18n/decoder';
import { ALPHABET, codeFor, convert, shiftOf, tilesToText, translate, type CipherDirection, type CipherMode } from '../lib/cipher';
import { copyText } from '../lib/clipboard';
import { useDialog } from '../lib/useDialog';

export interface SecretDecoderToolProps {
  lang: Lang;
  initialMode?: CipherMode;
  initialDirection?: CipherDirection;
  /** When set, the tool opens as a modal dialog with a close button. Otherwise it renders inline. */
  onClose?: () => void;
}

const STEP = 360 / 26;
const MAX_INPUT = 160;
const CIPHER_MODES: CipherMode[] = ['numbers', 'plus1', 'minus1'];
const DIRECTIONS: CipherDirection[] = ['decode', 'encode'];

interface WheelProps {
  mode: CipherMode;
  direction: CipherDirection;
  plain: string;
}

function CipherWheel({ mode, direction, plain }: WheelProps) {
  const id = useId().replace(/\W/g, '');
  const target = -ALPHABET.indexOf(plain) * STEP;
  const [turn, setTurn] = useState({ target, angle: target });
  if (turn.target !== target) {
    // Take the short way round, so Z to A is one click and not a full spin.
    const delta = ((((target - turn.angle) % 360) + 540) % 360) - 180;
    setTurn({ target, angle: turn.angle + delta });
  }

  const code = codeFor(plain, mode);
  const [from, to] = direction === 'decode' ? [code, plain] : [plain, code];

  return (
    <svg className="sdt-wheel" viewBox="0 0 320 334" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0b8" />
          <stop offset="0.45" stopColor="#d9ae4b" />
          <stop offset="1" stopColor="#8d6420" />
        </linearGradient>
        <radialGradient id={`${id}-green`} cx="0.4" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#1f8a62" />
          <stop offset="1" stopColor="#0b3d2b" />
        </radialGradient>
        <radialGradient id={`${id}-paper`} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#ecd9ae" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="176" r="156" fill="#06251a" opacity="0.25" />
      <circle cx="160" cy="172" r="156" fill={`url(#${id}-gold)`} />
      <circle cx="160" cy="172" r="148" fill={`url(#${id}-green)`} />
      <g className="sdt-spin" style={{ transform: `rotate(${turn.angle}deg)` }}>
        {Array.from(ALPHABET).map((letter, index) => (
          <g key={letter} transform={`rotate(${index * STEP} 160 172)`}>
            <line x1="160" y1="24" x2="160" y2="31" stroke="#e8c877" strokeWidth="1.5" />
            <text x="160" y="51" className="sdt-wheel-letter">
              {letter}
            </text>
          </g>
        ))}
        <circle cx="160" cy="172" r="110" fill={`url(#${id}-gold)`} />
        <circle cx="160" cy="172" r="105" fill={`url(#${id}-paper)`} />
        <g className="sdt-spin" style={{ transform: `rotate(${-shiftOf(mode) * STEP}deg)` }}>
          {Array.from(ALPHABET).map((letter, index) => (
            <text
              key={letter}
              x="160"
              y="86"
              className="sdt-wheel-code"
              transform={`rotate(${index * STEP} 160 172)`}
            >
              {mode === 'numbers' ? index + 1 : letter}
            </text>
          ))}
        </g>
      </g>
      <circle cx="160" cy="172" r="67" fill={`url(#${id}-gold)`} />
      <circle cx="160" cy="172" r="62" fill={`url(#${id}-green)`} />
      <text x="160" y="185" className="sdt-wheel-center">
        {`${from} → ${to}`}
      </text>
      <path
        d="M143 24h34l-5.5 64a5 5 0 0 1-5 4.6h-13a5 5 0 0 1-5-4.6z"
        fill="none"
        stroke="#fff0b8"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M148 2 h24 l-12 20 z" fill="#e2574c" stroke="#8f2b23" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function SecretDecoderTool({
  lang,
  initialMode = 'numbers',
  initialDirection = 'decode',
  onClose,
}: SecretDecoderToolProps) {
  const t = decoderText[lang];
  const id = useId();
  const panelRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<CipherMode>(initialMode);
  const [direction, setDirection] = useState<CipherDirection>(initialDirection);
  const [input, setInput] = useState('');
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>('idle');
  useDialog(panelRef, onClose);

  useEffect(() => {
    if (copyState === 'idle') return;
    const timer = window.setTimeout(() => setCopyState('idle'), 2500);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const tiles = useMemo(() => convert(input, mode, direction), [input, mode, direction]);
  const output = tilesToText(tiles, mode, direction);
  const hasError = tiles.some((tile) => tile.kind === 'error');
  const lastLetter = tiles.filter((tile) => tile.kind === 'letter').at(-1);
  const activePlain = lastLetter ? (direction === 'decode' ? lastLetter.result : lastLetter.source) : 'A';
  const plainMessage = direction === 'decode' ? output : input.trim().toUpperCase();
  const find = Object.entries(t.finds).find(([word]) => word === plainMessage)?.[1];
  const typesNumbers = mode === 'numbers' && direction === 'decode';
  const family = mode === 'numbers' ? 'numbers' : 'letters';
  const examples = t.examples[mode][direction];

  const updateInput = (next: string) => {
    setInput(next.slice(0, MAX_INPUT));
    setCopyState('idle');
  };

  const changeDirection = (next: CipherDirection) => {
    // Flip the message over, so a freshly written code can be checked right away.
    updateInput(hasError ? '' : output);
    setDirection(next);
  };

  const changeMode = (next: CipherMode) => {
    // A code made of letters may be +1 or -1, so keep it while she tries both.
    const keepsInput = direction === 'encode' || (mode !== 'numbers' && next !== 'numbers');
    if (!keepsInput) updateInput('');
    setMode(next);
  };

  const press = (symbol: string) => {
    const needsDash = typesNumbers && /\d\s*$/.test(input);
    updateInput(input + (needsDash ? '-' : '') + symbol);
  };

  const pressSpace = () => {
    if (!input || /[\s/]$/.test(input)) return;
    updateInput(input.replace(/-$/, '') + (typesNumbers ? ' / ' : ' '));
  };

  const pressBackspace = () => {
    updateInput(typesNumbers ? input.replace(/(\s*\/\s*|-?\s*\d+-?|.)$/u, '') : input.slice(0, -1));
  };

  const copy = async () => {
    setCopyState((await copyText(output)) ? 'copied' : 'failed');
  };

  let message = '';
  if (copyState === 'failed') message = t.copyFailed;
  else if (hasError) message = typesNumbers ? t.errorNumbers : t.errorDigits;
  else if (find) message = find;

  const panel = (
    <section
      ref={panelRef}
      className="sdt-panel"
      role={onClose ? 'dialog' : undefined}
      aria-modal={onClose ? true : undefined}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
      lang={lang}
    >
      <header className="sdt-header">
        <div>
          <h2 id={`${id}-title`}>{t.title}</h2>
          <p>{t.subtitle}</p>
        </div>
        {onClose && (
          <button type="button" className="sdt-icon-button" onClick={onClose} aria-label={t.close}>
            <Icon id="close" />
          </button>
        )}
      </header>

      <div className="sdt-top">
        <CipherWheel mode={mode} direction={direction} plain={activePlain} />

        <div className="sdt-controls">
          <fieldset className="sdt-choice">
            <legend>{t.directionLegend}</legend>
            <div className="sdt-options">
              {DIRECTIONS.map((value) => (
                <label key={value} className="sdt-option">
                  <input
                    type="radio"
                    name={`${id}-direction`}
                    value={value}
                    checked={direction === value}
                    onChange={() => changeDirection(value)}
                  />
                  <span>
                    <strong>{t.direction[value]}</strong>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="sdt-choice">
            <legend>{t.modeLegend}</legend>
            <div className="sdt-options">
              {CIPHER_MODES.map((value) => (
                <label key={value} className="sdt-option">
                  <input
                    type="radio"
                    name={`${id}-mode`}
                    value={value}
                    checked={mode === value}
                    onChange={() => changeMode(value)}
                  />
                  <span>
                    <strong>{t.mode[value]}</strong>
                    <small>{t.modeExample[value]}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="sdt-examples">
            <span>{t.tryIt}</span>
            {examples.map((example) => (
              <button key={example} type="button" onClick={() => updateInput(example)}>
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sdt-paper">
        <label className="sdt-field-label" htmlFor={`${id}-input`}>
          {t.inputLabel[family][direction]}
        </label>
        <input
          id={`${id}-input`}
          className="sdt-input"
          type="text"
          value={input}
          maxLength={MAX_INPUT}
          placeholder={t.placeholder[family][direction]}
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          onChange={(event) => updateInput(event.target.value)}
        />

        <div className="sdt-output-head">
          <span className="sdt-field-label">{t.outputLabel[direction]}</span>
          <button type="button" className="sdt-copy" onClick={copy} disabled={!output || hasError}>
            <Icon id={copyState === 'copied' ? 'check' : 'copy'} />
            {copyState === 'copied' ? t.copied : t.copy}
          </button>
        </div>
        <div className="sdt-tiles" aria-hidden="true">
          {tiles.length === 0 && <span className="sdt-empty">{t.emptyOutput}</span>}
          {tiles.map((tile, index) =>
            tile.kind === 'space' ? (
              <span key={index} className="sdt-gap" />
            ) : (
              <span key={index} className={`sdt-tile sdt-tile-${tile.kind}`}>
                <b>{tile.result}</b>
                <small>{tile.source}</small>
              </span>
            ),
          )}
        </div>
        <p className="visually-hidden" role="status">
          {output && `${t.outputLabel[direction]}: ${output}`}
        </p>
        <p className={`sdt-message${hasError ? ' sdt-message-error' : ''}`} aria-live="polite">
          {message}
        </p>
      </div>

      <div className="sdt-keypad" role="group" aria-label={t.keypad}>
        {Array.from(ALPHABET).map((letter, index) => {
          const symbol = typesNumbers ? String(index + 1) : letter;
          const result = translate(symbol, mode, direction);
          return (
            <button
              key={letter}
              type="button"
              className="sdt-key"
              onClick={() => press(symbol)}
            >
              <b>{symbol}</b>
              <span className="visually-hidden"> {t.becomes} </span>
              <small>{result}</small>
            </button>
          );
        })}
      </div>

      <div className="sdt-actions">
        <button type="button" className="sdt-action sdt-action-wide" onClick={pressSpace}>
          <Icon id="space" />
          {t.space}
        </button>
        <button type="button" className="sdt-action" onClick={pressBackspace}>
          <Icon id="backspace" />
          {t.backspace}
        </button>
        <button type="button" className="sdt-action" onClick={() => updateInput('')}>
          <Icon id="bin" />
          {t.clear}
        </button>
      </div>
    </section>
  );

  return (
    <div className={onClose ? 'sdt-root sdt-overlay' : 'sdt-root'}>
      {panel}
    </div>
  );
}
