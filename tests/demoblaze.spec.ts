import { test, expect } from '@playwright/test';
import PageFactory from '../Pages/PageFactory';
import data from './testData.json';

test.describe('DemoBlaze shopping scenarios', () => {
  test('Add multiple DemoBlaze products to cart and verify them', async ({ page }) => {
    const demoPage = PageFactory.demoBlaze(page);
    await demoPage.goto();

    for (const product of data.demoblazeProducts) {
      await demoPage.addProductByName(product);
    }

    await demoPage.openCart();
    for (const product of data.demoblazeProducts) {
      await expect(page.locator('tbody tr', { hasText: product })).toBeVisible({ timeout: 15000 });
    }
  });

  test('Cart count increases after adding items', async ({ page }) => {
    const demoPage = PageFactory.demoBlaze(page);
    await demoPage.goto();
    await demoPage.addProductByName(data.demoblazeProducts[0]);
    await demoPage.openCart();

    const rowCount = await page.locator('tbody tr').count();
    expect(rowCount).toBeGreaterThanOrEqual(1);
  });
});
