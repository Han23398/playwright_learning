import { test, expect } from '@playwright/test';
import { INTERNET } from './login';

test.describe('Part 5 - Dialogs, modals, new tabs', () => {
  test.use({ baseURL: INTERNET });

  test('5.1 JS Alert: accept', async ({ page }) => {
    await page.goto('/javascript_alerts');
    page.once('dialog', async (d) => {
      expect(d.message()).toBe('I am a JS Alert');
      await d.accept();
    });
    await page.getByRole('button', { name: 'Click for JS Alert' }).click();
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
  });

  test('5.2 JS Confirm: dismiss', async ({ page }) => {
    await page.goto('/javascript_alerts');
    page.once('dialog', (d) => d.dismiss());
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
  });

  test('5.3 JS Prompt: accept with text', async ({ page }) => {
    await page.goto('/javascript_alerts');
    page.once('dialog', (d) => d.accept('Playwright'));
    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
    await expect(page.locator('#result')).toHaveText('You entered: Playwright');
  });

  test('5.4 no handler: dialog auto-dismissed', async ({ page }) => {
    await page.goto('/javascript_alerts');
    await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
  });

  test('5.5 right-click opens an alert', async ({ page }) => {
    await page.goto('/context_menu');
    page.once('dialog', (d) => d.accept());
    await page.locator('#hot-spot').click({ button: 'right' });
  });

  test('5.6 close the HTML entry-ad modal', async ({ page }) => {
    await page.goto('/entry_ad');
    await expect(page.locator('#modal')).toBeVisible();
    await page.locator('.modal-footer p').click();
    await expect(page.locator('#modal')).toBeHidden();
  });

  test('5.7 + 5.8 new tab: work with it, then close it', async ({ page }) => {
    await page.goto('/windows');
    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('link', { name: 'Click Here' }).click();
    const newTab = await popupPromise;
    await expect(newTab.locator('h3')).toHaveText('New Window');

    await newTab.close();
    await expect(page.locator('h3')).toHaveText('Opening a new window');
  });
});
