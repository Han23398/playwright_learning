import { Page, expect } from '@playwright/test';

export const SWAG = 'https://www.saucedemo.com';
export const INTERNET = 'https://the-internet.herokuapp.com';

export async function login(page: Page, user = 'standard_user', timeout = 10_000) {
  await page.goto(SWAG + '/');
  await page.locator('//*[@id="user-name"]').fill(user);
  await page.locator('//*[@id="password"]').fill('secret_sauce');
  await page.locator('//*[@id="login-button"]').click();
  await expect(page).toHaveURL(/inventory\.html/, { timeout });
}
