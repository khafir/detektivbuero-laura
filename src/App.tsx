import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Headquarters } from './components/Headquarters';
import { StoryReader } from './components/StoryReader';
import { useCaseRoute } from './lib/router';
import { findCase } from './state/engine';
import { useGame } from './state/GameContext';

export function App() {
  const { t } = useGame();
  const caseId = useCaseRoute();
  const activeCase = caseId ? findCase(caseId) : undefined;

  useEffect(() => {
    if (!caseId) window.scrollTo(0, 0);
  }, [caseId]);

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          // The address bar belongs to the router, so only the focus moves.
          event.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        {t.skipToContent}
      </a>
      <Header />
      {activeCase ? <StoryReader key={activeCase.id} c={activeCase} /> : <Headquarters />}
      <Footer />
    </>
  );
}
