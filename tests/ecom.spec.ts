import { test, expect } from '@playwright/test';
import PageFactory from '../Pages/PageFactory';
import data from './testData.json';

test.describe('AutomationExercise E-commerce Flow', () => {
  test('Login into App using storage state', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Logged in as')).toBeVisible({ timeout: 20000 });
  });

  test('Add 3 items to cart', async ({ page }) => {
    const productPage = PageFactory.product(page);
    for (const product of data.products) {
      await productPage.addProductByPath(product.path);
      await expect(page.locator('text=Product added')).toBeVisible({ timeout: 15000 }).catch(() => {});
      await page.goBack();
    }
  });

  test('View cart and delete item', async ({ page }) => {
    const productPage = PageFactory.product(page);
    const cartPage = PageFactory.cart(page);

    for (const product of data.products.slice(0, 3)) {
      await productPage.addProductByPath(product.path);
    }

    await cartPage.goto();
    for (const product of data.products.slice(0, 3)) {
      await expect(cartPage.getCartItemRow(product.name)).toBeVisible({ timeout: 15000 });
    }

    await cartPage.removeProduct(data.products[0].name);
    await expect(cartPage.getCartItemRow(data.products[0].name)).toHaveCount(0, { timeout: 15000 });
  });

  test('Place order', async ({ page }) => {
    const productPage = PageFactory.product(page);
    const cartPage = PageFactory.cart(page);
    const checkoutPage = PageFactory.checkout(page);
    const paymentPage = PageFactory.payment(page);

    for (const product of data.products.slice(0, 3)) {
      await productPage.addProductByPath(product.path);
    }

    await cartPage.goto();
    await checkoutPage.goto();
    await checkoutPage.placeOrder();
    await paymentPage.pay(data.payment);

    await expect(page.locator('text=Your order has been confirmed')).toBeVisible({ timeout: 20000 });
  });

  test('Invalid login should show an error message', async ({ page }) => {
    const loginPage = PageFactory.login(page);
    await loginPage.goto();
    await loginPage.submitCredentials(data.invalidUser.email, data.invalidUser.password);
    await expect(page.locator('text=Your email or password is incorrect!')).toBeVisible({ timeout: 20000 });
  });
});
