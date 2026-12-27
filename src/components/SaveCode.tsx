import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '../art/icons';
import { copyText } from '../lib/clipboard';
import { useGame } from '../state/GameContext';
import { decodeSaveCode, encodeSaveCode } from '../state/saveCode';

/** What the last button press led to. The text is looked up when shown, so it follows a language change. */
type Feedback = { kind: 'copied' | 'copyFailed' | 'loaded' | 'empty' | 'invalid' | 'newer' };

export function SaveCode() {
  const { state, dispatch, t } = useGame();
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const codeRef = useRef<HTMLTextAreaElement>(null);
  const id = useId();
  const code = encodeSaveCode(state);
  const isGood = feedback?.kind === 'copied' || feedback?.kind === 'loaded';

  useEffect(() => {
    if (feedback?.kind === 'copyFailed') codeRef.current?.select();
  }, [feedback]);

  const load = () => {
    const result = decodeSaveCode(input);
    if (!result.ok) {
      setFeedback({ kind: result.reason });
      return;
    }
    dispatch({ type: 'importProgress', progress: result.progress });
    setInput('');
    setFeedback({ kind: 'loaded' });
  };

  return (
    <section className="settings__row save-code" aria-labelledby={`${id}-title`}>
      <h3 id={`${id}-title`} className="settings__label">{t.saveCode}</h3>
      <p className="settings__help">{t.saveCodeHelp}</p>
      <textarea
        ref={codeRef}
        className="save-code__code"
        aria-label={t.saveCodeOwn}
        data-testid="save-code"
        readOnly
        // For browsers without field-sizing: enough lines on the narrowest phone with large text.
        rows={Math.ceil(code.length / 15)}
        value={code}
        onFocus={(event) => event.target.select()}
      />
      <button
        type="button"
        className="button button--primary button--full"
        onClick={async () => setFeedback({ kind: (await copyText(code)) ? 'copied' : 'copyFailed' })}
      >
        <Icon id="copy" />{t.saveCodeCopy}
      </button>
      <form
        className="save-code__load"
        onSubmit={(event) => {
          event.preventDefault();
          load();
        }}
      >
        <label htmlFor={`${id}-input`}>{t.saveCodeInput}</label>
        <input
          id={`${id}-input`}
          type="text"
          value={input}
          placeholder="LAURA1-…"
          autoComplete="off"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          aria-describedby={`${id}-feedback`}
          onChange={(event) => setInput(event.target.value)}
        />
        <button type="submit" className="button button--quiet">{t.saveCodeLoad}</button>
      </form>
      <p id={`${id}-feedback`} role="status" className={isGood ? 'save-code__feedback save-code__feedback--good' : 'save-code__feedback'}>
        {feedback && <><Icon id={isGood ? 'check' : 'bulb'} /><span>{t.saveCodeFeedback[feedback.kind]}</span></>}
      </p>
    </section>
  );
}
