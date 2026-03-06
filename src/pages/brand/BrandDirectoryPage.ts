import { Page, Locator } from '@playwright/test';
import { env } from '../../config/env';
import { brandDirectoryLocators } from '../../locators/brand/brandDirectory.locators';

/**
 * Довідник Брендів — загальна сторінка з табами "Бренди" та "Модерація брендів".
 * Навігація: Довідники → Довідник Брендів.
 */
export class BrandDirectoryPage {
  readonly page: Page;

  readonly tabBrands: Locator;
  readonly tabModeration: Locator;

  constructor(page: Page) {
    this.page = page;
    this.tabBrands = page.getByRole('tab', { name: brandDirectoryLocators.tabBrands });
    this.tabModeration = page.getByRole('tab', { name: brandDirectoryLocators.tabModeration });
  }

  /** Відкрити Довідник Брендів (потребує авторизації) */
  async goto() {
    await this.page.goto(env.baseUrl, { waitUntil: 'domcontentloaded' });
    await Promise.race([
      this.page.getByText('Закладки').first().waitFor({ state: 'visible', timeout: 15_000 }),
      this.page.locator('input[type="text"]').waitFor({ state: 'visible', timeout: 15_000 }),
    ]);
    // TODO: клік Довідники → Довідник Брендів (уточнити селектори після відкриття PP)
    await this.page.getByText('Довідники').first().click();
    await this.page.getByText('Довідник Брендів').first().click();
  }

  /** Перейти на таб "Бренди" */
  async openBrandsTab() {
    await this.tabBrands.click();
  }

  /** Перейти на таб "Модерація брендів" */
  async openModerationTab() {
    await this.tabModeration.click();
  }
}
