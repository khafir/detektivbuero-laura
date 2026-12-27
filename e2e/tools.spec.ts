import { cases } from '../src/data/cases';
import { choose, expect, expectNode, expectNoOverflow, loadState, openNotebook, STORAGE_KEY, test } from './helpers';

const case1 = 'case-01-schwimmbad';
const midCase = {
  version: 1,
  lang: 'de',
  lastCase: case1,
  runs: { [case1]: { node: 'umkleide', visited: ['start', 'spuren', 'umkleide'], clues: ['flossenspur'] } },
  records: {
    [case1]: { clues: ['flossenspur'], endings: ['ende-meister', 'ende-otter'], riddles: ['bahnenplan'] },
    'case-04-gruene-melodie': { clues: [], endings: ['ende-meister'], riddles: ['raetsel'] },
  },
};

test('opens the printable detective ID from the card and closes it again', async ({ page }) => {
  await loadState(page, midCase);
  // Anywhere on the card works, not just the button.
  await page.locator('.id-card__photo').click({ force: true });
  const card = page.getByRole('dialog', { name: /DETEKTIVBÜRO LAURA/ });
  await expect(card).toBeVisible();
  await expect(card).toContainText('12-1-21-18-1');
  await expect(card).toContainText('Milan (und Rexi)');
  await expect(card.locator('.dic-slot')).toHaveCount(cases.length);
  await expect(card.locator('.dic-slot-solved')).toHaveText([/Fall 1/, /Fall 4/]);
  await expectNoOverflow(page, 'detective ID');

  await page.evaluate(() => {
    window.print = () => document.body.setAttribute('data-printed', String(document.querySelectorAll('[data-dic-print-path]').length));
  });
  await card.getByRole('button', { name: 'Ausweis drucken / speichern' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-printed', /[1-9]/);
  await page.emulateMedia({ media: 'print' });
  await expect(card.locator('.dic-card')).toBeVisible();
  await expect(page.locator('.hero')).toBeHidden();
  await expect(card.getByRole('button')).toHaveCount(0);
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await expect(page.locator('[data-dic-print-path]')).toHaveCount(0);

  await card.getByRole('button', { name: 'Schließen' }).click();
  await expect(card).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Ausweis öffnen' })).toBeVisible();

  await page.getByRole('button', { name: 'EN, English' }).click();
  await page.getByRole('button', { name: 'Open your ID card' }).press('Enter');
  await expect(page.getByRole('dialog', { name: /DETECTIVE AGENCY LAURA/ })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Open your ID card' })).toBeFocused();
});

test('opens the decoder from headquarters and writes a code', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Geheimcode-Entschlüsseler' }).click();
  const decoder = page.getByRole('dialog', { name: 'Geheimcode-Entschlüsseler' });
  await expectNoOverflow(page, 'decoder');
  await decoder.getByRole('radio', { name: 'Code schreiben' }).check();
  await decoder.getByRole('textbox').fill('Hallo Käthe');
  await expect(decoder.getByRole('status')).toHaveText('Deine Geheimschrift: 8-1-12-12-15 / 11-1-5-20-8-5');
  await decoder.getByRole('radio', { name: 'Schritt −1' }).check();
  await expect(decoder.getByRole('status')).toHaveText('Deine Geheimschrift: GZKKN JZDSGD');
  // Focus must not leave the dialog.
  await decoder.getByRole('button', { name: 'Schließen' }).focus();
  await page.keyboard.press('Shift+Tab');
  await expect(decoder.getByRole('button', { name: 'Alles löschen' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(decoder).toHaveCount(0);
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});

test('opens the decoder from the notebook without losing the page', async ({ page }) => {
  await loadState(page, midCase, `#/fall/${case1}`);
  const notebook = await openNotebook(page);
  await notebook.getByRole('button', { name: 'Geheimcode-Entschlüsseler' }).click();
  const decoder = page.getByRole('dialog', { name: 'Geheimcode-Entschlüsseler' });
  await decoder.getByRole('button', { name: '13-9-12-1-14' }).click();
  await expect(decoder).toContainText('ROAR! Das ist dein Junior-Detektiv!');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(decoder).toHaveCount(0);
  await choose(page, 'bank');
  await expect(page.getByTestId('story')).not.toHaveAttribute('data-node', 'umkleide');
});

test('moves progress with a save code: copy, reset, load', async ({ page, browserName, context }) => {
  if (browserName === 'chromium') await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await loadState(page, midCase);
  const settings = page.getByRole('dialog', { name: 'Einstellungen' });
  await page.getByRole('button', { name: 'Einstellungen' }).click();
  await settings.getByRole('radio', { name: 'Groß' }).check();
  await expectNoOverflow(page, 'settings');
  // The whole code is visible, so that it can also be written down.
  expect(await page.getByTestId('save-code').evaluate((el) => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(0);
  const code = await page.getByTestId('save-code').inputValue();
  expect(code).toMatch(/^LAURA1-/);
  await settings.getByRole('button', { name: 'Speicher-Code kopieren' }).click();
  await expect(settings.getByRole('status')).toContainText('Kopiert!');
  if (browserName === 'chromium') expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(code);

  await settings.getByRole('button', { name: 'Fortschritt löschen' }).click();
  await settings.getByRole('button', { name: 'Ja, alles löschen' }).click();
  await expect(page.getByTestId('total-endings')).toHaveText('0 / 15');

  await page.getByRole('button', { name: 'Einstellungen' }).click();
  const input = settings.getByRole('textbox', { name: 'Hast du schon einen Code?' });
  await input.fill(` ${code.toLowerCase().replaceAll('-', ' ')} `);
  await input.press('Enter');
  await expect(settings.getByRole('status')).toContainText('Geschafft! Dein Fortschritt ist da.');
  await page.keyboard.press('Escape');

  const expectRestored = async () => {
    await expect(page.getByTestId('total-endings')).toHaveText('3 / 15');
    await expect(page.getByTestId('total-clues')).toHaveText('1 / 20');
    await expect(page.locator('.stamp--solved')).toHaveCount(1);
  };
  await expectRestored();
  await page.reload();
  await expectRestored();
  await page.getByRole('button', { name: 'Weiterlesen: Das Rätsel im Schwimmbad' }).first().click();
  await expectNode(page, 'umkleide');
});

test('keeps all progress when a save code is wrong', async ({ page }) => {
  await loadState(page, midCase);
  await page.getByRole('button', { name: 'EN, English' }).click();
  await page.waitForFunction((key) => localStorage.getItem(key)?.includes('"lang":"en"'), STORAGE_KEY);
  const before = await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY);
  await page.getByRole('button', { name: 'Settings' }).click();
  const settings = page.getByRole('dialog', { name: 'Settings' });
  const code = await page.getByTestId('save-code').inputValue();
  const flipped = code.slice(0, -1) + (code.endsWith('0') ? '1' : '0');
  for (const [text, answer] of [
    ['', 'Enter your save code first.'],
    ['hello', 'This code isn’t quite right.'],
    [flipped, 'This code isn’t quite right.'],
    [code.slice(0, -3), 'This code isn’t quite right.'],
    ['LAURA9-ABCD', 'newer edition'],
  ] as const) {
    await settings.getByRole('textbox', { name: 'Already have a code?' }).fill(text);
    await settings.getByRole('button', { name: 'Load code' }).click();
    await expect(settings.getByRole('status')).toContainText(answer);
    expect(await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY)).toBe(before);
  }
});

const damaged: [string, unknown][] = [
  ['cut off', JSON.stringify(midCase).slice(0, 80)],
  ['not JSON', '{"nodeId": '],
  ['empty', ''],
  ['a list', []],
  ['a number', 42],
  ['null', null],
  ['another app', { state: { nodeId: 'x' }, version: 999, lang: 'fr' }],
  ['wrong types', { ...midCase, runs: 'x', records: [null, 7], lastCase: {} }],
  ['a removed page', { ...midCase, runs: { [case1]: { node: 'gone', clues: ['gone', null] } } }],
  ['a removed case', { ...midCase, lastCase: 'case-99', runs: { 'case-99': { node: 'start' } } }],
  ['missing parts', { runs: { [case1]: { node: 'umkleide' } } }],
];

test('recovers from damaged and outdated saves', async ({ page }) => {
  for (const [label, state] of damaged) {
    await loadState(page, state);
    await expect(page.locator('.case-file'), label).toHaveCount(cases.length);
    await loadState(page, state, `#/fall/${case1}`);
    await expect(page.getByTestId('story'), label).toBeVisible();
    await page.locator('button.choice').first().click();
    const saved = await page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY);
    expect(JSON.parse(saved ?? ''), label).toMatchObject({ version: 1, lang: 'de' });
  }
});

test('has a manifest and icons for the home screen', async ({ page, request }) => {
  await page.goto('/');
  const manifestUrl = await page.locator('link[rel=manifest]').evaluate((link: HTMLLinkElement) => link.href);
  const manifest = await (await request.get(manifestUrl)).json();
  expect(manifest).toMatchObject({ name: 'Detektivbüro Laura', display: 'standalone', theme_color: '#1B5E3F', background_color: '#FAF7F0' });
  const iconUrls = manifest.icons.map((icon: { src: string }) => new URL(icon.src, manifestUrl).href);
  const linked = await page.locator('link[rel*=icon]').evaluateAll((links) => links.map((link) => (link as HTMLLinkElement).href));
  expect(linked.some((url) => url.endsWith('apple-touch-icon.png'))).toBe(true);
  for (const url of [...iconUrls, ...linked]) {
    const response = await request.get(url);
    expect(response.headers()['content-type'], url).toMatch(/^image\/(png|svg\+xml)/);
  }
});
