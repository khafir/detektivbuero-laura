import { expect, test as base, type Page } from '@playwright/test';

export const STORAGE_KEY = 'detektivbuero-laura:v1';

/** Every test fails on console errors, uncaught errors and requests to other hosts. */
export const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page, baseURL }, use) => {
      const problems: string[] = [];
      page.on('console', (message) => {
        if (message.type() === 'error' || message.type() === 'warning') problems.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => problems.push(`uncaught: ${error.message}`));
      page.on('requestfailed', (request) => {
        const reason = request.failure()?.errorText ?? '';
        // Leaving a page cancels what it was still loading.
        if (!/cancel|abort/i.test(reason)) problems.push(`failed: ${request.url()} ${reason}`);
      });
      page.on('request', (request) => {
        const url = request.url();
        if (!url.startsWith(baseURL ?? '') && !url.startsWith('data:')) problems.push(`external: ${url}`);
      });
      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };

export async function expectNoOverflow(page: Page, label = page.url()) {
  const overflow = await page.evaluate((viewport) => {
    for (const animation of document.getAnimations()) animation.finish();
    // Phone emulation widens the page to fit content that is too wide, so the configured width counts as well.
    const width = Math.min(viewport, window.innerWidth, document.documentElement.clientWidth);
    const wide = [...document.querySelectorAll('body *')].filter((el) => {
      if (el.closest('svg') && el.tagName !== 'svg') return false;
      const box = el.getBoundingClientRect();
      return box.width > 1 && (box.right > width + 1 || box.left < -1);
    });
    return { extra: document.documentElement.scrollWidth - width, wide: wide.map((el) => el.getAttribute('class') ?? el.tagName) };
  }, page.viewportSize()?.width ?? 0);
  expect(overflow, label).toEqual({ extra: 0, wide: [] });
}

/** Replaces the saved game and opens the given page with it. */
export async function loadState(page: Page, state: unknown, hash = '') {
  // On a page without the game, nothing can save over the new state.
  await page.goto('/favicon.svg');
  const text = typeof state === 'string' ? state : JSON.stringify(state);
  await page.evaluate(([key, value]) => localStorage.setItem(key ?? '', value ?? ''), [STORAGE_KEY, text]);
  await page.goto(`/?${Math.random()}${hash}`);
}

export const choose = (page: Page, id: string) => page.locator(`[data-choice="${id}"]`).click();

export const expectNode = (page: Page, id: string) =>
  expect(page.getByTestId('story')).toHaveAttribute('data-node', id);

export async function spell(page: Page, word: string) {
  for (const letter of word) await page.locator(`[data-letter="${letter}"]`).click();
  await page.locator('.riddle__controls .button--primary').click();
}

export async function setCode(page: Page, code: string) {
  for (const [i, digit] of [...code].entries()) await page.locator('.lock input').nth(i).fill(digit);
  await page.locator('.riddle__form button[type=submit]').click();
}

/** Opens the notebook where it hides behind a button, and returns the visible one. */
export async function openNotebook(page: Page) {
  const button = page.locator('.toolbar__notebook');
  if (!(await button.isVisible())) return page.locator('aside.notebook');
  await button.click();
  return page.locator('dialog[open]');
}

export async function closeNotebook(page: Page) {
  if (await page.locator('dialog[open]').isVisible()) await page.keyboard.press('Escape');
}
