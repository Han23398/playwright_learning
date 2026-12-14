import { test } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'node:path';

import { LoginPage } from '../pageobjects/LoginPage';
import { ProductPage } from '../pageobjects/ProductPage';
import { InternetTourPage } from '../pageobjects/InternetTourPage';

dotenv.config({ path: path.resolve(__dirname, '../utils/.env.example') });

const usernamePerformance = process.env.USER_PERFORMANCE ?? '';
const password = process.env.USER_PASSWORD ?? '';

test('Test A: Swag Labs order as performance_glitch_user', async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernamePerformance, password);

  const productPage = new ProductPage(page);
  await productPage.Add_Cheapest_Product();
  await productPage.Checkout_Order();

});

test('Test B: The Internet tour', async ({ page }) => {
  test.setTimeout(180_000);

  const internettourpage = new InternetTourPage(page);
  await internettourpage.Test_Dynamic_Controls();
  await internettourpage.Nested_Frames();
  await internettourpage.Javascript_Alerts();
  await internettourpage.Test_Windows();

  await internettourpage.Upload_Download_File(); 

});
