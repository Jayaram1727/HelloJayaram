import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class PaymentPage extends BasePage {
  readonly nameOnCard: Locator;
  readonly cardNumber: Locator;
  readonly cvc: Locator;
  readonly expiryMonth: Locator;
  readonly expiryYear: Locator;
  readonly payButton: Locator;

  constructor(page: Page) {
    super(page);
    this.nameOnCard = page.getByLabel('Name on Card');
    this.cardNumber = page.getByLabel('Card Number');
    this.cvc = page.getByLabel('CVC');
    this.expiryMonth = page.getByLabel('MM');
    this.expiryYear = page.getByLabel('YYYY');
    this.payButton = page.getByRole('button', { name: 'Pay and Confirm Order' });
  }

  async pay(data: { nameOnCard: string; cardNumber: string; cvc: string; expiryMonth: string; expiryYear: string }) {
    await expect(this.nameOnCard).toBeVisible({ timeout: 15000 });
    await this.nameOnCard.fill(data.nameOnCard);
    await this.cardNumber.fill(data.cardNumber);
    await this.cvc.fill(data.cvc);
    await this.expiryMonth.fill(data.expiryMonth);
    await this.expiryYear.fill(data.expiryYear);
    await this.payButton.click();
    await this.page.waitForTimeout(1500);
  }
}
