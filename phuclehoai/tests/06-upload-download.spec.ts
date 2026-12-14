import { test, expect } from '@playwright/test';
import { INTERNET } from './login';

test.describe('Part 6 - Uploads and downloads', () => {
  test.use({ baseURL: INTERNET });

  test('6.1 upload', async ({ page }) => {
    await page.goto('/upload');
    await page.locator('#file-upload').setInputFiles('tests/data/upload-sample.txt');
    await page.locator('#file-submit').click();
    await expect(page.locator('#uploaded-files')).toHaveText('upload-sample.txt');
  });

  test('6.2 clear the selected file', async ({ page }) => {
    await page.goto('/upload');
    await page.locator('#file-upload').setInputFiles('tests/data/upload-sample.txt');
    await page.locator('#file-upload').setInputFiles([]);
    await expect(page.locator('#file-upload')).toHaveValue('');
  });

  test('6.3 + 6.4 upload then download your own file', async ({ page }) => {
    // Unique name so we never download somebody else's file.
    const name = `upload-sample-${Date.now()}.txt`;
    await page.goto('/upload');
    await page.locator('#file-upload').setInputFiles({
      name,
      mimeType: 'text/plain',
      buffer: Buffer.from('hello from playwright'),
    });
    await page.locator('#file-submit').click();
    await expect(page.locator('#uploaded-files')).toHaveText(name);

    await page.goto('/download');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('link', { name, exact: true }).click();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toBe(name);
    await download.saveAs('downloads/' + download.suggestedFilename());
  });
});
