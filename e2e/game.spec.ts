import { choose, closeNotebook, expect, expectNode, expectNoOverflow, openNotebook, setCode, spell, test } from './helpers';

test('opens the case board in German', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Detektivbüro Laura');
  await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hallo, Laura!');
  await expect(page.getByTestId('rank')).toHaveText('Spürnase');
  await expect(page.getByTestId('total-clues')).toHaveText('0 / 20');
  await expect(page.locator('.case-file')).toHaveCount(5);
  for (const title of ['Das Rätsel im Schwimmbad', 'Der verschwundene Tanzschuh', 'Das Geheimnis der alten Buchhandlung', 'Das Geheimnis der grünen Melodie', 'Der geheime Code im Tiergarten']) {
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
  }
  await expect(page.getByTestId('endings')).toHaveText(Array.from({ length: 5 }, () => '0 / 3 Enden'));
  await expect(page.locator('footer')).toContainText('v1.1.0');
  await expect(page.locator('footer')).toContainText('2026-12-27');
  await expectNoOverflow(page);
});

test('switches language mid-story and stays on the same page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ersten Fall starten' }).click();
  await choose(page, 'boden');
  await expectNode(page, 'spuren');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Platsch, platsch, platsch');

  await page.getByRole('button', { name: 'EN, English' }).click();
  await expectNode(page, 'spuren');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Splish, Splash, Splosh');
  await expect(page.locator('[data-choice="umkleide"]')).toContainText('Follow the trail');
  await expect(page.getByTestId('clue-banner')).toContainText('Flipper prints');
  await expect((await openNotebook(page)).getByTestId('clue')).toContainText('The right one has a nick');
  await closeNotebook(page);

  await choose(page, 'umkleide');
  await choose(page, 'hintertuer');
  await expectNode(page, 'bahnenplan');
  await page.locator('.lock input').first().fill('7');
  await setCode(page, '700');
  await expect(page.locator('.riddle__feedback')).toContainText('The lock won’t budge yet');

  await page.getByRole('button', { name: 'DE, Deutsch' }).click();
  await expectNode(page, 'bahnenplan');
  await expect(page.locator('.lock input').first()).toHaveValue('7');
  await expect(page.locator('.riddle__feedback')).toContainText('Noch klemmt das Schloss');
  await expect(page.locator('.plan')).toContainText('Seepferdchen');

  await page.getByRole('button', { name: 'EN, English' }).click();
  await page.reload();
  await expectNode(page, 'bahnenplan');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The Lock on the Equipment Shed');
  await expectNoOverflow(page);
});

test('plays case 1 through the riddle to the master ending and remembers it', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Fall starten: Das Rätsel im Schwimmbad' }).click();
  await choose(page, 'boden');
  await choose(page, 'umkleide');
  await choose(page, 'hintertuer');

  await setCode(page, '111');
  await expect(page.locator('.riddle__feedback')).toContainText('Such zuerst die Seepferdchen');
  await setCode(page, '351');
  await expect(page.locator('.riddle__feedback')).toContainText('Bei der dritten Zahl musst du zählen');
  await setCode(page, '354');
  await expect(page.locator('.riddle__feedback')).toContainText('Das Schloss springt auf');
  await page.getByRole('button', { name: 'Leise in den Schuppen schleichen' }).click();

  await choose(page, 'nachdenken');
  await expect(page.locator('.choice--locked')).toHaveText('Dafür fehlen dir noch 2 Spuren');
  await expect(page.locator('[data-choice="timo"]')).toHaveCount(0);
  await choose(page, 'zurueck');
  await choose(page, 'bank');
  await choose(page, 'becken');
  await choose(page, 'fragen');
  await choose(page, 'pawlak');

  if (await page.locator('.toolbar__notebook').isVisible()) await expect(page.getByTestId('unread')).toHaveText('4');
  const notebook = await openNotebook(page);
  await expect(notebook.getByTestId('notebook-progress')).toHaveText('4 von 4 Spuren gefunden');
  await expect(notebook.getByTestId('clue')).toHaveCount(4);
  await expect(notebook).toContainText('Die Ausleihliste');
  await closeNotebook(page);
  if (await page.locator('.toolbar__notebook').isVisible()) await expect(page.getByTestId('unread')).toHaveCount(0);

  await choose(page, 'schuppen');
  await page.getByRole('button', { name: 'Leise in den Schuppen schleichen' }).click();
  await choose(page, 'nachdenken');
  await choose(page, 'timo');
  await choose(page, 'zusammen');
  await expectNode(page, 'ende-meister');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Der Goldene Delfin springt wieder');
  await expect(page.getByTestId('solved-seal')).toContainText('Fall gelöst!');
  await expect(page.locator('.ending__news')).toContainText('Neuer Rang: Spurensucherin!');
  await expect(page.locator('.ending__news')).toContainText('Adlerauge');
  await expectNoOverflow(page);

  const expectSaved = async () => {
    await expect(page.getByTestId('rank')).toHaveText('Spurensucherin');
    await expect(page.getByTestId('total-clues')).toHaveText('4 / 20');
    await expect(page.getByTestId('total-endings')).toHaveText('1 / 15');
    await expect(page.getByTestId('case-01-schwimmbad').getByTestId('endings')).toHaveText('1 / 3 Enden');
    await expect(page.getByTestId('case-01-schwimmbad').locator('.stamp')).toHaveText('Gelöst');
    await expect(page.locator('.badge--earned')).toHaveCount(5);
  };
  await page.getByRole('button', { name: 'Zur Zentrale' }).click();
  await expectSaved();
  await page.reload();
  await expectSaved();
});

test('plays case 2 with the dance-step riddle', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Fall starten: Der verschwundene Tanzschuh' }).click();
  await choose(page, 'garderobe');
  await choose(page, 'spiegel');
  await choose(page, 'froehlich');
  await choose(page, 'echt');
  await choose(page, 'platten');
  const dance = async (...steps: string[]) => {
    for (const step of steps) await page.locator(`[data-step="${step}"]`).click();
    await page.getByRole('button', { name: 'Prüfen' }).click();
  };
  await dance('right', 'right', 'left', 'clap');
  await expect(page.locator('.riddle__feedback')).toContainText('Vergleiche Takt 1 und Takt 2');
  await dance('left', 'left', 'right', 'clap');
  await expect(page.locator('.riddle__feedback')).toContainText('Die Wand gleitet zur Seite');
  await page.getByRole('button', { name: 'Die geheime Treppe hinuntergehen' }).click();
  await choose(page, 'nachdenken');
  await choose(page, 'carla');
  await expectNode(page, 'falsche-faehrte');
  await choose(page, 'nochmal');
  await choose(page, 'lotte');
  await choose(page, 'tanzen');
  await expectNode(page, 'ende-meister');
});

test('plays case 3 with the English book code', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'EN, English' }).click();
  await page.getByRole('button', { name: 'Start case: The Secret of the Old Bookshop' }).click();
  await choose(page, 'lesezeichen');
  await choose(page, 'leseecke');
  await choose(page, 'uhr');
  await choose(page, 'abendroth');
  await choose(page, 'foto');
  await choose(page, 'liste');
  await spell(page, 'FOUNTANI');
  await expect(page.locator('.riddle__feedback')).toContainText('very first letter');
  await spell(page, 'FOUNTAIN');
  await page.getByRole('button', { name: 'Quick, into the courtyard!' }).click();
  await choose(page, 'oeffnen');
  await choose(page, 'konrad');
  await choose(page, 'schreiben');
  await expectNode(page, 'ende-meister');
  await expect(page.getByTestId('solved-seal')).toContainText('Case solved!');
});

test('plays case 4 through the locker riddle and meets Mira', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Fall starten: Das Geheimnis der grünen Melodie' }).click();
  for (const id of ['buehne', 'tanzlehrerin', 'tanzprobe', 'buechertisch', 'raetselbuch', 'buechertisch', 'schwimmbecken', 'bademeister', 'notizbuch', 'raetsel']) {
    await choose(page, id);
  }
  await setCode(page, '4');
  await expect(page.locator('.riddle__feedback')).toContainText('Tipp');
  await setCode(page, '8');
  await page.locator('.button--wide').click();
  await expectNode(page, 'schliessfach');
  await choose(page, 'gespraech-mira');
  await choose(page, 'ende-meister');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vier Hüpfer und eine neue Freundin');
  await expect(page.getByTestId('solved-seal')).toContainText('Fall gelöst!');
  await expect(page.locator('.ending__stats')).toContainText('4 / 4');
  await expect(page.locator('.ending__news')).toContainText('Grüne Spürnase');
});

test('plays case 5 with Milan, the decoder and the bonus code', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Fall starten: Der geheime Code im Tiergarten' }).click();
  for (const id of ['search-bench', 'follow-map', 'lie-down', 'race-car-run', 'follow-music', 'laura-leads']) await choose(page, id);
  await expectNode(page, 'number-stone');

  await page.locator('.stone').getByRole('button', { name: 'Geheimcode-Entschlüsseler' }).click();
  const decoder = page.getByRole('dialog', { name: 'Geheimcode-Entschlüsseler' });
  for (const n of [5, 9, 3, 8, 5]) await decoder.getByRole('button', { name: new RegExp(`^${n} wird zu`) }).click();
  await expect(decoder.getByRole('status')).toHaveText('Das steht da wirklich: EICHE');
  await page.keyboard.press('Escape');
  await expect(decoder).toHaveCount(0);

  await spell(page, 'BIRKE');
  await expect(page.locator('.riddle__feedback')).toContainText('Zähl das Alphabet');
  await spell(page, 'EICHE');
  await page.getByRole('button', { name: 'Zur EICHE!' }).click();
  await choose(page, 'turn-key');
  await choose(page, 'study-photo');
  await expectNode(page, 'ending-master');
  await expect(page.getByTestId('solved-seal')).toContainText('Fall gelöst!');

  await page.locator('.bonus').getByRole('button', { name: 'Geheimcode-Entschlüsseler' }).click();
  await expect(decoder.getByRole('radio', { name: 'Schritt +1' })).toBeChecked();
  await decoder.getByRole('textbox').fill('MBVSB & NJMBO');
  await expect(decoder.getByRole('status')).toHaveText('Das steht da wirklich: LAURA & MILAN');
  await decoder.getByRole('button', { name: 'Schließen' }).click();
  await page.getByRole('button', { name: 'Lösung zeigen' }).click();
  await expect(page.locator('.bonus__solution')).toHaveText('Lösung: LAURA & MILAN');
});

test('stays on the ending when the language changes', async ({ page }) => {
  await page.goto('/#/fall/case-01-schwimmbad');
  await choose(page, 'leute');
  await choose(page, 'beschuldigen');
  const heading = page.getByRole('heading', { level: 1 });
  const german = await heading.textContent();
  const node = await page.getByTestId('story').getAttribute('data-node');
  await page.getByRole('button', { name: 'EN, English' }).click();
  await expect(page.locator('.stamp--ending')).toHaveText('Ending found');
  await expect(heading).not.toHaveText(german ?? '');
  await page.reload();
  await expectNode(page, node ?? '');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('button', { name: 'DE, Deutsch' }).click();
  await expect(heading).toHaveText(german ?? '');
});

test('resumes, restarts and resets', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Fall starten: Das Rätsel im Schwimmbad' }).click();
  await choose(page, 'leute');
  await page.goBack();
  await page.getByRole('button', { name: 'Weiterlesen: Das Rätsel im Schwimmbad' }).first().click();
  await expectNode(page, 'nele');
  await choose(page, 'beschuldigen');
  await expect(page.locator('.stamp--ending')).toHaveText('Ende entdeckt');
  await page.getByRole('button', { name: 'Nochmal spielen' }).click();
  await expectNode(page, 'start');
  await choose(page, 'boden');

  await page.getByRole('link', { name: 'Zur Zentrale', exact: true }).click();
  await page.getByRole('button', { name: 'Von vorn: Das Rätsel im Schwimmbad' }).click();
  await page.getByRole('button', { name: 'Ja, von vorn' }).click();
  await expectNode(page, 'start');

  await page.getByRole('button', { name: 'Einstellungen' }).click();
  await page.getByRole('radio', { name: 'Groß' }).check();
  await expect(page.locator('html')).toHaveAttribute('data-text-size', 'large');
  await page.getByRole('switch', { name: 'Klänge' }).check();
  await page.getByRole('button', { name: 'Fortschritt löschen' }).click();
  await page.getByRole('button', { name: 'Abbrechen' }).click();
  await page.keyboard.press('Escape');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-text-size', 'large');
  await expectNode(page, 'start');

  await page.getByRole('button', { name: 'Einstellungen' }).click();
  await page.getByRole('button', { name: 'Fortschritt löschen' }).click();
  await page.getByRole('button', { name: 'Ja, alles löschen' }).click();
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(page.getByTestId('total-clues')).toHaveText('0 / 20');
  await expect(page.locator('.badge--earned')).toHaveCount(0);
  await expect(page.locator('html')).toHaveAttribute('data-text-size', 'large');
});

test('ignores the second click of a double-click', async ({ page }) => {
  await page.goto('/#/fall/case-01-schwimmbad');
  await page.locator('[data-choice="boden"]').dblclick();
  await expectNode(page, 'spuren');
  await expect(page.locator('.story--turning')).toHaveCount(0);
  // Two separate taps in the same place, as a touch screen reports them.
  await page.locator('[data-choice="umkleide"]').scrollIntoViewIfNeeded();
  const box = await page.locator('[data-choice="umkleide"]').boundingBox();
  if (!box) throw new Error('choice is not visible');
  const target = [box.x + 40, box.y + box.height / 2] as const;
  await page.mouse.click(...target);
  await page.mouse.click(...target);
  await expectNode(page, 'umkleide');
  await expect(page.locator('.story--turning')).toHaveCount(0);
  await expectNode(page, 'umkleide');
});
