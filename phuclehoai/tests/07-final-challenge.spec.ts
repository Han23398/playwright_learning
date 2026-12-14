import { test, expect } from '@playwright/test';
import { SWAG, INTERNET } from './login';

test('Test A: Swag Labs order as performance_glitch_user', async ({ page }) => {
  // 1. Login page, fill credentials, submit with Enter
  await page.goto(SWAG + '/');
  await page.locator('//*[@id="user-name"]').fill('performance_glitch_user');
  await page.locator('//*[@id="password"]').fill('secret_sauce');
  await page.locator('//*[@id="login-button"]').click();

  // 2. Login is slow: raise the timeout for this assertion only
  await expect(page).toHaveURL(/inventory\.html/, { timeout: 15_000 });

  // 3. Sort low to high, add the cheapest product (first after sorting)
 await page.locator('//select[@class="product_sort_container"]').selectOption('lohi');
  const cheapest = page.locator(".inventory_item_price").first();
  await expect(cheapest).toHaveText('$7.99');
  await page.locator('//*[@id="add-to-cart-sauce-labs-onesie"]').click();

  // 4. Reload, badge still 1
  await page.reload();
   await expect(page.locator('//*[@id="shopping_cart_container"]/a')).toHaveText('1');

  // 5. Checkout
  await page.locator('//*[@id="shopping_cart_container"]/a').click();
  await page.locator('//*[@id="checkout"]').click();
  await page.locator('//*[@id="first-name"]').fill('Test');
  await page.locator('//*[@id="last-name"]').fill('User');
  await page.locator('//*[@id="postal-code"]').fill('700000');
  await page.locator('//*[@id="continue"]').click();
  await page.locator('//*[@id="finish"]').click();
  await expect(page.locator('//*[@id="checkout_complete_container"]/h2')).toHaveText('Thank you for your order!');

  // 6. goBack() once: from the complete page we land on checkout step two's
  //    previous page is not restored; verify where we actually are.
  await page.goBack();
  await expect(page).toHaveURL(/checkout-step-two\.html/);
});

test('Test B: The Internet tour', async ({ page }) => {
  // 1. dynamic_controls
  await page.goto(INTERNET + '/dynamic_controls');
  await page.getByRole('button', { name: 'Enable' }).click();
  await page.locator('#input-example input').fill('hello');
  await expect(page.locator('#message')).toHaveText("It's enabled!");

  // 2. nested_frames: all four frames
  await page.goto(INTERNET + '/nested_frames');
  const top = page.frameLocator('frame[name="frame-top"]');
  await expect(top.frameLocator('frame[name="frame-left"]').locator('body')).toHaveText('LEFT');
  await expect(top.frameLocator('frame[name="frame-middle"]').locator('#content')).toHaveText('MIDDLE');
  await expect(top.frameLocator('frame[name="frame-right"]').locator('body')).toHaveText('RIGHT');
  await expect(page.frameLocator('frame[name="frame-bottom"]').locator('body')).toHaveText('BOTTOM');

  // 3. javascript_alerts: all three dialogs, handlers registered before each click
  await page.goto(INTERNET + '/javascript_alerts');

  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

  page.once('dialog', (d) => d.dismiss());
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

  page.once('dialog', (d) => d.accept('Playwright'));
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
  await expect(page.locator('#result')).toHaveText('You entered: Playwright');

  // 4. windows: open new tab, verify, close
  await page.goto(INTERNET + '/windows');
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Click Here' }).click();
  const newTab = await popupPromise;
  await expect(newTab.locator('h3')).toHaveText('New Window');
  await newTab.close();
  await expect(page.locator('h3')).toHaveText('Opening a new window');

  // 5. upload with a unique name, then download it and verify the name
  const name = `final-${Date.now()}-${Math.floor(Math.random() * 1e6)}.txt`;
  await page.goto(INTERNET + '/upload');
  await page.locator('#file-upload').setInputFiles({
    name,
    mimeType: 'text/plain',
    buffer: Buffer.from('final challenge'),
  });
  await page.locator('#file-submit').click();
  await expect(page.locator('#uploaded-files')).toHaveText(name);

  await page.goto(INTERNET + '/download');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name, exact: true }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe(name);
});
