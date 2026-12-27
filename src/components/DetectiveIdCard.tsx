import { useCallback, useEffect, useId, useRef, type CSSProperties, type RefObject } from 'react';
import { Icon } from '../art/icons';
import type { Lang } from '../data/types';
import { detectiveCardText } from '../i18n/detectiveCard';
import { assignSealSlots } from '../lib/seals';
import { useDialog } from '../lib/useDialog';

export interface DetectiveIdCardProps {
  lang: Lang;
  rankTitle: string;
  solvedCaseIds: readonly string[];
  totalCases: number;
  cluesFound: number;
  totalClues: number;
  endingsUnlocked: number;
  totalEndings: number;
  /** When set, the card opens as a modal dialog with a close button. Otherwise it renders inline. */
  onClose?: () => void;
}

// LAURA in the A = 1 code, so she can check her own card with the Secret Code Decoder.
const SECRET_NUMBER = '12-1-21-18-1';

function share(value: number, total: number): number {
  return total > 0 ? Math.min(1, Math.max(0, value / total)) : 0;
}

/**
 * Prints only the card. Marks the card's ancestors so the print styles can hide
 * everything beside them, which avoids blank pages from the rest of the app.
 */
function usePrintCard(ref: RefObject<HTMLElement | null>): () => void {
  const cleanup = useRef<(() => void) | null>(null);
  useEffect(() => () => cleanup.current?.(), []);

  return useCallback(() => {
    const sheet = ref.current;
    if (!sheet) return;
    cleanup.current?.();

    const marked: HTMLElement[] = [];
    for (let el = sheet.parentElement; el; el = el.parentElement) {
      el.setAttribute('data-dic-print-path', '');
      marked.push(el);
    }
    const unmark = () => {
      marked.forEach((el) => el.removeAttribute('data-dic-print-path'));
      window.removeEventListener('afterprint', unmark);
      cleanup.current = null;
    };
    cleanup.current = unmark;
    window.addEventListener('afterprint', unmark);
    window.print();
  }, [ref]);
}

function useSvgId(): string {
  return useId().replace(/\W/g, '');
}

function starPoints(cx: number, cy: number, outer: number, inner = outer * 0.45): string {
  return Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(' ');
}

function Emblem() {
  const id = useSvgId();
  return (
    <svg className="dic-emblem" viewBox="0 0 130 130" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.45" stopColor="#dcb253" />
          <stop offset="1" stopColor="#8a621f" />
        </linearGradient>
        <radialGradient id={`${id}-lens`} cx="0.35" cy="0.28" r="0.9">
          <stop offset="0" stopColor="#3fc394" />
          <stop offset="0.55" stopColor="#14704f" />
          <stop offset="1" stopColor="#08311f" />
        </radialGradient>
      </defs>
      <g transform="rotate(-45 86 86)">
        <rect x="80" y="78" width="12" height="16" fill="#8a621f" />
        <rect x="76" y="90" width="20" height="44" rx="10" transform="translate(0 -4)" fill={`url(#${id}-gold)`} stroke="#6d4c14" strokeWidth="1.5" />
        <path d="M81 98h10M81 105h10M81 112h10" stroke="#8a621f" strokeWidth="2" strokeLinecap="round" />
      </g>
      <circle cx="54" cy="54" r="46" fill={`url(#${id}-gold)`} stroke="#6d4c14" strokeWidth="1.5" />
      <circle cx="54" cy="54" r="38" fill={`url(#${id}-lens)`} stroke="#6d4c14" strokeWidth="1.5" />
      <path d="M36 45c0-15 5-23 11-23 3 0 4 2 7 2s4-2 7-2c6 0 11 8 11 23z" fill="#fbf0d2" />
      <path d="M35.5 38h37l.8 7h-38.6z" fill="#dcb253" />
      <path d="M25 46c8-5 50-5 58 0 2 1.5 0 5-3 5H28c-3 0-5-3.5-3-5z" fill="#fff8e6" />
      <circle cx="44.5" cy="61" r="3.6" fill="#fff8e6" />
      <circle cx="63.5" cy="61" r="3.6" fill="#fff8e6" />
      <path d="M43 71c6 7 16 7 22 0" fill="none" stroke="#fff8e6" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M24 42c4-11 11-18 20-21" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function RankMedal({ lit }: { lit: number }) {
  const id = useSvgId();
  const stars: readonly (readonly [number, number])[] = [
    [26, 47],
    [40, 32],
    [60, 26],
    [80, 32],
    [94, 47],
  ];
  return (
    <svg className="dic-medal" viewBox="0 0 120 128" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#dcb253" />
          <stop offset="1" stopColor="#8a621f" />
        </linearGradient>
        <linearGradient id={`${id}-green`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e8a62" />
          <stop offset="1" stopColor="#0a3a28" />
        </linearGradient>
      </defs>
      <path d="M60 3 113 18v45c0 32-22 51-53 62C29 114 7 95 7 63V18z" fill={`url(#${id}-gold)`} stroke="#6d4c14" strokeWidth="1.5" />
      <path d="M60 12 105 25v38c0 27-18 43-45 53C33 106 15 90 15 63V25z" fill={`url(#${id}-green)`} stroke="#6d4c14" strokeWidth="1" />
      {stars.map(([cx, cy], index) => (
        <polygon
          key={cx}
          points={starPoints(cx, cy, 8.5)}
          fill={index < lit ? '#ffe28a' : 'rgba(4, 28, 19, 0.45)'}
          stroke={index < lit ? '#8a621f' : '#6fae92'}
          strokeWidth="1"
          strokeLinejoin="round"
        />
      ))}
      <circle cx="56" cy="69" r="17" fill="rgba(255, 255, 255, 0.14)" stroke={`url(#${id}-gold)`} strokeWidth="6" />
      <path d="M69 82 81 94" stroke={`url(#${id}-gold)`} strokeWidth="9" strokeLinecap="round" />
      <path d="M47 65c2-4 5-6 9-6" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function sealOutline(): string {
  const points = 72;
  const coords = Array.from({ length: points }, (_, i) => {
    const angle = (i / points) * Math.PI * 2;
    const radius = 45 + 2.6 * Math.sin(angle * 9) + 1.8 * Math.sin(angle * 4 + 1);
    return `${(50 + radius * Math.cos(angle)).toFixed(1)} ${(50 + radius * Math.sin(angle)).toFixed(1)}`;
  });
  return `M${coords.join('L')}Z`;
}

const SEAL_OUTLINE = sealOutline();

function WaxSeal({ caseNumber }: { caseNumber: number }) {
  const id = useSvgId();
  const isGold = caseNumber % 2 === 0;
  const [light, mid, dark] = isGold ? ['#ffe9a3', '#d9a93f', '#8a5f17'] : ['#4fd3a2', '#128059', '#064029'];
  const embossed = isGold ? '#5f3f0a' : '#eafff5';
  return (
    <svg
      className="dic-seal"
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      style={{ '--dic-tilt': `${((caseNumber * 7) % 5) * 5 - 10}deg` } as CSSProperties}
    >
      <defs>
        <radialGradient id={`${id}-wax`} cx="0.35" cy="0.28" r="0.85">
          <stop offset="0" stopColor={light} />
          <stop offset="0.45" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <path d={SEAL_OUTLINE} transform="translate(1.5 3)" fill="#3a2a08" opacity="0.28" />
      <path d={SEAL_OUTLINE} fill={`url(#${id}-wax)`} />
      <circle cx="50" cy="50" r="33" fill={mid} stroke={dark} strokeWidth="2.5" />
      <circle cx="50" cy="51.5" r="33" fill="none" stroke={light} strokeOpacity="0.7" strokeWidth="1.2" />
      <polygon points={starPoints(50, 31, 7)} fill={embossed} />
      <text x="50" y="68" textAnchor="middle" fontSize="33" fontWeight="800" fill={embossed}>
        {caseNumber}
      </text>
      <path d="M17 38c4-11 11-18 21-22" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function ToyRex() {
  return (
    <svg className="dic-rex" viewBox="0 0 64 48" aria-hidden="true" focusable="false">
      <path
        d="M2 21c8 9 15 9 23 3 5-4 8-6 8-12 0-6 4-10 11-10h9c6 0 9 3 9 8v4c0 2-1 3-3 3H48v3h8c1 2 0 4-3 4h-6v4h5v4h-3v-2h-3c0 5-2 8-5 10v5h4v3h-9v-9h-7l-3 6h4v3h-10l4-12C15 36 6 31 2 21z"
        fill="#14704f"
      />
      <circle cx="49" cy="8.5" r="2" fill="#fff8e6" />
    </svg>
  );
}

interface StatProps {
  label: string;
  value: number;
  total: number;
  of: string;
}

function Stat({ label, value, total, of }: StatProps) {
  return (
    <div className="dic-stat">
      <dt>{label}</dt>
      <dd>
        <b>{value}</b> {of} {total}
        <span className="dic-bar" aria-hidden="true">
          <span style={{ width: `${share(value, total) * 100}%` }} />
        </span>
      </dd>
    </div>
  );
}

export function DetectiveIdCard({
  lang,
  rankTitle,
  solvedCaseIds,
  totalCases,
  cluesFound,
  totalClues,
  endingsUnlocked,
  totalEndings,
  onClose,
}: DetectiveIdCardProps) {
  const t = detectiveCardText[lang];
  const id = useId();
  const patternId = useSvgId();
  const panelRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const printCard = usePrintCard(sheetRef);
  useDialog(panelRef, onClose);

  const slots = assignSealSlots(solvedCaseIds, totalCases);
  const solvedCount = slots.filter(Boolean).length;
  const allSolved = slots.length > 0 && solvedCount === slots.length;
  const litStars = solvedCount === 0 ? 0 : Math.max(1, Math.floor(share(solvedCount, slots.length) * 5));

  return (
    <div className={onClose ? 'dic-root dic-overlay' : 'dic-root'}>
      <section
        ref={panelRef}
        className="dic-panel"
        role={onClose ? 'dialog' : undefined}
        aria-modal={onClose ? true : undefined}
        aria-labelledby={`${id}-title`}
        tabIndex={-1}
        lang={lang}
      >
        {onClose && <button type="button" className="dic-close" aria-label={t.close} onClick={onClose}><Icon id="close" /></button>}
        <div ref={sheetRef} className="dic-sheet" data-dic-sheet="">
          <p className="dic-cut" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M8.5 7.7 21 17M8.5 16.3 21 7" />
            </svg>
            {t.cut}
          </p>
          <article className="dic-card">
            <svg className="dic-guilloche" aria-hidden="true" focusable="false">
              <defs>
                <pattern id={`${patternId}-waves`} width="48" height="24" patternUnits="userSpaceOnUse">
                  <path
                    d="M0 12c12-14 36 14 48 0M0 12c12 14 36-14 48 0M0 0c12-14 36 14 48 0M0 0c12 14 36-14 48 0M0 24c12-14 36 14 48 0M0 24c12 14 36-14 48 0"
                    fill="none"
                    stroke="#e8c877"
                    strokeWidth="0.7"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#${patternId}-waves)`} />
            </svg>

            <header className="dic-header">
              <Emblem />
              <div className="dic-titles">
                <p className="dic-document">{t.document}</p>
                <h2 id={`${id}-title`}>
                  <span className="dic-agency">{t.agency}</span>{' '}
                  <span className="dic-role">— {t.role}</span>
                </h2>
              </div>
            </header>

            <div className="dic-body">
              <dl className="dic-fields">
                <div>
                  <dt>{t.name}</dt>
                  <dd className="dic-signature">Laura</dd>
                </div>
                <div>
                  <dt>{t.number}</dt>
                  <dd className="dic-number">{SECRET_NUMBER}</dd>
                </div>
                <div className="dic-field-wide">
                  <dt>{t.skills}</dt>
                  <dd>{t.skillList}</dd>
                </div>
                <div className="dic-field-wide">
                  <dt>{t.partner}</dt>
                  <dd className="dic-partner">
                    {t.partnerName}
                    <ToyRex />
                  </dd>
                </div>
              </dl>
              <div className="dic-rank">
                <RankMedal lit={litStars} />
                <p className="dic-rank-label">{t.rank}</p>
                <p className="dic-rank-title">{rankTitle}</p>
                <span className="visually-hidden">{t.stars(litStars)}</span>
              </div>
            </div>

            <dl className="dic-stats">
              <Stat label={t.cases} value={solvedCount} total={slots.length} of={t.of} />
              <Stat label={t.clues} value={cluesFound} total={totalClues} of={t.of} />
              <Stat label={t.endings} value={endingsUnlocked} total={totalEndings} of={t.of} />
            </dl>

            <section className="dic-seals" aria-labelledby={`${id}-seals`}>
              <h3 id={`${id}-seals`}>{allSolved ? t.allSolved : t.seals}</h3>
              <ol>
                {slots.map((solved, index) => (
                  <li key={index} className={solved ? 'dic-slot dic-slot-solved' : 'dic-slot'}>
                    {solved ? <WaxSeal caseNumber={index + 1} /> : <span className="dic-slot-empty" aria-hidden="true">?</span>}
                    <span>
                      {t.caseLabel} {index + 1}
                      <span className="visually-hidden">: {solved ? t.solved : t.open}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <p className="dic-motto">{t.motto}</p>
          </article>
        </div>

        <div className="dic-toolbar">
          <button type="button" className="dic-button" onClick={printCard}>
            <Icon id="print" />
            {t.print}
          </button>
          <p>{t.printHint}</p>
        </div>
      </section>
    </div>
  );
}


