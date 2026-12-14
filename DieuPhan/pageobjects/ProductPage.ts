import { Page, expect } from '@playwright/test';
import { once } from 'process';


const selectors = {
  inventoryURL: /\/inventory\.html/,
  productItemPrice: '.inventory_item_price',
  addToCartButton: '.inventory_item:first-child button',
  cartBadge: '.shopping_cart_badge'
};

export class ProductPage {
  constructor(public page: Page) { }

  async Add_Cheapest_Product() {
    await expect(this.page).toHaveURL(selectors.inventoryURL, { timeout: 120_000 });

    const sortPrice = this.page.getByRole('combobox', { name: 'Sort products' });
    await expect(sortPrice).toBeVisible({ timeout: 120_000 });

    await sortPrice.selectOption({ value: 'lohi' }, { timeout: 120_000 });
    await expect(sortPrice).toHaveValue('lohi');

    const prices = this.page.locator(selectors.productItemPrice);
    await expect(prices.first()).toBeVisible({ timeout: 120_000 });

    const priceText = await prices.first().textContent();
    if (!priceText) {
      throw new Error('Price text not found for the cheapest product.');
    }

    const price = parseFloat(priceText.replace('$', ''));
    console.log(`The cheapest product price is: $${price}`);

    await this.page.locator(selectors.addToCartButton).first().click();
    await expect(this.page.locator(selectors.cartBadge)).toHaveText('1', { timeout: 120_000 });
   
  }

   async Checkout_Order() {

    // Complete checkout and verify "Thank you for your order!".
    await this.page.getByRole('button', { name: 'Cart, 1 items' }).click();
    await this.page.getByRole('button', { name: 'Checkout' }).click();
    await this.page.getByPlaceholder('First Name').fill('John');
    await this.page.getByPlaceholder('Last Name').fill('Doe');
    await this.page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await this.page.getByRole('button', { name: 'Finish' }).click();
    await expect(this.page.getByText('Thank you for your order!', { exact: true })).toBeVisible({ timeout: 120_000 });

    //  Use goBack()once and verify where you land.
    await this.page.goBack();
       await expect(this.page.getByText('Swag Labs', { exact: true })).toBeVisible();
  }
}
