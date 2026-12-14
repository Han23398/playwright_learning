import { test, expect } from '@playwright/test';

test('Test Case 1: Register User', async ({ page }) => {
  const username = 'KathyPhan';
  const password = 'PW123456';
  const email = 'kathyphan'+ new Date().getTime() +'@gmail.com';

  await page.goto('https://www.automationexercise.com/');

  if (await page.getByRole('button', { name: 'Consent' }).isVisible()) {
   await page.getByRole('button', { name: 'Consent' }).click();}

  await expect(page).toHaveTitle(/Automation Exercise/);
  await page.locator(':text("Signup / Login")').click();

  await expect(
    page.getByRole('heading', { name: 'New User Signup!' })
  ).toBeVisible();

  await page.locator('[name="name"]').fill('KathyPhan');
  await page.locator('form[action="/signup"] [name="email"]').fill(email);
  await page.locator('form[action="/signup"] button[type="submit"]').click();

    await expect(
    page.locator('b:has-text("ENTER ACCOUNT INFORMATION")')
  ).toBeVisible();


  await page.locator('#id_gender2').check();
  await page.locator('#password').fill(password);

  await page.locator('#days').selectOption('12');
  await page.locator('#months').selectOption('7');
  await page.locator('#years').selectOption('2010');

  await page.locator('#newsletter').check();
  await page.locator('#first_name').fill('Dieu');
  await page.locator('#last_name').fill('Phan');
  await page.locator('#address1').fill('Address 1234');
  await page.locator('#country').selectOption('United States');
  await page.locator('#state').fill('Binh Tan');
  await page.locator('#city').fill('HCM');
  await page.locator('#zipcode').fill('084');
  await page.locator('#mobile_number').fill('123456789');
  await page.getByRole('button', { name: 'Create Account' }).click();
  await expect(page.getByText('Account Created!')).toBeVisible();
  await page.getByRole('link', { name: 'Continue' }).click();
  
  await page.goto('https://www.automationexercise.com/');
   if (await page.getByRole('button', { name: 'Consent' }).isVisible()) {
   await page.getByRole('button', { name: 'Consent' }).click();}
  
await expect(
 
  page.locator('xpath=(//ul[@class=\'nav navbar-nav\']//a)[10]').getByText(' Logged in as '+ username, { exact: true })
).toBeVisible();

  const deleteAccountLink = page.locator('//a[normalize-space(text())=\'Delete Account\']');
  await expect(deleteAccountLink).toBeVisible();
  await deleteAccountLink.click();

await page.goto('https://www.automationexercise.com/delete_account');

await expect(
  page.locator('[data-qa="account-deleted"]')
).toBeVisible();

await page.getByRole('link', { name: 'Continue', exact: true }).click();

});
