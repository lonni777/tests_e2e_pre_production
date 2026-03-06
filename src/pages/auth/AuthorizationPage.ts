import { Page, Locator, expect } from '@playwright/test';
import { env } from '../../config/env';
import { authorizationLocators } from '../../locators/auth/authorizationPage.locators';

export class AuthorizationPage {
  readonly page: Page;

  // Locators are grouped here so tests don't know about selectors.
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly userAvatarOrProfile: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInput = page.locator(authorizationLocators.emailInput);
    this.passwordInput = page.locator(authorizationLocators.passwordInput);
    this.submitButton = page.locator(authorizationLocators.submitButton);
    this.userAvatarOrProfile = page.locator(authorizationLocators.userAvatarOrProfile);
  }

  async goto() {
    await this.page.goto(env.baseUrl);
  }

  /** Перевіряє, чи вже залогінений (бачимо дашборд PP, напр. "Закладки") */
  async isLoggedIn(): Promise<boolean> {
    return this.userAvatarOrProfile.isVisible({ timeout: 5000 }).catch(() => false);
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  /** Перевіряє, чи вже залогінений (бачимо дашборд PP) */
  async isLoggedIn(): Promise<boolean> {
    return this.userAvatarOrProfile.isVisible({ timeout: 3000 }).catch(() => false);
  }

  async expectLoggedIn() {
    await expect(this.userAvatarOrProfile).toBeVisible({ timeout: 15_000 });
  }
}

