import { test, expect } from '@playwright/test';

test('TC01: Register User', async ({ page }) => {
  //Declare name & mail
  const name = `Tester${Date.now()}`;
  const email = `${name}@example.com`;
  
  //1. Navigate to URL
  await page.goto('https://www.automationexercise.com');

  //2. Verify Homepage is visible
  await expect(page).toHaveTitle('Automation Exercise');

  //3. Click on 'Signup / Login'
  await page.getByRole('link', {name : 'Signup / Login'}).click();

  //4. Verify 'New User Signup!' is visible
  await expect(page.getByRole('heading', {name : 'New User Signup!'})).toBeVisible();

  //5. Enter name and email address
  await page.getByRole('link', {name : 'Signup / Login'}).click();

  //6. Enter name and email address
  await page.locator('[data-qa="signup-name"]').fill(name);
  await page.locator('[data-qa="signup-email"]').fill(email);

  //7. Click on 'Signup'
  await page.locator('[data-qa="signup-button"]').click();

  //8. Verify 'ENTER ACCOUNT INFORMATION' is visible
  await expect(page.getByText('ENTER ACCOUNT INFORMATION')).toBeVisible();

  //9. Fulfill: Title, Name, Email, Password, Date of birth
  await page.locator('#id_gender2').check();
  await page.locator('[data-qa="password"]').fill('Password@123');
  await page.locator('[data-qa="days"]').selectOption('10');
  await page.locator('[data-qa="months"]').selectOption('June');
  await page.locator('[data-qa="years"]').selectOption('2003');

  //10. Tick on 'Sign up for our newsletter!' and 'Receive special offers from our partners!'
  await page.locator('#newsletter').check();
  await page.locator('#optin').check();

  //11. Fill required details: First name, Last name, Address, Country, State, City, Zipcode, Mobile Number
  await page.locator('[data-qa="first_name"]').fill('Tester');
  await page.locator('[data-qa="last_name"]').fill(`${Date.now()}`);
  await page.locator('[data-qa="address"]').fill('123 Nguyen Hue');
  await page.locator('[data-qa="country"]').selectOption('Singapore');
  await page.locator('[data-qa="state"]').fill('Ho Chi Minh');
  await page.locator('[data-qa="city"]').fill('Ho Chi Minh City');
  await page.locator('[data-qa="zipcode"]').fill('700000');
  await page.locator('[data-qa="mobile_number"]').fill('012121212');

  //12. Click on 'Create Account'
  await page.locator('[data-qa="create-account"]').click();

  //13. Verify 'ACCOUNT CREATED!' is visible
  await expect(page.locator('[data-qa="account-created"]')).toBeVisible();

  //14. Click on 'Continue'
  await page.locator('[data-qa="continue-button"]').click();

  //15. Verify 'Logged in as username' is visible
  await expect(page.getByText(`Logged in as ${name}`)).toBeVisible();

  //16. Click on 'Delete Account'
  await page.getByRole('link', { name: 'Delete Account' }).click();

  //17. Verify 'ACCOUNT DELETED!' is visible then click on 'Continue'
  await expect(page.locator('[data-qa="account-deleted"]')).toBeVisible();
  await page.locator('[data-qa="continue-button"]').click();

});


