import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class CheckoutPage extends BasePage {
  readonly placeOrderLink: Locator;

  constructor(page: Page) {
    super(page);
    this.placeOrderLink = page.locator('text=Place Order').first();
  }

  async goto() {
    await super.goto('/checkout');
    await expect(this.placeOrderLink).toBeVisible({ timeout: 15000 });
  }

  async placeOrder() {
    await this.placeOrderLink.click();
    await expect(this.page).toHaveURL(/payment/);
  }
}
