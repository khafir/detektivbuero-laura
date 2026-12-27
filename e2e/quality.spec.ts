import AxeBuilder from '@axe-core/playwright';
import { cases } from '../src/data/cases';
import type { Page } from '@playwright/test';
import { choose, expect, expectNode, expectNoOverflow, loadState, STORAGE_KEY, test } from './helpers';

const save = (caseId: string, node: string, lang: string, textSize: string) => {
  const c = cases.find((x) => x.id === caseId);
  const clues = c?.clues.map((clue) => clue.id) ?? [];
  return JSON.stringify({ lang, textSize, runs: { [caseId]: { node, clues, visited: c?.nodes.map((n) => n.id), unread: 4, freshClue: clues[0] } } });
};

/** Shows another saved game without a reload, the way a change in a second tab arrives. */
const show = (page: Page, state: string) =>
  page.evaluate(([key, newValue]) => window.dispatchEvent(new StorageEvent('storage', { key, newValue })), [STORAGE_KEY, state]);

const smallTargets = (page: Page) =>
  page.locator('button, a, input').evaluateAll((elements) =>
    elements
      .filter((el) => el.checkVisibility() && !el.classList.contains('skip-link'))
      // A checkbox or radio is as large as the label around it.
      .map((el) => ({ name: el.getAttribute('aria-label') ?? el.textContent, box: (el.closest('label') ?? el).getBoundingClientRect() }))
      .filter(({ box }) => box.width < 44 || box.height < 44)
      .map(({ name, box }) => `${name}: ${box.width}x${box.height}`),
  );

for (const c of cases) {
  test(`fits every page of ${c.id} in both languages, with large text`, async ({ page }) => {
    test.setTimeout(120_000);
    const size = page.viewportSize() ?? { width: 0, height: 0 };
    const widths = size.width === 1440 ? [1024, 1280, 1440] : [size.width];
    await page.goto(`/#/fall/${c.id}`);
    for (const lang of ['de', 'en']) {
      for (const textSize of ['normal', 'large']) {
        for (const node of c.nodes) {
          await show(page, save(c.id, node.id, lang, textSize));
          await expectNode(page, node.id);
          for (const width of widths) {
            if (widths.length > 1) await page.setViewportSize({ ...size, width });
            await expectNoOverflow(page, `${node.id} ${lang} ${textSize} ${width}`);
          }
        }
      }
    }
  });
}

test('has no accessibility violations and large touch targets', async ({ page }) => {
  test.setTimeout(120_000);
  // Entrance animations fade text in, which would distort contrast checks.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const check = async (label: string) => {
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`), label).toEqual([]);
    expect(await smallTargets(page), label).toEqual([]);
  };
  await check('case board');
  for (const [caseId, node] of [
    ['case-01-schwimmbad', 'spuren'], ['case-01-schwimmbad', 'bahnenplan'], ['case-01-schwimmbad', 'ueberlegen'],
    ['case-02-tanzschuh', 'schrittmuster'], ['case-03-buchhandlung', 'buecherliste'], ['case-02-tanzschuh', 'ende-meister'],
    ['case-04-gruene-melodie', 'raetsel'], ['case-05-tiergarten-code', 'number-stone'], ['case-05-tiergarten-code', 'ending-master'],
  ] as const) {
    await loadState(page, save(caseId, node, 'de', 'normal'), `#/fall/${caseId}`);
    await expectNode(page, node);
    await check(node);
  }
  await page.getByRole('button', { name: 'Einstellungen' }).click();
  await check('settings');
  await page.keyboard.press('Escape');
  await page.locator('.bonus').getByRole('button', { name: 'Geheimcode-Entschlüsseler' }).click();
  await check('decoder');
  await page.keyboard.press('Escape');
  await page.getByRole('link', { name: 'Zur Zentrale', exact: true }).click();
  await page.getByRole('button', { name: 'Ausweis öffnen' }).click();
  await check('detective ID');
});

test('can be played with the keyboard alone', async ({ page }) => {
  await page.goto('/#/fall/case-01-schwimmbad');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-choice="boden"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expectNode(page, 'spuren');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  await choose(page, 'umkleide');
  await choose(page, 'hintertuer');
  await page.locator('.lock input').first().focus();
  for (const [ups, last] of [[3, false], [5, false], [4, true]] as const) {
    for (let i = 0; i < ups; i += 1) await page.keyboard.press('ArrowUp');
    if (!last) for (let i = 0; i < 3; i += 1) await page.keyboard.press('Tab');
  }
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Leise in den Schuppen schleichen' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expectNode(page, 'schuppen');
});
