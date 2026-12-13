import { test, expect } from '@playwright/test';
import { INTERNET } from './login';

test.describe('Part 4 - Frames', () => {
  test.use({ baseURL: INTERNET });

  test('4.1 frameLocator', async ({ page }) => {
    await page.goto('/iframe');
    const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
    await expect(editor).toHaveText('Your content goes here.');
  });

  test('4.2 contentFrame', async ({ page }) => {
    await page.goto('/iframe');
    const editor = page.locator('#mce_0_ifr').contentFrame().locator('#tinymce');
    await expect(editor).toHaveText('Your content goes here.');
  });

  test('4.3 nested frames: MIDDLE', async ({ page }) => {
    await page.goto('/nested_frames');
    await expect(
      page
        .frameLocator('frame[name="frame-top"]')
        .frameLocator('frame[name="frame-middle"]')
        .locator('#content')
    ).toHaveText('MIDDLE');
  });

  test('4.4 nested frames: BOTTOM', async ({ page }) => {
    await page.goto('/nested_frames');
    await expect(
      page.frameLocator('frame[name="frame-bottom"]').locator('body')
    ).toHaveText('BOTTOM');
  });

  test('4.5 #content without entering a frame times out', async ({ page }) => {
    await page.goto('/nested_frames');
    await expect(
      expect(page.locator('#content')).toHaveText('MIDDLE', { timeout: 2000 })
    ).rejects.toThrow();
  });
});
