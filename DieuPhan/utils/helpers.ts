import { Page, Locator } from '@playwright/test';

export async function findFirstVisible(page: Page, choices: string[]): Promise<Locator> {
  for (const selector of choices) {
    try {
      const locator = page.locator(selector).first();
      if ((await locator.count()) > 0 && await locator.isVisible()) {
        return locator;
      }
    } catch (e) {
      // ignore invalid selectors
    }
  }
  throw new Error(`No visible selector found among: ${choices.join(', ')}`);
}

export async function fillFirst(page: Page, choices: string[], value: string) {
  const locator = await findFirstVisible(page, choices);
  await locator.fill(value);
}

export async function clickFirst(page: Page, choices: string[]) {
  const locator = await findFirstVisible(page, choices);
  await locator.click({ timeout: 20000 });
}
/*
export async function extractAuthorizationRequestNumber(page: Page) {
  const rawText = await page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll('button, div, span, p, li, strong, b, label')) as HTMLElement[];
    return elements.map(el => el.textContent?.trim() || '').filter(Boolean).join('\n');
  });
  const authMatch = rawText.match(/(?:authorization request number|request number|number|code)[^\d]*(\d{2,6})/i)
    || rawText.match(/\b(\d{2,6})\b/);
  return authMatch ? authMatch[1] : undefined;

}
*/

export async function waitForLoginCompletion(page: Page) {
  const targetUrl = /https:\/\/scc-erp-dm3\.sandbox\.operations\.dynamics\.com\//i;
  await Promise.race([
    page.waitForURL(targetUrl, { timeout: 30_000 }),
    page.waitForFunction(() => {
      const href = window.location.href.toLowerCase();
      return href.includes('scc-erp-dm3.sandbox.operations.dynamics.com') && !href.includes('login.microsoftonline.com');
    }, { timeout: 30_000 })
  ]).catch(() => {});
}