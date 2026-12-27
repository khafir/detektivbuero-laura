import { Icon } from '../art/icons';
import { cases } from '../data/cases';
import type { DetectiveCase, EndingNode } from '../data/types';
import { openCase, openHeadquarters } from '../lib/router';
import { earnedBadges, endingsOf, GENERAL_BADGES, rankOf, recordOf, type Run } from '../state/engine';
import { useGame } from '../state/GameContext';

export function EndingSummary({ c, run, node }: { c: DetectiveCase; run: Run; node: EndingNode }) {
  const { state, dispatch, t, tr } = useGame();
  const record = recordOf(state, c.id);
  const endings = endingsOf(c);
  const secret = endings.length - record.endings.length;
  const rank = rankOf(state).index;
  const newBadges = earnedBadges(state).filter((id) => !run.badgesBefore.includes(id));
  const nextCase = cases.find((other) => other.id !== c.id && recordOf(state, other.id).endings.length === 0);

  const badgeTitle = (id: string): string => {
    const general = GENERAL_BADGES.find((badge) => badge === id);
    const own = cases.find((other) => other.id === id);
    return general ? t.badges[general].title : own ? tr(own.badge.title) : '';
  };
  const start = (caseId: string) => {
    dispatch({ type: 'startCase', caseId });
    openCase(caseId);
  };

  return (
    <div className="ending">
      {(rank > run.rankBefore || newBadges.length > 0) && (
        <ul className="ending__news">
          {rank > run.rankBefore && <li className="ending__rank">{t.newRank(t.ranks[rank] ?? '')}</li>}
          {newBadges.map((id) => <li key={id}>{t.newBadge(badgeTitle(id))}</li>)}
        </ul>
      )}
      <dl className="ending__stats">
        <div><dt>{t.resultClues}</dt><dd>{run.clues.length} / {c.clues.length}</dd></div>
        <div><dt>{t.resultEndings}</dt><dd>{record.endings.length} / {endings.length}</dd></div>
      </dl>
      <section className="ending__list" aria-label={t.resultEndings}>
        <h2>{secret === 0 ? t.allEndings : t.secretEndings(secret)}</h2>
        <ul>
          {endings.map((e) => {
            const found = record.endings.includes(e.id);
            return (
              <li key={e.id} className={found ? 'is-found' : undefined}>
                <Icon id={found ? 'check' : 'lock'} />
                <span>
                  <span className="ending__kind">{e.rank === 'master' ? t.masterEnding : t.alternateEnding}</span>
                  <span className={e.id === node.id ? 'is-current' : undefined}>{found ? tr(e.title) : tr(e.teaser)}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>
      <div className="ending__actions">
        <button type="button" className="button button--primary" onClick={() => start(c.id)}>{t.replay}</button>
        <button type="button" className="button button--quiet" onClick={openHeadquarters}>{t.home}</button>
        {nextCase && <button type="button" className="button button--quiet" onClick={() => start(nextCase.id)}>{t.nextCase(tr(nextCase.title))}</button>}
      </div>
    </div>
  );
}
