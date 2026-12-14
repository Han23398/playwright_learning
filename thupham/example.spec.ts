import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://automationexercise.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Automation Exercise');

  // Click the get started link.
  await page.getByRole('link', { name: 'Signup / Login' }).click();

  // Expects page to have a heading with the name of New User Signup!.
  await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

  // Expect to fill Name and Email address fields with values
  await page.getByRole('textbox', { name: 'Name' }).fill('test automationvv');
  await page
  .locator('form')
  .filter({hasText: 'Signup'})
  .getByPlaceholder('Email Address')
  .fill('abcxx2230@gmail.com');

  // Click the Signup button
  await page.getByRole('button', { name: 'Signup' }).click();

  // Expects page to have a heading with the name of Enter Account Information.
  await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();

  // Tick on radio Mr or Mrs, expect to tick on Mrs.
  await page.getByRole('radio', { name: 'Mrs.' }).check();

  // Click Password field, expect to fill value
  await page.getByRole('textbox', { name: 'Password *' }).click();
  await page.getByRole('textbox', { name: 'Password *' }).fill('Ht@36963696');

  // Select option for Days, Months and Years, expect to select value
  await page.locator('#days').selectOption('17');
  await page.locator('#months').selectOption('1');
  await page.locator('#years').selectOption('1999');

  // Select 2 checkboxes
  await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check();
  await page.getByRole('checkbox', { name: 'Receive special offers from' }).check();

  // Expect to fill fields with values
  await page.getByRole('textbox', { name: 'First name *' }).fill('test');
  await page.getByRole('textbox', { name: 'Last name *' }).fill('automationvv');
  await page.getByRole('textbox', { name: 'Company', exact: true }).fill('abc Company');
  await page.getByRole('textbox', { name: 'Address * (Street address, P.' }).fill('abc123 street');
  await page.getByLabel('Country *').selectOption('Singapore');
  await page.getByRole('textbox', { name: 'State *' }).fill('ddd');
  await page.getByRole('textbox', { name: 'City * Zipcode *' }).fill('ddd');
  await page.locator('[data-qa="zipcode"]').fill('700000');
  await page.getByRole('textbox', { name: 'Mobile Number *' }).fill('093884753');

  // Click the Create Account button
  await page.getByRole('button', { name: 'Create Account' }).click();

  // Expects page to have Account Created
  await expect(page.getByRole('heading', { name: 'ACCOUNT CREATED!' })).toBeVisible();

  // Click the Continue button
  await page.getByRole('link', { name: 'Continue' }).click();

  // Epxects page to have Logged in as test automation
  await expect(page.getByText('Logged in as test automation')).toBeVisible();

  // Click the Delete Account button
  await page.getByRole('link', { name: 'Delete Account' }).click();

  // Expects account is deleted and click Continue button to navigate back to home page
  await expect(page.getByText('ACCOUNT DELETED!')).toBeVisible();
  await page.getByRole('link', { name: 'Continue' }).click();
  await expect(page).toHaveTitle('Automation Exercise');

});
