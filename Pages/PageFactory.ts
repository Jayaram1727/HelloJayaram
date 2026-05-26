import type { Page } from '@playwright/test';
import CartPage from './CartPage';
import CheckoutPage from './CheckoutPage';
import DemoBlazePage from './DemoBlazePage';
import LoginPage from './LoginPage';
import PaymentPage from './PaymentPage';
import ProductPage from './ProductPage';

export default class PageFactory {
  static login(page: Page) {
    return new LoginPage(page);
  }

  static product(page: Page) {
    return new ProductPage(page);
  }

  static cart(page: Page) {
    return new CartPage(page);
  }

  static checkout(page: Page) {
    return new CheckoutPage(page);
  }

  static payment(page: Page) {
    return new PaymentPage(page);
  }

  static demoBlaze(page: Page) {
    return new DemoBlazePage(page);
  }
}
