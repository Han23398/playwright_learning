import { Page, expect } from '@playwright/test';

const selectors = {
  username: ['input[placeholder="Username"]', 'input[id="user-name"]', 'input[name="user-name"]'],
  password: ['input[placeholder="Password"]', 'input[id="password"]', 'input[name="password"]'],
  loginButton: ['xpath=//input[@class="submit-button btn_action"]']
};

export class LoginPage {
  constructor(public page: Page) { }

  async login(username: string, password: string) {
    const baseUrl = process.env.BASE_URL || 'https://www.saucedemo.com/';
    await this.page.goto(baseUrl);
    await expect(this.page.getByText('Swag Labs', { exact: true })).toBeVisible();

    await fillFirst(this.page, selectors.username, username);
    await fillFirst(this.page, selectors.password, password);

    const loginButton = this.page.locator(selectors.loginButton.join(', '));
    await expect(loginButton).toBeVisible();

    await Promise.all([
      this.page.waitForURL(/\/inventory\.html/, { timeout: 120_000 }),
      loginButton.click()
    ]);

    await expect(this.page.getByText('Products', { exact: true })).toBeVisible({ timeout: 120_000 });
  }
}

async function fillFirst(page: Page, selectors: string[], value: string) {
  for (const selector of selectors) {
    const el = page.locator(selector);
    if (await el.count() > 0) {
      await el.first().fill(value);
      return;
    }
  }
  throw new Error('Matching input was not found.');
}
