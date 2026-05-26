import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class ProductPage extends BasePage {
  readonly featuredTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.featuredTitle = page.locator('h2', { hasText: 'All Products' }).first();
  }

  async goto() {
    await super.goto('/products');
    await expect(this.featuredTitle).toBeVisible({ timeout: 15000 });
  }

  async addProductByPath(path: string) {
    await super.goto(path);
    const addButton = this.page.getByRole('button', { name: 'Add to cart' }).first();
    await expect(addButton).toBeVisible({ timeout: 15000 });
    await addButton.click();
    await this.page.waitForTimeout(1500);
  }
}
