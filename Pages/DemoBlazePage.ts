import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class DemoBlazePage extends BasePage {
  readonly cartLink: Locator;

  constructor(page: Page) {
    super(page);
    this.cartLink = page.getByRole('link', { name: 'Cart' });
  }

  async goto() {
    await super.goto('https://www.demoblaze.com/');
    await expect(this.page).toHaveTitle(/STORE/);
  }

  async addProductByName(productName: string) {
    await this.goto();
    const productLink = this.page.locator('.card-title', { hasText: productName }).first();
    await expect(productLink).toBeVisible({ timeout: 15000 });
    await productLink.click();
    await this.page.getByRole('link', { name: 'Add to cart' }).click();
    await this.page.waitForTimeout(1500);
    await this.page.waitForEvent('dialog').catch(() => {});
  }

  async openCart() {
    await this.cartLink.click();
    await expect(this.page).toHaveURL(/cart.html/);
  }
}
