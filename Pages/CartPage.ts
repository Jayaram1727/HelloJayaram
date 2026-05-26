import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class CartPage extends BasePage {
  readonly cartTable: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.cartTable = page.locator('tbody');
    this.emptyCartMessage = page.locator('text=Cart is empty! Click here to buy products.');
  }

  async goto() {
    await super.goto('/view_cart');
    await expect(this.cartTable).toBeVisible({ timeout: 15000 });
  }

  getCartItemRow(productName: string) {
    return this.cartTable.locator('tr', { hasText: productName });
  }

  async hasProduct(productName: string) {
    return (await this.getCartItemRow(productName).count()) > 0;
  }

  async removeProduct(productName: string) {
    const row = this.getCartItemRow(productName);
    await expect(row).toBeVisible({ timeout: 15000 });
    await row.locator('a', { hasText: 'Delete' }).click();
    await this.page.waitForTimeout(1500);
  }
}
