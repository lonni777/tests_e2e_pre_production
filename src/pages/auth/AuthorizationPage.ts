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
  readonly loginError: Locator;
  readonly loginErrorUserNotFound: Locator;
  readonly loginErrorEmptyFields: Locator;
  readonly userMenuTrigger: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInput = page.locator(authorizationLocators.emailInput);
    this.passwordInput = page.locator(authorizationLocators.passwordInput);
    this.submitButton = page.locator(authorizationLocators.submitButton).nth(1);
    this.userAvatarOrProfile = page.locator(authorizationLocators.userAvatarOrProfile);
    this.loginError = page.locator(authorizationLocators.loginError).nth(1);
    this.loginErrorUserNotFound = page.locator(authorizationLocators.loginErrorUserNotFound).nth(1);
    this.loginErrorEmptyFields = page.locator(authorizationLocators.loginErrorEmptyFields).nth(1);
    this.userMenuTrigger = page.locator('div').filter({ hasText: /^\w+\.\w+ \([^)]+\)$/ }).nth(3);
  }

  async goto() {
    await this.page.goto(env.baseUrl, { waitUntil: 'domcontentloaded' });
    // Швидко: чекаємо або дашборд (Закладки), або форму логіну
    await Promise.race([
      this.page.getByText('Закладки').first().waitFor({ state: 'visible', timeout: 15_000 }),
      this.emailInput.waitFor({ state: 'visible', timeout: 15_000 }),
    ]);
  }

  /** Перевіряє, чи вже залогінений (бачимо дашборд PP) */
  async isLoggedIn(): Promise<boolean> {
    const [userBlock, menuVisible] = await Promise.all([
      this.userAvatarOrProfile.isVisible({ timeout: 8000 }).catch(() => false),
      this.page.locator('text=Закладки').isVisible({ timeout: 3000 }).catch(() => false),
    ]);
    return userBlock || menuVisible;
  }

  async login(email: string, password: string) {
    await this.page.getByText('Логін', { exact: false }).first().waitFor({ state: 'visible', timeout: 10_000 });
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  /** Очікує повідомлення про помилку логіну (наприклад, "wrong username or password") */
  async expectLoginError() {
    await expect(this.loginError).toBeVisible({ timeout: 10_000 });
  }

  /** Очікує повідомлення "User not found" (неіснуючий користувач) */
  async expectUserNotFoundError() {
    await expect(this.loginErrorUserNotFound).toBeVisible({ timeout: 10_000 });
  }

  /** Очікує повідомлення "Поля не можуть бути пустими" */
  async expectEmptyFieldsError() {
    await expect(this.loginErrorEmptyFields).toBeVisible({ timeout: 10_000 });
  }

  /** Натискає "Увійти" без заповнення полів (для тесту порожніх полів) */
  async submitEmptyForm() {
    await this.page.getByText('Логін', { exact: false }).first().waitFor({ state: 'visible', timeout: 10_000 });
    await this.submitButton.click();
  }

  /** Вийти: клік по i.karpenko(ADMIN) у правому куті → Вийти в меню → чекаємо форму логіну */
  async logout() {
    // userMenuTrigger (nth(3)) — клікабельний блок з логіном у header, відкриває dropdown
    const trigger = this.page.locator('div').filter({ hasText: /^\w+\.\w+\s*\([^)]+\)$/ }).nth(3);
    await trigger.click();
    await this.page.getByText('Вийти').last().waitFor({ state: 'visible', timeout: 5000 });
    await this.page.getByText('Вийти').last().click();
    await this.page.getByText('Логін', { exact: false }).first().waitFor({ state: 'visible', timeout: 10_000 });
  }

  async expectLoggedIn() {
    await expect(this.userAvatarOrProfile).toBeVisible({ timeout: 15_000 });
  }
}

