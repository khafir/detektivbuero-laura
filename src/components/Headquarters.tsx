import { useState } from 'react';
import { BadgeArt, type BadgeArtId } from '../art/BadgeArt';
import { CaseCover } from '../art/CaseCover';
import { Icon } from '../art/icons';
import { Person } from '../art/Person';
import { cases } from '../data/cases';
import type { DetectiveCase } from '../data/types';
import { openCase } from '../lib/router';
import { earnedBadges, endingsOf, GENERAL_BADGES, isRunning, isSolved, rankOf, recordOf, totals } from '../state/engine';
import { useGame } from '../state/GameContext';
import { DetectiveIdCard } from './DetectiveIdCard';
import { ConfirmDialog } from './Dialog';
import { SecretDecoderTool } from './SecretDecoderTool';

function IdCard({ onOpen }: { onOpen: () => void }) {
  const { state, t } = useGame();
  const rank = rankOf(state);
  const sum = totals(state);
  const nextRank = t.ranks[rank.index + 1];
  return (
    <section className="id-card" aria-label={t.idCard}>
      <p className="id-card__kicker">{t.idCard}</p>
      <div className="id-card__main">
        <svg className="id-card__photo" viewBox="-46 -186 92 106" aria-hidden="true">
          <rect x="-46" y="-186" width="92" height="106" fill="#CFE8BF" />
          <Person id="laura" x={-2} y={0} />
        </svg>
        <div>
          <p className="id-card__name">{t.idName} <span>{t.idCity}</span></p>
          <p className="id-card__label">{t.rank}</p>
          <p className="id-card__rank" data-testid="rank">{t.ranks[rank.index]}</p>
        </div>
      </div>
      <div className="meter" aria-hidden="true"><span style={{ inlineSize: `${Math.max(rank.progress * 100, 4)}%` }} /></div>
      <p className="id-card__next">{nextRank ? t.pointsToNext(rank.pointsToNext, nextRank) : t.topRank}</p>
      <dl className="id-card__stats">
        <div><dt>{t.statClues}</dt><dd data-testid="total-clues">{sum.clues} / {sum.clueCount}</dd></div>
        <div><dt>{t.statEndings}</dt><dd data-testid="total-endings">{sum.endings} / {sum.endingCount}</dd></div>
        <div><dt>{t.statSolved}</dt><dd>{sum.solved} / {cases.length}</dd></div>
      </dl>
      <p className="id-card__rule">{t.pointsRule}</p>
      {/* Stretched over the whole card, so tapping anywhere on it works. */}
      <button type="button" className="button button--quiet id-card__open" onClick={onOpen}><Icon id="print" />{t.openIdCard}</button>
    </section>
  );
}

function CaseFile({ c, onRestart }: { c: DetectiveCase; onRestart: () => void }) {
  const { state, dispatch, t, tr } = useGame();
  const record = recordOf(state, c.id);
  const endings = endingsOf(c);
  const running = isRunning(state, c);
  const status = running ? t.statusRunning : isSolved(state, c) ? t.statusSolved : record.endings.length > 0 ? t.statusOpen : t.statusNew;
  const start = () => {
    dispatch({ type: 'startCase', caseId: c.id });
    openCase(c.id);
  };
  return (
    <article className="case-file" data-testid={c.id}>
      <p className="case-file__tab">{t.caseNumber(c.number)}</p>
      <div className="case-file__folder">
        <div className="case-file__cover">
          <CaseCover emblem={c.emblem} />
          <p className={`stamp ${isSolved(state, c) && !running ? 'stamp--solved' : ''}`}>{status}</p>
        </div>
        <div className="case-file__text">
          <h3>{tr(c.title)}</h3>
          <p>{tr(c.tagline)}</p>
        </div>
        <div className="case-file__progress">
          <ul className="seals">
            {endings.map((e) => {
              const found = record.endings.includes(e.id);
              return (
                <li key={e.id} className={found ? 'seal seal--found' : 'seal'}>
                  {found ? <Icon id="check" /> : <span aria-hidden="true">?</span>}
                  <span className="visually-hidden">{found ? t.endingFound(tr(e.title)) : t.endingHidden}</span>
                </li>
              );
            })}
          </ul>
          <p>
            <span data-testid="endings">{t.endingsCount(record.endings.length, endings.length)}</span>
            <span data-testid="clues">{t.cluesCount(record.clues.length, c.clues.length)}</span>
          </p>
        </div>
        <div className="case-file__actions">
          {running ? (
            <>
              <button type="button" className="button button--primary" aria-label={t.continueCase(tr(c.title))} onClick={() => openCase(c.id)}>{t.resume}</button>
              <button type="button" className="button button--quiet" aria-label={`${t.restart}: ${tr(c.title)}`} onClick={onRestart}>{t.restart}</button>
            </>
          ) : (
            <button
              type="button"
              className="button button--primary"
              aria-label={`${record.endings.length > 0 ? t.replay : t.start}: ${tr(c.title)}`}
              onClick={start}
            >
              {record.endings.length > 0 ? t.replay : t.start}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function BadgeWall() {
  const { state, t, tr } = useGame();
  const earned = earnedBadges(state);
  const badges: { id: string; art: BadgeArtId; title: string; description: string }[] = [
    ...GENERAL_BADGES.map((id) => ({ id, art: id, ...t.badges[id] })),
    ...cases.map((c) => ({ id: c.id, art: c.emblem, title: tr(c.badge.title), description: tr(c.badge.description) })),
  ];
  return (
    <section className="hq__section" aria-labelledby="badges-title">
      <div className="section-head">
        <h2 id="badges-title">{t.badgesTitle}</h2>
        <p data-testid="badge-count">{t.badgesCount(earned.length, badges.length)}</p>
      </div>
      <ul className="badges">
        {badges.map((badge) => {
          const has = earned.includes(badge.id);
          return (
            <li key={badge.id} className={has ? 'badge badge--earned' : 'badge'}>
              <BadgeArt id={badge.art} earned={has} />
              <div>
                <h3>{badge.title}</h3>
                <p>{badge.description}</p>
                <p className="visually-hidden">{has ? t.badgeEarned : t.badgeLocked}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Headquarters() {
  const { state, dispatch, t, tr } = useGame();
  const [restarting, setRestarting] = useState<string | null>(null);
  const [tool, setTool] = useState<'id-card' | 'decoder' | null>(null);
  const closeTool = () => setTool(null);
  const sum = totals(state);
  const [first] = cases;
  const running = cases.find((c) => c.id === state.lastCase && isRunning(state, c)) ?? cases.find((c) => isRunning(state, c));
  const next = running ?? cases.find((c) => !isSolved(state, c));
  const isFresh = sum.endings === 0;

  const start = (caseId: string) => {
    dispatch({ type: 'startCase', caseId });
    openCase(caseId);
  };

  return (
    <main id="main" className="hq" tabIndex={-1}>
      <div className="hero">
        <div className="hero__inner">
          <div className="hero__text">
            <p className="hero__kicker">{t.hqEyebrow}</p>
            <h1>{t.hqTitle}</h1>
            <p className="hero__intro">{running ? t.hqIntroRunning : isFresh ? t.hqIntroNew : t.hqIntroSolved}</p>
            <div className="hero__actions">
              {next && (
                <button type="button" className="button button--gold" onClick={() => (running ? openCase(next.id) : start(next.id))}>
                  <span>{running ? t.continueCase(tr(next.title)) : isFresh && next === first ? t.startFirst : t.nextCase(tr(next.title))}</span>
                  <Icon id="next" />
                </button>
              )}
              <button type="button" className="button button--on-forest" onClick={() => setTool('decoder')}>
                <Icon id="code" />
                <span>{t.openDecoder}</span>
              </button>
            </div>
          </div>
          <IdCard onOpen={() => setTool('id-card')} />
        </div>
      </div>
      <section className="hq__section" aria-labelledby="cases-title">
        <div className="section-head"><h2 id="cases-title">{t.casesTitle}</h2></div>
        <div className="case-files">
          {cases.map((c) => <CaseFile key={c.id} c={c} onRestart={() => setRestarting(c.id)} />)}
        </div>
      </section>
      <BadgeWall />
      <ConfirmDialog
        open={restarting !== null}
        onClose={() => setRestarting(null)}
        onConfirm={() => restarting && start(restarting)}
        title={t.restartConfirmTitle}
        text={t.restartConfirmText}
        confirmLabel={t.restartConfirm}
      />
      {tool === 'decoder' && <SecretDecoderTool lang={state.lang} onClose={closeTool} />}
      {tool === 'id-card' && (
        <DetectiveIdCard
          lang={state.lang}
          rankTitle={t.ranks[rankOf(state).index] ?? ''}
          solvedCaseIds={cases.filter((c) => isSolved(state, c)).map((c) => c.id)}
          totalCases={cases.length}
          cluesFound={sum.clues}
          totalClues={sum.clueCount}
          endingsUnlocked={sum.endings}
          totalEndings={sum.endingCount}
          onClose={closeTool}
        />
      )}
    </main>
  );
}
