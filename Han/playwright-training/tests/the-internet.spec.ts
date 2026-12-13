import { test, expect } from '@playwright/test';

test('Test B: The Internet tour - Dynamic Controls', async ({ page }) => {
  // Open the home page and navigate to Dynamic Controls
  await page.goto('');
  await page
    .getByRole('link', {
      name: 'Dynamic Controls',
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/dynamic_controls/);

  // Remove the checkbox and verify the message
  await page
    .getByRole('button', {
      name: 'Remove',
      exact: true,
    })
    .click();
  await expect(page.getByText("It's gone!")).toBeVisible();

  // Add the checkbox back and wait for the message
  await page
    .getByRole('button', {
      name: 'Add',
      exact: true,
    })
    .click();
  await page.waitForTimeout(5000);
  await expect(page.getByText("It's back!")).toBeVisible();

  // Enable the text input and wait for the message
  await page
    .getByRole('button', {
      name: 'Enable',
      exact: true,
    })
    .click();
  await page.waitForTimeout(5000);
  await expect(page.getByText("It's enabled!")).toBeVisible();
});

test('Test B: The Internet tour - Nested Frames', async ({ page }) => {
  // Open the Nested Frames page
  await page.goto('');
  await page
    .getByRole('link', {
      name: 'Nested Frames',
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/nested_frames/);

  // Frames inside frame-top: left, middle, right
  const leftFrame = page
    .frameLocator('[name="frame-top"]')
    .frameLocator('[name="frame-left"]');
  await expect(leftFrame.locator('body')).toHaveText('LEFT');

  const middleFrame = page
    .frameLocator('[name="frame-top"]')
    .frameLocator('[name="frame-middle"]');
  await expect(middleFrame.locator('#content')).toHaveText('MIDDLE');

  const rightFrame = page
    .frameLocator('[name="frame-top"]')
    .frameLocator('[name="frame-right"]');
  await expect(rightFrame.locator('body')).toHaveText('RIGHT');

  // The bottom frame is a sibling of frame-top, so it is reached directly from the page
  const bottomFrame = page.frameLocator('[name="frame-bottom"]');
  await expect(bottomFrame.locator('body')).toHaveText('BOTTOM');
});

test('Test B: The Internet tour - Javascript Alerts', async ({ page }) => {
  // Open the JavaScript Alerts page
  await page.goto('');
  await page
    .getByRole('link', {
      name: 'JavaScript Alerts',
      exact: true,
    })
    .click();
  await expect(page).toHaveURL(/javascript_alerts/);

  // JS Alert: register the dialog handler before the click, then accept (OK)
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS Alert');
    await dialog.accept();
  });

  await page
    .getByRole('button', {
      name: 'Click for JS Alert',
      exact: true,
    })
    .click();

  await expect(
    page.getByText('You successfully clicked an alert'),
  ).toBeVisible();

  // JS Confirm: dismiss (Cancel)
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS Confirm');
    await dialog.dismiss();
  });

  await page
    .getByRole('button', {
      name: 'Click for JS Confirm',
      exact: true,
    })
    .click();

  await expect(page.getByText('You clicked: Cancel')).toBeVisible();

  // JS Prompt: type a value and accept
  page.once('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS prompt');
    await dialog.accept('Playwright practice');
  });

  await page
    .getByRole('button', {
      name: 'Click for JS Prompt',
      exact: true,
    })
    .click();

  await expect(
    page.getByText('You entered: Playwright practice'),
  ).toBeVisible();
});

test('Test B: The Internet tour - Multiple Windows', async ({ page }) => {
  // Open the Multiple Windows page
  await page.goto('');
  await page.getByText('Multiple Windows').click();
  await expect(page).toHaveURL(/windows/);

  // Start listening for the popup before clicking, otherwise the event can be missed
  const popupPromise = page.waitForEvent('popup');
  await page.getByText('Click Here').click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL(/windows\/new/);
});

test('Test B: The Internet tour - Upload and Download file', async ({
  page,
}) => {
  // Open the File Upload page
  await page.goto('');
  await page.getByText('File Upload').click();
  await expect(page).toHaveURL(/upload/);

  // Choose the file and submit, then verify the uploaded file name
  await page
    .locator('#file-upload')
    .setInputFiles('tests/data/upload-sample-han.txt');
  await page.locator('#file-submit').click();

  await expect(page.locator('#uploaded-files')).toHaveText('upload-sample-han.txt');

  // The upload page has no download link; the file is listed on the download page
  await page.goto('/download');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'upload-sample-han.txt' }).click();

  const download = await downloadPromise;

  // Verify the downloaded file name and save it locally
  expect(download.suggestedFilename()).toBe('upload-sample-han.txt');
  await download.saveAs('downloads/' + download.suggestedFilename());
});
