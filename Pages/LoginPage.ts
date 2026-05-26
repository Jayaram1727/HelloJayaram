import { expect, Locator, Page } from '@playwright/test';
import BasePage from './BasePage';

export default class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly signupNameInput: Locator;
  readonly signupEmailInput: Locator;
  readonly signupButton: Locator;

  constructor(page: Page) {
    super(page);
    const loginForm = page.locator('.login-form');
    this.emailInput = loginForm.locator('input[data-qa="login-email"]');
    this.passwordInput = loginForm.locator('input[data-qa="login-password"]');
    this.loginButton = loginForm.getByRole('button', { name: 'Login' });
    const signupForm = page.locator('.signup-form');
    this.signupNameInput = signupForm.locator('input[data-qa="signup-name"]');
    this.signupEmailInput = signupForm.locator('input[data-qa="signup-email"]');
    this.signupButton = signupForm.getByRole('button', { name: 'Signup' });
  }

  async goto() {
    await super.goto('/login');
    await expect(this.emailInput).toBeVisible({ timeout: 15000 });
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await expect(this.page.locator('text=Logged in as')).toBeVisible({ timeout: 20000 });
  }

  async submitCredentials(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async signup(name: string, email: string) {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }
}
